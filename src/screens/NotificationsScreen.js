// src/screens/NotificationsScreen.js
import React, { useEffect } from 'react';
import { View, Text, ScrollView, StyleSheet, TouchableOpacity } from 'react-native';
import theme from '../utils/theme';
import { useApp } from '../context/AppContext';
import { FadeIn, Card, Button } from '../components/UI';

const ICONS = {
  alert: { emoji: '📈', color: theme.colors.accentGold },
  reminder: { emoji: '⏰', color: theme.colors.accent },
  success: { emoji: '✅', color: theme.colors.success },
  warning: { emoji: '⚠️', color: theme.colors.warning },
};

export default function NotificationsScreen({ navigation }) {
  const { notifications, markNotificationsRead } = useApp();

  useEffect(() => {
    markNotificationsRead();
  }, []);

  return (
    <View style={styles.container}>
      <ScrollView contentContainerStyle={styles.content}>
        <View style={styles.header}>
          <TouchableOpacity onPress={() => navigation.goBack()}>
            <Text style={{ color: theme.colors.accent, fontSize: 22 }}>←</Text>
          </TouchableOpacity>
          <Text style={styles.title}>Notifications</Text>
          <View style={{ width: 40 }} />
        </View>

        {notifications.map((n, i) => {
          const ic = ICONS[n.type] || ICONS.alert;
          return (
            <FadeIn key={n.id} delay={i * 70}>
              <View style={[styles.notifCard, !n.read && styles.notifCardUnread, { borderLeftColor: ic.color }]}>
                <View style={[styles.notifIcon, { backgroundColor: ic.color + '20' }]}>
                  <Text style={{ fontSize: 22 }}>{ic.emoji}</Text>
                </View>
                <View style={{ flex: 1, marginLeft: 12 }}>
                  <Text style={styles.notifTitle}>{n.title}</Text>
                  <Text style={styles.notifBody}>{n.body}</Text>
                  <Text style={styles.notifTime}>{n.time}</Text>
                </View>
                {!n.read && <View style={styles.unreadDot} />}
              </View>
            </FadeIn>
          );
        })}

        <View style={{ height: 80 }} />
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: theme.colors.bg },
  content: { padding: theme.spacing.md, paddingTop: 60 },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: theme.spacing.lg,
  },
  title: { color: theme.colors.textPrimary, fontSize: 22, fontWeight: '800', fontFamily: theme.font.display },
  notifCard: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    backgroundColor: theme.colors.bgCard,
    borderRadius: theme.radius.md,
    padding: theme.spacing.md,
    marginBottom: theme.spacing.sm,
    borderWidth: 1,
    borderColor: theme.colors.border,
    borderLeftWidth: 3,
  },
  notifCardUnread: { backgroundColor: theme.colors.bgSurface },
  notifIcon: { width: 44, height: 44, borderRadius: 12, alignItems: 'center', justifyContent: 'center' },
  notifTitle: { color: theme.colors.textPrimary, fontSize: 14, fontWeight: '700', marginBottom: 3 },
  notifBody: { color: theme.colors.textSecondary, fontSize: 13, lineHeight: 18 },
  notifTime: { color: theme.colors.textMuted, fontSize: 11, marginTop: 6 },
  unreadDot: { width: 8, height: 8, borderRadius: 4, backgroundColor: theme.colors.accent, marginTop: 4 },
});
