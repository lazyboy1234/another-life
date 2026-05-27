import { useState } from "react";
import { Alert, Pressable, ScrollView, Text, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { useRouter } from "expo-router";
import { useGameStore } from "../store/gameStore";
import { SUBJECTS, MAJORS } from "../systems/education";
import { ArrowLeft, GraduationCap } from "lucide-react-native";

const VIOLET = "#8B5CF6";

const GRAD_TYPES = [
  { id: "graduate", label: "Graduate School" },
  { id: "business", label: "Business School (MBA)" },
  { id: "law", label: "Law School" },
  { id: "medical", label: "Medical School" },
  { id: "dental", label: "Dental School" },
  { id: "nursing", label: "Nursing School" },
  { id: "pharmacy", label: "Pharmacy School" },
  { id: "veterinary", label: "Veterinary School" },
];

export default function EducationScreen() {
  const insets = useSafeAreaInsets();
  const router = useRouter();
  const [showMajorPicker, setShowMajorPicker] = useState(false);

  const age = useGameStore((s) => s.age) ?? 0;
  const currentSchool = useGameStore((s) => s.eduDeepCurrentSchool) ?? null;
  const grades = useGameStore((s) => s.eduDeepGrades) ?? 70;
  const degreeHighest = useGameStore((s) => s.eduDeepDegreeHighest) ?? "none";
  const droppedOut = useGameStore((s) => s.eduDeepDroppedOut) ?? false;
  const expelled = useGameStore((s) => s.eduDeepExpelled) ?? false;
  const hasGed = useGameStore((s) => s.eduDeepHasGed) ?? false;

  const eduStudyHarder = useGameStore((s) => s.eduStudyHarder);
  const eduDropOut = useGameStore((s) => s.eduDropOut);
  const eduApplyUniversity = useGameStore((s) => s.eduApplyUniversity);
  const eduApplyGraduateSchool = useGameStore((s) => s.eduApplyGraduateSchool);
  const eduApplyCommunityCollege = useGameStore((s) => s.eduApplyCommunityCollege);
  const eduGetGed = useGameStore((s) => s.eduGetGed);

  const showResult = (result) => {
    if (!result) return;
    Alert.alert(result.title || (result.ok ? "Success" : "Failed"), result.outcome || result.reason || "");
  };

  const isEnrolled = !!currentSchool;

  return (
    <View style={{ flex: 1, backgroundColor: '#F2E9D8', paddingTop: insets.top }}>
      {/* Header */}
      <View style={{ backgroundColor: '#F2E9D8', paddingHorizontal: 16, paddingVertical: 14, flexDirection: "row", alignItems: "center", gap: 12 }}>
        <Pressable onPress={() => router.back()} hitSlop={8}>
          <ArrowLeft size={22} color="#FFFFFF" strokeWidth={2} />
        </Pressable>
        <Text style={{ color: "#FFFFFF", fontSize: 18, fontWeight: "700" }}>Education</Text>
      </View>

      <ScrollView contentContainerStyle={{ padding: 20, paddingBottom: insets.bottom + 32 }}>
        {/* Age gate */}
        {age < 6 ? (
          <View style={{ alignItems: "center", marginTop: 40 }}>
            <GraduationCap size={40} color={VIOLET} strokeWidth={1.5} />
            <Text style={{ fontSize: 16, fontWeight: "600", color: "#0F172A", marginTop: 12 }}>School starts at age 6!</Text>
          </View>
        ) : (
          <>
            {/* Current status */}
            <View style={{ marginBottom: 20 }}>
              <Text style={{ fontSize: 15, fontWeight: "700", color: "#0F172A" }}>
                {isEnrolled ? `Grade: ${Math.round(grades)}%` : "Not enrolled"}
              </Text>
              {degreeHighest !== "none" && (
                <Text style={{ fontSize: 13, color: "#64748B", marginTop: 2 }}>
                  Highest: {degreeHighest.replace(/_/g, " ")}
                </Text>
              )}
            </View>

            {/* Actions */}
            <View style={{ gap: 10, marginBottom: 24 }}>
              {isEnrolled && (
                <>
                  <Pressable
                    onPress={() => showResult(eduStudyHarder?.())}
                    style={{ backgroundColor: '#F2E9D8', borderRadius: 10, paddingVertical: 12, alignItems: "center" }}
                  >
                    <Text style={{ color: "#FFFFFF", fontWeight: "700", fontSize: 14 }}>Study Harder</Text>
                  </Pressable>
                  <Pressable
                    onPress={() => Alert.alert("Drop Out?", "Are you sure?", [{ text: "Cancel" }, { text: "Drop Out", style: "destructive", onPress: () => showResult(eduDropOut?.()) }])}
                    style={{ backgroundColor: "#FEE2E2", borderRadius: 10, paddingVertical: 12, alignItems: "center" }}
                  >
                    <Text style={{ color: "#DC2626", fontWeight: "700", fontSize: 14 }}>Drop Out</Text>
                  </Pressable>
                </>
              )}

              {/* GED */}
              {!isEnrolled && (droppedOut || expelled) && !hasGed && degreeHighest === "none" && (
                <Pressable
                  onPress={() => showResult(eduGetGed?.())}
                  style={{ backgroundColor: "#F5F3FF", borderRadius: 10, paddingVertical: 12, alignItems: "center" }}
                >
                  <Text style={{ color: VIOLET, fontWeight: "700", fontSize: 14 }}>Apply for GED</Text>
                </Pressable>
              )}

              {/* Community College */}
              {!isEnrolled && (degreeHighest === "high_school" || degreeHighest === "ged" || hasGed) && !["community_college", "bachelors", "masters"].includes(degreeHighest) && (
                <Pressable
                  onPress={() => showResult(eduApplyCommunityCollege?.())}
                  style={{ backgroundColor: "#F5F3FF", borderRadius: 10, paddingVertical: 12, alignItems: "center" }}
                >
                  <Text style={{ color: VIOLET, fontWeight: "700", fontSize: 14 }}>Apply: Community College</Text>
                </Pressable>
              )}

              {/* University */}
              {!isEnrolled && (degreeHighest === "high_school" || degreeHighest === "ged" || degreeHighest === "community_college" || hasGed) && !["bachelors", "masters", "mba", "jd", "md", "dds", "pharmd", "dvm", "dnp"].includes(degreeHighest) && (
                <Pressable
                  onPress={() => setShowMajorPicker(true)}
                  style={{ backgroundColor: "#F5F3FF", borderRadius: 10, paddingVertical: 12, alignItems: "center" }}
                >
                  <Text style={{ color: VIOLET, fontWeight: "700", fontSize: 14 }}>Apply: University</Text>
                </Pressable>
              )}

              {/* Graduate Schools */}
              {!isEnrolled && ["bachelors", "masters"].includes(degreeHighest) && GRAD_TYPES.map((g) => (
                <Pressable
                  key={g.id}
                  onPress={() => showResult(eduApplyGraduateSchool?.(g.id))}
                  style={{ backgroundColor: "#F5F3FF", borderRadius: 10, paddingVertical: 12, alignItems: "center" }}
                >
                  <Text style={{ color: VIOLET, fontWeight: "700", fontSize: 14 }}>Apply: {g.label}</Text>
                </Pressable>
              ))}
            </View>

            {/* Major picker */}
            {showMajorPicker && (
              <View style={{ marginBottom: 24 }}>
                <Text style={{ fontSize: 14, fontWeight: "700", color: "#0F172A", marginBottom: 8 }}>Select a Major</Text>
                {MAJORS.map((m) => (
                  <Pressable
                    key={m.id}
                    onPress={() => { setShowMajorPicker(false); showResult(eduApplyUniversity?.(m.id)); }}
                    style={{ paddingVertical: 10, borderBottomWidth: 1, borderBottomColor: "#E2E8F0" }}
                  >
                    <Text style={{ fontSize: 14, color: "#0F172A" }}>{m.label}</Text>
                  </Pressable>
                ))}
              </View>
            )}

            {/* Subjects list */}
            {isEnrolled && (
              <View>
                <Text style={{ fontSize: 14, fontWeight: "700", color: "#0F172A", marginBottom: 8 }}>Subjects</Text>
                {SUBJECTS.map((s) => (
                  <View key={s.id} style={{ paddingVertical: 10, borderBottomWidth: 1, borderBottomColor: "#E2E8F0" }}>
                    <Text style={{ fontSize: 14, color: "#0F172A" }}>{s.label}</Text>
                  </View>
                ))}
              </View>
            )}
          </>
        )}
      </ScrollView>
    </View>
  );
}
