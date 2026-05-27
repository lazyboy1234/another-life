import { useEffect, useRef, useState } from "react";
import { Animated, Dimensions, Pressable, Text, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { useRouter } from "expo-router";
import { useGameStore } from "../store/gameStore";
import * as Haptics from "expo-haptics";

const { width: W, height: H } = Dimensions.get("window");
const NEON_PURPLE = "#8B5CF6";
const NEON_CYAN = "#06B6D4";
const BG = "#0A0A0F";
const CARD_BG = "#111827";
const BORDER = "rgba(139,92,246,0.25)";

function DustParticle({ delay }) {
  const opacity = useRef(new Animated.Value(0)).current;
  const translateX = useRef(
    new Animated.Value((Math.random() - 0.5) * 60),
  ).current;
  const translateY = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    const anim = Animated.sequence([
      Animated.delay(delay),
      Animated.parallel([
        Animated.timing(opacity, {
          toValue: 0.6,
          duration: 400,
          useNativeDriver: true,
        }),
        Animated.timing(translateY, {
          toValue: -30 - Math.random() * 40,
          duration: 1200,
          useNativeDriver: true,
        }),
        Animated.timing(translateX, {
          toValue: translateX._value + (Math.random() - 0.5) * 40,
          duration: 1200,
          useNativeDriver: true,
        }),
      ]),
      Animated.timing(opacity, {
        toValue: 0,
        duration: 500,
        useNativeDriver: true,
      }),
    ]);
    anim.start();
  }, []);

  return (
    <Animated.View
      style={{
        position: "absolute",
        bottom: 0,
        left: W / 2,
        width: 4 + Math.random() * 6,
        height: 4 + Math.random() * 6,
        borderRadius: 3,
        backgroundColor: "#4B5563",
        opacity,
        transform: [{ translateX }, { translateY }],
      }}
    />
  );
}

