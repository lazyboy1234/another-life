import { useState } from "react";
import { Pressable, Text, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { useRouter } from "expo-router";
import { useGameStore } from "../store/gameStore";

export default function BirthScreen() {
  const insets = useSafeAreaInsets();
  const router = useRouter();
  const startNewGame = useGameStore((s) => s.startNewGame);
  const name = useGameStore((s) => s.name);
  const country = useGameStore((s) => s.country);
  const flag = useGameStore((s) => s.flag);

  const [born, setBorn] = useState(false);

  const handleStart = () => {
    startNewGame();
    setBorn(true);
  };

  const handleBegin = () => {
    router.replace("/life");
  };

  return (
    <View
      style={{
        flex: 1,
        backgroundColor: "#FFFFFF",
        alignItems: "center",
        justifyContent: "center",
        paddingTop: insets.top,
        paddingBottom: insets.bottom,
      }}
    >
      {!born ? (
        <View style={{ alignItems: "center" }}>
          <Text style={{ fontSize: 64, marginBottom: 24 }}>🌟</Text>
          <Text
            style={{
              fontSize: 32,
              fontWeight: "800",
              color: "#0F172A",
              marginBottom: 8,
            }}
          >
            Another Life
          </Text>
          <Text
            style={{ fontSize: 16, color: "#64748B", marginBottom: 48 }}
          >
            Who will you be?
          </Text>
          <Pressable
            onPress={handleStart}
            style={({ pressed }) => ({
              backgroundColor: "#22C55E",
              paddingHorizontal: 48,
              height: 56,
              borderRadius: 50,
              alignItems: "center",
              justifyContent: "center",
              opacity: pressed ? 0.85 : 1,
            })}
          >
            <Text style={{ color: "#FFFFFF", fontSize: 17, fontWeight: "700" }}>
              Start New Life
            </Text>
          </Pressable>
          <Text style={{ color: "#94A3B8", fontSize: 13, marginTop: 24 }}>
            Every life is different
          </Text>
        </View>
      ) : (
        <View style={{ alignItems: "center" }}>
          <Text style={{ fontSize: 48, marginBottom: 16 }}>{flag}</Text>
          <Text
            style={{
              fontSize: 28,
              fontWeight: "800",
              color: "#0F172A",
              marginBottom: 8,
            }}
          >
            {name}
          </Text>
          <Text style={{ fontSize: 15, color: "#64748B", marginBottom: 48 }}>
            {country}
          </Text>
          <Pressable
            onPress={handleBegin}
            style={({ pressed }) => ({
              backgroundColor: "#22C55E",
              paddingHorizontal: 48,
              height: 56,
              borderRadius: 50,
              alignItems: "center",
              justifyContent: "center",
              opacity: pressed ? 0.85 : 1,
            })}
          >
            <Text style={{ color: "#FFFFFF", fontSize: 17, fontWeight: "700" }}>
              Begin!
            </Text>
          </Pressable>
          <Pressable onPress={handleStart} style={{ marginTop: 20 }}>
            <Text style={{ color: "#94A3B8", fontSize: 13 }}>
              Reroll character
            </Text>
          </Pressable>
        </View>
      )}
    </View>
  );
}
