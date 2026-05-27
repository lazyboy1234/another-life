import { useState } from 'react';
import { Alert, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { useGameStore } from '../store/gameStore';
import { COLORS } from '../design-system';
import { OrnamentDivider, TinyCaps, GoldRule } from '../components/Illustrations';
import {
  MIND_BODY_ACTIVITIES,
  NIGHTLIFE,
  VACATIONS,
  PLASTIC_SURGERY,
  HOBBIES,
} from '../systems/activities';

const SUBSTANCES_LIST = [
  { type: 'cigarettes', label: 'Cigarettes', minAge: 14, cost: 10 },
  { type: 'alcohol', label: 'Alcohol', minAge: 18, cost: 40 },
  { type: 'marijuana', label: 'Marijuana', minAge: 18, cost: 30 },
  { type: 'hard_drugs', label: 'Hard Drugs', minAge: 18, cost: 300 },
];

function Section({ title, children }) {
  return (
    <View style={st.section}>
      <GoldRule label={title} />
      <View style={{ marginTop: 10 }}>{children}</View>
    </View>
  );
}

function Row({ label, right, onPress, disabled }) {
  return (
    <Pressable
      style={({ pressed }) => [st.row, pressed && !disabled && { backgroundColor: 'rgba(255,250,240,0.95)' }]}
      onPress={disabled ? undefined : onPress}
      disabled={disabled}
    >
      <Text style={[st.rowLabel, disabled && st.rowDisabled]}>{label}</Text>
      <Text style={[st.rowRight, disabled && st.rowDisabled]}>{right}</Text>
    </Pressable>
  );
}

function AgeGate({ age: minAge }) {
  return <Text style={st.ageGate}>Unlocks at age {minAge}</Text>;
}

export default function ActivitiesScreen() {
  const insets = useSafeAreaInsets();
  const router = useRouter();
  const [vacDays, setVacDays] = useState(7);

  const age = useGameStore((s) => s.age);
  const hobbies = useGameStore((s) => s.hobbies);
  const drivingLicense = useGameStore((s) => s.drivingLicense);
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
    Alert.alert(r.title || (r.ok ? 'Success' : 'Failed'), r.outcome || '');
    if (r.died) router.replace('/death');
  };

  return (
    <View style={[st.container, { paddingTop: insets.top }]}>
      {/* Header */}
      <View style={st.header}>
        <Pressable onPress={() => router.back()} hitSlop={12}>
          <Text style={st.backBtn}>‹ Back</Text>
        </Pressable>
        <View style={{ alignItems: 'center' }}>
          <TinyCaps>Index of</TinyCaps>
          <Text style={st.headerTitle}>Pursuits</Text>
        </View>
        <View style={{ width: 50 }} />
      </View>
      <View style={{ paddingHorizontal: 18 }}><OrnamentDivider width={300} /></View>

      <ScrollView contentContainerStyle={{ paddingBottom: insets.bottom + 32, paddingHorizontal: 18 }}>
        <Section title="Mind & Body">
          {MIND_BODY_ACTIVITIES.map((a) =>
            age < a.minAge ? (
              <AgeGate key={a.id} age={a.minAge} />
            ) : (
              <Row key={a.id} label={`${a.emoji} ${a.label}`} right={a.cost > 0 ? `§${a.cost}` : 'Free'} onPress={() => show(doMindBodyActivity(a.id))} />
            )
          )}
        </Section>

        <Section title="Nightlife">
          {NIGHTLIFE.map((a) =>
            age < a.minAge ? (
              <AgeGate key={a.id} age={a.minAge} />
            ) : (
              <Row key={a.id} label={`${a.emoji} ${a.label}`} right={`§${a.cost}`} onPress={() => show(doNightlife(a.id))} />
            )
          )}
        </Section>

        <Section title="Vacations">
          {age < 18 ? (
            <AgeGate age={18} />
          ) : (
            <>
              <View style={st.dayPicker}>
                {[3, 7, 14].map((d) => (
                  <Pressable key={d} onPress={() => setVacDays(d)} style={[st.dayBtn, vacDays === d && st.dayBtnActive]}>
                    <Text style={[st.dayBtnText, vacDays === d && st.dayBtnTextActive]}>{d} days</Text>
                  </Pressable>
                ))}
              </View>
              {VACATIONS.map((v) => (
                <Row key={v.city} label={`${v.emoji} ${v.city}`} right={`§${(v.costPerDay * vacDays).toLocaleString()}`} onPress={() => show(takeVacation(v.city, vacDays))} />
              ))}
            </>
          )}
        </Section>

        <Section title="Plastic Surgery">
          {age < 18 ? (
            <AgeGate age={18} />
          ) : (
            PLASTIC_SURGERY.map((p) => (
              <Row
                key={p.id}
                label={`💉 ${p.label}`}
                right={`§${p.cost.toLocaleString()} · ${(p.botchRate * 100).toFixed(0)}% risk`}
                onPress={() =>
                  Alert.alert(p.label, `Cost: §${p.cost.toLocaleString()}\nRisk: ${(p.botchRate * 100).toFixed(0)}%`, [
                    { text: 'Cancel' },
                    { text: 'Proceed', onPress: () => show(getPlasticSurgery(p.id)) },
                  ])
                }
              />
            ))
          )}
        </Section>

        <Section title="Hobbies">
          {HOBBIES.map((h) => {
            const active = hobbies.some((ho) => ho.id === h.id);
            return (
              <Row
                key={h.id}
                label={`${h.emoji} ${h.label}`}
                right={active ? 'Active ✓' : `${h.cost > 0 ? `§${h.cost}` : 'Free'}`}
                onPress={() => show(pickHobby(h.id))}
                disabled={active}
              />
            );
          })}
        </Section>

        <Section title="Substances">
          {SUBSTANCES_LIST.map((sub) =>
            age < sub.minAge ? (
              <AgeGate key={sub.type} age={sub.minAge} />
            ) : (
              <Row key={sub.type} label={sub.label} right={`§${sub.cost}`} onPress={() => show(takeSubstance(sub.type))} />
            )
          )}
        </Section>

        <Section title="Lottery">
          {age < 18 ? (
            <AgeGate age={18} />
          ) : (
            [1, 5, 10].map((n) => (
              <Row key={n} label={`🎟️ ${n} Ticket${n > 1 ? 's' : ''}`} right={`§${n * 5}`} onPress={() => show(buyLotteryTicket(n))} />
            ))
          )}
        </Section>

        <Section title="Driver's License">
          {drivingLicense ? (
            <Text style={st.licensed}>🚗 You have your license ✓</Text>
          ) : age < 16 ? (
            <AgeGate age={16} />
          ) : (
            <Row label="🚗 Take Driving Test" right="§75" onPress={() => show(getDriversLicense())} />
          )}
        </Section>
      </ScrollView>
    </View>
  );
}