export default function DeathScreen() {
  const insets = useSafeAreaInsets();
  const router = useRouter();

  // Individual selectors prevent full-store re-render loops
  const name = useGameStore((s) => s.name);
  const age = useGameStore((s) => s.age);
  const causeOfDeath = useGameStore((s) => s.causeOfDeath);
  const stats = useGameStore((s) => s.stats);
  const flag = useGameStore((s) => s.flag);
  const country = useGameStore((s) => s.country);
  const career = useGameStore((s) => s.career);
  const relationship = useGameStore((s) => s.relationship);
  const wealth = useGameStore((s) => s.wealth);

  // Animation refs
  const fadeIn = useRef(new Animated.Value(0)).current;
  const tombY = useRef(new Animated.Value(-300)).current;
  const tombOpacity = useRef(new Animated.Value(0)).current;
  const slamScale = useRef(new Animated.Value(1.2)).current;
  const quakeAnim = useRef(new Animated.Value(0)).current;
  const textOpacity = useRef(new Animated.Value(0)).current;
  const btnOpacity = useRef(new Animated.Value(0)).current;
  const [dustTrigger, setDustTrigger] = useState(false);

  useEffect(() => {
    // Phase 1: dark fade in
    Animated.timing(fadeIn, {
      toValue: 1,
      duration: 1000,
      useNativeDriver: true,
    }).start(() => {
      // Phase 2: tombstone drops in
      Animated.parallel([
        Animated.spring(tombY, {
          toValue: 0,
          tension: 60,
          friction: 5,
          useNativeDriver: true,
        }),
        Animated.timing(tombOpacity, {
          toValue: 1,
          duration: 300,
          useNativeDriver: true,
        }),
      ]).start(() => {
        // Haptic slam
        Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Heavy);
        setDustTrigger(true);

        // Screen quake
        Animated.sequence([
          Animated.timing(quakeAnim, {
            toValue: 8,
            duration: 60,
            useNativeDriver: true,
          }),
          Animated.timing(quakeAnim, {
            toValue: -8,
            duration: 60,
            useNativeDriver: true,
          }),
          Animated.timing(quakeAnim, {
            toValue: 5,
            duration: 60,
            useNativeDriver: true,
          }),
          Animated.timing(quakeAnim, {
            toValue: -5,
            duration: 60,
            useNativeDriver: true,
          }),
          Animated.timing(quakeAnim, {
            toValue: 0,
            duration: 60,
            useNativeDriver: true,
          }),
        ]).start();

        // Phase 3: text and button fade in
        Animated.sequence([
          Animated.delay(400),
          Animated.timing(textOpacity, {
            toValue: 1,
            duration: 700,
            useNativeDriver: true,
          }),
          Animated.timing(btnOpacity, {
            toValue: 1,
            duration: 500,
            useNativeDriver: true,
          }),
        ]).start();
      });
    });
  }, []);

  const handleViewLife = () => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    router.replace("/recap");
  };

  const avgStat = Math.round(
    (stats.health + stats.happiness + stats.smarts + stats.looks) / 4,
  );

  const lifeRating =
    avgStat >= 80
      ? "⭐⭐⭐⭐⭐ Legendary"
      : avgStat >= 65
        ? "⭐⭐⭐⭐ Great Life"
        : avgStat >= 50
          ? "⭐⭐⭐ Decent Life"
          : avgStat >= 35
            ? "⭐⭐ Rough Life"
            : "⭐ Brutal Life";

  return (
    <Animated.View
      style={{ flex: 1, backgroundColor: "#000000", opacity: fadeIn }}
    >
      <Animated.View
        style={{
          flex: 1,
          paddingTop: insets.top,
          paddingBottom: insets.bottom,
          alignItems: "center",
          justifyContent: "center",
          transform: [{ translateX: quakeAnim }],
        }}
      >
        {/* Tombstone */}
        <Animated.View
          style={{
            transform: [{ translateY: tombY }, { scale: slamScale }],
            opacity: tombOpacity,
            alignItems: "center",
            marginBottom: 32,
            position: "relative",
          }}
        >
          <Text style={{ fontSize: 110, lineHeight: 120 }}>🪦</Text>
          {/* Dust particles */}
          {dustTrigger &&
            Array.from({ length: 16 }).map((_, i) => (
              <DustParticle key={i} delay={i * 40} />
            ))}
        </Animated.View>

        {/* Death text */}
        <Animated.View
          style={{
            opacity: textOpacity,
            alignItems: "center",
            paddingHorizontal: 32,
          }}
        >
          <Text
            style={{
              color: "#6B7280",
              fontSize: 12,
              letterSpacing: 4,
              textTransform: "uppercase",
              marginBottom: 8,
            }}
          >
            Rest in Peace
          </Text>
          <Text
            style={{
              color: "#F9FAFB",
              fontSize: 32,
              fontWeight: "900",
              marginBottom: 4,
              textAlign: "center",
            }}
          >
            {name}
          </Text>
          <View
            style={{
              flexDirection: "row",
              alignItems: "center",
              gap: 6,
              marginBottom: 6,
            }}
          >
            <Text style={{ fontSize: 18 }}>{flag}</Text>
            <Text style={{ color: "#9CA3AF", fontSize: 15 }}>{country}</Text>
          </View>

          {/* Dates */}
          <View
            style={{
              flexDirection: "row",
              alignItems: "center",
              gap: 8,
              marginVertical: 12,
              backgroundColor: CARD_BG,
              borderWidth: 1,
              borderColor: BORDER,
              borderRadius: 30,
              paddingHorizontal: 20,
              paddingVertical: 10,
            }}
          >
            <Text style={{ color: "#D1D5DB", fontSize: 14, fontWeight: "600" }}>
              Lived {age} years
            </Text>
            <View
              style={{ width: 1, height: 16, backgroundColor: "#374151" }}
            />
            <Text style={{ color: "#D1D5DB", fontSize: 14, fontWeight: "600" }}>
              {lifeRating}
            </Text>
          </View>

          {/* Cause of death */}
          <Text
            style={{
              color: "#6B7280",
              fontSize: 14,
              textAlign: "center",
              lineHeight: 22,
              marginBottom: 28,
            }}
          >
            Departed {causeOfDeath}.
          </Text>

          {/* CTA */}
          <Animated.View
            style={{ opacity: btnOpacity, alignItems: "center", gap: 12 }}
          >
            <Pressable
              onPress={handleViewLife}
              style={({ pressed }) => ({
                backgroundColor: NEON_PURPLE,
                paddingHorizontal: 52,
                paddingVertical: 18,
                borderRadius: 50,
                opacity: pressed ? 0.8 : 1,
                shadowColor: NEON_PURPLE,
                shadowOffset: { width: 0, height: 0 },
                shadowOpacity: 0.8,
                shadowRadius: 24,
              })}
            >
              <Text
                style={{ color: "#FFFFFF", fontSize: 17, fontWeight: "700" }}
              >
                🏆 View Life Recap
              </Text>
            </Pressable>
          </Animated.View>
        </Animated.View>
      </Animated.View>
    </Animated.View>
  );
}
