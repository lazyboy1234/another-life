import React from 'react';
import { View, Text, Pressable, ScrollView, Alert, StyleSheet } from 'react-native';
import { useRouter } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { ArrowLeft, Skull, Lock } from 'lucide-react-native';
import { useGameStore } from '../store/gameStore';
import { CRIMES, ESCAPE_METHODS, GANGS } from '../systems/crime';

const RED = '#EF4444';

export default function CrimeScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();

  const age = useGameStore((s) => s.age);
  const karma = useGameStore((s) => s.karma);
  const notoriety = useGameStore((s) => s.notoriety);
  const wantedLevel = useGameStore((s) => s.wantedLevel);
  const criminalRecord = useGameStore((s) => s.criminalRecord);
  const isInPrison = useGameStore((s) => s.isInPrison);
  const prisonSentence = useGameStore((s) => s.prisonSentence);
  const yearsServed = useGameStore((s) => s.yearsServed);
  const prisonGang = useGameStore((s) => s.prisonGang);
  const activeLawsuits = useGameStore((s) => s.activeLawsuits);
  const stats = useGameStore((s) => s.stats);
  const commitCrime = useGameStore((s) => s.commitCrime);
  const escapePrison = useGameStore((s) => s.escapePrison);
  const joinGang = useGameStore((s) => s.joinGang);
  const leaveGang = useGameStore((s) => s.leaveGang);
  const startRiot = useGameStore((s) => s.startRiot);

  const smarts = stats?.smarts || 50;

  // Too young
  if (age < 8) {
    return (
      <View style={[styles.container, { paddingTop: insets.top }]}>
        <View style={styles.header}>
          <Pressable onPress={() => router.back()} style={styles.backBtn}>
            <ArrowLeft color="#FFFFFF" size={22} />
          </Pressable>
          <Text style={styles.headerTitle}>Crime</Text>
        </View>
        <View style={styles.centered}>
          <Text style={styles.tooYoungText}>You're too young for crime. Enjoy being a kid! 🧒</Text>
        </View>
      </View>
    );
  }

  // Prison mode
  if (isInPrison) {
    return (
      <View style={[styles.container, { paddingTop: insets.top }]}>
        <View style={[styles.header, { backgroundColor: '#991B1B' }]}>
          <Pressable onPress={() => router.back()} style={styles.backBtn}>
            <ArrowLeft color="#FFFFFF" size={22} />
          </Pressable>
          <Lock color="#FFFFFF" size={18} />
          <Text style={styles.headerTitle}>PRISON</Text>
        </View>

        <ScrollView style={styles.content} contentContainerStyle={styles.contentInner}>
          {/* Sentence info */}
          <View style={styles.statsRow}>
            <StatBox label="Sentence" value={`${prisonSentence}y`} />
            <StatBox label="Served" value={`${yearsServed}y`} />
            <StatBox label="Remaining" value={`${Math.max(0, prisonSentence - yearsServed)}y`} />
          </View>

          {/* Escape methods */}
          <Text style={styles.sectionTitle}>Escape</Text>
          {ESCAPE_METHODS.map((method) => (
            <Pressable
              key={method.id}
              style={styles.pillBtn}
              onPress={() => {
                const result = escapePrison(method.id);
                Alert.alert(result.title || 'Escape', result.outcome || result.reason);
              }}
            >
              <Text style={styles.pillBtnText}>{method.name}</Text>
              <Text style={styles.pillBtnSub}>{method.baseSuccess}% base</Text>
            </Pressable>
          ))}

          {/* Riot */}
          <Pressable
            style={styles.pillBtn}
            onPress={() => {
              const result = startRiot();
              Alert.alert(result.title || 'Riot', result.outcome || result.reason);
            }}
          >
            <Text style={styles.pillBtnText}>Start a Riot</Text>
          </Pressable>

          {/* Gang */}
          <Text style={styles.sectionTitle}>Gangs</Text>
          {prisonGang ? (
            <View>
              <Text style={styles.gangInfo}>Member of: {prisonGang.name}</Text>
              <Pressable
                style={[styles.pillBtn, { backgroundColor: '#64748B' }]}
                onPress={() => {
                  const result = leaveGang();
                  Alert.alert(result.title || 'Gang', result.outcome || result.reason);
                }}
              >
                <Text style={styles.pillBtnText}>Leave Gang</Text>
              </Pressable>
            </View>
          ) : (
            GANGS.map((gang) => (
              <Pressable
                key={gang.id}
                style={[styles.pillBtn, { backgroundColor: '#374151' }]}
                onPress={() => {
                  const result = joinGang(gang.id);
                  Alert.alert(result.title || 'Gang', result.outcome || result.reason);
                }}
              >
                <Text style={styles.pillBtnText}>{gang.name}</Text>
                <Text style={styles.pillBtnSub}>Protection: {Math.round(gang.protection * 100)}%</Text>
              </Pressable>
            ))
          )}
        </ScrollView>
      </View>
    );
  }

  // Normal crime screen
  const availableCrimes = CRIMES.filter((c) => age >= c.minAge);

  function getSuccessChance(crime) {
    let chance = crime.baseSuccessRate + (smarts / 100) * (crime.smartsFactor * 100) - (wantedLevel * 5);
    return Math.max(5, Math.min(95, Math.round(chance)));
  }

  function handleCrime(crimeId) {
    const result = commitCrime(crimeId);
    Alert.alert(result.title || 'Crime', result.outcome || result.reason);
  }

  return (
    <View style={[styles.container, { paddingTop: insets.top }]}>
      {/* Header */}
      <View style={styles.header}>
        <Pressable onPress={() => router.back()} style={styles.backBtn}>
          <ArrowLeft color="#FFFFFF" size={22} />
        </Pressable>
        <Skull color="#FFFFFF" size={18} />
        <Text style={styles.headerTitle}>Crime</Text>
      </View>

      <ScrollView style={styles.content} contentContainerStyle={styles.contentInner}>
        {/* Stats row */}
        <View style={styles.statsRow}>
          <StatBox label="Karma" value={karma} />
          <StatBox label="Notoriety" value={notoriety} />
          <StatBox label="Wanted" value={wantedLevel} />
          <StatBox label="Record" value={criminalRecord?.length || 0} />
        </View>

        {/* Crime list */}
        <Text style={styles.sectionTitle}>Crimes</Text>
        {availableCrimes.map((crime) => (
          <Pressable key={crime.id} style={styles.crimeRow} onPress={() => handleCrime(crime.id)}>
            <View style={styles.crimeInfo}>
              <Text style={styles.crimeName}>{crime.name}</Text>
              <Text style={styles.crimeMeta}>
                {getSuccessChance(crime)}% success • ${crime.lootRange[0].toLocaleString()}–${crime.lootRange[1].toLocaleString()}
              </Text>
            </View>
          </Pressable>
        ))}

        {/* Lawsuits */}
        {activeLawsuits && activeLawsuits.length > 0 && (
          <View>
            <Text style={styles.sectionTitle}>Active Lawsuits</Text>
            {activeLawsuits.map((suit, i) => (
              <View key={suit.id || i} style={styles.lawsuitRow}>
                <Text style={styles.crimeName}>vs {suit.personId}</Text>
                <Text style={styles.crimeMeta}>{suit.reason} • ${suit.claimAmount?.toLocaleString()}</Text>
              </View>
            ))}
          </View>
        )}
      </ScrollView>
    </View>
  );
}

