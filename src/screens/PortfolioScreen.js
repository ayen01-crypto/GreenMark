// src/screens/PortfolioScreen.js
import React, { useState, useRef, useEffect } from 'react';
import {
  View, Text, ScrollView, StyleSheet, TouchableOpacity,
  Animated, Modal, TextInput, Dimensions,
} from 'react-native';
import theme from '../utils/theme';
import { useApp } from '../context/AppContext';
import {
  FadeIn, Card, Badge, ProjectImagePlaceholder, Button, Divider,
  SectionHeader, EmptyState, StatRow,
} from '../components/UI';

const { height } = Dimensions.get('window');

// ─── Retire Modal ──────────────────────────────────────────────────────────
function RetireModal({ visible, holding, onClose, onConfirm }) {
  const [reason, setReason] = useState('');
  const [beneficiary, setBeneficiary] = useState('');
  const [step, setStep] = useState('form'); // form | processing | success
  const slideAnim = useRef(new Animated.Value(height)).current;
  const burnAnim = useRef(new Animated.Value(0)).current;
  const successScale = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    if (visible) {
      setStep('form');
      setReason('');
      setBeneficiary('');
      Animated.spring(slideAnim, { toValue: 0, tension: 80, friction: 12, useNativeDriver: true }).start();
    } else {
      Animated.timing(slideAnim, { toValue: height, duration: 300, useNativeDriver: true }).start();
    }
  }, [visible]);

  const handleRetire = () => {
    setStep('processing');
    // Animate burn
    Animated.timing(burnAnim, { toValue: 1, duration: 1500, useNativeDriver: true }).start(() => {
      const cert = onConfirm(holding.id, reason, beneficiary);
      setStep('success');
      Animated.spring(successScale, { toValue: 1, tension: 80, friction: 8, useNativeDriver: true }).start();
    });
  };

  if (!holding) return null;

  return (
    <Modal visible={visible} transparent animationType="none" onRequestClose={onClose}>
      <TouchableOpacity style={styles.overlay} activeOpacity={1} onPress={onClose}>
        <Animated.View
          style={[styles.sheet, { transform: [{ translateY: slideAnim }] }]}
          onStartShouldSetResponder={() => true}
        >
          <View style={styles.handle} />

          {step === 'form' && (
            <>
              <Text style={styles.sheetTitle}>Retire Credits</Text>
              <Text style={styles.sheetSub}>This action is permanent and cannot be undone.</Text>

              <Card style={{ marginVertical: 16 }}>
                <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                  <ProjectImagePlaceholder type={holding.projectId?.replace('proj_', '') || 'forest'} size={56} />
                  <View style={{ marginLeft: 12 }}>
                    <Text style={{ color: theme.colors.textPrimary, fontWeight: '700', fontSize: 15 }}>{holding.projectName}</Text>
                    <Text style={{ color: theme.colors.accent, fontSize: 24, fontWeight: '800', marginTop: 2 }}>
                      {holding.tonnes} tCO₂e
                    </Text>
                    <Text style={{ color: theme.colors.textMuted, fontSize: 12, fontFamily: theme.font.mono }}>{holding.tokenId}</Text>
                  </View>
                </View>
              </Card>

              <Text style={styles.inputLabel}>Reason for Retirement</Text>
              <TextInput
                value={reason}
                onChangeText={setReason}
                placeholder="e.g. Annual carbon neutral commitment 2025"
                placeholderTextColor={theme.colors.textMuted}
                style={styles.textInput}
                multiline
              />

              <Text style={styles.inputLabel}>Beneficiary Name (optional)</Text>
              <TextInput
                value={beneficiary}
                onChangeText={setBeneficiary}
                placeholder="Your name or company name"
                placeholderTextColor={theme.colors.textMuted}
                style={styles.textInput}
              />

              <View style={{ backgroundColor: '#2A1A0A', borderRadius: 10, padding: 12, marginBottom: 20, borderWidth: 1, borderColor: theme.colors.warning + '40' }}>
                <Text style={{ color: theme.colors.warning, fontSize: 12, fontWeight: '600' }}>
                  ⚠️ Retirement is permanent. The token will be burned on-chain and a certificate NFT will be issued.
                </Text>
              </View>

              <Button title="Retire & Burn 🔥" onPress={handleRetire} variant="gold" size="lg" />
              <TouchableOpacity onPress={onClose} style={{ alignItems: 'center', marginTop: 14 }}>
                <Text style={{ color: theme.colors.textMuted }}>Cancel</Text>
              </TouchableOpacity>
            </>
          )}

          {step === 'processing' && (
            <View style={{ alignItems: 'center', paddingVertical: 40 }}>
              <Animated.Text style={{
                fontSize: 80,
                opacity: burnAnim,
                transform: [{ scale: burnAnim.interpolate({ inputRange: [0, 0.5, 1], outputRange: [0.5, 1.3, 1] }) }],
              }}>
                🔥
              </Animated.Text>
              <Text style={{ color: theme.colors.textPrimary, fontSize: 20, fontWeight: '700', marginTop: 24 }}>
                Burning Token...
              </Text>
              <Text style={{ color: theme.colors.textSecondary, fontSize: 14, marginTop: 8 }}>
                Recording retirement on Stellar blockchain
              </Text>
              <Text style={{ color: theme.colors.textMuted, fontSize: 12, fontFamily: theme.font.mono, marginTop: 20 }}>
                Executing Soroban contract...
              </Text>
            </View>
          )}

          {step === 'success' && (
            <Animated.View style={{ alignItems: 'center', paddingVertical: 32, transform: [{ scale: successScale }] }}>
              <Text style={{ fontSize: 80, marginBottom: 16 }}>🏆</Text>
              <Text style={styles.successTitle}>Certificate Issued!</Text>
              <Text style={styles.successSub}>
                {holding.tonnes} tonnes permanently retired. Your NFT certificate has been minted.
              </Text>
              <View style={{ marginTop: 20, backgroundColor: theme.colors.primary + '30', borderRadius: 12, padding: 16, width: '100%', borderWidth: 1, borderColor: theme.colors.primaryLight + '40' }}>
                <Text style={{ color: theme.colors.textMuted, fontSize: 11, marginBottom: 4 }}>Certificate ID</Text>
                <Text style={{ color: theme.colors.accent, fontSize: 13, fontFamily: theme.font.mono }}>
                  CERT-0x{Math.random().toString(16).slice(2, 10)}...
                </Text>
              </View>
              <Button title="View Certificate" onPress={onClose} variant="primary" size="lg" style={{ marginTop: 24 }} />
            </Animated.View>
          )}
        </Animated.View>
      </TouchableOpacity>
    </Modal>
  );
}

