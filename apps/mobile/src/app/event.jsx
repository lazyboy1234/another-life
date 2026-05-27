import { useCallback, useEffect, useRef, useState } from "react";
import { Animated, Pressable, ScrollView, Text, View, StyleSheet } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { useRouter } from "expo-router";
import { useGameStore } from "../store/gameStore";
import * as Haptics from "expo-haptics";
import {
  AgeIllustration,
  MoneyIllustration,
  HeartIllustration,
  SchoolIllustration,
  TrophyIllustration,
  PartyIllustration,
  SadIllustration,
  CrimeIllustration,
} from "../components/Illustrations";

const CHOICE_COLORS = ["#22C55E", "#3B82F6", "#EC4899", "#F59E0B"];

function getEventIllustration(emoji, age) {
  if (/💰|💵|🤑/.test(emoji)) return <MoneyIllustration size={80} />;
  if (/❤️|💕|💋/.test(emoji)) return <HeartIllustration size={80} />;
  if (/🎓|📚|🏫/.test(emoji)) return <SchoolIllustration size={80} />;
  if (/🏆|⭐|🥇/.test(emoji)) return <TrophyIllustration size={80} />;
  if (/🎉|🎊|🥳/.test(emoji)) return <PartyIllustration size={80} />;
  if (/😢|😭|💔/.test(emoji)) return <SadIllustration size={80} />;
  if (/🔪|💀|🚔/.test(emoji)) return <CrimeIllustration size={80} />;
  return <AgeIllustration age={age} size={80} />;
}

function EffectPill({ label, value }) {
  const positive = value > 0;
  const color = positive ? "#22C55E" : "#EF4444";
  return (
    <View style={[styles.pill, { backgroundColor: positive ? "#F0FDF4" : "#FEF2F2", borderColor: positive ? "#BBF7D0" : "#FECACA" }]}>
      <Text style={{ color, fontSize: 11, fontWeight: "700" }}>
        {label} {positive ? "+" : ""}{value}
      </Text>
    </View>
  );
}

function ChoiceButton({ choice, index, onSelect, disabled }) {
  const scale = useRef(new Animated.Value(1)).current;
  const color = CHOICE_COLORS[index % CHOICE_COLORS.length];

  const handlePress = useCallback(() => {
    if (disabled) return;
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    Animated.sequence([
      Animated.timing(scale, { toValue: 0.96, duration: 70, useNativeDriver: true }),
      Animated.spring(scale, { toValue: 1, tension: 300, friction: 5, useNativeDriver: true }),
    ]).start();
    onSelect(index);
  }, [disabled, index]);

  return (
    <Animated.View style={{ transform: [{ scale }], marginBottom: 10 }}>
      <Pressable onPress={handlePress} disabled={disabled} style={[styles.choiceBtn, { borderColor: color, opacity: disabled ? 0.5 : 1 }]}>
        <View style={[styles.choiceBadge, { backgroundColor: color }]}>
          <Text style={styles.choiceBadgeText}>{String.fromCharCode(65 + index)}</Text>
        </View>
        <View style={{ flex: 1 }}>
          <Text style={styles.choiceText}>{choice.text}</Text>
          <View style={{ flexDirection: "row", flexWrap: "wrap", gap: 6, marginTop: 6 }}>
            {Object.entries(choice.effects || {}).map(([key, val]) => (
              <EffectPill key={key} label={key} value={val} />
            ))}
          </View>
        </View>
      </Pressable>
    </Animated.View>
  );
}

