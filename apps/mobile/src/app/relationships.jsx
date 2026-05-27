import { View, Text, Pressable, ScrollView, Alert, StyleSheet } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { useGameStore } from '../store/gameStore';
import { ArrowLeft, Users, Heart } from 'lucide-react-native';

const PINK = '#EC4899';

const ACTIONS_BY_TYPE = {
  parent: ['compliment', 'insult', 'conversation', 'spendTime', 'gift', 'argue', 'fight', 'makeup', 'askForMoney'],
  sibling: ['compliment', 'insult', 'conversation', 'spendTime', 'gift', 'argue', 'fight', 'makeup'],
  grandparent: ['compliment', 'conversation', 'spendTime', 'gift'],
  uncle: ['compliment', 'conversation', 'spendTime', 'gift', 'askForMoney'],
  aunt: ['compliment', 'conversation', 'spendTime', 'gift', 'askForMoney'],
  cousin: ['compliment', 'insult', 'conversation', 'spendTime', 'gift', 'argue'],
  friend: ['compliment', 'insult', 'conversation', 'spendTime', 'gift', 'argue', 'fight', 'makeup'],
  partner: ['compliment', 'insult', 'conversation', 'spendTime', 'gift', 'argue', 'fight', 'makeup', 'breakup'],
  spouse: ['compliment', 'insult', 'conversation', 'spendTime', 'gift', 'argue', 'fight', 'makeup', 'divorce'],
  child: ['compliment', 'conversation', 'spendTime', 'gift', 'discipline'],
  coworker: ['compliment', 'insult', 'conversation', 'spendTime', 'gift', 'argue'],
  enemy: ['insult', 'argue', 'fight', 'makeup'],
  pet: ['pet', 'train', 'takeToVet', 'walk', 'bathe'],
};

function getMoodColor(value) {
  if (value >= 70) return '#22C55E';
  if (value >= 40) return '#F59E0B';
  return '#EF4444';
}

