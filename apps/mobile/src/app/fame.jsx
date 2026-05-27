import { Alert, Pressable, ScrollView, Text, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { useRouter } from "expo-router";
import { useGameStore } from "../store/gameStore";
import { FAME_TIERS, SCANDAL_TYPES, BRAND_DEALS } from "../systems/fame";
import { ArrowLeft, Star } from "lucide-react-native";

const ORANGE = "#F97316";

export default function FameScreen() {
  const insets = useSafeAreaInsets();
  const router = useRouter();

  const fame = useGameStore((s) => s.fame);
  const fameTier = useGameStore((s) => s.fameTier);
  const activeScandals = useGameStore((s) => s.activeScandals);
  const socialMedia = useGameStore((s) => s.socialMedia);

  const doCommercial = useGameStore((s) => s.doCommercial);
  const doCharity = useGameStore((s) => s.doCharity);
  const doTalkShow = useGameStore((s) => s.doTalkShow);
  const postOnSocialMedia = useGameStore((s) => s.postOnSocialMedia);
  const handleScandal = useGameStore((s) => s.handleScandal);
  const retireFromPublicLife = useGameStore((s) => s.retireFromPublicLife);

  const showResult = (result) => {
    if (!result) return;
    Alert.alert(result.title || (result.ok ? "Success" : "Failed"), result.outcome || result.reason || "");
  };

  const tierData = FAME_TIERS.find((t) => t.id === fameTier) || FAME_TIERS[0];
  const totalFans = Object.values(socialMedia || {}).reduce((sum, p) => sum + (p.followers || 0), 0);
  const eligibleDeals = BRAND_DEALS.filter((d) => fame >= d.minFame);

  return (
    <View style={{ flex: 1, backgroundColor: "#FFFFFF" }}>
      {/* Header */}
      <View style={{ backgroundColor: ORANGE, paddingTop: insets.top, paddingBottom: 14, paddingHorizontal: 20, flexDirection: "row", alignItems: "center", gap: 12 }}>
        <Pressable onPress={() => router.back()} hitSlop={12}>
          <ArrowLeft size={22} color="#FFFFFF" strokeWidth={2.5} />
        </Pressable>
        <Text style={{ color: "#FFFFFF", fontSize: 18, fontWeight: "800" }}>Fame</Text>
      </View>

      <ScrollView contentContainerStyle={{ padding: 20, paddingBottom: insets.bottom + 32 }}>
        {fame === 0 ? (
          <View style={{ alignItems: "center", paddingVertical: 60 }}>
            <Star size={40} color={ORANGE} />
            <Text style={{ color: "#64748B", fontSize: 15, textAlign: "center", marginTop: 16, lineHeight: 22 }}>
              Build fame through career, social media, or special talents.
            </Text>
          </View>
        ) : (
          <>
            {/* Fame Level */}
            <View style={{ alignItems: "center", marginBottom: 28 }}>
              <Text style={{ fontSize: 56, fontWeight: "900", color: ORANGE }}>{fame}</Text>
              <Text style={{ fontSize: 16, fontWeight: "700", color: "#0F172A", marginTop: 2 }}>{tierData.emoji} {tierData.label}</Text>
              <Text style={{ fontSize: 13, color: "#64748B", marginTop: 4 }}>{totalFans.toLocaleString()} fans</Text>
            </View>

            {/* Activities */}
            <Text style={{ fontSize: 14, fontWeight: "700", color: "#0F172A", marginBottom: 10 }}>Activities</Text>
            <View style={{ flexDirection: "row", flexWrap: "wrap", gap: 8, marginBottom: 24 }}>
              {[
                { label: "Charity", onPress: () => Alert.alert("Donate", "How much?", [{ text: "Cancel" }, { text: "$1,000", onPress: () => showResult(doCharity(1000)) }, { text: "$10,000", onPress: () => showResult(doCharity(10000)) }, { text: "$50,000", onPress: () => showResult(doCharity(50000)) }]) },
                { label: "Autograph", onPress: () => showResult(doTalkShow()) },
                { label: "Podcast", onPress: () => showResult(doTalkShow()) },
                { label: "Social Media", onPress: () => Alert.alert("Post", "Choose platform", [{ text: "Cancel" }, { text: "Instagram", onPress: () => showResult(postOnSocialMedia("instagram")) }, { text: "TikTok", onPress: () => showResult(postOnSocialMedia("tiktok")) }, { text: "YouTube", onPress: () => showResult(postOnSocialMedia("youtube")) }]) },
              ].map((a) => (
                <Pressable key={a.label} onPress={a.onPress} style={({ pressed }) => ({ backgroundColor: pressed ? ORANGE : "#FFF7ED", borderWidth: 1, borderColor: ORANGE, borderRadius: 50, paddingHorizontal: 16, paddingVertical: 10 })}>
                  <Text style={{ color: ORANGE, fontSize: 13, fontWeight: "700" }}>{a.label}</Text>
                </Pressable>
              ))}
            </View>

            {/* Brand Deals */}
            {eligibleDeals.length > 0 && (
              <>
                <Text style={{ fontSize: 14, fontWeight: "700", color: "#0F172A", marginBottom: 10 }}>Brand Deals</Text>
                <View style={{ gap: 8, marginBottom: 24 }}>
                  {eligibleDeals.map((deal) => (
                    <Pressable key={deal.id} onPress={() => showResult(doCommercial(deal.id))} style={({ pressed }) => ({ backgroundColor: pressed ? "#FFF7ED" : "#F8FAFC", borderWidth: 1, borderColor: "#E2E8F0", borderRadius: 12, padding: 14, flexDirection: "row", justifyContent: "space-between", alignItems: "center" })}>
                      <Text style={{ color: "#0F172A", fontSize: 14, fontWeight: "600" }}>{deal.emoji} {deal.label}</Text>
                      <Text style={{ color: ORANGE, fontSize: 14, fontWeight: "800" }}>${deal.basePay >= 1000000 ? `${(deal.basePay / 1000000).toFixed(1)}M` : deal.basePay >= 1000 ? `${Math.round(deal.basePay / 1000)}K` : deal.basePay}</Text>
                    </Pressable>
                  ))}
                </View>
              </>
            )}

            {/* Scandals */}
            {activeScandals.length > 0 && (
              <>
                <Text style={{ fontSize: 14, fontWeight: "700", color: "#EF4444", marginBottom: 10 }}>Scandals</Text>
                <View style={{ gap: 10, marginBottom: 24 }}>
                  {activeScandals.map((scandal) => {
                    const def = SCANDAL_TYPES.find((s) => s.id === scandal.type) || SCANDAL_TYPES[0];
                    return (
                      <View key={scandal.id} style={{ backgroundColor: "#FEF2F2", borderWidth: 1, borderColor: "#FECACA", borderRadius: 12, padding: 14 }}>
                        <Text style={{ color: "#0F172A", fontSize: 14, fontWeight: "700", marginBottom: 8 }}>{def.emoji} {def.label}</Text>
                        <View style={{ flexDirection: "row", flexWrap: "wrap", gap: 6 }}>
                          {["Apologize", "Deny", "Ignore", "Deflect"].map((r) => (
                            <Pressable key={r} onPress={() => showResult(handleScandal(scandal.id, r.toLowerCase()))} style={{ backgroundColor: "#FFFFFF", borderWidth: 1, borderColor: "#E2E8F0", borderRadius: 50, paddingHorizontal: 12, paddingVertical: 6 }}>
                              <Text style={{ color: "#64748B", fontSize: 12, fontWeight: "600" }}>{r}</Text>
                            </Pressable>
                          ))}
                        </View>
                      </View>
                    );
                  })}
                </View>
              </>
            )}

            {/* Retire */}
            <Pressable onPress={() => Alert.alert("Retire?", "Fame will decay rapidly. Are you sure?", [{ text: "Cancel" }, { text: "Retire", style: "destructive", onPress: () => showResult(retireFromPublicLife()) }])} style={({ pressed }) => ({ backgroundColor: pressed ? "#FEF2F2" : "#FFFFFF", borderWidth: 1, borderColor: "#EF4444", borderRadius: 50, paddingVertical: 12, alignItems: "center" })}>
              <Text style={{ color: "#EF4444", fontSize: 14, fontWeight: "700" }}>Retire from Public Life</Text>
            </Pressable>
          </>
        )}
      </ScrollView>
    </View>
  );
}