function StatBox({ label, value }) {
  return (
    <View style={styles.statBox}>
      <Text style={styles.statBoxValue}>{value}</Text>
      <Text style={styles.statBoxLabel}>{label}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F2E9D8',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F2E9D8',
    paddingHorizontal: 16,
    paddingVertical: 14,
    gap: 10,
  },
  backBtn: {
    width: 36,
    height: 36,
    borderRadius: 18,
    justifyContent: 'center',
    alignItems: 'center',
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: '800',
    color: '#FFFFFF',
  },
  content: {
    flex: 1,
  },
  contentInner: {
    padding: 20,
    paddingBottom: 40,
  },
  centered: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 40,
  },
  tooYoungText: {
    fontSize: 18,
    fontWeight: '600',
    color: '#4A3F30',
    textAlign: 'center',
  },
  statsRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 20,
  },
  statBox: {
    alignItems: 'center',
    flex: 1,
  },
  statBoxValue: {
    fontSize: 22,
    fontWeight: '800',
    color: '#1F1A14',
  },
  statBoxLabel: {
    fontSize: 11,
    fontWeight: '600',
    color: '#8A7A60',
    marginTop: 2,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '800',
    color: '#1F1A14',
    marginBottom: 12,
    marginTop: 8,
  },
  crimeRow: {
    paddingVertical: 14,
    borderBottomWidth: 1,
    borderBottomColor: '#E2E8F0',
  },
  crimeInfo: {
    gap: 2,
  },
  crimeName: {
    fontSize: 15,
    fontWeight: '600',
    color: '#1F1A14',
  },
  crimeMeta: {
    fontSize: 13,
    color: '#4A3F30',
  },
  pillBtn: {
    backgroundColor: '#F2E9D8',
    borderRadius: 4,
    paddingVertical: 14,
    paddingHorizontal: 20,
    marginBottom: 10,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  pillBtnText: {
    color: '#FFFFFF',
    fontSize: 15,
    fontWeight: '600',
  },
  pillBtnSub: {
    color: 'rgba(255,255,255,0.7)',
    fontSize: 12,
  },
  gangInfo: {
    fontSize: 15,
    fontWeight: '600',
    color: '#1F1A14',
    marginBottom: 10,
  },
  lawsuitRow: {
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#E2E8F0',
  },
});