// ─── Holding Card ──────────────────────────────────────────────────────────
function HoldingCard({ holding, onRetire, index }) {
  const gain = ((holding.currentPrice - holding.purchasePrice) / holding.purchasePrice * 100).toFixed(1);
  const gainPositive = parseFloat(gain) >= 0;

  return (
    <FadeIn delay={index * 80}>
      <Card style={{ marginBottom: theme.spacing.md }}>
        <View style={{ flexDirection: 'row', alignItems: 'flex-start' }}>
          <ProjectImagePlaceholder
            type={['forest', 'wind', 'methane', 'mangrove'][index % 4]}
            size={64}
          />
          <View style={{ flex: 1, marginLeft: 12 }}>
            <Text style={{ color: theme.colors.textPrimary, fontSize: 14, fontWeight: '700', lineHeight: 18 }}>
              {holding.projectName}
            </Text>
            <Text style={{ color: theme.colors.textMuted, fontSize: 11, fontFamily: theme.font.mono, marginTop: 2 }}>
              {holding.tokenId}
            </Text>
            <View style={{ flexDirection: 'row', alignItems: 'center', marginTop: 8 }}>
              <Text style={{ color: theme.colors.accent, fontSize: 22, fontWeight: '800', fontFamily: theme.font.display }}>
                {holding.tonnes}t
              </Text>
              <Text style={{ color: theme.colors.textMuted, fontSize: 12, marginLeft: 4 }}>CO₂e</Text>
            </View>
          </View>

          <View style={{ alignItems: 'flex-end' }}>
            <Text style={{ color: theme.colors.textPrimary, fontSize: 15, fontWeight: '700' }}>
              ${(holding.currentPrice * holding.tonnes).toFixed(2)}
            </Text>
            <Text style={{ color: gainPositive ? theme.colors.success : theme.colors.error, fontSize: 12, fontWeight: '600', marginTop: 2 }}>
              {gainPositive ? '↑' : '↓'} {Math.abs(gain)}%
            </Text>
            <Text style={{ color: theme.colors.textMuted, fontSize: 10, marginTop: 2 }}>
              ${holding.purchasePrice} → ${holding.currentPrice}
            </Text>
          </View>
        </View>

        <Divider />

        <View style={{ flexDirection: 'row', gap: 8 }}>
          <Button
            title="🔥 Retire"
            onPress={() => onRetire(holding)}
            variant="gold"
            size="sm"
            style={{ flex: 1 }}
          />
          <Button
            title="📈 Trade"
            onPress={() => {}}
            variant="secondary"
            size="sm"
            style={{ flex: 1 }}
          />
        </View>

        <Text style={{ color: theme.colors.textMuted, fontSize: 11, marginTop: 8, textAlign: 'center' }}>
          Purchased {holding.purchaseDate} · {holding.tonnes} tCO₂e
        </Text>
      </Card>
    </FadeIn>
  );
}

