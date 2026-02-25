// src/components/UI.js
import React, { useRef, useEffect } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  Animated,
  ActivityIndicator,
} from 'react-native';
import theme from '../utils/theme';

// ─── Animated Fade/Slide In ────────────────────────────────────────────────
export const FadeIn = ({ children, delay = 0, from = 'bottom', style }) => {
  const opacity = useRef(new Animated.Value(0)).current;
  const translate = useRef(new Animated.Value(from === 'bottom' ? 30 : from === 'top' ? -30 : 0)).current;
  const scale = useRef(new Animated.Value(from === 'scale' ? 0.92 : 1)).current;

  useEffect(() => {
    Animated.parallel([
      Animated.timing(opacity, {
        toValue: 1,
        duration: 500,
        delay,
        useNativeDriver: true,
      }),
      Animated.spring(translate, {
        toValue: 0,
        delay,
        tension: 80,
        friction: 10,
        useNativeDriver: true,
      }),
      Animated.spring(scale, {
        toValue: 1,
        delay,
        tension: 80,
        friction: 10,
        useNativeDriver: true,
      }),
    ]).start();
  }, []);

  const transform = [
    { [from === 'bottom' || from === 'top' ? 'translateY' : 'translateX']: translate },
    { scale },
  ];

  return (
    <Animated.View style={[{ opacity, transform }, style]}>
      {children}
    </Animated.View>
  );
};

// ─── Pulsing Dot ───────────────────────────────────────────────────────────
export const PulsingDot = ({ color = theme.colors.success, size = 8 }) => {
  const pulse = useRef(new Animated.Value(1)).current;

  useEffect(() => {
    Animated.loop(
      Animated.sequence([
        Animated.timing(pulse, { toValue: 1.8, duration: 900, useNativeDriver: true }),
        Animated.timing(pulse, { toValue: 1, duration: 900, useNativeDriver: true }),
      ])
    ).start();
  }, []);

  return (
    <View style={{ alignItems: 'center', justifyContent: 'center' }}>
      <Animated.View style={{
        position: 'absolute',
        width: size * 2,
        height: size * 2,
        borderRadius: size,
        backgroundColor: color,
        opacity: 0.3,
        transform: [{ scale: pulse }],
      }} />
      <View style={{ width: size, height: size, borderRadius: size / 2, backgroundColor: color }} />
    </View>
  );
};

// ─── Button ────────────────────────────────────────────────────────────────
export const Button = ({
  title, onPress, variant = 'primary', size = 'md',
  loading = false, disabled = false, icon, style, textStyle,
}) => {
  const scale = useRef(new Animated.Value(1)).current;

  const onPressIn = () => {
    Animated.spring(scale, { toValue: 0.96, useNativeDriver: true, tension: 300, friction: 10 }).start();
  };
  const onPressOut = () => {
    Animated.spring(scale, { toValue: 1, useNativeDriver: true, tension: 300, friction: 10 }).start();
  };

  const variants = {
    primary: {
      bg: theme.colors.primary,
      text: theme.colors.textPrimary,
      border: 'transparent',
    },
    secondary: {
      bg: theme.colors.bgSurface,
      text: theme.colors.textPrimary,
      border: theme.colors.border,
    },
    gold: {
      bg: theme.colors.accentGold,
      text: theme.colors.textDark,
      border: 'transparent',
    },
    ghost: {
      bg: 'transparent',
      text: theme.colors.primary,
      border: theme.colors.primary,
    },
    danger: {
      bg: '#2A1A1A',
      text: theme.colors.error,
      border: theme.colors.error,
    },
  };

  const sizes = {
    sm: { paddingVertical: 8, paddingHorizontal: 16, fontSize: 13, radius: theme.radius.sm },
    md: { paddingVertical: 14, paddingHorizontal: 24, fontSize: 15, radius: theme.radius.md },
    lg: { paddingVertical: 18, paddingHorizontal: 32, fontSize: 17, radius: theme.radius.lg },
  };

  const v = variants[variant];
  const s = sizes[size];

  return (
    <Animated.View style={{ transform: [{ scale }], ...style }}>
      <TouchableOpacity
        onPress={disabled || loading ? null : onPress}
        onPressIn={onPressIn}
        onPressOut={onPressOut}
        activeOpacity={1}
        style={[{
          backgroundColor: v.bg,
          borderRadius: s.radius,
          borderWidth: 1,
          borderColor: v.border,
          paddingVertical: s.paddingVertical,
          paddingHorizontal: s.paddingHorizontal,
          flexDirection: 'row',
          alignItems: 'center',
          justifyContent: 'center',
          opacity: disabled ? 0.5 : 1,
        }]}
      >
        {loading ? (
          <ActivityIndicator color={v.text} size="small" />
        ) : (
          <>
            {icon && <View style={{ marginRight: 8 }}>{icon}</View>}
            <Text style={[{
              color: v.text,
              fontSize: s.fontSize,
              fontWeight: '700',
              letterSpacing: 0.3,
            }, textStyle]}>
              {title}
            </Text>
          </>
        )}
      </TouchableOpacity>
    </Animated.View>
  );
};