const st = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.paper },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    paddingVertical: 12,
  },
  backBtn: {
    fontSize: 15,
    fontWeight: '600',
    color: COLORS.inkSoft,
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: '400',
    color: COLORS.ink,
  },
  section: { marginTop: 20 },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 12,
    paddingHorizontal: 10,
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(138,99,40,0.15)',
    minHeight: 48,
    backgroundColor: 'rgba(255,250,240,0.5)',
    borderRadius: 3,
    marginBottom: 4,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  rowLabel: { fontSize: 15, color: COLORS.ink, flex: 1 },
  rowRight: { fontSize: 13, color: COLORS.goldDeep, fontWeight: '600' },
  rowDisabled: { color: COLORS.inkMuted },
  ageGate: { color: COLORS.inkMuted, fontSize: 13, paddingVertical: 10, fontStyle: 'italic' },
  dayPicker: { flexDirection: 'row', gap: 8, paddingVertical: 10 },
  dayBtn: {
    paddingHorizontal: 14,
    paddingVertical: 6,
    borderRadius: 3,
    backgroundColor: 'rgba(255,250,240,0.5)',
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  dayBtnActive: { backgroundColor: COLORS.burgundy, borderColor: COLORS.burgundy },
  dayBtnText: { fontSize: 13, fontWeight: '600', color: COLORS.inkSoft },
  dayBtnTextActive: { color: '#f4e6c0' },
  licensed: { fontSize: 15, color: COLORS.sage, fontWeight: '600', paddingVertical: 12 },
});
