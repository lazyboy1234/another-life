import { useEffect, useRef, useState } from "react";
import { Animated, Pressable, ScrollView, Text, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { useRouter } from "expo-router";
import { useGameStore } from "../store/gameStore";
import { computeAchievements } from "../data/achievements";
import * as Haptics from "expo-haptics";

const NEON_PURPLE = '#7A6CA4';
const NEON_CYAN = '#B7572F';
const NEON_PINK = '#7A9F6E';
const NEON_GREEN = '#D4A862';
const BG = '#1a1612';
const CARD_BG = 'rgba(255,250,240,0.06)';
const BORDER = 'rgba(138,99,40,0.3)';

const STAT_CONFIG = [
  { key: "health", label: "Health", color: NEON_PINK },
  { key: "happiness", label: "Happiness", color: NEON_CYAN },
  { key: "smarts", label: "Smarts", color: NEON_PURPLE },
  { key: "looks", label: "Looks", color: NEON_GREEN },
];

function AchievementBadge({ achievement, delay }) {
  const translateY = useRef(new Animated.Value(-60)).current;
  const opacity = useRef(new Animated.Value(0)).current;
  const scale = useRef(new Animated.Value(0.7)).current;

  useEffect(() => {
    Animated.sequence([
      Animated.delay(delay),
      Animated.parallel([
        Animated.spring(translateY, {
          toValue: 0,
          tension: 120,
          friction: 6,
          useNativeDriver: true,
        }),
        Animated.timing(opacity, {
          toValue: 1,
          duration: 300,
          useNativeDriver: true,
        }),
        Animated.spring(scale, {
          toValue: 1,
          tension: 200,
          friction: 8,
          useNativeDriver: true,
        }),
      ]),
    ]).start(() => {
      if (delay < 600) Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    });
  }, []);

  return (
    <Animated.View
      style={{
        opacity,
        transform: [{ translateY }, { scale }],
        width: "47%",
        backgroundColor: CARD_BG,
        borderWidth: 1,
        borderColor: "rgba(139,92,246,0.4)",
        borderRadius: 14,
        padding: 14,
        alignItems: "center",
        marginBottom: 12,
        shadowColor: NEON_PURPLE,
        shadowOffset: { width: 0, height: 0 },
        shadowOpacity: 0.4,
        shadowRadius: 10,
      }}
    >
      <Text style={{ fontSize: 32, marginBottom: 6 }}>{achievement.emoji}</Text>
      <Text
        style={{
          color: '#F2E9D8',
          fontSize: 12,
          fontWeight: "700",
          textAlign: "center",
          marginBottom: 4,
        }}
      >
        {achievement.title}
      </Text>
      <Text
        style={{
          color: '#8A7A60',
          fontSize: 11,
          textAlign: "center",
          lineHeight: 16,
        }}
      >
        {achievement.desc}
      </Text>
    </Animated.View>
  );
}

function StatRow({ label, color, value }) {
  const barWidth = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.timing(barWidth, {
      toValue: value / 100,
      duration: 900,
      useNativeDriver: false,
    }).start();
  }, []);

  return (
    <View style={{ marginBottom: 10 }}>
      <View
        style={{
          flexDirection: "row",
          justifyContent: "space-between",
          marginBottom: 4,
        }}
      >
        <Text style={{ color: '#8A7A60', fontSize: 13 }}>{label}</Text>
        <Text style={{ color: '#F2E9D8', fontSize: 13, fontWeight: "700" }}>
          {Math.round(value)}
        </Text>
      </View>
      <View
        style={{
          height: 6,
          backgroundColor: "#1F2937",
          borderRadius: 3,
          overflow: "hidden",
        }}
      >
        <Animated.View
          style={{
            height: "100%",
            borderRadius: 3,
            backgroundColor: color,
            width: barWidth.interpolate({
              inputRange: [0, 1],
              outputRange: ["0%", "100%"],
            }),
            shadowColor: color,
            shadowOpacity: 0.8,
            shadowRadius: 4,
          }}
        />
      </View>
    </View>
  );
}