export default function RelationshipsScreen() {
  const insets = useSafeAreaInsets();
  const router = useRouter();

  const relationships = useGameStore((s) => s.relationships) || [];
  const pets = useGameStore((s) => s.pets) || [];
  const age = useGameStore((s) => s.age);
  const marriedTo = useGameStore((s) => s.marriedTo);
  const datingId = useGameStore((s) => s.datingId);
  const interactPerson = useGameStore((s) => s.interactPerson);
  const interactPet = useGameStore((s) => s.interactPet);
  const meetPerson = useGameStore((s) => s.meetPerson);
  const tryForBaby = useGameStore((s) => s.tryForBaby);
  const adoptChild = useGameStore((s) => s.adoptChild);
  const getPet = useGameStore((s) => s.getPet);
  const goOnDate = useGameStore((s) => s.goOnDate);

  const familyCount = relationships.filter((r) => ['parent', 'sibling', 'grandparent', 'uncle', 'aunt', 'cousin'].includes(r.relationship) && r.alive).length;
  const kidCount = relationships.filter((r) => r.relationship === 'child').length;
  const friendCount = relationships.filter((r) => r.relationship === 'friend' && r.alive).length;
  const spouse = marriedTo ? relationships.find((r) => r.id === marriedTo) : null;
  const status = spouse ? `Married` : datingId ? 'Dating' : 'Single';

  const allPeople = [...relationships.filter((r) => r.alive), ...pets.filter((p) => p.alive)];

  const showOutcome = (res) => {
    if (res && res.outcome) Alert.alert(res.emoji || '•', res.outcome);
  };

  const handlePersonTap = (person) => {
    const isPet = person.species != null;
    const actions = ACTIONS_BY_TYPE[isPet ? 'pet' : person.relationship] || ['compliment', 'conversation'];
    Alert.alert(
      `${person.firstName}`,
      `${isPet ? person.species : person.relationship} · Mood ${Math.round(person.relationshipBar)}%`,
      [
        ...actions.map((a) => ({ text: a, onPress: () => {
          const res = isPet ? interactPet(person.id, a) : interactPerson(person.id, a);
          showOutcome(res);
        }})),
        { text: 'Cancel', style: 'cancel' },
      ]
    );
  };

  const handleDate = () => {
    const sources = ['app', 'bar', 'work', 'school', 'gym', 'random'];
    Alert.alert('Date Someone', 'Where to look?', [
      ...sources.map((s) => ({ text: s, onPress: () => showOutcome(meetPerson(s)) })),
      { text: 'Cancel', style: 'cancel' },
    ]);
  };

  const handleMakeFriends = () => showOutcome(meetPerson('random'));

  const handleGetPet = () => {
    const species = ['dog', 'cat', 'bird', 'hamster', 'snake', 'fish', 'exotic'];
    Alert.alert('Get a Pet', 'Pick a species', [
      ...species.map((s) => ({ text: s, onPress: () => showOutcome(getPet(s)) })),
      { text: 'Cancel', style: 'cancel' },
    ]);
  };

  const handleTryBaby = () => showOutcome(tryForBaby(marriedTo || datingId));
  const handleAdopt = () => showOutcome(adoptChild());

  return (
    <View style={[styles.container, { paddingTop: insets.top }]}>
      {/* Header */}
      <View style={styles.header}>
        <Pressable onPress={() => router.back()} hitSlop={12}>
          <ArrowLeft size={22} color="#FFFFFF" />
        </Pressable>
        <Text style={styles.headerTitle}>People</Text>
      </View>

      <ScrollView contentContainerStyle={[styles.content, { paddingBottom: insets.bottom + 24 }]}>
        {/* Stats Row */}
        <View style={styles.statsRow}>
          <Text style={styles.stat}>Family: {familyCount}</Text>
          <Text style={styles.stat}>{status}</Text>
          <Text style={styles.stat}>Kids: {kidCount}</Text>
          <Text style={styles.stat}>Friends: {friendCount}</Text>
        </View>

        {/* Age < 16 notice */}
        {age < 16 && (
          <Text style={styles.notice}>Too young for romance 💕</Text>
        )}

        {/* Action Buttons */}
        <View style={styles.actions}>
          {age >= 16 && !marriedTo && !datingId && (
            <Pressable style={styles.pill} onPress={handleDate}>
              <Text style={styles.pillText}>Date Someone</Text>
            </Pressable>
          )}
          <Pressable style={styles.pill} onPress={handleMakeFriends}>
            <Text style={styles.pillText}>Make Friends</Text>
          </Pressable>
          <Pressable style={styles.pill} onPress={handleGetPet}>
            <Text style={styles.pillText}>Get Pet</Text>
          </Pressable>
          {marriedTo && age >= 18 && age <= 50 && (
            <Pressable style={styles.pill} onPress={handleTryBaby}>
              <Text style={styles.pillText}>Try for Baby</Text>
            </Pressable>
          )}
          {age >= 21 && (
            <Pressable style={styles.pill} onPress={handleAdopt}>
              <Text style={styles.pillText}>Adopt</Text>
            </Pressable>
          )}
        </View>

        {/* People List */}
        {allPeople.length === 0 ? (
          <Text style={styles.empty}>No one in your life yet. Age up to meet people!</Text>
        ) : (
          allPeople.map((person) => (
            <Pressable key={person.id} style={styles.personRow} onPress={() => handlePersonTap(person)}>
              <View style={styles.personInfo}>
                <Text style={styles.personName}>{person.firstName} {person.lastName || ''}</Text>
                <Text style={styles.personType}>{person.species || person.relationship}</Text>
              </View>
              <View style={styles.moodBarTrack}>
                <View style={[styles.moodBarFill, { width: `${Math.round(person.relationshipBar)}%`, backgroundColor: getMoodColor(person.relationshipBar) }]} />
              </View>
            </Pressable>
          ))
        )}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F2E9D8',
  },
  header: {
    backgroundColor: '#F2E9D8',
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 14,
    gap: 14,
  },
  headerTitle: {
    color: '#FFFFFF',
    fontSize: 20,
    fontWeight: '800',
  },
  content: {
    paddingHorizontal: 20,
    paddingTop: 16,
  },
  statsRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 16,
  },
  stat: {
    fontSize: 13,
    fontWeight: '600',
    color: '#4A3F30',
  },
  notice: {
    fontSize: 14,
    color: PINK,
    fontStyle: 'italic',
    marginBottom: 12,
  },
  actions: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
    marginBottom: 20,
  },
  pill: {
    backgroundColor: '#F2E9D8',
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 4,
  },
  pillText: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: '600',
  },
  empty: {
    fontSize: 15,
    color: '#8A7A60',
    textAlign: 'center',
    marginTop: 40,
  },
  personRow: {
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(138,99,40,0.15)',
  },
  personInfo: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 6,
  },
  personName: {
    fontSize: 15,
    fontWeight: '700',
    color: '#1F1A14',
  },
  personType: {
    fontSize: 12,
    color: '#8A7A60',
    textTransform: 'capitalize',
  },
  moodBarTrack: {
    height: 4,
    backgroundColor: '#E2E8F0',
    borderRadius: 2,
    overflow: 'hidden',
  },
  moodBarFill: {
    height: 4,
    borderRadius: 2,
  },
});
