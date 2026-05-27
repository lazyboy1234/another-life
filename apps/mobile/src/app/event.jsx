import { useCallback, useEffect, useRef, useState } from 'react';
import { Animated, Pressable, ScrollView, Text, View, StyleSheet } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { useGameStore } from '../store/gameStore';
import * as Haptics from 'expo-haptics';
import { COLORS } from '../design-system';
import { OrnamentDivider, EventScene, TinyCaps } from '../components/Illustrations';

function EffectChip({ label, value }) {
  const positive = value > 0;
  return (
    <View style={[es.chip, {
      backgroundColor: positive ? 'rgba(94,122,80,0.18)' : 'rgba(140,47,57,0.16)',
      borderColor: positive ? 'rgba(94,122,80,0.5)' : 'rgba(140,47,57,0.5)',
    }]}>
      <Text style={{ color: positive ? '#3E5028' : '#7A2228', fontSize: 11, fontWeight: '600' }}>
        {label} {positive ? '+' : ''}{value}
      </Text>
    </View>
  );
}

function ChoiceButton({ choice, index, onSelect, disabled }) {
  const glyphs = ['♢', '✦', '✿', '♥'];
  return (
    <Pressable
      onPress={() => !disabled && onSelect(index)}
      disabled={disabled}
      style={({ pressed }) => [es.choiceBtn, pressed && { backgroundColor: 'rgba(255,250,240,0.95)' }, disabled && { opacity: 0.5 }]}
    >
      <Text style={es.choiceGlyph}>{glyphs[index % glyphs.length]}</Text>
      <View style={{ flex: 1 }}>
        <Text style={es.choiceText}>{choice.text}</Text>
        {choice.effects && Object.keys(choice.effects).length > 0 && (
          <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 6, marginTop: 6 }}>
            {Object.entries(choice.effects).map(([key, val]) => (
              <EffectChip key={key} label={key} value={val} />
            ))}
          </View>
        )}
      </View>
    </Pressable>
  );
}

export default function EventScreen() {
  const insets = useRef(useSafeAreaInsets()).current;
  const router = useRouter();

  const pendingEvent = useGameStore((s) => s.pendingEvent);
  const age = useGameStore((s) => s.age);
  const resolveEvent = useGameStore((s) => s.resolveEvent);

  const [phase, setPhase] = useState('question');
  const [selectedIndex, setSelectedIndex] = useState(null);
  const [diedAfterEvent, setDiedAfterEvent] = useState(false);
  const [choiceData, setChoiceData] = useState(null);
  const hasResolved = useRef(false);

  const cardAlpha = useRef(new Animated.Value(0)).current;
  const cardY = useRef(new Animated.Value(20)).current;

  useEffect(() => {
    Animated.parallel([
      Animated.timing(cardAlpha, { toValue: 1, duration: 300, useNativeDriver: true }),
      Animated.spring(cardY, { toValue: 0, tension: 90, friction: 8, useNativeDriver: true }),
    ]).start();
  }, []);

  useEffect(() => {
    if (!pendingEvent && phase === 'question' && !hasResolved.current) {
      router.back();
    }
  }, [pendingEvent, phase]);

  const handleSelect = useCallback((index) => {
    if (hasResolved.current) return;
    hasResolved.current = true;
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);

    const event = pendingEvent;
    const choice = event?.choices[index];
    setSelectedIndex(index);
    setChoiceData(choice);

    const result = resolveEvent(index);
    setDiedAfterEvent(result?.died || false);
    setPhase('outcome');
  }, [pendingEvent, resolveEvent]);

  const handleContinue = useCallback(() => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    if (diedAfterEvent) {
      router.replace('/death');
    } else {
      router.back();
    }
  }, [diedAfterEvent]);

  if (!pendingEvent && phase === 'question') {
    return <View style={es.container} />;
  }

  const event = pendingEvent || {};
  const sceneKind = event.emoji && /💰|💵/.test(event.emoji) ? 'wealth'
    : event.emoji && /❤️|💕/.test(event.emoji) ? 'love'
    : event.emoji && /🎓|📚/.test(event.emoji) ? 'school'
    : event.emoji && /🔪|💀/.test(event.emoji) ? 'market'
    : 'garden';

  return (
    <View style={es.container}>
      {/* Backdrop overlay */}
      <View style={es.overlay} />

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingTop: insets.top + 40, paddingBottom: insets.bottom + 32, alignItems: 'center' }}
      >
        <Animated.View style={[es.modalCard, { opacity: cardAlpha, transform: [{ translateY: cardY }] }]}>
          {/* Scene illustration header */}
          <View style={es.sceneWrap}>
            <EventScene kind={sceneKind} width={340} height={120} />
            <View style={es.sceneBorder} />
          </View>

          {/* Event content */}
          <View style={es.content}>
            <TinyCaps>Age {age}</TinyCaps>
            <Text style={es.title}>{event.title}</Text>
            <View style={{ marginVertical: 10 }}><OrnamentDivider width={120} /></View>
            <Text style={es.body}>{event.description}</Text>
          </View>

          {/* Choices */}
          {phase === 'question' && event.choices && (
            <View style={es.choicesWrap}>
              {event.choices.map((c, i) => (
                <ChoiceButton key={i} choice={c} index={i} onSelect={handleSelect} disabled={false} />
              ))}
            </View>
          )}

          {/* Outcome */}
          {phase === 'outcome' && choiceData && (
            <View style={es.outcomeWrap}>
              <View style={[es.outcomeCard, {
                borderColor: diedAfterEvent ? 'rgba(140,47,57,0.5)' : 'rgba(94,122,80,0.5)',
                backgroundColor: diedAfterEvent ? 'rgba(140,47,57,0.08)' : 'rgba(94,122,80,0.08)',
              }]}>
                <TinyCaps style={{ marginBottom: 6 }}>{diedAfterEvent ? '💀 Fatal' : '📖 Outcome'}</TinyCaps>
                <Text style={es.outcomeText}>{choiceData.outcome || choiceData.text}</Text>
                {choiceData.effects && Object.keys(choiceData.effects).length > 0 && (
                  <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 6, marginTop: 10 }}>
                    {Object.entries(choiceData.effects).map(([key, val]) => (
                      <EffectChip key={key} label={key} value={val} />
                    ))}
                  </View>
                )}
              </View>

              <Pressable
                onPress={handleContinue}
                style={({ pressed }) => [es.continueBtn, pressed && { opacity: 0.9 }]}
              >
                <Text style={es.continueBtnText}>{diedAfterEvent ? 'View Your Life' : 'Carry on'}</Text>
              </Pressable>
            </View>
          )}
        </Animated.View>
      </ScrollView>
    </View>
  );
}

