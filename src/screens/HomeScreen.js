// src/screens/HomeScreen.js
import React, { useRef, useEffect, useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  Animated,
  TouchableOpacity,
  Dimensions,
  RefreshControl,
} from 'react-native';
import theme from '../utils/theme';
import { useApp } from '../context/AppContext';
import { mockProjects, mockChartData } from '../utils/mockData';
import {
  FadeIn,
  Card,
  Badge,
  StatRow,
  SectionHeader,
  ProjectImagePlaceholder,
  PulsingDot,
  ProgressBar,
  Button,
} from '../components/UI';

const { width } = Dimensions.get('window');

// ─── Carbon Meter ──────────────────────────────────────────────────────────
function CarbonMeter({ offset, footprint }) {
  const percentage = Math.min((offset / footprint) * 100, 100);
  const isNeutral = offset >= footprint;

  return (
    <Card glow={isNeutral} style={{ marginBottom: theme.spacing.md }}>
      <View style={{ flexDirection: 'row', alignItems: 'center', marginBottom: 12 }}>
        <PulsingDot color={isNeutral ? theme.colors.success : theme.colors.warning} />
        <Text style={{ color: theme.colors.textSecondary, fontSize: 12, fontWeight: '600', marginLeft: 8, letterSpacing: 0.8, textTransform: 'uppercase' }}>
          {isNeutral ? 'Carbon Neutral ✓' : 'Carbon Progress'}
        </Text>
      </View>
      <Text style={{ color: theme.colors.textPrimary, fontSize: 28, fontWeight: '800', fontFamily: theme.font.display, marginBottom: 4 }}>
        {offset}
        <Text style={{ fontSize: 16, fontWeight: '500', color: theme.colors.textSecondary }}> / {footprint} tonnes</Text>
      </Text>
      <Text style={{ color: theme.colors.textMuted, fontSize: 12, marginBottom: 12 }}>
        Your estimated annual CO₂ footprint
      </Text>
      <ProgressBar
        progress={percentage / 100}
        color={isNeutral ? theme.colors.success : theme.colors.primaryLight}
      />
      <Text style={{ color: theme.colors.textSecondary, fontSize: 12, marginTop: 8, textAlign: 'right' }}>
        {percentage.toFixed(0)}% offset
      </Text>
    </Card>
  );
}

// ─── Wallet Hero ───────────────────────────────────────────────────────────
function WalletHero({ user }) {
  const shimmer = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.loop(
      Animated.timing(shimmer, { toValue: 1, duration: 3000, useNativeDriver: true })
    ).start();
  }, []);

  const shimmerTranslate = shimmer.interpolate({
    inputRange: [0, 1],
    outputRange: [-width, width],
  });

  return (
    <FadeIn delay={100} style={{ marginBottom: theme.spacing.md }}>
      <View style={styles.walletCard}>
        {/* Shimmer effect */}
        <Animated.View style={[styles.shimmer, { transform: [{ translateX: shimmerTranslate }] }]} />

        <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-start' }}>
          <View>
            <Text style={styles.walletLabel}>Wallet Balance</Text>
            <Text style={styles.walletBalance}>${user.balance.toLocaleString('en-US', { minimumFractionDigits: 2 })}</Text>
            <Text style={styles.walletAddress}>
              {user.walletAddress}
            </Text>
          </View>
          <View style={styles.tierBadge}>
            <Text style={styles.tierText}>{user.tier}</Text>
          </View>
        </View>

        <View style={styles.walletDivider} />

        <View style={{ flexDirection: 'row', justifyContent: 'space-around' }}>
          <StatRow label="Held" value={user.creditsHeld} sub="tonnes" color={theme.colors.accent} />
          <View style={{ width: 1, backgroundColor: theme.colors.border }} />
          <StatRow label="Retired" value={user.creditsRetired} sub="tonnes" color={theme.colors.success} />
          <View style={{ width: 1, backgroundColor: theme.colors.border }} />
          <StatRow label="Total Offset" value={user.totalOffsetTonnes} sub="tCO₂e" color={theme.colors.accentGold} />
        </View>
      </View>
    </FadeIn>
  );
}

