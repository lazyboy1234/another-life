import { useEffect, useRef } from 'react';
import { Animated, Pressable, Text, View, StyleSheet } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { useGameStore } from '../store/gameStore';
import * as Haptics from 'expo-haptics';
import { COLORS } from '../design-system';
import { OrnamentDivider, PortraitFrame, Portrait, TinyCaps } from '../components/Illustrations';

export default function DeathScreen() {
  const insets = useSafeAreaInsets();
  const router = useRouter();

  const name = useGameStore((s) => s.name);
  const age = useGameStore((s) => s.age);
  const causeOfDeath = useGameStore((s) => s.causeOfDeath);
  const stats = useGameStore((s) => s.stats);
  const country = useGameStore((s) => s.country);

  const fadeIn = useRef(new Animated.Value(0)).current;
  const portraitScale = useRef(new Animated.Value(0.8)).current;
  const textOpacity = useRef(new Animated.Value(0)).current;
  const btnOpacity = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.sequence([
      Animated.timing(fadeIn, { toValue: 1, duration: 1200, useNativeDriver: true }),
      Animated.parallel([
        Animated.spring(portraitScale, { toValue: 1, tension: 60, friction: 8, useNativeDriver: true }),
        Animated.timing(textOpacity, { toValue: 1, duration: 800, useNativeDriver: true }),
      ]),
      Animated.delay(300),
      Animated.timing(btnOpacity, { toValue: 1, duration: 500, useNativeDriver: true }),
    ]).start();

    setTimeout(() => Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Heavy), 1200);
  }, []);

  const handleViewLife = () => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    router.replace('/recap');
  };

  const avgStat = Math.round((stats.health + stats.happiness + stats.smarts + stats.looks) / 4);
  const lifeRating = avgStat >= 80 ? 'A life well-lived'
    : avgStat >= 65 ? 'A good life'
    : avgStat >= 50 ? 'A quiet life'
    : avgStat >= 35 ? 'A difficult life'
    : 'A hard life';

  return (
    <Animated.View style={[s.container, { opacity: fadeIn, paddingTop: insets.top, paddingBottom: insets.bottom }]}>
      {/* Portrait with mourning frame */}
      <Animated.View style={{ transform: [{ scale: portraitScale }], alignItems: 'center', marginBottom: 24 }}>
        <PortraitFrame size={140}>
          <Portrait seed={name} age={age} size={128} />
        </PortraitFrame>
      </Animated.View>

      {/* Text */}
      <Animated.View style={{ opacity: textOpacity, alignItems: 'center', paddingHorizontal: 32 }}>
        <TinyCaps style={{ marginBottom: 8 }}>Rest in Peace</TinyCaps>

        <Text style={s.name}>{name}</Text>
        <Text style={s.location}>{country}</Text>

        <View style={{ marginVertical: 16 }}><OrnamentDivider width={160} /></View>

        <View style={s.infoRow}>
          <Text style={s.infoText}>Lived {age} years</Text>
          <View style={s.infoDivider} />
          <Text style={s.infoText}>{lifeRating}</Text>
        </View>

        <Text style={s.cause}>Departed {causeOfDeath}.</Text>
      </Animated.View>

      {/* CTA */}
      <Animated.View style={{ opacity: btnOpacity, marginTop: 32 }}>
        <Pressable onPress={handleViewLife} style={({ pressed }) => [s.btn, pressed && { opacity: 0.9 }]}>
          <Text style={s.btnText}>View Life Recap</Text>
        </Pressable>
      </Animated.View>
    </Animated.View>
  );
}

const s = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#1a1612',
    alignItems: 'center',
    justifyContent: 'center',
  },
  name: {
    fontSize: 32,
    fontWeight: '400',
    color: '#F2E9D8',
    textAlign: 'center',
  },
  location: {
    fontSize: 15,
    fontStyle: 'italic',
    color: COLORS.inkMuted,
    marginTop: 4,
  },
  infoRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    backgroundColor: 'rgba(255,250,240,0.06)',
    borderWidth: 1,
    borderColor: 'rgba(138,99,40,0.3)',
    borderRadius: 99,
    paddingHorizontal: 20,
    paddingVertical: 10,
    marginBottom: 16,
  },
  infoDivider: {
    width: 1,
    height: 16,
    backgroundColor: 'rgba(138,99,40,0.4)',
  },
  infoText: {
    color: '#D4B070',
    fontSize: 14,
    fontWeight: '600',
  },
  cause: {
    color: COLORS.inkMuted,
    fontSize: 14,
    textAlign: 'center',
    fontStyle: 'italic',
    lineHeight: 22,
  },
  btn: {
    backgroundColor: COLORS.burgundy,
    paddingHorizontal: 40,
    paddingVertical: 16,
    borderRadius: 4,
    shadowColor: COLORS.burgundy,
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.5,
    shadowRadius: 20,
    elevation: 8,
  },
  btnText: {
    color: '#f4e6c0',
    fontSize: 18,
    fontWeight: '400',
    letterSpacing: 0.5,
  },
});
