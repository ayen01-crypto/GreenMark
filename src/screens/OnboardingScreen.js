// src/screens/OnboardingScreen.js
import React, { useRef, useEffect, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  Animated,
  TouchableOpacity,
  Dimensions,
  ScrollView,
} from 'react-native';
import theme from '../utils/theme';
import { Button } from '../components/UI';

const { width, height } = Dimensions.get('window');

const slides = [
  {
    id: 1,
    emoji: '🌍',
    title: 'Real Carbon,\nReal Impact',
    subtitle: 'Every credit is verified, tokenized on Stellar, and traceable to a real-world offset project.',
    accent: theme.colors.primaryLight,
  },
  {
    id: 2,
    emoji: '⛓️',
    title: 'On-Chain\nTransparency',
    subtitle: 'No brokers. No double-counting. Smart contracts on Soroban enforce retirement permanently.',
    accent: theme.colors.accentGold,
  },
  {
    id: 3,
    emoji: '🏆',
    title: 'Certify Your\nCommitment',
    subtitle: 'Retire credits and receive a tamper-proof NFT certificate — your proof of impact, on the blockchain.',
    accent: theme.colors.accent,
  },
];

export default function OnboardingScreen({ navigation }) {
  const [currentSlide, setCurrentSlide] = useState(0);
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const slideAnim = useRef(new Animated.Value(0)).current;
  const emojiScale = useRef(new Animated.Value(0.5)).current;
  const backgroundAnim = useRef(new Animated.Value(0)).current;

  // Particle animations
  const particles = Array(8).fill(0).map(() => ({
    x: useRef(new Animated.Value(Math.random() * width)).current,
    y: useRef(new Animated.Value(Math.random() * height)).current,
    opacity: useRef(new Animated.Value(Math.random())).current,
  }));

  useEffect(() => {
    animateIn();
    animateParticles();
  }, []);

  const animateParticles = () => {
    particles.forEach((p, i) => {
      const loop = () => {
        Animated.parallel([
          Animated.timing(p.y, {
            toValue: -50,
            duration: 4000 + i * 700,
            useNativeDriver: true,
          }),
          Animated.timing(p.opacity, {
            toValue: 0,
            duration: 4000 + i * 700,
            useNativeDriver: true,
          }),
        ]).start(() => {
          p.y.setValue(height + 50);
          p.opacity.setValue(0.6);
          loop();
        });
      };
      setTimeout(() => loop(), i * 600);
    });
  };

  const animateIn = () => {
    emojiScale.setValue(0.5);
    fadeAnim.setValue(0);
    slideAnim.setValue(40);

    Animated.parallel([
      Animated.timing(fadeAnim, { toValue: 1, duration: 600, useNativeDriver: true }),
      Animated.spring(slideAnim, { toValue: 0, tension: 80, friction: 10, useNativeDriver: true }),
      Animated.spring(emojiScale, { toValue: 1, tension: 80, friction: 8, useNativeDriver: true }),
    ]).start();
  };

  const goToSlide = (idx) => {
    Animated.timing(fadeAnim, { toValue: 0, duration: 200, useNativeDriver: true }).start(() => {
      setCurrentSlide(idx);
      animateIn();
    });
  };

  const slide = slides[currentSlide];

  return (
    <View style={styles.container}>
      {/* Animated particles */}
      {particles.map((p, i) => (
        <Animated.View
          key={i}
          style={[styles.particle, {
            transform: [{ translateX: p.x }, { translateY: p.y }],
            opacity: p.opacity,
          }]}
        >
          <Text style={{ fontSize: 16 }}>{['🍃', '✨', '🌿', '💚', '🌱'][i % 5]}</Text>
        </Animated.View>
      ))}

      {/* Logo / Brand */}
      <View style={styles.logoArea}>
        <View style={styles.logoMark}>
          <Text style={styles.logoSymbol}>G</Text>
        </View>
        <Text style={styles.logoText}>GreenMark</Text>
      </View>

      {/* Slide content */}
      <Animated.View style={[styles.slideContent, { opacity: fadeAnim, transform: [{ translateY: slideAnim }] }]}>
        <Animated.Text style={[styles.emoji, { transform: [{ scale: emojiScale }] }]}>
          {slide.emoji}
        </Animated.Text>
        <Text style={[styles.title, { color: slide.accent }]}>
          {slide.title}
        </Text>
        <Text style={styles.subtitle}>{slide.subtitle}</Text>
      </Animated.View>

      {/* Indicators */}
      <View style={styles.indicators}>
        {slides.map((_, i) => (
          <TouchableOpacity key={i} onPress={() => goToSlide(i)}>
            <Animated.View style={[
              styles.dot,
              {
                width: i === currentSlide ? 24 : 8,
                backgroundColor: i === currentSlide ? theme.colors.accent : theme.colors.textMuted,
              },
            ]} />
          </TouchableOpacity>
        ))}
      </View>

      {/* CTA */}
      <View style={styles.ctaArea}>
        {currentSlide < slides.length - 1 ? (
          <Button
            title="Next →"
            onPress={() => goToSlide(currentSlide + 1)}
            variant="primary"
            size="lg"
            style={{ marginBottom: theme.spacing.md }}
          />
        ) : (
          <Button
            title="Get Started"
            onPress={() => navigation.replace('Main')}
            variant="gold"
            size="lg"
            style={{ marginBottom: theme.spacing.md }}
          />
        )}
        <TouchableOpacity onPress={() => navigation.replace('Main')}>
          <Text style={styles.skipText}>
            {currentSlide < slides.length - 1 ? 'Skip' : 'Sign In'}
          </Text>
        </TouchableOpacity>
      </View>

      {/* Bottom gradient blur effect */}
      <View style={styles.bottomGlow} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: theme.colors.bg,
    alignItems: 'center',
    paddingTop: 60,
  },
  particle: {
    position: 'absolute',
  },
  logoArea: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 60,
  },
  logoMark: {
    width: 36,
    height: 36,
    borderRadius: 10,
    backgroundColor: theme.colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 10,
    borderWidth: 1,
    borderColor: theme.colors.primaryLight,
  },
  logoSymbol: {
    color: theme.colors.accent,
    fontSize: 20,
    fontWeight: '800',
    fontFamily: theme.font.display,
  },
  logoText: {
    color: theme.colors.textPrimary,
    fontSize: 22,
    fontWeight: '700',
    letterSpacing: 0.5,
  },
  slideContent: {
    flex: 1,
    alignItems: 'center',
    paddingHorizontal: 32,
  },
  emoji: {
    fontSize: 90,
    marginBottom: 32,
  },
  title: {
    fontSize: 36,
    fontWeight: '800',
    fontFamily: theme.font.display,
    textAlign: 'center',
    lineHeight: 44,
    marginBottom: 20,
  },
  subtitle: {
    color: theme.colors.textSecondary,
    fontSize: 16,
    textAlign: 'center',
    lineHeight: 26,
  },
  indicators: {
    flexDirection: 'row',
    alignItems: 'center',
    marginVertical: 32,
    gap: 8,
  },
  dot: {
    height: 8,
    borderRadius: 4,
    marginHorizontal: 3,
  },
  ctaArea: {
    width: '100%',
    paddingHorizontal: 24,
    paddingBottom: 48,
    alignItems: 'center',
  },
  skipText: {
    color: theme.colors.textSecondary,
    fontSize: 15,
    fontWeight: '500',
  },
  bottomGlow: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    height: 200,
    backgroundColor: theme.colors.primary,
    opacity: 0.05,
  },
});