// ─── Card ──────────────────────────────────────────────────────────────────
export const Card = ({ children, style, onPress, glow = false }) => {
  const scale = useRef(new Animated.Value(1)).current;

  const onPressIn = () => {
    if (onPress) Animated.spring(scale, { toValue: 0.98, useNativeDriver: true }).start();
  };
  const onPressOut = () => {
    if (onPress) Animated.spring(scale, { toValue: 1, useNativeDriver: true }).start();
  };

  const content = (
    <Animated.View style={[
      {
        backgroundColor: theme.colors.bgCard,
        borderRadius: theme.radius.lg,
        borderWidth: 1,
        borderColor: theme.colors.border,
        padding: theme.spacing.md,
        transform: [{ scale }],
      },
      glow && theme.shadow.glow,
      style,
    ]}>
      {children}
    </Animated.View>
  );

  if (onPress) {
    return (
      <TouchableOpacity onPress={onPress} onPressIn={onPressIn} onPressOut={onPressOut} activeOpacity={1}>
        {content}
      </TouchableOpacity>
    );
  }
  return content;
};

// ─── Badge ─────────────────────────────────────────────────────────────────
export const Badge = ({ label, color = theme.colors.primary, textColor = theme.colors.textPrimary, size = 'sm' }) => (
  <View style={{
    backgroundColor: color + '30',
    borderRadius: theme.radius.full,
    borderWidth: 1,
    borderColor: color + '60',
    paddingHorizontal: size === 'sm' ? 8 : 12,
    paddingVertical: size === 'sm' ? 3 : 5,
  }}>
    <Text style={{ color: color, fontSize: size === 'sm' ? 11 : 13, fontWeight: '600', letterSpacing: 0.5 }}>
      {label}
    </Text>
  </View>
);

// ─── Stat Row ──────────────────────────────────────────────────────────────
export const StatRow = ({ label, value, sub, color }) => (
  <View style={{ flex: 1, alignItems: 'center' }}>
    <Text style={{ color: color || theme.colors.accent, fontSize: theme.font.sizes.xl, fontFamily: theme.font.display, fontWeight: '700' }}>
      {value}
    </Text>
    <Text style={{ color: theme.colors.textSecondary, fontSize: theme.font.sizes.xs, marginTop: 2 }}>
      {label}
    </Text>
    {sub && <Text style={{ color: theme.colors.textMuted, fontSize: 10, marginTop: 1 }}>{sub}</Text>}
  </View>
);

// ─── Divider ───────────────────────────────────────────────────────────────
export const Divider = ({ style }) => (
  <View style={[{ height: 1, backgroundColor: theme.colors.border, marginVertical: theme.spacing.md }, style]} />
);