// ─── Quick Actions ─────────────────────────────────────────────────────────
function QuickActions({ navigation }) {
  const actions = [
    { label: 'Buy Credits', emoji: '🛒', screen: 'Marketplace', color: theme.colors.primaryLight },
    { label: 'Retire', emoji: '🔥', screen: 'Portfolio', color: theme.colors.accentGold },
    { label: 'My Portfolio', emoji: '📊', screen: 'Portfolio', color: theme.colors.accent },
    { label: 'Certificates', emoji: '🏆', screen: 'Certificates', color: '#7EC8A4' },
  ];

  return (
    <FadeIn delay={200} style={{ marginBottom: theme.spacing.lg }}>
      <SectionHeader title="Quick Actions" />
      <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
        {actions.map((a, i) => (
          <FadeIn key={a.label} delay={250 + i * 60}>
            <TouchableOpacity
              onPress={() => navigation.navigate(a.screen)}
              style={[styles.quickAction, { borderColor: a.color + '40' }]}
            >
              <View style={[styles.quickActionIcon, { backgroundColor: a.color + '20' }]}>
                <Text style={{ fontSize: 22 }}>{a.emoji}</Text>
              </View>
              <Text style={[styles.quickActionLabel, { color: a.color }]}>{a.label}</Text>
            </TouchableOpacity>
          </FadeIn>
        ))}
      </View>
    </FadeIn>
  );
}

// ─── Bar Chart (custom, no lib) ────────────────────────────────────────────
function OffsetChart({ data }) {
  const maxVal = Math.max(...data.map(d => d.tonnes));
  return (
    <Card style={{ marginBottom: theme.spacing.lg }}>
      <Text style={{ color: theme.colors.textSecondary, fontSize: 12, fontWeight: '600', letterSpacing: 0.8, textTransform: 'uppercase', marginBottom: 16 }}>
        Monthly Offset Activity
      </Text>
      <View style={{ flexDirection: 'row', alignItems: 'flex-end', height: 80, justifyContent: 'space-around' }}>
        {data.map((d, i) => {
          const barH = useRef(new Animated.Value(0)).current;
          useEffect(() => {
            Animated.spring(barH, {
              toValue: (d.tonnes / maxVal) * 80,
              delay: i * 80,
              tension: 80,
              friction: 10,
              useNativeDriver: false,
            }).start();
          }, []);
          return (
            <View key={d.month} style={{ alignItems: 'center' }}>
              <Animated.View style={{
                width: 28,
                height: barH,
                backgroundColor: theme.colors.primaryLight,
                borderRadius: 6,
                marginBottom: 6,
                borderWidth: 1,
                borderColor: theme.colors.accent + '40',
              }} />
              <Text style={{ color: theme.colors.textMuted, fontSize: 10 }}>{d.month}</Text>
            </View>
          );
        })}
      </View>
    </Card>
  );
}

// ─── Trending Project Card ─────────────────────────────────────────────────
function TrendingCard({ project, navigation }) {
  const scale = useRef(new Animated.Value(1)).current;
  return (
    <TouchableOpacity
      onPress={() => navigation.navigate('ProjectDetail', { project })}
      onPressIn={() => Animated.spring(scale, { toValue: 0.97, useNativeDriver: true }).start()}
      onPressOut={() => Animated.spring(scale, { toValue: 1, useNativeDriver: true }).start()}
      activeOpacity={1}
    >
      <Animated.View style={[styles.trendingCard, { transform: [{ scale }] }]}>
        <ProjectImagePlaceholder type={project.image} size={72} />
        <View style={{ flex: 1, marginLeft: 12 }}>
          <View style={{ flexDirection: 'row', alignItems: 'center', marginBottom: 4 }}>
            <Badge label={project.methodology} color={theme.colors.accent} />
            {project.trending && (
              <View style={{ marginLeft: 6 }}>
                <Badge label="🔥 Hot" color={theme.colors.accentGold} />
              </View>
            )}
          </View>
          <Text style={styles.trendingName}>{project.name}</Text>
          <Text style={styles.trendingLocation}>📍 {project.location}</Text>
          <View style={{ flexDirection: 'row', alignItems: 'center', marginTop: 6 }}>
            <Text style={styles.trendingPrice}>${project.pricePerTonne}</Text>
            <Text style={styles.trendingUnit}> / tonne</Text>
          </View>
        </View>
        <Text style={{ color: theme.colors.textMuted, fontSize: 18 }}>›</Text>
      </Animated.View>
    </TouchableOpacity>
  );
}

