// src/screens/MarketplaceScreen.js
import React, { useState, useRef, useEffect } from 'react';
import {
  View, Text, ScrollView, StyleSheet, TouchableOpacity,
  Animated, TextInput, Dimensions,
} from 'react-native';
import theme from '../utils/theme';
import { mockProjects } from '../utils/mockData';
import {
  FadeIn, Card, Badge, ProjectImagePlaceholder, Chip, SectionHeader,
} from '../components/UI';

const { width } = Dimensions.get('window');

const FILTERS = ['All', 'Forest', 'Wind', 'Blue Carbon', 'Methane'];
const SORTS = ['Price ↑', 'Price ↓', 'Rating', 'Vintage'];

function ProjectCard({ project, navigation, index }) {
  const scale = useRef(new Animated.Value(1)).current;
  const pct = ((project.totalTokenized - project.available) / project.totalTokenized * 100).toFixed(0);

  return (
    <FadeIn delay={index * 80}>
      <TouchableOpacity
        onPress={() => navigation.navigate('ProjectDetail', { project })}
        onPressIn={() => Animated.spring(scale, { toValue: 0.97, useNativeDriver: true }).start()}
        onPressOut={() => Animated.spring(scale, { toValue: 1, useNativeDriver: true }).start()}
        activeOpacity={1}
      >
        <Animated.View style={[styles.projectCard, { transform: [{ scale }] }]}>
          {/* Header */}
          <View style={{ flexDirection: 'row', marginBottom: 12 }}>
            <ProjectImagePlaceholder type={project.image} size={80} />
            <View style={{ flex: 1, marginLeft: 14 }}>
              <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 4, marginBottom: 6 }}>
                <Badge label={project.methodology} color={theme.colors.accent} />
                {project.trending && <Badge label="🔥 Trending" color={theme.colors.accentGold} />}
              </View>
              <Text style={styles.projectName}>{project.name}</Text>
              <Text style={styles.projectLocation}>📍 {project.location}</Text>
              <View style={{ flexDirection: 'row', alignItems: 'center', marginTop: 4 }}>
                <Text style={{ color: theme.colors.accentGold, fontSize: 13 }}>⭐ {project.rating}</Text>
                <Text style={{ color: theme.colors.textMuted, fontSize: 12, marginLeft: 4 }}>({project.reviews})</Text>
              </View>
            </View>
          </View>

          {/* Description */}
          <Text style={styles.projectDescription} numberOfLines={2}>
            {project.description}
          </Text>

          {/* Supply bar */}
          <View style={{ marginVertical: 10 }}>
            <View style={{ flexDirection: 'row', justifyContent: 'space-between', marginBottom: 4 }}>
              <Text style={{ color: theme.colors.textMuted, fontSize: 11 }}>Supply claimed</Text>
              <Text style={{ color: theme.colors.textSecondary, fontSize: 11 }}>{project.available.toLocaleString()} available</Text>
            </View>
            <View style={{ height: 4, backgroundColor: theme.colors.bgSurface, borderRadius: 2 }}>
              <View style={{
                height: 4,
                width: `${pct}%`,
                backgroundColor: parseInt(pct) > 70 ? theme.colors.accentGold : theme.colors.primaryLight,
                borderRadius: 2,
              }} />
            </View>
          </View>

          {/* Footer */}
          <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }}>
            <View>
              <Text style={{ color: theme.colors.textMuted, fontSize: 11 }}>Price per tonne</Text>
              <Text style={styles.price}>
                ${project.pricePerTonne.toFixed(2)}
                <Text style={{ fontSize: 13, fontWeight: '500', color: theme.colors.textSecondary }}> / tCO₂e</Text>
              </Text>
            </View>

            {/* Co-benefits */}
            <View style={{ flexDirection: 'row', gap: 4 }}>
              {project.cobenefits.slice(0, 2).map(b => (
                <View key={b} style={styles.cobenefitChip}>
                  <Text style={styles.cobenefitText}>{b}</Text>
                </View>
              ))}
            </View>
          </View>

          {/* Registry */}
          <View style={styles.registryRow}>
            <Text style={{ color: theme.colors.textMuted, fontSize: 11, fontFamily: theme.font.mono }}>
              Registry: {project.registry}
            </Text>
            <Text style={{ color: theme.colors.textMuted, fontSize: 11 }}>
              Vintage {project.vintage}
            </Text>
          </View>
        </Animated.View>
      </TouchableOpacity>
    </FadeIn>
  );
}

