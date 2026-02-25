// src/screens/ProjectDetailScreen.js
import React, { useState, useRef, useEffect } from 'react';
import {
  View, Text, ScrollView, StyleSheet, TouchableOpacity,
  Animated, TextInput, Alert, Modal, Dimensions,
} from 'react-native';
import theme from '../utils/theme';
import { useApp } from '../context/AppContext';
import {
  Button, Badge, ProjectImagePlaceholder, FadeIn, Card, Divider, ProgressBar,
} from '../components/UI';

const { width, height } = Dimensions.get('window');

const SDG_LABELS = {
  '1': '🏘 No Poverty', '2': '🌾 Zero Hunger', '7': '⚡ Clean Energy',
  '8': '💼 Decent Work', '11': '🏙 Sustainable Cities', '13': '🌡 Climate Action',
  '14': '🌊 Life Below Water', '15': '🌳 Life on Land',
};

// ─── Buy Modal ─────────────────────────────────────────────────────────────
function BuyModal({ visible, onClose, project, onConfirm }) {
  const [tonnes, setTonnes] = useState('1');
  const [loading, setLoading] = useState(false);
  const [step, setStep] = useState('input'); // input | confirm | success
  const slideAnim = useRef(new Animated.Value(height)).current;
  const successScale = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    if (visible) {
      setStep('input');
      setTonnes('1');
      Animated.spring(slideAnim, {
        toValue: 0, tension: 80, friction: 12, useNativeDriver: true,
      }).start();
    } else {
      Animated.timing(slideAnim, { toValue: height, duration: 300, useNativeDriver: true }).start();
    }
  }, [visible]);

  const handleConfirm = () => {
    setLoading(true);
    setTimeout(() => {
      onConfirm(parseInt(tonnes) || 1);
      setLoading(false);
      setStep('success');
      Animated.spring(successScale, { toValue: 1, tension: 80, friction: 8, useNativeDriver: true }).start();
    }, 2000);
  };

  const qty = parseInt(tonnes) || 0;
  const total = qty * project.pricePerTonne;
  const fee = total * 0.015;

  return (
    <Modal visible={visible} transparent animationType="none" onRequestClose={onClose}>
      <TouchableOpacity style={styles.modalOverlay} onPress={onClose} activeOpacity={1}>
        <Animated.View
          style={[styles.modalSheet, { transform: [{ translateY: slideAnim }] }]}
          onStartShouldSetResponder={() => true}
        >
          {step === 'success' ? (
            <Animated.View style={{ alignItems: 'center', paddingVertical: 40, transform: [{ scale: successScale }] }}>
              <Text style={{ fontSize: 80, marginBottom: 20 }}>🎉</Text>
              <Text style={styles.successTitle}>Purchase Complete!</Text>
              <Text style={styles.successSub}>
                {qty} tonne{qty !== 1 ? 's' : ''} of {project.name} added to your portfolio.
              </Text>
              <Text style={{ color: theme.colors.textMuted, fontSize: 12, marginTop: 8, fontFamily: theme.font.mono }}>
                Settled on Stellar · {new Date().toLocaleTimeString()}
              </Text>
              <Button title="View Portfolio" onPress={onClose} variant="primary" size="lg" style={{ marginTop: 28 }} />
            </Animated.View>
          ) : (
            <>
              <View style={styles.modalHandle} />
              <Text style={styles.modalTitle}>Buy Credits</Text>
              <Text style={styles.modalProject}>{project.name}</Text>

              <Divider />

              {/* Tonne input */}
              <Text style={styles.inputLabel}>Number of Tonnes</Text>
              <View style={styles.tonneRow}>
                <TouchableOpacity
                  onPress={() => setTonnes(t => String(Math.max(1, (parseInt(t) || 1) - 1)))}
                  style={styles.tonneBtn}
                >
                  <Text style={styles.tonneBtnText}>−</Text>
                </TouchableOpacity>
                <TextInput
                  value={tonnes}
                  onChangeText={setTonnes}
                  keyboardType="numeric"
                  style={styles.tonneInput}
                />
                <TouchableOpacity
                  onPress={() => setTonnes(t => String((parseInt(t) || 0) + 1))}
                  style={styles.tonneBtn}
                >
                  <Text style={styles.tonneBtnText}>+</Text>
                </TouchableOpacity>
              </View>

              {/* Quick presets */}
              <View style={{ flexDirection: 'row', gap: 8, marginBottom: 20 }}>
                {[1, 5, 10, 25].map(n => (
                  <TouchableOpacity
                    key={n}
                    onPress={() => setTonnes(String(n))}
                    style={[styles.presetChip, parseInt(tonnes) === n && { backgroundColor: theme.colors.primary, borderColor: theme.colors.primaryLight }]}
                  >
                    <Text style={{ color: parseInt(tonnes) === n ? '#fff' : theme.colors.textSecondary, fontSize: 13, fontWeight: '600' }}>
                      {n}t
                    </Text>
                  </TouchableOpacity>
                ))}
              </View>

              {/* Breakdown */}
              <Card style={{ marginBottom: 20 }}>
                <View style={styles.breakdownRow}>
                  <Text style={styles.breakdownLabel}>Credits</Text>
                  <Text style={styles.breakdownValue}>{qty}t × ${project.pricePerTonne}</Text>
                </View>
                <View style={styles.breakdownRow}>
                  <Text style={styles.breakdownLabel}>Platform fee (1.5%)</Text>
                  <Text style={styles.breakdownValue}>${fee.toFixed(2)}</Text>
                </View>
                <Divider style={{ marginVertical: 8 }} />
                <View style={styles.breakdownRow}>
                  <Text style={{ color: theme.colors.textPrimary, fontWeight: '700', fontSize: 16 }}>Total</Text>
                  <Text style={{ color: theme.colors.accent, fontWeight: '800', fontSize: 20, fontFamily: theme.font.display }}>
                    ${(total + fee).toFixed(2)}
                  </Text>
                </View>
              </Card>

              <Button
                title={loading ? 'Confirming on Stellar...' : 'Confirm Purchase'}
                onPress={handleConfirm}
                variant="primary"
                size="lg"
                loading={loading}
                disabled={qty < 1}
              />
              <TouchableOpacity onPress={onClose} style={{ alignItems: 'center', marginTop: 14 }}>
                <Text style={{ color: theme.colors.textMuted }}>Cancel</Text>
              </TouchableOpacity>
            </>
          )}
        </Animated.View>
      </TouchableOpacity>
    </Modal>
  );
}