export default function EventScreen() {
  const insets = useRef(useSafeAreaInsets()).current;
  const router = useRouter();

  const pendingEvent = useGameStore((s) => s.pendingEvent);
  const age = useGameStore((s) => s.age);
  const resolveEvent = useGameStore((s) => s.resolveEvent);

  const [phase, setPhase] = useState("question");
  const [selectedIndex, setSelectedIndex] = useState(null);
  const [diedAfterEvent, setDiedAfterEvent] = useState(false);
  const [choiceData, setChoiceData] = useState(null);
  const hasResolved = useRef(false);

  const cardY = useRef(new Animated.Value(50)).current;
  const cardAlpha = useRef(new Animated.Value(0)).current;
  const outcomeAlpha = useRef(new Animated.Value(0)).current;
  const outcomeScale = useRef(new Animated.Value(0.88)).current;

  useEffect(() => {
    Animated.parallel([
      Animated.timing(cardAlpha, { toValue: 1, duration: 350, useNativeDriver: true }),
      Animated.spring(cardY, { toValue: 0, tension: 90, friction: 8, useNativeDriver: true }),
    ]).start();
  }, []);

  useEffect(() => {
    if (!pendingEvent && phase === "question" && !hasResolved.current) {
      router.back();
    }
  }, [pendingEvent, phase]);

  const handleSelect = useCallback((index) => {
    if (hasResolved.current) return;
    hasResolved.current = true;

    const event = pendingEvent;
    const choice = event?.choices[index];
    setSelectedIndex(index);
    setChoiceData(choice);

    const result = resolveEvent(index);
    setDiedAfterEvent(result?.died || false);
    setPhase("outcome");

    Animated.parallel([
      Animated.timing(outcomeAlpha, { toValue: 1, duration: 450, useNativeDriver: true }),
      Animated.spring(outcomeScale, { toValue: 1, tension: 110, friction: 7, useNativeDriver: true }),
    ]).start();
  }, [pendingEvent, resolveEvent]);

  const handleContinue = useCallback(() => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    if (diedAfterEvent) {
      router.replace("/death");
    } else {
      router.back();
    }
  }, [diedAfterEvent]);

  if (!pendingEvent && phase === "question") {
    return <View style={styles.container} />;
  }

  const event = pendingEvent || {};

  return (
    <View style={styles.container}>
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingTop: insets.top + 16, paddingHorizontal: 20, paddingBottom: insets.bottom + 32 }}
        keyboardShouldPersistTaps="handled"
      >
        {/* Contextual Illustration */}
        <View style={styles.illustrationWrap}>
          {getEventIllustration(event.emoji || "", age)}
        </View>

        {/* Header */}
        <View style={styles.header}>
          <Text style={styles.ageLabel}>Age {age} · Life Event</Text>
          <Text style={styles.title}>{event.title}</Text>
        </View>

        {/* Description card */}
        <Animated.View style={[styles.descCard, { opacity: cardAlpha, transform: [{ translateY: cardY }] }]}>
          <Text style={styles.descText}>{event.description}</Text>
        </Animated.View>

        {/* Choices */}
        {phase === "question" && (
          <View>
            <Text style={styles.sectionLabel}>What do you do?</Text>
            {event.choices?.map((c, i) => (
              <ChoiceButton key={i} choice={c} index={i} onSelect={handleSelect} disabled={false} />
            ))}
          </View>
        )}

        {/* Outcome */}
        {phase === "outcome" && choiceData && (
          <Animated.View style={{ opacity: outcomeAlpha, transform: [{ scale: outcomeScale }] }}>
            <View style={styles.recapRow}>
              <View style={[styles.recapBadge, { backgroundColor: CHOICE_COLORS[selectedIndex % CHOICE_COLORS.length] }]}>
                <Text style={styles.choiceBadgeText}>{String.fromCharCode(65 + selectedIndex)}</Text>
              </View>
              <Text style={styles.recapText}>{choiceData.text}</Text>
            </View>

            <View style={[styles.outcomeCard, { borderColor: diedAfterEvent ? "#FECACA" : "#BBF7D0", backgroundColor: diedAfterEvent ? "#FEF2F2" : "#F0FDF4" }]}>
              <Text style={styles.outcomeLabel}>{diedAfterEvent ? "💀 Fatal Outcome" : "📖 What Happened"}</Text>
              <Text style={styles.outcomeText}>{choiceData.outcome}</Text>
              {Object.keys(choiceData.effects || {}).length > 0 && (
                <View style={{ flexDirection: "row", flexWrap: "wrap", gap: 8, marginTop: 10 }}>
                  {Object.entries(choiceData.effects).map(([key, val]) => (
                    <EffectPill key={key} label={key} value={val} />
                  ))}
                </View>
              )}
            </View>

            <Pressable onPress={handleContinue} style={({ pressed }) => [styles.continueBtn, { backgroundColor: diedAfterEvent ? "#EF4444" : "#22C55E", opacity: pressed ? 0.82 : 1 }]}>
              <Text style={styles.continueBtnText}>{diedAfterEvent ? "💀  View Your Life" : "Continue Life  →"}</Text>
            </Pressable>
          </Animated.View>
        )}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#FFFFFF" },
  illustrationWrap: { alignItems: "center", marginBottom: 16 },
  header: { alignItems: "center", marginBottom: 18 },
  ageLabel: { fontSize: 11, fontWeight: "700", letterSpacing: 2, textTransform: "uppercase", color: "#94A3B8" },
  title: { fontSize: 20, fontWeight: "800", color: "#0F172A", marginTop: 4, textAlign: "center" },
  descCard: { backgroundColor: "#F8FAFC", borderWidth: 1, borderColor: "#E2E8F0", borderRadius: 16, padding: 18, marginBottom: 22 },
  descText: { color: "#334155", fontSize: 15, lineHeight: 24 },
  sectionLabel: { fontSize: 11, fontWeight: "700", letterSpacing: 2, textTransform: "uppercase", color: "#94A3B8", marginBottom: 12 },
  choiceBtn: { backgroundColor: "#FFFFFF", borderWidth: 1, borderRadius: 14, padding: 14, flexDirection: "row", alignItems: "flex-start", gap: 12 },
  choiceBadge: { width: 28, height: 28, borderRadius: 14, alignItems: "center", justifyContent: "center" },
  choiceBadgeText: { color: "#FFFFFF", fontSize: 12, fontWeight: "800" },
  choiceText: { fontSize: 15, fontWeight: "600", color: "#0F172A", lineHeight: 22 },
  pill: { borderWidth: 1, borderRadius: 99, paddingHorizontal: 8, paddingVertical: 3 },
  recapRow: { flexDirection: "row", alignItems: "center", gap: 10, backgroundColor: "#F8FAFC", borderWidth: 1, borderColor: "#E2E8F0", borderRadius: 12, padding: 12, marginBottom: 14 },
  recapBadge: { width: 26, height: 26, borderRadius: 13, alignItems: "center", justifyContent: "center" },
  recapText: { color: "#64748B", fontSize: 13, flex: 1, fontStyle: "italic" },
  outcomeCard: { borderWidth: 1, borderRadius: 16, padding: 18, marginBottom: 16 },
  outcomeLabel: { fontSize: 10, fontWeight: "700", letterSpacing: 2, textTransform: "uppercase", color: "#64748B", marginBottom: 8 },
  outcomeText: { color: "#0F172A", fontSize: 15, lineHeight: 24 },
  continueBtn: { paddingVertical: 17, borderRadius: 50, alignItems: "center" },
  continueBtnText: { color: "#FFFFFF", fontSize: 16, fontWeight: "700" },
});
