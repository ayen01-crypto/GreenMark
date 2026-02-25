// src/screens/ProfileScreen.js
import React, { useRef } from 'react';
import {
  View, Text, ScrollView, StyleSheet, TouchableOpacity, Switch,
} from 'react-native';
import theme from '../utils/theme';
import { useApp } from '../context/AppContext';
import { FadeIn, Card, Badge, Divider, Button, StatRow } from '../components/UI';

const MenuItem = ({ icon, label, value, onPress, danger, toggle, toggled }) => (
  <TouchableOpacity onPress={onPress} style={styles.menuItem}>
    <View style={[styles.menuIcon, { backgroundColor: danger ? theme.colors.error + '20' : theme.colors.primary + '30' }]}>
      <Text style={{ fontSize: 18 }}>{icon}</Text>
    </View>
    <Text style={[styles.menuLabel, danger && { color: theme.colors.error }]}>{label}</Text>
    <View style={{ marginLeft: 'auto', flexDirection: 'row', alignItems: 'center' }}>
      {value && <Text style={styles.menuValue}>{value}</Text>}
      {toggle && <Switch
        value={toggled}
        onValueChange={onPress}
        trackColor={{ false: theme.colors.bgSurface, true: theme.colors.primaryLight }}
        thumbColor={toggled ? theme.colors.accent : theme.colors.textMuted}
      />}
      {!toggle && <Text style={{ color: theme.colors.textMuted, fontSize: 18 }}>›</Text>}
    </View>
  </TouchableOpacity>
);

