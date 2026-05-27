import { useState } from 'react';
import { Pressable, Text, View, StyleSheet } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { useGameStore } from '../store/gameStore';
import { COLORS } from '../design-system';
import { OrnamentDivider, CornerOrnament, PortraitFrame, Portrait } from '../components/Illustrations';

export default function TitleScreen() {
  const insets = useSafeAreaInsets();
  const router = useRouter();
  const startNewGame = useGameStore((s) => s.startNewGame);
  const name = useGameStore((s) => s.name);
  const country = useGameStore((s) => s.country);

  const [born, setBorn] = useState(false);
  const [seed, setSeed] = useState('');

  const handleStart = () => {
    startNewGame();
    setSeed(`${Date.now()}`);
    setBorn(true);
  };

  const handleBegin = () => {
    router.replace('/life');
  };

  if (born) {
    return (
      <View style={[s.container, { paddingTop: insets.top, paddingBottom: insets.bottom }]}>
        <View style={s.center}>
          <PortraitFrame size={140}>
            <Portrait seed={seed || name} age={0} size={128} />
          </PortraitFrame>

          <View style={{ marginTop: 20 }}>
            <OrnamentDivider width={160} />
          </View>

          <Text style={s.bornName}>{name}</Text>
          <Text style={s.bornCountry}>{country}</Text>

          <Pressable onPress={handleBegin} style={({ pressed }) => [s.btnPrimary, pressed && s.btnPressed]}>
            <Text style={s.btnPrimaryText}>Begin this Life</Text>
          </Pressable>

          <Pressable onPress={handleStart} style={{ marginTop: 16 }}>
            <Text style={s.rerollText}>↻ Reroll character</Text>
          </Pressable>
        </View>
      </View>
    );
  }

  return (
    <View style={[s.container, { paddingTop: insets.top, paddingBottom: insets.bottom }]}>
      {/* Corner ornaments */}
      <View style={s.cornerTL}><CornerOrnament /></View>
      <View style={s.cornerTR}><CornerOrnament flip /></View>

      <View style={s.center}>
        <Text style={s.subtitle}>A storybook life simulator</Text>

        <Text style={s.title}>
          Another{'\n'}
          <Text style={s.titleAccent}>Life</Text>
        </Text>

        <View style={{ marginVertical: 22 }}>
          <OrnamentDivider width={180} />
        </View>

        <Text style={s.tagline}>
          Every life is a small painting.{'\n'}Step into one not your own.
        </Text>

        <View style={s.btnGroup}>
          <Pressable onPress={handleStart} style={({ pressed }) => [s.btnPrimary, pressed && s.btnPressed]}>
            <Text style={s.btnPrimaryText}>Begin a Random Life</Text>
          </Pressable>
        </View>
      </View>

      <Text style={s.volume}>— Volume I —</Text>
    </View>
  );
}

const s = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.paper,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 24,
  },
  center: {
    alignItems: 'center',
  },
  cornerTL: { position: 'absolute', top: 60, left: 16 },
  cornerTR: { position: 'absolute', top: 60, right: 16 },
  subtitle: {
    textTransform: 'uppercase',
    letterSpacing: 2.5,
    fontWeight: '600',
    fontSize: 10,
    color: COLORS.inkMuted,
    marginBottom: 14,
  },
  title: {
    fontSize: 52,
    lineHeight: 52,
    fontWeight: '400',
    color: COLORS.ink,
    textAlign: 'center',
    letterSpacing: 0.5,
  },
  titleAccent: {
    color: COLORS.burgundy,
    fontStyle: 'italic',
  },
  tagline: {
    fontStyle: 'italic',
    color: COLORS.inkSoft,
    fontSize: 16,
    lineHeight: 24,
    textAlign: 'center',
    maxWidth: 280,
  },
  btnGroup: {
    marginTop: 36,
    width: '100%',
    maxWidth: 260,
    gap: 10,
  },
  btnPrimary: {
    backgroundColor: COLORS.burgundy,
    paddingVertical: 14,
    paddingHorizontal: 28,
    borderRadius: 4,
    alignItems: 'center',
    shadowColor: '#3C0A0F',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 12,
    elevation: 6,
  },
  btnPressed: { opacity: 0.9, transform: [{ translateY: 1 }] },
  btnPrimaryText: {
    color: '#f4e6c0',
    fontSize: 20,
    fontWeight: '400',
    letterSpacing: 0.5,
  },
  volume: {
    position: 'absolute',
    bottom: 60,
    textTransform: 'uppercase',
    letterSpacing: 2.5,
    fontWeight: '600',
    fontSize: 10,
    color: COLORS.inkMuted,
  },
  bornName: {
    fontSize: 28,
    fontWeight: '600',
    color: COLORS.ink,
    marginTop: 14,
    textAlign: 'center',
  },
  bornCountry: {
    fontSize: 15,
    fontStyle: 'italic',
    color: COLORS.inkSoft,
    marginTop: 4,
    marginBottom: 32,
  },
  rerollText: {
    color: COLORS.goldDeep,
    fontSize: 11,
    letterSpacing: 1.5,
    textTransform: 'uppercase',
    fontWeight: '600',
  },
});