const es = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.paper },
  overlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: COLORS.overlay,
  },
  modalCard: {
    backgroundColor: COLORS.paper,
    borderRadius: 6,
    borderWidth: 1,
    borderColor: COLORS.border,
    width: '90%',
    maxWidth: 340,
    overflow: 'hidden',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 20 },
    shadowOpacity: 0.5,
    shadowRadius: 60,
    elevation: 20,
  },
  sceneWrap: {
    position: 'relative',
    overflow: 'hidden',
  },
  sceneBorder: {
    ...StyleSheet.absoluteFillObject,
    borderWidth: 1,
    borderColor: COLORS.borderGold,
  },
  content: {
    padding: 20,
    alignItems: 'center',
  },
  title: {
    fontSize: 22,
    fontWeight: '400',
    color: COLORS.burgundy,
    marginTop: 4,
    textAlign: 'center',
    lineHeight: 26,
  },
  body: {
    fontSize: 15,
    lineHeight: 23,
    color: COLORS.ink,
    fontStyle: 'italic',
    textAlign: 'center',
  },
  choicesWrap: {
    paddingHorizontal: 16,
    paddingBottom: 16,
    gap: 8,
  },
  choiceBtn: {
    backgroundColor: 'rgba(255,250,240,0.6)',
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: 3,
    padding: 12,
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 10,
  },
  choiceGlyph: {
    color: COLORS.goldDeep,
    fontSize: 18,
    width: 18,
    textAlign: 'center',
  },
  choiceText: {
    fontSize: 15,
    color: COLORS.ink,
    lineHeight: 22,
  },
  chip: {
    borderWidth: 1,
    borderRadius: 99,
    paddingHorizontal: 8,
    paddingVertical: 3,
  },
  outcomeWrap: {
    paddingHorizontal: 16,
    paddingBottom: 16,
  },
  outcomeCard: {
    borderWidth: 1,
    borderRadius: 4,
    padding: 16,
    marginBottom: 12,
  },
  outcomeText: {
    fontSize: 15,
    lineHeight: 23,
    color: COLORS.ink,
    fontStyle: 'italic',
  },
  continueBtn: {
    backgroundColor: COLORS.burgundy,
    paddingVertical: 14,
    borderRadius: 4,
    alignItems: 'center',
  },
  continueBtnText: {
    color: '#f4e6c0',
    fontSize: 18,
    fontWeight: '400',
    letterSpacing: 0.5,
  },
});
