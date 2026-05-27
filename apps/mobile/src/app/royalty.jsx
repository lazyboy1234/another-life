import { Alert, Pressable, ScrollView, Text, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { useRouter } from "expo-router";
import { useGameStore } from "../store/gameStore";
import { ROYAL_TITLES } from "../systems/royalty";
import { ArrowLeft, Crown } from "lucide-react-native";

const PURPLE = "#A855F7";

export default function RoyaltyScreen() {
  const insets = useSafeAreaInsets();
  const router = useRouter();

  const royalTitle = useGameStore((s) => s.royalTitle);
  const respect = useGameStore((s) => s.respect);
  const isMonarch = useGameStore((s) => s.isMonarch);
  const isExiled = useGameStore((s) => s.isExiled);
  const hasAbdicated = useGameStore((s) => s.hasAbdicated);
  const reignYears = useGameStore((s) => s.reignYears);
  const monarchyCountry = useGameStore((s) => s.monarchyCountry);
  const age = useGameStore((s) => s.age);
  const gender = useGameStore((s) => s.gender);

  const publicService = useGameStore((s) => s.publicService);
  const executeSubject = useGameStore((s) => s.executeSubject);
  const abdicate = useGameStore((s) => s.abdicate);

  const showResult = (result) => {
    if (!result) return;
    Alert.alert(result.title || (result.ok ? "Success" : "Failed"), result.outcome || result.reason || "");
  };

  const titleDef = royalTitle ? ROYAL_TITLES.find((t) => t.id === royalTitle) : null;
  const displayTitle = titleDef ? (gender === "female" ? titleDef.labelFemale : titleDef.label) : null;
  const isRoyal = !!royalTitle && !isExiled && !hasAbdicated;

  return (
    <View style={{ flex: 1, backgroundColor: '#F2E9D8' }}>
      {/* Header */}
      <View style={{ backgroundColor: '#F2E9D8', paddingTop: insets.top + 12, paddingBottom: 14, paddingHorizontal: 20, flexDirection: "row", alignItems: "center", gap: 14 }}>
        <Pressable onPress={() => router.back()} hitSlop={12}>
          <ArrowLeft size={22} color="#FFFFFF" strokeWidth={2} />
        </Pressable>
        <Text style={{ color: "#FFFFFF", fontSize: 18, fontWeight: "700" }}>Royalty</Text>
      </View>

      <ScrollView contentContainerStyle={{ padding: 20, paddingBottom: insets.bottom + 32 }}>
        {isRoyal ? (
          <View>
            {/* Title & Info */}
            <View style={{ alignItems: "center", marginBottom: 24 }}>
              <Crown size={36} color={PURPLE} strokeWidth={1.5} />
              <Text style={{ fontSize: 22, fontWeight: "800", color: "#0F172A", marginTop: 8 }}>{displayTitle}</Text>
              <Text style={{ fontSize: 14, color: "#64748B", marginTop: 2 }}>{monarchyCountry}</Text>
            </View>

            {/* Stats */}
            <View style={{ flexDirection: "row", justifyContent: "space-around", marginBottom: 28 }}>
              <View style={{ alignItems: "center" }}>
                <Text style={{ fontSize: 20, fontWeight: "700", color: "#0F172A" }}>{Math.round(respect)}%</Text>
                <Text style={{ fontSize: 12, color: "#64748B" }}>Popularity</Text>
              </View>
              {isMonarch && (
                <View style={{ alignItems: "center" }}>
                  <Text style={{ fontSize: 20, fontWeight: "700", color: "#0F172A" }}>{reignYears}</Text>
                  <Text style={{ fontSize: 12, color: "#64748B" }}>Reign Years</Text>
                </View>
              )}
            </View>

            {/* Actions */}
            <View style={{ gap: 10 }}>
              <Pressable
                onPress={() => showResult(publicService())}
                style={{ backgroundColor: '#F2E9D8', borderRadius: 4, paddingVertical: 14, alignItems: "center" }}
              >
                <Text style={{ color: "#FFFFFF", fontSize: 15, fontWeight: "700" }}>Public Service</Text>
              </Pressable>

              {titleDef?.canExecute && isMonarch && age >= 16 && (
                <Pressable
                  onPress={() => {
                    Alert.alert("Execute Subject", "Order an execution?", [
                      { text: "Cancel" },
                      { text: "Execute", style: "destructive", onPress: () => showResult(executeSubject("a subject")) },
                    ]);
                  }}
                  style={{ backgroundColor: "#EF4444", borderRadius: 4, paddingVertical: 14, alignItems: "center" }}
                >
                  <Text style={{ color: "#FFFFFF", fontSize: 15, fontWeight: "700" }}>Execute</Text>
                </Pressable>
              )}

              <Pressable
                onPress={() => {
                  Alert.alert("Abdicate?", "This is irreversible. You will lose all royal privileges.", [
                    { text: "Cancel" },
                    { text: "Abdicate", style: "destructive", onPress: () => showResult(abdicate()) },
                  ]);
                }}
                disabled={age < 18}
                style={{ borderWidth: 1.5, borderColor: "#E2E8F0", borderRadius: 4, paddingVertical: 14, alignItems: "center", opacity: age < 18 ? 0.4 : 1 }}
              >
                <Text style={{ color: "#64748B", fontSize: 15, fontWeight: "600" }}>Abdicate</Text>
              </Pressable>
            </View>
          </View>
        ) : (
          <View style={{ alignItems: "center", paddingTop: 60 }}>
            <Crown size={48} color="#E2E8F0" strokeWidth={1.5} />
            <Text style={{ fontSize: 17, fontWeight: "700", color: "#0F172A", marginTop: 16 }}>You are not of royal blood.</Text>
            <Text style={{ fontSize: 13, color: "#64748B", marginTop: 8, textAlign: "center", lineHeight: 20 }}>
              Try being born in a monarchy country: UK, Spain, Sweden, Japan, Saudi Arabia, or Thailand.
            </Text>
          </View>
        )}
      </ScrollView>
    </View>
  );
}