// ─── Main Screen ───────────────────────────────────────────────────────────
export default function ProjectDetailScreen({ route, navigation }) {
  const { project } = route.params;
  const { buyCredits } = useApp();
  const [showBuyModal, setShowBuyModal] = useState(false);
  const scrollY = useRef(new Animated.Value(0)).current;

  const headerOpacity = scrollY.interpolate({
    inputRange: [180, 240],
    outputRange: [0, 1],
    extrapolate: 'clamp',
  });

  const imageScale = scrollY.interpolate({
    inputRange: [-100, 0],
    outputRange: [1.3, 1],
    extrapolate: 'clamp',
  });

  const handleBuy = (tonnes) => {
    buyCredits(project, tonnes);
  };

  const pct = ((project.totalTokenized - project.available) / project.totalTokenized * 100);

  return (
    <View style={styles.container}>
      {/* Sticky top bar */}
      <Animated.View style={[styles.stickyBar, { opacity: headerOpacity }]}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backBtn}>
          <Text style={{ color: theme.colors.textPrimary, fontSize: 22 }}>←</Text>
        </TouchableOpacity>
        <Text style={styles.stickyTitle} numberOfLines={1}>{project.name}</Text>
        <View style={{ width: 40 }} />
      </Animated.View>

      <ScrollView
        showsVerticalScrollIndicator={false}
        onScroll={Animated.event([{ nativeEvent: { contentOffset: { y: scrollY } } }], { useNativeDriver: false })}
        scrollEventThrottle={16}
      >
        {/* Hero image */}
        <Animated.View style={[styles.hero, { transform: [{ scale: imageScale }] }]}>
          <ProjectImagePlaceholder type={project.image} size={width} style={{ borderRadius: 0, height: 240 }} />
          <View style={styles.heroOverlay}>
            <TouchableOpacity onPress={() => navigation.goBack()} style={styles.heroBack}>
              <Text style={{ color: '#fff', fontSize: 20 }}>←</Text>
            </TouchableOpacity>
          </View>
          {/* Floating price badge */}
          <View style={styles.priceBadge}>
            <Text style={styles.priceBadgeText}>${project.pricePerTonne}</Text>
            <Text style={{ color: theme.colors.accent + 'AA', fontSize: 11 }}>/tonne</Text>
          </View>
        </Animated.View>

        <View style={styles.content}>
          {/* Title row */}
          <FadeIn>
            <View style={{ flexDirection: 'row', gap: 6, marginBottom: 10, flexWrap: 'wrap' }}>
              <Badge label={project.methodology} color={theme.colors.accent} />
              <Badge label={`Vintage ${project.vintage}`} color={theme.colors.accentGold} />
              {project.trending && <Badge label="🔥 Trending" color={theme.colors.error} />}
            </View>
            <Text style={styles.projectTitle}>{project.name}</Text>
            <View style={{ flexDirection: 'row', alignItems: 'center', marginTop: 4 }}>
              <Text style={styles.location}>📍 {project.location}</Text>
              <Text style={{ color: theme.colors.textMuted, marginHorizontal: 8 }}>·</Text>
              <Text style={{ color: theme.colors.accentGold, fontSize: 14 }}>⭐ {project.rating}</Text>
              <Text style={{ color: theme.colors.textMuted, fontSize: 12 }}> ({project.reviews} reviews)</Text>
            </View>
          </FadeIn>

          <Divider />

          {/* Description */}
          <FadeIn delay={100}>
            <Text style={styles.sectionTitle}>About This Project</Text>
            <Text style={styles.description}>{project.description}</Text>
          </FadeIn>

          {/* Supply */}
          <FadeIn delay={140}>
            <Card style={{ marginTop: theme.spacing.md }}>
              <Text style={styles.sectionTitle}>Credit Supply</Text>
              <View style={{ flexDirection: 'row', justifyContent: 'space-between', marginBottom: 8 }}>
                <Text style={{ color: theme.colors.textSecondary, fontSize: 13 }}>
                  {project.available.toLocaleString()} available
                </Text>
                <Text style={{ color: theme.colors.textMuted, fontSize: 13 }}>
                  of {project.totalTokenized.toLocaleString()} total
                </Text>
              </View>
              <ProgressBar progress={pct / 100} color={pct > 70 ? theme.colors.warning : theme.colors.primaryLight} />
              <Text style={{ color: theme.colors.textMuted, fontSize: 11, marginTop: 6 }}>
                {pct.toFixed(0)}% of credits have been purchased
              </Text>
            </Card>
          </FadeIn>

          {/* Co-benefits */}
          <FadeIn delay={180}>
            <Text style={[styles.sectionTitle, { marginTop: theme.spacing.lg }]}>Co-Benefits</Text>
            <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 8 }}>
              {project.cobenefits.map(b => (
                <View key={b} style={styles.cobenefit}>
                  <Text style={styles.cobenefitLabel}>{b}</Text>
                </View>
              ))}
            </View>
          </FadeIn>

          {/* SDGs */}
          <FadeIn delay={220}>
            <Text style={[styles.sectionTitle, { marginTop: theme.spacing.lg }]}>UN Sustainable Development Goals</Text>
            <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 8 }}>
              {project.sdgs.map(sdg => (
                <View key={sdg} style={[styles.sdgChip, { backgroundColor: theme.colors.primary + '40' }]}>
                  <Text style={{ color: theme.colors.accent, fontSize: 12, fontWeight: '600' }}>
                    {SDG_LABELS[sdg] || `SDG ${sdg}`}
                  </Text>
                </View>
              ))}
            </View>
          </FadeIn>

          {/* Verification */}
          <FadeIn delay={260}>
            <Card style={{ marginTop: theme.spacing.lg }}>
              <Text style={[styles.sectionTitle, { marginBottom: 12 }]}>Verification & Registry</Text>
              <View style={styles.verifyRow}>
                <Text style={styles.verifyLabel}>Registry</Text>
                <Text style={styles.verifyValue}>{project.registry}</Text>
              </View>
              <View style={styles.verifyRow}>
                <Text style={styles.verifyLabel}>Verifier</Text>
                <Text style={styles.verifyValue}>{project.verifier}</Text>
              </View>
              <View style={styles.verifyRow}>
                <Text style={styles.verifyLabel}>Methodology</Text>
                <Text style={styles.verifyValue}>{project.methodology}</Text>
              </View>
              <View style={styles.verifyRow}>
                <Text style={styles.verifyLabel}>Token Standard</Text>
                <Text style={[styles.verifyValue, { fontFamily: theme.font.mono }]}>Soroban / Stellar</Text>
              </View>
              <View style={{ flexDirection: 'row', alignItems: 'center', marginTop: 10, backgroundColor: theme.colors.success + '20', padding: 10, borderRadius: 8 }}>
                <Text style={{ fontSize: 16, marginRight: 8 }}>✅</Text>
                <Text style={{ color: theme.colors.success, fontSize: 12, fontWeight: '600' }}>
                  Independently verified. No double-counting possible.
                </Text>
              </View>
            </Card>
          </FadeIn>

          <View style={{ height: 120 }} />
        </View>
      </ScrollView>

      {/* Buy CTA */}
      <View style={styles.buyBar}>
        <View>
          <Text style={{ color: theme.colors.textSecondary, fontSize: 12 }}>From</Text>
          <Text style={{ color: theme.colors.accent, fontSize: 24, fontWeight: '800', fontFamily: theme.font.display }}>
            ${project.pricePerTonne}
            <Text style={{ fontSize: 13, fontWeight: '500', color: theme.colors.textSecondary }}>/t</Text>
          </Text>
        </View>
        <Button
          title="Buy Credits"
          onPress={() => setShowBuyModal(true)}
          variant="gold"
          size="lg"
          style={{ flex: 1, marginLeft: 16 }}
        />
      </View>

      <BuyModal
        visible={showBuyModal}
        onClose={() => setShowBuyModal(false)}
        project={project}
        onConfirm={handleBuy}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: theme.colors.bg },
  stickyBar: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    height: 90,
    backgroundColor: theme.colors.bg + 'F5',
    zIndex: 100,
    flexDirection: 'row',
    alignItems: 'flex-end',
    paddingBottom: 12,
    paddingHorizontal: theme.spacing.md,
    borderBottomWidth: 1,
    borderBottomColor: theme.colors.border,
  },
  backBtn: { width: 40 },
  stickyTitle: { flex: 1, color: theme.colors.textPrimary, fontSize: 16, fontWeight: '700', textAlign: 'center' },
  hero: { position: 'relative', height: 240 },
  heroOverlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: 'rgba(0,0,0,0.3)',
    padding: theme.spacing.md,
    paddingTop: 50,
  },
  heroBack: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: 'rgba(0,0,0,0.4)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  priceBadge: {
    position: 'absolute',
    bottom: 16,
    right: 16,
    backgroundColor: theme.colors.bg + 'E0',
    borderRadius: 12,
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderWidth: 1,
    borderColor: theme.colors.accent + '60',
    alignItems: 'center',
  },
  priceBadgeText: {
    color: theme.colors.accent,
    fontSize: 22,
    fontWeight: '800',
    fontFamily: theme.font.display,
  },
  content: { padding: theme.spacing.md },
  projectTitle: { color: theme.colors.textPrimary, fontSize: 24, fontWeight: '800', fontFamily: theme.font.display, lineHeight: 30 },
  location: { color: theme.colors.textMuted, fontSize: 14 },
  sectionTitle: { color: theme.colors.textPrimary, fontSize: 16, fontWeight: '700', marginBottom: 8, fontFamily: theme.font.display },
  description: { color: theme.colors.textSecondary, fontSize: 15, lineHeight: 24 },
  cobenefit: {
    backgroundColor: theme.colors.primary + '40',
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderWidth: 1,
    borderColor: theme.colors.primaryLight + '40',
  },
  cobenefitLabel: { color: theme.colors.accent, fontSize: 13, fontWeight: '600' },
  sdgChip: { borderRadius: 8, paddingHorizontal: 12, paddingVertical: 6, borderWidth: 1, borderColor: theme.colors.primary + '60' },
  verifyRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: 8,
    borderBottomWidth: 1,
    borderBottomColor: theme.colors.border,
  },
  verifyLabel: { color: theme.colors.textMuted, fontSize: 13 },
  verifyValue: { color: theme.colors.textPrimary, fontSize: 13, fontWeight: '600' },
  buyBar: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: theme.colors.bg,
    borderTopWidth: 1,
    borderTopColor: theme.colors.border,
    padding: theme.spacing.md,
    flexDirection: 'row',
    alignItems: 'center',
    paddingBottom: 32,
  },
  // Modal styles
  modalOverlay: { flex: 1, backgroundColor: 'rgba(0,0,0,0.7)', justifyContent: 'flex-end' },
  modalSheet: {
    backgroundColor: theme.colors.bgCard,
    borderTopLeftRadius: 28,
    borderTopRightRadius: 28,
    padding: theme.spacing.lg,
    paddingBottom: 48,
    borderWidth: 1,
    borderColor: theme.colors.border,
  },
  modalHandle: { width: 40, height: 4, backgroundColor: theme.colors.border, borderRadius: 2, alignSelf: 'center', marginBottom: 20 },
  modalTitle: { color: theme.colors.textPrimary, fontSize: 22, fontWeight: '800', fontFamily: theme.font.display, marginBottom: 4 },
  modalProject: { color: theme.colors.textSecondary, fontSize: 14 },
  inputLabel: { color: theme.colors.textSecondary, fontSize: 13, fontWeight: '600', marginBottom: 8 },
  tonneRow: { flexDirection: 'row', alignItems: 'center', marginBottom: 16, gap: 16 },
  tonneBtn: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: theme.colors.bgSurface,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: theme.colors.border,
  },
  tonneBtnText: { color: theme.colors.textPrimary, fontSize: 22, fontWeight: '300' },
  tonneInput: {
    flex: 1,
    backgroundColor: theme.colors.bgSurface,
    borderRadius: theme.radius.md,
    borderWidth: 1,
    borderColor: theme.colors.primaryLight,
    color: theme.colors.textPrimary,
    fontSize: 28,
    fontWeight: '800',
    textAlign: 'center',
    paddingVertical: 12,
  },
  presetChip: {
    flex: 1,
    backgroundColor: theme.colors.bgSurface,
    borderRadius: 8,
    paddingVertical: 8,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: theme.colors.border,
  },
  breakdownRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 4 },
  breakdownLabel: { color: theme.colors.textSecondary, fontSize: 14 },
  breakdownValue: { color: theme.colors.textPrimary, fontSize: 14, fontWeight: '600' },
  successTitle: { color: theme.colors.textPrimary, fontSize: 26, fontWeight: '800', fontFamily: theme.font.display, marginBottom: 12 },
  successSub: { color: theme.colors.textSecondary, fontSize: 15, textAlign: 'center', lineHeight: 22 },
});