export default function MarketplaceScreen({ navigation }) {
  const [filter, setFilter] = useState('All');
  const [searchText, setSearchText] = useState('');
  const [sortBy, setSortBy] = useState('Price ↑');
  const [showSortMenu, setShowSortMenu] = useState(false);
  const searchFocus = useRef(new Animated.Value(0)).current;

  const onSearchFocus = () => {
    Animated.timing(searchFocus, { toValue: 1, duration: 200, useNativeDriver: false }).start();
  };
  const onSearchBlur = () => {
    Animated.timing(searchFocus, { toValue: 0, duration: 200, useNativeDriver: false }).start();
  };

  const filteredProjects = mockProjects.filter(p => {
    const matchSearch = p.name.toLowerCase().includes(searchText.toLowerCase()) ||
      p.location.toLowerCase().includes(searchText.toLowerCase());
    const matchFilter = filter === 'All' || p.image.toLowerCase().includes(filter.toLowerCase()) ||
      p.cobenefits.some(b => b.toLowerCase().includes(filter.toLowerCase()));
    return matchSearch && matchFilter;
  });

  const sortedProjects = [...filteredProjects].sort((a, b) => {
    if (sortBy === 'Price ↑') return a.pricePerTonne - b.pricePerTonne;
    if (sortBy === 'Price ↓') return b.pricePerTonne - a.pricePerTonne;
    if (sortBy === 'Rating') return b.rating - a.rating;
    if (sortBy === 'Vintage') return b.vintage - a.vintage;
    return 0;
  });

  const borderColor = searchFocus.interpolate({
    inputRange: [0, 1],
    outputRange: [theme.colors.border, theme.colors.primaryLight],
  });

  return (
    <View style={styles.container}>
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.content}>
        {/* Header */}
        <FadeIn delay={0}>
          <View style={styles.header}>
            <Text style={styles.title}>Marketplace</Text>
            <Text style={styles.subtitle}>
              {mockProjects.length} verified projects
            </Text>
          </View>
        </FadeIn>

        {/* Search */}
        <FadeIn delay={80}>
          <Animated.View style={[styles.searchBox, { borderColor }]}>
            <Text style={{ fontSize: 16, marginRight: 8 }}>🔍</Text>
            <TextInput
              placeholder="Search projects, locations..."
              placeholderTextColor={theme.colors.textMuted}
              style={styles.searchInput}
              value={searchText}
              onChangeText={setSearchText}
              onFocus={onSearchFocus}
              onBlur={onSearchBlur}
            />
            {searchText.length > 0 && (
              <TouchableOpacity onPress={() => setSearchText('')}>
                <Text style={{ color: theme.colors.textMuted, fontSize: 18 }}>×</Text>
              </TouchableOpacity>
            )}
          </Animated.View>
        </FadeIn>

        {/* Filters */}
        <FadeIn delay={120}>
          <ScrollView horizontal showsHorizontalScrollIndicator={false} style={{ marginBottom: theme.spacing.md }}>
            {FILTERS.map((f, i) => (
              <Chip
                key={f}
                label={f}
                selected={filter === f}
                onPress={() => setFilter(f)}
                icon={['🌍', '🌳', '💨', '🌊', '🔥'][i]}
              />
            ))}
          </ScrollView>
        </FadeIn>

        {/* Sort + count */}
        <FadeIn delay={160}>
          <View style={styles.sortRow}>
            <Text style={styles.resultCount}>
              {sortedProjects.length} projects found
            </Text>
            <TouchableOpacity
              onPress={() => setShowSortMenu(!showSortMenu)}
              style={styles.sortBtn}
            >
              <Text style={{ color: theme.colors.accent, fontSize: 13, fontWeight: '600' }}>
                Sort: {sortBy} ⌄
              </Text>
            </TouchableOpacity>
          </View>

          {showSortMenu && (
            <Card style={{ marginBottom: theme.spacing.md }}>
              {SORTS.map(s => (
                <TouchableOpacity
                  key={s}
                  onPress={() => { setSortBy(s); setShowSortMenu(false); }}
                  style={[styles.sortOption, sortBy === s && { backgroundColor: theme.colors.primary + '30' }]}
                >
                  <Text style={{ color: sortBy === s ? theme.colors.accent : theme.colors.textSecondary, fontWeight: sortBy === s ? '700' : '400' }}>
                    {s}
                  </Text>
                  {sortBy === s && <Text style={{ color: theme.colors.accent }}>✓</Text>}
                </TouchableOpacity>
              ))}
            </Card>
          )}
        </FadeIn>

        {/* Projects */}
        {sortedProjects.map((p, i) => (
          <ProjectCard key={p.id} project={p} navigation={navigation} index={i} />
        ))}

        <View style={{ height: 100 }} />
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: theme.colors.bg },
  content: { padding: theme.spacing.md, paddingTop: 60 },
  header: { marginBottom: theme.spacing.md },
  title: { color: theme.colors.textPrimary, fontSize: 32, fontWeight: '800', fontFamily: theme.font.display },
  subtitle: { color: theme.colors.textSecondary, fontSize: 14, marginTop: 4 },
  searchBox: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: theme.colors.bgCard,
    borderRadius: theme.radius.md,
    borderWidth: 1,
    paddingHorizontal: theme.spacing.md,
    marginBottom: theme.spacing.md,
    height: 50,
  },
  searchInput: {
    flex: 1,
    color: theme.colors.textPrimary,
    fontSize: 15,
  },
  sortRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: theme.spacing.sm,
  },
  resultCount: { color: theme.colors.textMuted, fontSize: 13 },
  sortBtn: {
    backgroundColor: theme.colors.bgSurface,
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: theme.radius.sm,
    borderWidth: 1,
    borderColor: theme.colors.border,
  },
  sortOption: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: 10,
    paddingHorizontal: 8,
    borderRadius: theme.radius.sm,
  },
  projectCard: {
    backgroundColor: theme.colors.bgCard,
    borderRadius: theme.radius.lg,
    padding: theme.spacing.md,
    marginBottom: theme.spacing.md,
    borderWidth: 1,
    borderColor: theme.colors.border,
    ...theme.shadow.sm,
  },
  projectName: {
    color: theme.colors.textPrimary,
    fontSize: 15,
    fontWeight: '700',
    lineHeight: 20,
    marginBottom: 2,
  },
  projectLocation: { color: theme.colors.textMuted, fontSize: 12 },
  projectDescription: { color: theme.colors.textSecondary, fontSize: 13, lineHeight: 18 },
  price: { color: theme.colors.accent, fontSize: 20, fontWeight: '800', fontFamily: theme.font.display },
  cobenefitChip: {
    backgroundColor: theme.colors.primary + '30',
    borderRadius: 6,
    paddingHorizontal: 6,
    paddingVertical: 3,
  },
  cobenefitText: { color: theme.colors.accent, fontSize: 10, fontWeight: '600' },
  registryRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 10,
    paddingTop: 10,
    borderTopWidth: 1,
    borderTopColor: theme.colors.border,
  },
});
