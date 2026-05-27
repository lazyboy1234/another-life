import { useState } from "react";
import { Alert, Pressable, ScrollView, Text, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { useRouter } from "expo-router";
import { useGameStore } from "../store/gameStore";
import { ArrowLeft, Crosshair } from "lucide-react-native";
import { MAFIA_FAMILIES, MAFIA_RANKS } from "../systems/mafia";

const EMPTY_MEMBERS = Object.freeze([]);
const SLATE = "#64748B";
const TEXT = "#0F172A";
const BORDER = "#E2E8F0";

export default function MafiaScreen() {
  const insets = useSafeAreaInsets();
  const router = useRouter();

  const mafiaFamily = useGameStore((s) => s.mafiaFamily);
  const mafiaRank = useGameStore((s) => s.mafiaRank);
  const mafiaStanding = useGameStore((s) => s.mafiaStanding ?? 0);
  const mafiaIsRat = useGameStore((s) => s.mafiaIsRat ?? false);
  const mafiaRatEvidence = useGameStore((s) => s.mafiaRatEvidence ?? 0);
  const mafiaMembers = useGameStore((s) => s.mafiaMembers) ?? EMPTY_MEMBERS;
  const mafiaWitsec = useGameStore((s) => s.mafiaWitsec ?? false);
  const age = useGameStore((s) => s.age);

  const mafiaJoinFamily = useGameStore((s) => s.mafiaJoinFamily);
  const mafiaLeaveFamily = useGameStore((s) => s.mafiaLeaveFamily);
  const mafiaCheckPromotion = useGameStore((s) => s.mafiaCheckPromotion);
  const mafiaDoExtortion = useGameStore((s) => s.mafiaDoExtortion);
  const mafiaDoHit = useGameStore((s) => s.mafiaDoHit);
  const mafiaWhackMember = useGameStore((s) => s.mafiaWhackMember);
  const mafiaBecomeRat = useGameStore((s) => s.mafiaBecomeRat);
  const mafiaCollectEvidence = useGameStore((s) => s.mafiaCollectEvidence);
  const mafiaTurnInEvidence = useGameStore((s) => s.mafiaTurnInEvidence);
  const mafiaEnterWitsec = useGameStore((s) => s.mafiaEnterWitsec);

  const [selectedMember, setSelectedMember] = useState(null);

  const familyObj = MAFIA_FAMILIES.find((f) => f.id === mafiaFamily) || null;
  const rankObj = MAFIA_RANKS.find((r) => r.id === mafiaRank) || null;
  const aliveMembers = mafiaMembers.filter((m) => m.alive);

  function showResult(result) {
    if (!result) return;
    if (result.reason) Alert.alert("Cannot", result.reason);
    else if (result.outcome) Alert.alert(result.title || "Result", result.outcome);
  }

  function handleJoin(familyId) {
    const family = MAFIA_FAMILIES.find((f) => f.id === familyId);
    Alert.alert(`Join ${family?.name}?`, "This is a lifetime commitment.", [
      { text: "Cancel", style: "cancel" },
      { text: "Join", style: "destructive", onPress: () => showResult(mafiaJoinFamily?.(familyId)) },
    ]);
  }

  function handleLeave() {
    Alert.alert("Leave Family?", "Leaving a crime family can be fatal.", [
      { text: "Cancel", style: "cancel" },
      { text: "Leave", style: "destructive", onPress: () => showResult(mafiaLeaveFamily?.()) },
    ]);
  }

  function ActionRow({ label, onPress, disabled }) {
    return (
      <Pressable
        onPress={onPress}
        disabled={disabled}
        style={({ pressed }) => ({
          paddingVertical: 14,
          paddingHorizontal: 16,
          borderBottomWidth: 1,
          borderBottomColor: BORDER,
          backgroundColor: pressed ? "#F1F5F9" : "#FFFFFF",
          opacity: disabled ? 0.4 : 1,
        })}
      >
        <Text style={{ color: TEXT, fontSize: 15, fontWeight: "500" }}>{label}</Text>
      </Pressable>
    );
  }

  return (
    <View style={{ flex: 1, backgroundColor: '#F2E9D8', paddingTop: insets.top }}>
      {/* Header */}
      <View style={{ backgroundColor: '#F2E9D8', paddingHorizontal: 20, paddingVertical: 14, flexDirection: "row", alignItems: "center" }}>
        <Pressable onPress={() => router.back()} style={{ marginRight: 12 }}>
          <ArrowLeft size={22} color="#FFFFFF" strokeWidth={2} />
        </Pressable>
        <Text style={{ color: "#FFFFFF", fontSize: 18, fontWeight: "700" }}>Mafia</Text>
      </View>

      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingBottom: insets.bottom + 24 }}>
        {/* In a family */}
        {mafiaFamily && (
          <>
            {/* Status */}
            <View style={{ padding: 20, borderBottomWidth: 1, borderBottomColor: BORDER }}>
              <Text style={{ color: SLATE, fontSize: 13, fontWeight: "600", marginBottom: 4 }}>
                {rankObj?.name || "Associate"} — {familyObj?.name || "Unknown Family"}
              </Text>
              <Text style={{ color: TEXT, fontSize: 15 }}>Standing: {mafiaStanding}</Text>
              {mafiaWitsec && <Text style={{ color: "#16A34A", fontSize: 13, marginTop: 4 }}>In Witness Protection</Text>}
            </View>

            {/* Actions */}
            <ActionRow label="Extortion" onPress={() => showResult(mafiaDoExtortion?.("shakedown"))} />
            <ActionRow label="Hit" onPress={() => showResult(mafiaDoHit?.("do_it"))} />
            <ActionRow label="Whack" onPress={() => {
              if (aliveMembers.length === 0) {
                Alert.alert("No members", "No alive members to target.");
                return;
              }
              const target = selectedMember || aliveMembers[0]?.id;
              showResult(mafiaWhackMember?.(target));
            }} />
            <ActionRow label="Promote" onPress={() => showResult(mafiaCheckPromotion?.())} />
            <ActionRow label="Leave" onPress={handleLeave} />

            {/* Member selector */}
            {aliveMembers.length > 0 && (
              <View style={{ padding: 20, borderTopWidth: 1, borderTopColor: BORDER }}>
                <Text style={{ color: SLATE, fontSize: 12, marginBottom: 8 }}>Target member:</Text>
                <View style={{ flexDirection: "row", flexWrap: "wrap", gap: 8 }}>
                  {aliveMembers.map((m) => (
                    <Pressable
                      key={m.id}
                      onPress={() => setSelectedMember(m.id)}
                      style={{
                        paddingHorizontal: 12,
                        paddingVertical: 6,
                        borderRadius: 4,
                        borderWidth: 1,
                        borderColor: selectedMember === m.id ? SLATE : BORDER,
                        backgroundColor: selectedMember === m.id ? "#F1F5F9" : "#FFFFFF",
                      }}
                    >
                      <Text style={{ color: TEXT, fontSize: 13 }}>{m.name}</Text>
                    </Pressable>
                  ))}
                </View>
              </View>
            )}
          </>
        )}

        {/* Not in a family */}
        {!mafiaFamily && (
          <>
            {age < 18 ? (
              <View style={{ padding: 20 }}>
                <Text style={{ color: SLATE, fontSize: 15 }}>The underworld doesn't recruit kids.</Text>
                <Text style={{ color: "#94A3B8", fontSize: 13, marginTop: 8 }}>Requirements: Age 18+, 5+ crimes committed</Text>
              </View>
            ) : (
              <>
                <View style={{ padding: 20, borderBottomWidth: 1, borderBottomColor: BORDER }}>
                  <Text style={{ color: "#94A3B8", fontSize: 12 }}>Requirements: Age 18+, 5+ crimes committed</Text>
                </View>
                {MAFIA_FAMILIES.map((f) => (
                  <Pressable
                    key={f.id}
                    onPress={() => handleJoin(f.id)}
                    style={({ pressed }) => ({
                      paddingVertical: 14,
                      paddingHorizontal: 20,
                      borderBottomWidth: 1,
                      borderBottomColor: BORDER,
                      backgroundColor: pressed ? "#F1F5F9" : "#FFFFFF",
                    })}
                  >
                    <Text style={{ color: TEXT, fontSize: 15, fontWeight: "500" }}>{f.name}</Text>
                    <Text style={{ color: SLATE, fontSize: 13 }}>{f.region}</Text>
                  </Pressable>
                ))}
              </>
            )}
          </>
        )}

        {/* Rat / Informant options */}
        {(mafiaFamily || mafiaIsRat) && (
          <View style={{ borderTopWidth: 1, borderTopColor: BORDER, marginTop: 8 }}>
            <View style={{ padding: 20, paddingBottom: 8 }}>
              <Text style={{ color: SLATE, fontSize: 13, fontWeight: "600" }}>Informant</Text>
            </View>
            {mafiaIsRat && (
              <View style={{ paddingHorizontal: 20, paddingBottom: 8 }}>
                <Text style={{ color: TEXT, fontSize: 13 }}>Evidence: {mafiaRatEvidence}%</Text>
              </View>
            )}
            {!mafiaIsRat && mafiaFamily && (
              <ActionRow label="Become Informant" onPress={() => {
                Alert.alert("Become a Rat?", "You will secretly collect evidence against the family.", [
                  { text: "Cancel", style: "cancel" },
                  { text: "Do It", style: "destructive", onPress: () => showResult(mafiaBecomeRat?.(true)) },
                ]);
              }} />
            )}
            {mafiaIsRat && (
              <>
                <ActionRow label="Collect Evidence" onPress={() => {
                  const target = selectedMember || aliveMembers[0]?.id;
                  if (!target) { Alert.alert("No target", "Select a member first."); return; }
                  showResult(mafiaCollectEvidence?.(target));
                }} />
                <ActionRow label="Turn In Evidence" onPress={() => showResult(mafiaTurnInEvidence?.())} disabled={mafiaRatEvidence < 100} />
              </>
            )}
            {!mafiaFamily && !mafiaWitsec && mafiaIsRat && (
              <ActionRow label="Enter Witness Protection" onPress={() => {
                Alert.alert("Enter WITSEC?", "You will be relocated with a new identity.", [
                  { text: "Cancel", style: "cancel" },
                  { text: "Enter", onPress: () => showResult(mafiaEnterWitsec?.("United States")) },
                ]);
              }} />
            )}
          </View>
        )}
      </ScrollView>
    </View>
  );
}