// ─── Section Header ────────────────────────────────────────────────────────
export const SectionHeader = ({ title, action, onAction }) => (
  <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginBottom: theme.spacing.md }}>
    <Text style={{ color: theme.colors.textPrimary, fontSize: theme.font.sizes.lg, fontWeight: '700', fontFamily: theme.font.display }}>
      {title}
    </Text>
    {action && (
      <TouchableOpacity onPress={onAction}>
        <Text style={{ color: theme.colors.accent, fontSize: theme.font.sizes.sm, fontWeight: '600' }}>
          {action}
        </Text>
      </TouchableOpacity>
    )}
  </View>
);

// ─── Progress Bar ──────────────────────────────────────────────────────────
export const ProgressBar = ({ progress, color = theme.colors.primaryLight, height = 6 }) => {
  const anim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.timing(anim, { toValue: progress, duration: 800, delay: 200, useNativeDriver: false }).start();
  }, [progress]);

  return (
    <View style={{ height, backgroundColor: theme.colors.bgSurface, borderRadius: height / 2, overflow: 'hidden' }}>
      <Animated.View style={{
        height,
        width: anim.interpolate({ inputRange: [0, 1], outputRange: ['0%', '100%'] }),
        backgroundColor: color,
        borderRadius: height / 2,
      }} />
    </View>
  );
};

// ─── Token Card (project image placeholder) ────────────────────────────────
export const ProjectImagePlaceholder = ({ type, size = 120, style }) => {
  const configs = {
    forest: { emoji: '🌳', bg: '#0D2B1A', label: 'Forest', accent: '#1A5C38' },
    wind: { emoji: '💨', bg: '#0A1A2B', label: 'Wind', accent: '#3AAFA9' },
    methane: { emoji: '🔥', bg: '#2B1A0A', label: 'Methane', accent: '#C8A96E' },
    mangrove: { emoji: '🌊', bg: '#0A2B1A', label: 'Mangrove', accent: '#2D8653' },
  };
  const c = configs[type] || configs.forest;
  return (
    <View style={[{
      width: size,
      height: size,
      borderRadius: theme.radius.lg,
      backgroundColor: c.bg,
      alignItems: 'center',
      justifyContent: 'center',
      borderWidth: 1,
      borderColor: c.accent + '40',
    }, style]}>
      <Text style={{ fontSize: size * 0.35 }}>{c.emoji}</Text>
      <Text style={{ color: c.accent, fontSize: 10, fontWeight: '600', marginTop: 4, letterSpacing: 0.5 }}>
        {c.label.toUpperCase()}
      </Text>
    </View>
  );
};

// ─── Chip ──────────────────────────────────────────────────────────────────
export const Chip = ({ label, selected, onPress, icon }) => (
  <TouchableOpacity
    onPress={onPress}
    style={{
      flexDirection: 'row',
      alignItems: 'center',
      paddingHorizontal: 14,
      paddingVertical: 7,
      borderRadius: theme.radius.full,
      backgroundColor: selected ? theme.colors.primary : theme.colors.bgSurface,
      borderWidth: 1,
      borderColor: selected ? theme.colors.primaryLight : theme.colors.border,
      marginRight: 8,
    }}
  >
    {icon && <Text style={{ marginRight: 4 }}>{icon}</Text>}
    <Text style={{
      color: selected ? theme.colors.textPrimary : theme.colors.textSecondary,
      fontSize: 13,
      fontWeight: selected ? '700' : '500',
    }}>
      {label}
    </Text>
  </TouchableOpacity>
);

// ─── Empty State ───────────────────────────────────────────────────────────
export const EmptyState = ({ emoji, title, subtitle }) => (
  <View style={{ alignItems: 'center', paddingVertical: 48 }}>
    <Text style={{ fontSize: 48, marginBottom: 16 }}>{emoji}</Text>
    <Text style={{ color: theme.colors.textPrimary, fontSize: 18, fontWeight: '700', marginBottom: 8 }}>{title}</Text>
    <Text style={{ color: theme.colors.textSecondary, fontSize: 14, textAlign: 'center', lineHeight: 20 }}>{subtitle}</Text>
  </View>
);