export default function RecapScreen() {
  const insets = useSafeAreaInsets();
  const router = useRouter();

  // Individual selectors — avoids subscribing to the whole store
  const name = useGameStore((s) => s.name);
  const age = useGameStore((s) => s.age);
  const flag = useGameStore((s) => s.flag);
  const country = useGameStore((s) => s.country);
  const stats = useGameStore((s) => s.stats);
  const eventLog = useGameStore((s) => s.eventLog);
  const causeOfDeath = useGameStore((s) => s.causeOfDeath);
  const choiceCount = useGameStore((s) => s.choiceCount);
  const startNewGame = useGameStore((s) => s.startNewGame);
  const career = useGameStore((s) => s.career);
  const relationship = useGameStore((s) => s.relationship);
  const wealth = useGameStore((s) => s.wealth);
  const peakWealth = useGameStore((s) => s.peakWealth);

  // Build a snapshot for achievements (doesn't need to re-subscribe)
  const [achievements] = useState(() =>
    computeAchievements({
      name,
      age,
      flag,
      country,
      stats,
      eventLog,
      causeOfDeath,
      choiceCount,
      career,
      relationship,
      wealth,
      peakWealth,
      lowestHealth: 100,
    }),
  );

  const headerOpacity = useRef(new Animated.Value(0)).current;
  const headerTranslateY = useRef(new Animated.Value(-20)).current;
  const contentOpacity = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.sequence([
      Animated.parallel([
        Animated.timing(headerOpacity, {
          toValue: 1,
          duration: 600,
          useNativeDriver: true,
        }),
        Animated.timing(headerTranslateY, {
          toValue: 0,
          duration: 600,
          useNativeDriver: true,
        }),
      ]),
      Animated.timing(contentOpacity, {
        toValue: 1,
        duration: 400,
        useNativeDriver: true,
      }),
    ]).start();
  }, []);

  const handlePlayAgain = () => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Heavy);
    startNewGame();
    router.replace("/");
  };

  const avgStat = Math.round(
    (stats.health + stats.happiness + stats.smarts + stats.looks) / 4,
  );

  const getLifeVerdict = () => {
    if (avgStat >= 80)
      return { label: "Legendary Life", color: NEON_CYAN, emoji: "🌟" };
    if (avgStat >= 65)
      return { label: "Great Life", color: NEON_GREEN, emoji: "⭐" };
    if (avgStat >= 50)
      return { label: "Decent Life", color: NEON_PURPLE, emoji: "✨" };
    if (avgStat >= 35)
      return { label: "Rough Life", color: "#F59E0B", emoji: "⚡" };
    return { label: "Brutal Life", color: "#EF4444", emoji: "💀" };
  };

  const verdict = getLifeVerdict();

  const wealthLabel =
    wealth >= 80
      ? "Wealthy"
      : wealth >= 60
        ? "Comfortable"
        : wealth >= 40
          ? "Stable"
          : wealth >= 20
            ? "Struggling"
            : "Broke";

  return (
    <View style={{ flex: 1, backgroundColor: BG, paddingTop: insets.top }}>
      {/* Header */}
      <Animated.View
        style={{
          opacity: headerOpacity,
          transform: [{ translateY: headerTranslateY }],
          paddingHorizontal: 20,
          paddingTop: 16,
          paddingBottom: 14,
          borderBottomWidth: 1,
          borderBottomColor: BORDER,
          flexDirection: "row",
          alignItems: "center",
          gap: 12,
        }}
      >
        <Text style={{ fontSize: 28 }}>🏆</Text>
        <View style={{ flex: 1 }}>
          <Text
            style={{
              color: '#8A7A60',
              fontSize: 11,
              fontWeight: "600",
              letterSpacing: 3,
              textTransform: "uppercase",
            }}
          >
            Life Recap
          </Text>
          <Text style={{ color: '#F2E9D8', fontSize: 20, fontWeight: "800" }}>
            {name} {flag}
          </Text>
        </View>
        <View
          style={{
            backgroundColor: `${verdict.color}22`,
            borderWidth: 1,
            borderColor: `${verdict.color}66`,
            borderRadius: 20,
            paddingHorizontal: 12,
            paddingVertical: 6,
          }}
        >
          <Text
            style={{ color: verdict.color, fontSize: 12, fontWeight: "700" }}
          >
            {verdict.emoji} {verdict.label}
          </Text>
        </View>
      </Animated.View>

      <Animated.ScrollView
        style={{ opacity: contentOpacity }}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{
          paddingHorizontal: 20,
          paddingTop: 20,
          paddingBottom: insets.bottom + 28,
        }}
      >
        {/* Life stats */}
        <View
          style={{
            backgroundColor: CARD_BG,
            borderWidth: 1,
            borderColor: BORDER,
            borderRadius: 16,
            padding: 20,
            marginBottom: 16,
          }}
        >
          <Text
            style={{
              color: '#F2E9D8',
              fontSize: 14,
              fontWeight: "700",
              marginBottom: 14,
            }}
          >
            Life Stats at Death
          </Text>
          {STAT_CONFIG.map((s) => (
            <StatRow
              key={s.key}
              label={s.label}
              color={s.color}
              value={stats[s.key]}
            />
          ))}
          <StatRow label="Wealth" color="#F59E0B" value={wealth} />
        </View>

        {/* Summary grid */}
        <View
          style={{
            backgroundColor: CARD_BG,
            borderWidth: 1,
            borderColor: BORDER,
            borderRadius: 16,
            padding: 20,
            marginBottom: 16,
          }}
        >
          <Text
            style={{
              color: '#F2E9D8',
              fontSize: 14,
              fontWeight: "700",
              marginBottom: 14,
            }}
          >
            Life Summary
          </Text>
          <View style={{ flexDirection: "row", flexWrap: "wrap", gap: 10 }}>
            {[
              {
                label: "Age at Death",
                value: `${age} years`,
                color: NEON_PURPLE,
              },
              {
                label: "Country",
                value: `${flag} ${country}`,
                color: NEON_CYAN,
              },
              {
                label: "Career Peak",
                value: `${career.emoji} ${career.label}`,
                color: NEON_CYAN,
              },
              { label: "Relationship", value: relationship, color: NEON_PINK },
              { label: "Wealth", value: wealthLabel, color: "#F59E0B" },
              {
                label: "Events Lived",
                value: `${eventLog.length}`,
                color: NEON_PINK,
              },
              {
                label: "Choices Made",
                value: `${choiceCount}`,
                color: NEON_GREEN,
              },
              {
                label: "Cause of Death",
                value: causeOfDeath,
                color: "#F87171",
              },
              {
                label: "Overall Score",
                value: `${avgStat}/100`,
                color: verdict.color,
              },
            ].map((item) => (
              <View
                key={item.label}
                style={{
                  backgroundColor: "#0F172A",
                  borderWidth: 1,
                  borderColor: "#1E293B",
                  borderRadius: 12,
                  padding: 14,
                  width: "47%",
                }}
              >
                <Text
                  style={{
                    color: '#8A7A60',
                    fontSize: 11,
                    fontWeight: "500",
                    marginBottom: 4,
                  }}
                >
                  {item.label}
                </Text>
                <Text
                  style={{ color: item.color, fontSize: 12, fontWeight: "700" }}
                >
                  {item.value}
                </Text>
              </View>
            ))}
          </View>
        </View>

        {/* Achievements */}
        {achievements.length > 0 && (
          <View style={{ marginBottom: 16 }}>
            <Text
              style={{
                color: '#F2E9D8',
                fontSize: 14,
                fontWeight: "700",
                marginBottom: 14,
              }}
            >
              🏆 Achievements Unlocked{" "}
              <Text style={{ color: '#8A7A60', fontWeight: "500" }}>
                ({achievements.length})
              </Text>
            </Text>
            <View
              style={{
                flexDirection: "row",
                flexWrap: "wrap",
                justifyContent: "space-between",
              }}
            >
              {achievements.map((a, i) => (
                <AchievementBadge key={a.id} achievement={a} delay={i * 180} />
              ))}
            </View>
          </View>
        )}

        {/* Event log */}
        {eventLog.length > 0 && (
          <View
            style={{
              backgroundColor: CARD_BG,
              borderWidth: 1,
              borderColor: BORDER,
              borderRadius: 16,
              padding: 20,
              marginBottom: 24,
            }}
          >
            <Text
              style={{
                color: '#F2E9D8',
                fontSize: 14,
                fontWeight: "700",
                marginBottom: 14,
              }}
            >
              Full Life Story
            </Text>
            {eventLog.map((entry, i) => (
              <View
                key={i}
                style={{
                  marginBottom: 12,
                  paddingBottom: 12,
                  borderBottomWidth: i < eventLog.length - 1 ? 1 : 0,
                  borderBottomColor: "#1F2937",
                }}
              >
                <View
                  style={{
                    flexDirection: "row",
                    alignItems: "center",
                    gap: 8,
                    marginBottom: 4,
                  }}
                >
                  <Text style={{ fontSize: 16 }}>{entry.emoji}</Text>
                  <Text
                    style={{
                      color: '#F2E9D8',
                      fontSize: 13,
                      fontWeight: "700",
                      flex: 1,
                    }}
                  >
                    {entry.title}
                  </Text>
                  <View
                    style={{
                      backgroundColor: "#1F2937",
                      borderRadius: 10,
                      paddingHorizontal: 8,
                      paddingVertical: 3,
                    }}
                  >
                    <Text style={{ color: '#8A7A60', fontSize: 11 }}>
                      Age {entry.age}
                    </Text>
                  </View>
                </View>
                <Text
                  style={{
                    color: '#8A7A60',
                    fontSize: 12,
                    marginLeft: 24,
                    lineHeight: 18,
                  }}
                >
                  <Text style={{ color: "#374151" }}>— </Text>
                  {entry.choice}
                </Text>
                <Text
                  style={{
                    color: '#8A7A60',
                    fontSize: 12,
                    marginLeft: 24,
                    marginTop: 2,
                    fontStyle: "italic",
                  }}
                >
                  {entry.outcome}
                </Text>
              </View>
            ))}
          </View>
        )}

        {/* Play Again */}
        <Pressable
          onPress={handlePlayAgain}
          style={({ pressed }) => ({
            backgroundColor: NEON_PURPLE,
            paddingVertical: 20,
            borderRadius: 50,
            alignItems: "center",
            opacity: pressed ? 0.8 : 1,
            shadowColor: NEON_PURPLE,
            shadowOffset: { width: 0, height: 0 },
            shadowOpacity: 0.8,
            shadowRadius: 24,
            marginBottom: 8,
          })}
        >
          <Text style={{ color: "#FFFFFF", fontSize: 17, fontWeight: "700" }}>
            🔁 Start Another Life
          </Text>
        </Pressable>
        <Text
          style={{
            color: "#374151",
            fontSize: 12,
            textAlign: "center",
            marginTop: 4,
          }}
        >
          A new soul. A new story. Every time.
        </Text>
      </Animated.ScrollView>
    </View>
  );
}