// ─── Retired Certificate Card ──────────────────────────────────────────────
function CertCard({ cert, index }) {
  return (
    <FadeIn delay={index * 70}>
      <View style={styles.certCard}>
        <View style={{ flexDirection: 'row', alignItems: 'center' }}>
          <Text style={{ fontSize: 32, marginRight: 12 }}>🏆</Text>
          <View style={{ flex: 1 }}>
            <Text style={{ color: theme.colors.textPrimary, fontSize: 13, fontWeight: '700' }}>{cert.projectName}</Text>
            <Text style={{ color: theme.colors.success, fontSize: 18, fontWeight: '800', fontFamily: theme.font.display }}>
              {cert.tonnes} tCO₂e retired
            </Text>
            <Text style={{ color: theme.colors.textMuted, fontSize: 11, marginTop: 2 }}>{cert.reason}</Text>
          </View>
        </View>
        <View style={styles.certFooter}>
          <Text style={{ color: theme.colors.textMuted, fontSize: 11, fontFamily: theme.font.mono }}>
            {cert.certificateId}
          </Text>
          <Text style={{ color: theme.colors.textMuted, fontSize: 11 }}>{cert.retiredDate}</Text>
        </View>
      </View>
    </FadeIn>
  );
}

// ─── Main Screen ───────────────────────────────────────────────────────────
export default function PortfolioScreen({ navigation }) {
  const { user, portfolio, retired, retireCredits } = useApp();
  const [activeTab, setActiveTab] = useState('held'); // held | retired
  const [selectedHolding, setSelectedHolding] = useState(null);
  const [showRetireModal, setShowRetireModal] = useState(false);
  const tabAnim = useRef(new Animated.Value(0)).current;

  const totalHeldValue = portfolio.reduce((acc, h) => acc + h.currentPrice * h.tonnes, 0);
  const totalHeldTonnes = portfolio.reduce((acc, h) => acc + h.tonnes, 0);
  const totalRetiredTonnes = retired.reduce((acc, r) => acc + r.tonnes, 0);

  const switchTab = (tab) => {
    Animated.spring(tabAnim, {
      toValue: tab === 'held' ? 0 : 1,
      tension: 200,
      friction: 20,
      useNativeDriver: false,
    }).start();
    setActiveTab(tab);
  };

  const handleRetire = (holding) => {
    setSelectedHolding(holding);
    setShowRetireModal(true);
  };

  const handleRetireConfirm = (holdingId, reason, beneficiary) => {
    return retireCredits(holdingId, reason, beneficiary);
  };

  return (
    <View style={styles.container}>
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.content}>
        {/* Header */}
        <FadeIn>
          <Text style={styles.title}>Portfolio</Text>
        </FadeIn>

        {/* Summary cards */}
        <FadeIn delay={80}>
          <View style={{ flexDirection: 'row', gap: theme.spacing.sm, marginBottom: theme.spacing.md }}>
            <Card style={{ flex: 1 }}>
              <Text style={{ color: theme.colors.textMuted, fontSize: 11, fontWeight: '600', marginBottom: 6 }}>
                PORTFOLIO VALUE
              </Text>
              <Text style={{ color: theme.colors.textPrimary, fontSize: 22, fontWeight: '800', fontFamily: theme.font.display }}>
                ${totalHeldValue.toFixed(2)}
              </Text>
              <Text style={{ color: theme.colors.success, fontSize: 12, marginTop: 2 }}>
                ↑ 8.2% this month
              </Text>
            </Card>
            <Card style={{ flex: 1 }}>
              <Text style={{ color: theme.colors.textMuted, fontSize: 11, fontWeight: '600', marginBottom: 6 }}>
                TOTAL OFFSET
              </Text>
              <Text style={{ color: theme.colors.accent, fontSize: 22, fontWeight: '800', fontFamily: theme.font.display }}>
                {user.totalOffsetTonnes}t
              </Text>
              <Text style={{ color: theme.colors.textMuted, fontSize: 12, marginTop: 2 }}>
                CO₂ equivalent
              </Text>
            </Card>
          </View>
        </FadeIn>

        {/* Tab switcher */}
        <FadeIn delay={120}>
          <View style={styles.tabs}>
            <Animated.View style={[styles.tabIndicator, {
              left: tabAnim.interpolate({ inputRange: [0, 1], outputRange: ['0%', '50%'] }),
            }]} />
            <TouchableOpacity style={styles.tab} onPress={() => switchTab('held')}>
              <Text style={[styles.tabText, activeTab === 'held' && styles.tabTextActive]}>
                Held ({portfolio.length})
              </Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.tab} onPress={() => switchTab('retired')}>
              <Text style={[styles.tabText, activeTab === 'retired' && styles.tabTextActive]}>
                Retired ({retired.length})
              </Text>
            </TouchableOpacity>
          </View>
        </FadeIn>

        {/* Content */}
        {activeTab === 'held' ? (
          portfolio.length > 0 ? (
            portfolio.map((h, i) => (
              <HoldingCard key={h.id} holding={h} onRetire={handleRetire} index={i} />
            ))
          ) : (
            <EmptyState
              emoji="🌱"
              title="No Credits Yet"
              subtitle="Head to the Marketplace to buy your first verified carbon credits."
            />
          )
        ) : (
          retired.length > 0 ? (
            retired.map((r, i) => <CertCard key={r.id} cert={r} index={i} />)
          ) : (
            <EmptyState
              emoji="🏆"
              title="No Retirements Yet"
              subtitle="Retire your held credits to receive NFT certificates and make your offset permanent."
            />
          )
        )}

        <View style={{ height: 100 }} />
      </ScrollView>

      <RetireModal
        visible={showRetireModal}
        holding={selectedHolding}
        onClose={() => setShowRetireModal(false)}
        onConfirm={handleRetireConfirm}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: theme.colors.bg },
  content: { padding: theme.spacing.md, paddingTop: 60 },
  title: { color: theme.colors.textPrimary, fontSize: 32, fontWeight: '800', fontFamily: theme.font.display, marginBottom: theme.spacing.md },
  tabs: {
    flexDirection: 'row',
    backgroundColor: theme.colors.bgCard,
    borderRadius: theme.radius.md,
    borderWidth: 1,
    borderColor: theme.colors.border,
    position: 'relative',
    marginBottom: theme.spacing.lg,
    overflow: 'hidden',
  },
  tabIndicator: {
    position: 'absolute',
    top: 4,
    bottom: 4,
    width: '50%',
    backgroundColor: theme.colors.primary,
    borderRadius: 8,
  },
  tab: { flex: 1, paddingVertical: 12, alignItems: 'center', zIndex: 1 },
  tabText: { color: theme.colors.textMuted, fontSize: 14, fontWeight: '600' },
  tabTextActive: { color: theme.colors.textPrimary, fontWeight: '700' },
  certCard: {
    backgroundColor: theme.colors.bgCard,
    borderRadius: theme.radius.lg,
    padding: theme.spacing.md,
    marginBottom: theme.spacing.sm,
    borderWidth: 1,
    borderColor: theme.colors.success + '40',
    borderLeftWidth: 3,
    borderLeftColor: theme.colors.success,
  },
  certFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 10,
    paddingTop: 10,
    borderTopWidth: 1,
    borderTopColor: theme.colors.border,
  },
  // Modal
  overlay: { flex: 1, backgroundColor: 'rgba(0,0,0,0.75)', justifyContent: 'flex-end' },
  sheet: {
    backgroundColor: theme.colors.bgCard,
    borderTopLeftRadius: 28,
    borderTopRightRadius: 28,
    padding: theme.spacing.lg,
    paddingBottom: 48,
    borderWidth: 1,
    borderColor: theme.colors.border,
  },
  handle: { width: 40, height: 4, backgroundColor: theme.colors.border, borderRadius: 2, alignSelf: 'center', marginBottom: 24 },
  sheetTitle: { color: theme.colors.textPrimary, fontSize: 24, fontWeight: '800', fontFamily: theme.font.display, marginBottom: 6 },
  sheetSub: { color: theme.colors.textSecondary, fontSize: 14, marginBottom: 4 },
  inputLabel: { color: theme.colors.textSecondary, fontSize: 13, fontWeight: '600', marginBottom: 8, marginTop: 16 },
  textInput: {
    backgroundColor: theme.colors.bgSurface,
    borderRadius: theme.radius.md,
    borderWidth: 1,
    borderColor: theme.colors.border,
    color: theme.colors.textPrimary,
    fontSize: 15,
    padding: theme.spacing.md,
    minHeight: 48,
  },
  successTitle: { color: theme.colors.textPrimary, fontSize: 26, fontWeight: '800', fontFamily: theme.font.display, textAlign: 'center', marginBottom: 12 },
  successSub: { color: theme.colors.textSecondary, fontSize: 15, textAlign: 'center', lineHeight: 22 },
});
