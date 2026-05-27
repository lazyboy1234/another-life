import { useState } from "react";
import { Alert, Pressable, ScrollView, StyleSheet, Text, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { useRouter } from "expo-router";
import { ArrowLeft, Dices } from "lucide-react-native";
import { useGameStore } from "../store/gameStore";
import {
  MIND_BODY_ACTIVITIES,
  NIGHTLIFE,
  VACATIONS,
  PLASTIC_SURGERY,
  HOBBIES,
} from "../systems/activities";

const AMBER = "#F59E0B";

const SUBSTANCES_LIST = [
  { type: "cigarettes", label: "Cigarettes", minAge: 14, cost: 10 },
  { type: "alcohol", label: "Alcohol", minAge: 18, cost: 40 },
  { type: "marijuana", label: "Marijuana", minAge: 18, cost: 30 },
  { type: "hard_drugs", label: "Hard Drugs", minAge: 18, cost: 300 },
];

function Section({ title, children }) {
  return (
    <View style={s.section}>
      <Text style={s.sectionTitle}>{title}</Text>
      <View style={s.sectionBody}>{children}</View>
    </View>
  );
}

function Row({ label, right, onPress, disabled }) {
  return (
    <Pressable style={s.row} onPress={disabled ? undefined : onPress} disabled={disabled}>
      <Text style={[s.rowLabel, disabled && s.rowDisabled]}>{label}</Text>
      <Text style={[s.rowRight, disabled && s.rowDisabled]}>{right}</Text>
    </Pressable>
  );
}

function AgeGate({ age: minAge }) {
  return <Text style={s.ageGate}>Unlocks at age {minAge}</Text>;
}

export default function ActivitiesScreen() {
  const insets = useSafeAreaInsets();
  const router = useRouter();
  const [vacDays, setVacDays] = useState(7);

  const age = useGameStore((s) => s.age);
  const money = useGameStore((s) => s.money);
  const drivingLicense = useGameStore((s) => s.drivingLicense);
  const hobbies = useGameStore((s) => s.hobbies);
  const doMindBodyActivity = useGameStore((s) => s.doMindBodyActivity);
  const doNightlife = useGameStore((s) => s.doNightlife);
  const takeVacation = useGameStore((s) => s.takeVacation);
  const getPlasticSurgery = useGameStore((s) => s.getPlasticSurgery);
  const pickHobby = useGameStore((s) => s.pickHobby);
  const takeSubstance = useGameStore((s) => s.takeSubstance);
  const buyLotteryTicket = useGameStore((s) => s.buyLotteryTicket);
  const getDriversLicense = useGameStore((s) => s.getDriversLicense);

  const show = (r) => {
    if (!r) return;
    Alert.alert(r.title || (r.ok ? "Success" : "Failed"), r.outcome || "");
    if (r.died) router.replace("/death");
  };

  return (
    <View style={[s.container, { paddingTop: insets.top }]}>
      {/* Header */}
      <View style={s.header}>
        <Pressable onPress={() => router.back()} hitSlop={12}>
          <ArrowLeft size={22} color="#FFF" />
        </Pressable>
        <Text style={s.headerTitle}>Activities</Text>
        <Dices size={22} color="#FFF" />
      </View>

      <ScrollView contentContainerStyle={{ paddingBottom: insets.bottom + 32 }}>
        {/* Mind & Body */}
        <Section title="Mind & Body">
          {MIND_BODY_ACTIVITIES.map((a) =>
            age < a.minAge ? (
              <AgeGate key={a.id} age={a.minAge} />
            ) : (
              <Row
                key={a.id}
                label={`${a.emoji} ${a.label}`}
                right={a.cost > 0 ? `$${a.cost}` : "Free"}
                onPress={() => show(doMindBodyActivity(a.id))}
              />
            )
          )}
        </Section>

        {/* Nightlife */}
        <Section title="Nightlife">
          {NIGHTLIFE.map((a) =>
            age < a.minAge ? (
              <AgeGate key={a.id} age={a.minAge} />
            ) : (
              <Row
                key={a.id}
                label={`${a.emoji} ${a.label}`}
                right={`$${a.cost}`}
                onPress={() => show(doNightlife(a.id))}
              />
            )
          )}
        </Section>

        {/* Vacations */}
        <Section title="Vacations">
          {age < 18 ? (
            <AgeGate age={18} />
          ) : (
            <>
              <View style={s.dayPicker}>
                {[3, 7, 14].map((d) => (
                  <Pressable
                    key={d}
                    onPress={() => setVacDays(d)}
                    style={[s.dayBtn, vacDays === d && s.dayBtnActive]}
                  >
                    <Text style={[s.dayBtnText, vacDays === d && s.dayBtnTextActive]}>
                      {d} days
                    </Text>
                  </Pressable>
                ))}
              </View>
              {VACATIONS.map((v) => (
                <Row
                  key={v.city}
                  label={`${v.emoji} ${v.city}`}
                  right={`$${(v.costPerDay * vacDays).toLocaleString()}`}
                  onPress={() => show(takeVacation(v.city, vacDays))}
                />
              ))}
            </>
          )}
        </Section>

        {/* Plastic Surgery */}
        <Section title="Plastic Surgery">
          {age < 18 ? (
            <AgeGate age={18} />
          ) : (
            PLASTIC_SURGERY.map((p) => (
              <Row
                key={p.id}
                label={`💉 ${p.label}`}
                right={`$${p.cost.toLocaleString()} · ${(p.botchRate * 100).toFixed(0)}% risk`}
                onPress={() =>
                  Alert.alert(
                    p.label,
                    `Cost: $${p.cost.toLocaleString()}\nBotch: ${(p.botchRate * 100).toFixed(0)}%\nDeath: ${(p.deathRate * 100).toFixed(1)}%`,
                    [
                      { text: "Cancel" },
                      { text: "Proceed", onPress: () => show(getPlasticSurgery(p.id)) },
                    ]
                  )
                }
              />
            ))
          )}
        </Section>

        {/* Hobbies */}
        <Section title="Hobbies">
          {HOBBIES.map((h) => {
            const active = hobbies.some((ho) => ho.id === h.id);
            return (
              <Row
                key={h.id}
                label={`${h.emoji} ${h.label}`}
                right={active ? "Active ✓" : `+${h.statKey} · ${h.cost > 0 ? `$${h.cost}` : "Free"}`}
                onPress={() => show(pickHobby(h.id))}
                disabled={active}
              />
            );
          })}
        </Section>

        {/* Substances */}
        <Section title="Substances">
          {SUBSTANCES_LIST.map((sub) =>
            age < sub.minAge ? (
              <AgeGate key={sub.type} age={sub.minAge} />
            ) : (
              <Row
                key={sub.type}
                label={sub.label}
                right={`$${sub.cost}`}
                onPress={() => show(takeSubstance(sub.type))}
              />
            )
          )}
        </Section>

        {/* Lottery */}
        <Section title="Lottery">
          {age < 18 ? (
            <AgeGate age={18} />
          ) : (
            [1, 5, 10].map((n) => (
              <Row
                key={n}
                label={`🎟️ ${n} Ticket${n > 1 ? "s" : ""}`}
                right={`$${n * 5}`}
                onPress={() => show(buyLotteryTicket(n))}
              />
            ))
          )}
        </Section>

        {/* License */}
        <Section title="Driver's License">
          {drivingLicense ? (
            <Text style={s.licensed}>🚗 You have your license ✓</Text>
          ) : age < 16 ? (
            <AgeGate age={16} />
          ) : (
            <Row
              label="🚗 Take Driving Test"
              right="$75"
              onPress={() => show(getDriversLicense())}
            />
          )}
        </Section>
      </ScrollView>
    </View>
  );
}

const s = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#FFFFFF" },
  header: {
    backgroundColor: AMBER,
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 16,
    paddingVertical: 14,
    gap: 12,
  },
  headerTitle: { flex: 1, color: "#FFF", fontSize: 20, fontWeight: "800" },
  section: { paddingHorizontal: 20, marginTop: 20 },
  sectionTitle: {
    fontSize: 14,
    fontWeight: "700",
    color: "#64748B",
    textTransform: "uppercase",
    letterSpacing: 0.5,
    marginBottom: 8,
  },
  sectionBody: { borderTopWidth: 1, borderTopColor: "#E2E8F0" },
  row: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingVertical: 14,
    borderBottomWidth: 1,
    borderBottomColor: "#F1F5F9",
    minHeight: 48,
  },
  rowLabel: { fontSize: 15, color: "#0F172A", fontWeight: "500" },
  rowRight: { fontSize: 13, color: "#64748B", fontWeight: "600" },
  rowDisabled: { color: "#94A3B8" },
  ageGate: { color: "#94A3B8", fontSize: 13, paddingVertical: 10, fontStyle: "italic" },
  dayPicker: { flexDirection: "row", gap: 8, paddingVertical: 10 },
  dayBtn: {
    paddingHorizontal: 14,
    paddingVertical: 6,
    borderRadius: 16,
    backgroundColor: "#F1F5F9",
  },
  dayBtnActive: { backgroundColor: AMBER },
  dayBtnText: { fontSize: 13, fontWeight: "600", color: "#64748B" },
  dayBtnTextActive: { color: "#FFF" },
  licensed: { fontSize: 15, color: "#22C55E", fontWeight: "700", paddingVertical: 12 },
});