export default function ProfileScreen({ navigation }) {
  const { user, transactions } = useApp();

  const plans = [
    { name: 'Starter', price: '$49/mo', tonnes: '50t/yr', features: ['Basic reporting', 'PDF exports'] },
    { name: 'Business', price: '$199/mo', tonnes: 'Unlimited', features: ['Branded certs', 'API access', 'ESG dashboard'], current: true },
    { name: 'Enterprise', price: 'Custom', tonnes: 'Custom', features: ['White-label', 'Dedicated manager', 'Scope 1/2/3'] },
  ];

  return (
    <View style={styles.container}>
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.content}>
        {/* Profile Header */}
        <FadeIn>
          <View style={styles.profileHeader}>
            <View style={styles.avatar}>
              <Text style={styles.avatarText}>{user.name.charAt(0)}</Text>
            </View>
            <View style={{ marginLeft: theme.spacing.md }}>
              <Text style={styles.name}>{user.name}</Text>
              <Text style={styles.email}>{user.email}</Text>
              <View style={{ flexDirection: 'row', alignItems: 'center', marginTop: 6 }}>
                <View style={styles.tierBadge}>
                  <Text style={styles.tierText}>⭐ {user.tier} Plan</Text>
                </View>
                <Text style={{ color: theme.colors.textMuted, fontSize: 12, marginLeft: 8 }}>
                  Since {user.joinedDate}
                </Text>
              </View>
            </View>
          </View>
        </FadeIn>

        {/* Wallet */}
        <FadeIn delay={80}>
          <Card style={{ marginBottom: theme.spacing.md }}>
            <Text style={styles.sectionLabel}>Stellar Wallet</Text>
            <Text style={{ color: theme.colors.accent, fontFamily: theme.font.mono, fontSize: 13, marginBottom: 8 }}>
              {user.walletAddress}
            </Text>
            <View style={{ flexDirection: 'row', gap: 8 }}>
              <Button title="Copy" onPress={() => {}} variant="secondary" size="sm" style={{ flex: 1 }} />
              <Button title="Top Up" onPress={() => {}} variant="primary" size="sm" style={{ flex: 1 }} />
              <Button title="Scan" onPress={() => {}} variant="ghost" size="sm" style={{ flex: 1 }} />
            </View>
          </Card>
        </FadeIn>

        {/* Stats */}
        <FadeIn delay={120}>
          <Card style={{ marginBottom: theme.spacing.md }}>
            <Text style={styles.sectionLabel}>Your Impact Summary</Text>
            <View style={{ flexDirection: 'row', justifyContent: 'space-around', paddingVertical: 8 }}>
              <StatRow label="Held" value={`${user.creditsHeld}t`} color={theme.colors.accent} />
              <View style={{ width: 1, backgroundColor: theme.colors.border }} />
              <StatRow label="Retired" value={`${user.creditsRetired}t`} color={theme.colors.success} />
              <View style={{ width: 1, backgroundColor: theme.colors.border }} />
              <StatRow label="Transactions" value={transactions.length} color={theme.colors.accentGold} />
            </View>
          </Card>
        </FadeIn>

        {/* Subscription plans */}
        <FadeIn delay={160}>
          <Text style={styles.sectionTitle}>Subscription Plan</Text>
          <ScrollView horizontal showsHorizontalScrollIndicator={false} style={{ marginBottom: theme.spacing.md }}>
            {plans.map((plan, i) => (
              <View key={plan.name} style={[styles.planCard, plan.current && styles.planCardActive]}>
                {plan.current && (
                  <View style={styles.currentBadge}>
                    <Text style={{ color: theme.colors.bg, fontSize: 10, fontWeight: '800' }}>CURRENT</Text>
                  </View>
                )}
                <Text style={styles.planName}>{plan.name}</Text>
                <Text style={styles.planPrice}>{plan.price}</Text>
                <Text style={{ color: theme.colors.textSecondary, fontSize: 12, marginBottom: 12 }}>
                  {plan.tonnes} credits
                </Text>
                {plan.features.map(f => (
                  <Text key={f} style={styles.planFeature}>✓ {f}</Text>
                ))}
                {!plan.current && (
                  <Button title="Upgrade" onPress={() => {}} variant="ghost" size="sm" style={{ marginTop: 12 }} />
                )}
              </View>
            ))}
          </ScrollView>
        </FadeIn>

        {/* Settings menu */}
        <FadeIn delay={200}>
          <Text style={styles.sectionTitle}>Account</Text>
          <Card style={{ marginBottom: theme.spacing.md }}>
            <MenuItem icon="👤" label="Personal Details" onPress={() => {}} />
            <Divider style={{ marginVertical: 0 }} />
            <MenuItem icon="🔐" label="Security & KYC" value="Verified ✓" onPress={() => {}} />
            <Divider style={{ marginVertical: 0 }} />
            <MenuItem icon="📋" label="Transaction History" onPress={() => {}} />
            <Divider style={{ marginVertical: 0 }} />
            <MenuItem icon="📊" label="ESG Reports" onPress={() => {}} />
            <Divider style={{ marginVertical: 0 }} />
            <MenuItem icon="🔔" label="Notifications" toggle toggled={true} onPress={() => {}} />
          </Card>
        </FadeIn>

        <FadeIn delay={240}>
          <Text style={styles.sectionTitle}>ESG Reporting</Text>
          <Card style={{ marginBottom: theme.spacing.md }}>
            <View style={{ flexDirection: 'row', alignItems: 'center', marginBottom: 12 }}>
              <Text style={{ fontSize: 28, marginRight: 12 }}>📄</Text>
              <View style={{ flex: 1 }}>
                <Text style={{ color: theme.colors.textPrimary, fontWeight: '700', fontSize: 15 }}>
                  Generate Annual Report
                </Text>
                <Text style={{ color: theme.colors.textSecondary, fontSize: 12 }}>
                  Branded PDF for ESG disclosure and compliance
                </Text>
              </View>
            </View>
            <Button title="Download 2024 Report" onPress={() => {}} variant="primary" size="md" />
          </Card>
        </FadeIn>

        <FadeIn delay={280}>
          <Text style={styles.sectionTitle}>Developer</Text>
          <Card style={{ marginBottom: theme.spacing.md }}>
            <MenuItem icon="🔑" label="API Keys" onPress={() => {}} />
            <Divider style={{ marginVertical: 0 }} />
            <MenuItem icon="📡" label="Webhooks" onPress={() => {}} />
            <Divider style={{ marginVertical: 0 }} />
            <MenuItem icon="📚" label="API Documentation" onPress={() => {}} />
          </Card>
        </FadeIn>

        <FadeIn delay={320}>
          <Card>
            <MenuItem icon="🚪" label="Sign Out" onPress={() => {}} danger />
            <Divider style={{ marginVertical: 0 }} />
            <MenuItem icon="🗑️" label="Delete Account" onPress={() => {}} danger />
          </Card>
        </FadeIn>

        {/* Footer */}
        <FadeIn delay={360}>
          <View style={{ alignItems: 'center', marginTop: theme.spacing.xl, marginBottom: theme.spacing.xl }}>
            <Text style={{ color: theme.colors.primary, fontSize: 26, fontWeight: '800', fontFamily: theme.font.display }}>
              GreenMark
            </Text>
            <Text style={{ color: theme.colors.textMuted, fontSize: 12, marginTop: 4 }}>
              v1.0.0 · Built on Stellar
            </Text>
            <Text style={{ color: theme.colors.textMuted, fontSize: 11, marginTop: 2 }}>
              Retirement is the product.
            </Text>
          </View>
        </FadeIn>

        <View style={{ height: 80 }} />
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: theme.colors.bg },
  content: { padding: theme.spacing.md, paddingTop: 60 },
  profileHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: theme.spacing.lg,
  },
  avatar: {
    width: 72,
    height: 72,
    borderRadius: 36,
    backgroundColor: theme.colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 2,
    borderColor: theme.colors.accent,
  },
  avatarText: {
    color: theme.colors.accent,
    fontSize: 30,
    fontWeight: '800',
    fontFamily: theme.font.display,
  },
  name: {
    color: theme.colors.textPrimary,
    fontSize: 20,
    fontWeight: '800',
    fontFamily: theme.font.display,
  },
  email: { color: theme.colors.textSecondary, fontSize: 14, marginTop: 2 },
  tierBadge: {
    backgroundColor: theme.colors.accentGold + '30',
    borderRadius: 6,
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderWidth: 1,
    borderColor: theme.colors.accentGold + '60',
  },
  tierText: { color: theme.colors.accentGold, fontSize: 12, fontWeight: '700' },
  sectionLabel: {
    color: theme.colors.textMuted,
    fontSize: 11,
    fontWeight: '700',
    letterSpacing: 0.8,
    textTransform: 'uppercase',
    marginBottom: 8,
  },
  sectionTitle: {
    color: theme.colors.textPrimary,
    fontSize: 16,
    fontWeight: '700',
    fontFamily: theme.font.display,
    marginBottom: theme.spacing.sm,
    marginTop: theme.spacing.sm,
  },
  menuItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 14,
  },
  menuIcon: {
    width: 36,
    height: 36,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  menuLabel: { color: theme.colors.textPrimary, fontSize: 15, fontWeight: '500' },
  menuValue: { color: theme.colors.textSecondary, fontSize: 13, marginRight: 8 },
  planCard: {
    backgroundColor: theme.colors.bgCard,
    borderRadius: theme.radius.lg,
    padding: theme.spacing.md,
    width: 160,
    marginRight: theme.spacing.sm,
    borderWidth: 1,
    borderColor: theme.colors.border,
    position: 'relative',
    overflow: 'hidden',
  },
  planCardActive: {
    borderColor: theme.colors.accent,
    backgroundColor: theme.colors.primary + '30',
  },
  currentBadge: {
    position: 'absolute',
    top: 0,
    right: 0,
    backgroundColor: theme.colors.accent,
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderBottomLeftRadius: 8,
  },
  planName: { color: theme.colors.textPrimary, fontSize: 16, fontWeight: '800', marginBottom: 4, marginTop: 8 },
  planPrice: { color: theme.colors.accent, fontSize: 20, fontWeight: '800', fontFamily: theme.font.display, marginBottom: 2 },
  planFeature: { color: theme.colors.textSecondary, fontSize: 12, marginBottom: 3 },
});
