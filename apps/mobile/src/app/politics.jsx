import React from 'react';
import { View, Text, Pressable, ScrollView, Alert, StyleSheet } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { ArrowLeft, Landmark } from 'lucide-react-native';
import { useGameStore } from '../store/gameStore';
import { OFFICES, PARTIES } from '../systems/politics';

const INDIGO = '#6366F1';
const RALLY_ENTHUSIASM = ['serious', 'energetic', 'maniacal'];
const SPEECH_TONES = ['alleviate_fears', 'brag', 'scare_public', 'spread_awareness'];
const SPEECH_MEDIA = ['public', 'livestream', 'radio', 'television'];

export default function PoliticsScreen() {
  const insets = useSafeAreaInsets();
  const router = useRouter();

  const age = useGameStore((s) => s.age);
  const completedEducation = useGameStore((s) => s.completedEducation);
  const politicalOffice = useGameStore((s) => s.politicalOffice);
  const party = useGameStore((s) => s.party);
  const approvalRating = useGameStore((s) => s.approvalRating);
  const yearsInTerm = useGameStore((s) => s.yearsInTerm);
  const isImpeached = useGameStore((s) => s.isImpeached);

  const runForOffice = useGameStore((s) => s.runForOffice);
  const holdRally = useGameStore((s) => s.holdRally);
  const giveSpeech = useGameStore((s) => s.giveSpeech);
  const reviewLaw = useGameStore((s) => s.reviewLaw);
  const resignOffice = useGameStore((s) => s.resignOffice);

  const showResult = (result) => {
    if (!result) return;
    Alert.alert(result.title || (result.ok ? 'Success' : 'Failed'), result.outcome || result.reason || '');
  };

  const eligibleOffices = OFFICES.filter((o) => {
    if (age < o.minAge) return false;
    if (o.minEducation && !(completedEducation || []).includes(o.minEducation)) return false;
    return true;
  });

  const handleOfficeSelect = (office) => {
    if (office.level >= 2) {
      const parties = PARTIES.filter((p) => p.minLevel <= office.level);
      const options = parties.map((p) => p.label);
      options.push('Cancel');
      Alert.alert('Choose Party', `Running for ${office.title}`, options.map((label, i) => ({
        text: label,
        style: i === options.length - 1 ? 'cancel' : 'default',
        onPress: i === options.length - 1 ? undefined : () => {
          const partyId = parties[i].id;
          showResult(runForOffice(office.id, partyId, office.issues[0], office.minBudget));
        },
      })));
    } else {
      showResult(runForOffice(office.id, null, office.issues[0], office.minBudget));
    }
  };

  const handleRally = () => {
    Alert.alert('Hold Rally', 'Choose enthusiasm level', [
      ...RALLY_ENTHUSIASM.map((e) => ({
        text: e.charAt(0).toUpperCase() + e.slice(1),
        onPress: () => {
          const budget = Math.round((politicalOffice?.maxRallyBudget || 1000) * 0.5);
          showResult(holdRally(e, budget));
        },
      })),
      { text: 'Cancel', style: 'cancel' },
    ]);
  };

  const handleSpeech = () => {
    const topics = politicalOffice?.issues || [];
    Alert.alert('Give Speech', 'Choose topic', [
      ...topics.map((t) => ({
        text: t.replace(/_/g, ' '),
        onPress: () => {
          const tone = SPEECH_TONES[Math.floor(Math.random() * SPEECH_TONES.length)];
          const medium = SPEECH_MEDIA[Math.floor(Math.random() * SPEECH_MEDIA.length)];
          showResult(giveSpeech(tone, t, medium));
        },
      })),
      { text: 'Cancel', style: 'cancel' },
    ]);
  };

  const handleReviewLaw = () => {
    Alert.alert('Review Law', 'Pass or veto?', [
      { text: 'Pass', onPress: () => showResult(reviewLaw('pass')) },
      { text: 'Veto', onPress: () => showResult(reviewLaw('veto')) },
      { text: 'Cancel', style: 'cancel' },
    ]);
  };

  const handleResign = () => {
    Alert.alert('Resign?', 'Are you sure you want to resign from office?', [
      { text: 'Cancel', style: 'cancel' },
      { text: 'Resign', style: 'destructive', onPress: () => showResult(resignOffice()) },
    ]);
  };

  return (
    <View style={[styles.container, { paddingTop: insets.top }]}>
      {/* Header */}
      <View style={styles.header}>
        <Pressable onPress={() => router.back()} hitSlop={12}>
          <ArrowLeft size={22} color="#FFFFFF" strokeWidth={2.5} />
        </Pressable>
        <Text style={styles.headerTitle}>Politics</Text>
        <View style={{ width: 22 }} />
      </View>

      <ScrollView contentContainerStyle={[styles.content, { paddingBottom: insets.bottom + 24 }]}>
        {/* Current Office Card */}
        {politicalOffice && (
          <View style={styles.officeCard}>
            <View style={styles.officeHeader}>
              <Landmark size={20} color={INDIGO} strokeWidth={2} />
              <Text style={styles.officeTitle}>{politicalOffice.title}</Text>
            </View>
            {party && (
              <Text style={styles.partyLabel}>
                {PARTIES.find((p) => p.id === party)?.label || party} Party
              </Text>
            )}
            <View style={styles.officeStats}>
              <View style={styles.officeStat}>
                <Text style={styles.officeStatLabel}>Approval</Text>
                <Text style={[styles.officeStatValue, { color: INDIGO }]}>{Math.round(approvalRating)}%</Text>
              </View>
              <View style={styles.officeStat}>
                <Text style={styles.officeStatLabel}>Term</Text>
                <Text style={styles.officeStatValue}>{yearsInTerm}/4 yr</Text>
              </View>
              <View style={styles.officeStat}>
                <Text style={styles.officeStatLabel}>Salary</Text>
                <Text style={[styles.officeStatValue, { color: '#22C55E' }]}>${politicalOffice.salary.toLocaleString()}</Text>
              </View>
            </View>
          </View>
        )}

        {/* Office Actions */}
        {politicalOffice && (
          <View style={styles.actionsRow}>
            <Pressable style={styles.pill} onPress={handleRally}>
              <Text style={styles.pillText}>Rally</Text>
            </Pressable>
            <Pressable style={styles.pill} onPress={handleSpeech}>
              <Text style={styles.pillText}>Speech</Text>
            </Pressable>
            <Pressable style={styles.pill} onPress={handleReviewLaw}>
              <Text style={styles.pillText}>Review Law</Text>
            </Pressable>
            <Pressable style={[styles.pill, styles.pillDanger]} onPress={handleResign}>
              <Text style={[styles.pillText, styles.pillDangerText]}>Resign</Text>
            </Pressable>
          </View>
        )}

        {/* Run for Office */}
        {!politicalOffice && !isImpeached && (
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Run for Office</Text>
            {eligibleOffices.length === 0 ? (
              <Text style={styles.emptyText}>
                Build your education to enter politics. School Board unlocks at 25.
              </Text>
            ) : (
              eligibleOffices.map((office) => (
                <Pressable key={office.id} style={styles.officeRow} onPress={() => handleOfficeSelect(office)}>
                  <View style={{ flex: 1 }}>
                    <Text style={styles.officeRowTitle}>{office.title}</Text>
                    <Text style={styles.officeRowSub}>
                      Age {office.minAge}+ · Budget ${office.minBudget.toLocaleString()}
                    </Text>
                  </View>
                  <Text style={styles.officeRowSalary}>${(office.salary / 1000).toFixed(0)}K/yr</Text>
                </Pressable>
              ))
            )}
          </View>
        )}

        {/* Impeached state */}
        {isImpeached && !politicalOffice && (
          <Text style={styles.emptyText}>You were impeached and cannot run for office again.</Text>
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
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    paddingVertical: 14,
  },
  headerTitle: {
    color: '#FFFFFF',
    fontSize: 17,
    fontWeight: '800',
  },
  content: {
    padding: 20,
  },
  officeCard: {
    borderWidth: 1,
    borderColor: 'rgba(138,99,40,0.3)',
    borderRadius: 4,
    padding: 16,
    marginBottom: 16,
  },
  officeHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginBottom: 4,
  },
  officeTitle: {
    fontSize: 18,
    fontWeight: '800',
    color: '#1F1A14',
  },
  partyLabel: {
    fontSize: 13,
    color: INDIGO,
    fontWeight: '600',
    marginBottom: 12,
    marginLeft: 28,
  },
  officeStats: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  officeStat: {
    alignItems: 'center',
  },
  officeStatLabel: {
    fontSize: 11,
    color: '#4A3F30',
    marginBottom: 2,
  },
  officeStatValue: {
    fontSize: 15,
    fontWeight: '800',
    color: '#1F1A14',
  },
  actionsRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 10,
    marginBottom: 20,
  },
  pill: {
    backgroundColor: '#F2E9D8',
    paddingHorizontal: 18,
    paddingVertical: 10,
    borderRadius: 4,
    minHeight: 40,
    justifyContent: 'center',
  },
  pillText: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: '700',
  },
  pillDanger: {
    backgroundColor: '#FEE2E2',
  },
  pillDangerText: {
    color: '#EF4444',
  },
  section: {
    marginTop: 4,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '800',
    color: '#1F1A14',
    marginBottom: 12,
  },
  emptyText: {
    fontSize: 14,
    color: '#4A3F30',
    lineHeight: 20,
  },
  officeRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 14,
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(138,99,40,0.15)',
  },
  officeRowTitle: {
    fontSize: 15,
    fontWeight: '700',
    color: '#1F1A14',
  },
  officeRowSub: {
    fontSize: 12,
    color: '#4A3F30',
    marginTop: 2,
  },
  officeRowSalary: {
    fontSize: 14,
    fontWeight: '700',
    color: '#22C55E',
  },
});