// ─── Main Screen ───────────────────────────────────────────────────────────
export default function HomeScreen({ navigation }) {
  const { user, unreadCount } = useApp();
  const [refreshing, setRefreshing] = useState(false);
  const scrollY = useRef(new Animated.Value(0)).current;

  const headerOpacity = scrollY.interpolate({
    inputRange: [0, 80],
    outputRange: [0, 1],
    extrapolate: 'clamp',
  });

  const trending = mockProjects.filter(p => p.trending);

  const onRefresh = () => {
    setRefreshing(true);
    setTimeout(() => setRefreshing(false), 1500);
  };

  return (
    <View style={styles.container}>
      {/* Sticky header background */}
      <Animated.View style={[styles.stickyHeader, { opacity: headerOpacity }]}>
        <Text style={styles.stickyTitle}>GreenMark</Text>
      </Animated.View>

      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
        onScroll={Animated.event([{ nativeEvent: { contentOffset: { y: scrollY } } }], { useNativeDriver: false })}
        scrollEventThrottle={16}
        refreshControl={<RefreshControl refreshing={refreshing} onRefresh={onRefresh} tintColor={theme.colors.accent} />}
      >
        {/* Header */}
        <FadeIn delay={0}>
          <View style={styles.header}>
            <View>
              <Text style={styles.greeting}>Good morning,</Text>
              <Text style={styles.name}>{user.name.split(' ')[0]} 🌿</Text>
            </View>
            <TouchableOpacity
              onPress={() => navigation.navigate('Notifications')}
              style={styles.notifBtn}
            >
              <Text style={{ fontSize: 22 }}>🔔</Text>
              {unreadCount > 0 && (
                <View style={styles.badge}>
                  <Text style={styles.badgeText}>{unreadCount}</Text>
                </View>
              )}
            </TouchableOpacity>
          </View>
        </FadeIn>

        <WalletHero user={user} />

        <FadeIn delay={150}>
          <CarbonMeter offset={user.totalOffsetTonnes} footprint={user.carbonFootprint * 5} />
        </FadeIn>

        <QuickActions navigation={navigation} />

        <FadeIn delay={300}>
          <OffsetChart data={mockChartData.monthly} />
        </FadeIn>

        <FadeIn delay={400}>
          <SectionHeader
            title="Trending Projects"
            action="View All"
            onAction={() => navigation.navigate('Marketplace')}
          />
          {trending.map((p, i) => (
            <FadeIn key={p.id} delay={420 + i * 80}>
              <TrendingCard project={p} navigation={navigation} />
            </FadeIn>
          ))}
        </FadeIn>

        {/* Impact stats bottom */}
        <FadeIn delay={500} style={{ marginTop: theme.spacing.md }}>
          <Card style={{ backgroundColor: theme.colors.primary + '30', borderColor: theme.colors.primaryLight + '40' }}>
            <Text style={{ color: theme.colors.accent, fontSize: 12, fontWeight: '700', letterSpacing: 1, textTransform: 'uppercase', marginBottom: 12 }}>
              Your Lifetime Impact
            </Text>
            <View style={{ flexDirection: 'row', justifyContent: 'space-around' }}>
              <View style={{ alignItems: 'center' }}>
                <Text style={{ fontSize: 28, marginBottom: 4 }}>🌳</Text>
                <Text style={{ color: theme.colors.textPrimary, fontSize: 18, fontWeight: '800' }}>212</Text>
                <Text style={{ color: theme.colors.textSecondary, fontSize: 11 }}>Trees saved</Text>
              </View>
              <View style={{ alignItems: 'center' }}>
                <Text style={{ fontSize: 28, marginBottom: 4 }}>💧</Text>
                <Text style={{ color: theme.colors.textPrimary, fontSize: 18, fontWeight: '800' }}>84K</Text>
                <Text style={{ color: theme.colors.textSecondary, fontSize: 11 }}>Litres water</Text>
              </View>
              <View style={{ alignItems: 'center' }}>
                <Text style={{ fontSize: 28, marginBottom: 4 }}>👨‍👩‍👧‍👦</Text>
                <Text style={{ color: theme.colors.textPrimary, fontSize: 18, fontWeight: '800' }}>18</Text>
                <Text style={{ color: theme.colors.textSecondary, fontSize: 11 }}>People helped</Text>
              </View>
            </View>
          </Card>
        </FadeIn>

        <View style={{ height: 100 }} />
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: theme.colors.bg,
  },
  stickyHeader: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    height: 90,
    backgroundColor: theme.colors.bg + 'F0',
    zIndex: 100,
    justifyContent: 'flex-end',
    paddingBottom: 12,
    paddingHorizontal: theme.spacing.md,
    borderBottomWidth: 1,
    borderBottomColor: theme.colors.border,
  },
  stickyTitle: {
    color: theme.colors.textPrimary,
    fontSize: 18,
    fontWeight: '800',
    fontFamily: theme.font.display,
  },
  scroll: { flex: 1 },
  content: {
    paddingHorizontal: theme.spacing.md,
    paddingTop: 60,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: theme.spacing.lg,
  },
  greeting: {
    color: theme.colors.textSecondary,
    fontSize: 14,
    fontWeight: '500',
  },
  name: {
    color: theme.colors.textPrimary,
    fontSize: 26,
    fontWeight: '800',
    fontFamily: theme.font.display,
  },
  notifBtn: {
    position: 'relative',
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: theme.colors.bgSurface,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: theme.colors.border,
  },
  badge: {
    position: 'absolute',
    top: 2,
    right: 2,
    width: 16,
    height: 16,
    borderRadius: 8,
    backgroundColor: theme.colors.error,
    alignItems: 'center',
    justifyContent: 'center',
  },
  badgeText: {
    color: '#fff',
    fontSize: 9,
    fontWeight: '800',
  },
  walletCard: {
    borderRadius: theme.radius.xl,
    backgroundColor: theme.colors.primary,
    padding: theme.spacing.lg,
    marginBottom: theme.spacing.md,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: theme.colors.primaryLight + '60',
    ...theme.shadow.lg,
  },
  shimmer: {
    position: 'absolute',
    top: 0,
    bottom: 0,
    width: 80,
    backgroundColor: 'rgba(255,255,255,0.05)',
    transform: [{ skewX: '-20deg' }],
  },
  walletLabel: {
    color: theme.colors.accent + 'AA',
    fontSize: 12,
    fontWeight: '600',
    letterSpacing: 0.8,
    textTransform: 'uppercase',
    marginBottom: 6,
  },
  walletBalance: {
    color: theme.colors.white,
    fontSize: 36,
    fontWeight: '800',
    fontFamily: theme.font.display,
    letterSpacing: -0.5,
  },
  walletAddress: {
    color: theme.colors.accent + '80',
    fontSize: 11,
    fontFamily: theme.font.mono,
    marginTop: 4,
  },
  tierBadge: {
    backgroundColor: theme.colors.accentGold + '30',
    borderRadius: theme.radius.sm,
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderWidth: 1,
    borderColor: theme.colors.accentGold + '60',
  },
  tierText: {
    color: theme.colors.accentGold,
    fontSize: 12,
    fontWeight: '700',
    letterSpacing: 0.5,
  },
  walletDivider: {
    height: 1,
    backgroundColor: 'rgba(255,255,255,0.1)',
    marginVertical: theme.spacing.md,
  },
  quickAction: {
    alignItems: 'center',
    backgroundColor: theme.colors.bgCard,
    borderRadius: theme.radius.md,
    padding: 12,
    width: (width - 56) / 4,
    borderWidth: 1,
  },
  quickActionIcon: {
    width: 44,
    height: 44,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 6,
  },
  quickActionLabel: {
    fontSize: 10,
    fontWeight: '700',
    textAlign: 'center',
    letterSpacing: 0.3,
  },
  trendingCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: theme.colors.bgCard,
    borderRadius: theme.radius.lg,
    padding: theme.spacing.md,
    marginBottom: theme.spacing.sm,
    borderWidth: 1,
    borderColor: theme.colors.border,
  },
  trendingName: {
    color: theme.colors.textPrimary,
    fontSize: 14,
    fontWeight: '700',
    marginBottom: 2,
  },
  trendingLocation: {
    color: theme.colors.textMuted,
    fontSize: 12,
  },
  trendingPrice: {
    color: theme.colors.accent,
    fontSize: 16,
    fontWeight: '800',
    fontFamily: theme.font.display,
  },
  trendingUnit: {
    color: theme.colors.textMuted,
    fontSize: 12,
  },
});
