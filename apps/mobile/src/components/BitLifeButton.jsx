import React, { useRef } from 'react';
import { Animated, Pressable, StyleSheet, Text, View } from 'react-native';

const SIZES = { sm: 64, md: 88, lg: 120 };
const RADII = { sm: 14, md: 18, lg: 22 };
const ICONS = { sm: 28, md: 36, lg: 48 };
const LABELS = { sm: 12, md: 14, lg: 9 };

export default function BitLifeButton({ Icon, label, color, onPress, badge, subtitle, size = 'md' }) {
  const scale = useRef(new Animated.Value(1)).current;

  const onPressIn = () => {
    Animated.spring(scale, { toValue: 0.95, useNativeDriver: true }).start();
  };

  const onPressOut = () => {
    Animated.spring(scale, { toValue: 1, useNativeDriver: true }).start();
  };

  const h = SIZES[size];
  const radius = RADII[size];
  const iconSize = ICONS[size];
  const labelSize = LABELS[size];

  return (
    <Animated.View style={[styles.wrapper, { transform: [{ scale }] }]}>
      <Pressable
        onPress={onPress}
        onPressIn={onPressIn}
        onPressOut={onPressOut}
        style={({ pressed }) => [
          styles.button,
          {
            height: h,
            borderRadius: radius,
            backgroundColor: color,
            shadowColor: color + '40',
            opacity: pressed ? 0.85 : 1,
          },
        ]}
      >
        <View style={[styles.overlay, { borderRadius: radius }]} />
        <Icon size={iconSize} color="#fff" strokeWidth={2} />
        <Text numberOfLines={1} adjustsFontSizeToFit style={[styles.label, { fontSize: labelSize }]}>{label}</Text>
        {subtitle && <Text style={styles.subtitle}>{subtitle}</Text>}
        {badge != null && (
          <View style={styles.badge}>
            <Text style={styles.badgeText}>{badge}</Text>
          </View>
        )}
      </Pressable>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  wrapper: { flex: 1 },
  button: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.4,
    shadowRadius: 8,
    elevation: 5,
    overflow: 'visible',
  },
  overlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(0,0,0,0.12)',
    opacity: 0.5,
  },
  label: {
    fontWeight: '800',
    color: '#fff',
    textTransform: 'uppercase',
    letterSpacing: 0.5,
    marginTop: 4,
  },
  subtitle: {
    fontSize: 11,
    color: 'rgba(255,255,255,0.85)',
    marginTop: 2,
  },
  badge: {
    position: 'absolute',
    top: -4,
    right: -4,
    width: 16,
    height: 16,
    borderRadius: 8,
    backgroundColor: '#EF4444',
    alignItems: 'center',
    justifyContent: 'center',
  },
  badgeText: {
    fontSize: 10,
    color: '#fff',
    fontWeight: '700',
  },
});
