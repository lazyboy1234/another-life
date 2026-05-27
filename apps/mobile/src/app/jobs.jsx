import { useState } from 'react';
import { Alert, Pressable, ScrollView, Text, View, StyleSheet } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { Briefcase } from 'lucide-react-native';
import { SubScreenLayout } from '../components/SubScreenLayout';
import { COLORS } from '../design-system';
import { useGameStore } from '../store/gameStore';
import { JOBS, EDUCATION_LEVELS } from '../systems/career';

const CATEGORY_LABELS = {
  blue_collar: 'Blue Collar',
  white_collar: 'White Collar',
  medical: 'Medical',
  legal: 'Legal',
  tech: 'Tech',
  military: 'Military',
  arts: 'Arts',
  sports: 'Sports',
  criminal_front: 'Criminal',
  royalty: 'Royalty',
  fame: 'Fame',
};

const SIDE_HUSTLES = [
  { type: 'youtube', label: 'YouTube' },
  { type: 'etsy', label: 'Etsy Shop' },
  { type: 'dropshipping', label: 'Dropshipping' },
  { type: 'tutoring', label: 'Tutoring' },
  { type: 'reselling', label: 'Reselling' },
  { type: 'crypto_trading', label: 'Crypto Trading' },
  { type: 'blogging', label: 'Blog' },
];

const FREELANCE_SKILLS = [
  { skill: 'writing', label: 'Writing', smartsMin: 35 },
  { skill: 'design', label: 'Design', smartsMin: 30 },
  { skill: 'programming', label: 'Programming', smartsMin: 50 },
  { skill: 'photography', label: 'Photography', smartsMin: 25 },
  { skill: 'video_editing', label: 'Video Editing', smartsMin: 30 },
  { skill: 'consulting', label: 'Consulting', smartsMin: 55 },
  { skill: 'music_production', label: 'Music Prod.', smartsMin: 35 },
];

function Pill({ label, onPress }) {
  return (
    <Pressable onPress={onPress} style={styles.pill}>
      <Text style={styles.pillText}>{label}</Text>
    </Pressable>
  );
}

function formatSalary(n) {
  if (n >= 1000000) return `$${(n / 1000000).toFixed(1)}M`;
  if (n >= 1000) return `$${Math.round(n / 1000)}K`;
  return `$${n}`;
}

export default function JobsScreen() {
  const insets = useSafeAreaInsets();
  const router = useRouter();
  const [filter, setFilter] = useState(null);

  const age = useGameStore((s) => s.age);
  const stats = useGameStore((s) => s.stats);
  const currentJob = useGameStore((s) => s.currentJob);
  const jobPerformance = useGameStore((s) => s.jobPerformance);
  const isRetired = useGameStore((s) => s.isRetired);
  const pension = useGameStore((s) => s.pension);
  const sideHustle = useGameStore((s) => s.sideHustle);
  const freelanceGig = useGameStore((s) => s.freelanceGig);
  const enrolledSchool = useGameStore((s) => s.enrolledSchool);
  const schoolYearsRemaining = useGameStore((s) => s.schoolYearsRemaining);
  const educationLevel = useGameStore((s) => s.educationLevel);
  const completedEducation = useGameStore((s) => s.completedEducation);

  const applyForJob = useGameStore((s) => s.applyForJob);
  const workHard = useGameStore((s) => s.workHard);
  const slackOff = useGameStore((s) => s.slackOff);
  const askForRaise = useGameStore((s) => s.askForRaise);
  const askForPromotion = useGameStore((s) => s.askForPromotion);
  const quitJob = useGameStore((s) => s.quitJob);
  const retireFromJob = useGameStore((s) => s.retireFromJob);
  const goToSchool = useGameStore((s) => s.goToSchool);
  const graduate = useGameStore((s) => s.graduate);
  const startSideHustle = useGameStore((s) => s.startSideHustle);
  const tryFreelance = useGameStore((s) => s.tryFreelance);

  const show = (result) => {
    if (!result) return;
    Alert.alert(result.title || (result.ok ? 'Success' : 'Failed'), result.outcome || result.reason || '');
  };

  const highestEdu = educationLevel ? EDUCATION_LEVELS.find((e) => e.id === educationLevel) : null;
  const currentSchool = enrolledSchool ? EDUCATION_LEVELS.find((e) => e.id === enrolledSchool) : null;

  const eligibleJobs = JOBS.filter((j) => {
    if (age < j.minAge) return false;
    if (stats.smarts < j.smartsRequired) return false;
    if (j.minEducation && !completedEducation.includes(j.minEducation)) return false;
    return true;
  });

  const filteredJobs = filter ? eligibleJobs.filter((j) => j.category === filter) : eligibleJobs;
  const categories = [...new Set(eligibleJobs.map((j) => j.category))];

  return (
    <SubScreenLayout title="Career" subtitle="Occupation">
      <ScrollView contentContainerStyle={[styles.content, { paddingBottom: insets.bottom + 24 }]}>
        {age < 16 ? (
          <View style={styles.messageBox}>
            <Briefcase size={28} color="#94A3B8" />
            <Text style={styles.messageText}>Too young to work!</Text>
            <Text style={styles.messageSubtext}>Come back when you're 16.</Text>
          </View>
        ) : (
          <>
            {/* Current Job */}
            {currentJob ? (
              <View style={styles.card}>
                <Text style={styles.cardLabel}>Current Job</Text>
                <Text style={styles.jobTitle}>{currentJob.title}</Text>
                <Text style={styles.jobSalary}>${currentJob.baseSalary.toLocaleString()}/yr</Text>
                <Text style={styles.jobMeta}>Performance: {Math.round(jobPerformance)}%</Text>
              </View>
            ) : (
              <View style={styles.card}>
                <Text style={styles.cardLabel}>{isRetired ? 'Retired' : 'No job yet'}</Text>
                {isRetired && <Text style={styles.jobMeta}>Pension: ${pension.toLocaleString()}/yr</Text>}
              </View>
            )}

            {/* Education status */}
            <Text style={styles.eduLine}>
              Education: {highestEdu ? highestEdu.label : 'High School'}
              {currentSchool ? ` · Enrolled: ${currentSchool.label} (${schoolYearsRemaining}yr left)` : ''}
            </Text>

            {/* Side hustle / freelance status */}
            {sideHustle && (
              <Text style={styles.eduLine}>Side Hustle: {sideHustle.label} (${sideHustle.monthlyIncome}/mo)</Text>
            )}
            {freelanceGig && (
              <Text style={styles.eduLine}>Freelance: {freelanceGig.label} (${freelanceGig.monthlyIncome}/mo)</Text>
            )}

            {/* Action Buttons */}
            <View style={styles.actions}>
              {currentJob && (
                <>
                  <Pill label="Work Hard" onPress={() => show(workHard())} />
                  <Pill label="Slack Off" onPress={() => show(slackOff())} />
                  <Pill label="Ask Raise" onPress={() => show(askForRaise())} />
                  <Pill label="Promotion" onPress={() => show(askForPromotion())} />
                  <Pill label="Quit" onPress={() => Alert.alert('Quit Job?', 'Are you sure?', [{ text: 'Cancel' }, { text: 'Quit', style: 'destructive', onPress: () => show(quitJob()) }])} />
                  {age >= 50 && <Pill label="Retire" onPress={() => show(retireFromJob())} />}
                </>
              )}
              {enrolledSchool && schoolYearsRemaining <= 0 && (
                <Pill label="Graduate" onPress={() => show(graduate())} />
              )}
              {!enrolledSchool && (
                EDUCATION_LEVELS.filter((e) => !completedEducation.includes(e.id) && age >= e.minAge && stats.smarts >= e.minSmarts).map((e) => (
                  <Pill key={e.id} label={`📖 ${e.label}`} onPress={() => show(goToSchool(e.id))} />
                ))
              )}
              {!sideHustle && age >= 16 && (
                SIDE_HUSTLES.map((h) => (
                  <Pill key={h.type} label={`🚀 ${h.label}`} onPress={() => show(startSideHustle(h.type))} />
                ))
              )}
              {!freelanceGig && age >= 18 && (
                FREELANCE_SKILLS.filter((f) => stats.smarts >= f.smartsMin).map((f) => (
                  <Pill key={f.skill} label={`💻 ${f.label}`} onPress={() => show(tryFreelance(f.skill))} />
                ))
              )}
            </View>

            {/* Category filter */}
            <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.filterRow}>
              <Pressable onPress={() => setFilter(null)} style={[styles.filterChip, !filter && styles.filterChipActive]}>
                <Text style={[styles.filterChipText, !filter && styles.filterChipTextActive]}>All</Text>
              </Pressable>
              {categories.map((cat) => (
                <Pressable key={cat} onPress={() => setFilter(filter === cat ? null : cat)} style={[styles.filterChip, filter === cat && styles.filterChipActive]}>
                  <Text style={[styles.filterChipText, filter === cat && styles.filterChipTextActive]}>{CATEGORY_LABELS[cat] || cat}</Text>
                </Pressable>
              ))}
            </ScrollView>

            {/* Job Listings */}
            <View style={styles.listings}>
              {filteredJobs.length === 0 && (
                <Text style={styles.emptyText}>No jobs match your qualifications yet.</Text>
              )}
              {filteredJobs.slice(0, 30).map((job) => (
                <Pressable key={job.id} onPress={() => show(applyForJob(job.id))} style={({ pressed }) => [styles.jobRow, pressed && { opacity: 0.7 }]}>
                  <View style={{ flex: 1 }}>
                    <Text style={styles.jobRowTitle}>{job.title}</Text>
                    <Text style={styles.jobRowSalary}>{formatSalary(job.baseSalary)}/yr</Text>
                  </View>
                  <View style={styles.catTag}>
                    <Text style={styles.catTagText}>{CATEGORY_LABELS[job.category]}</Text>
                  </View>
                </Pressable>
              ))}
            </View>
          </>
        )}
      </ScrollView>
    </SubScreenLayout>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.paper },
  content: { padding: 20 },
  messageBox: { alignItems: 'center', paddingVertical: 60, gap: 8 },
  messageText: { fontSize: 18, fontWeight: '600', color: COLORS.ink },
  messageSubtext: { fontSize: 14, color: COLORS.inkSoft, fontStyle: 'italic' },
  card: {
    backgroundColor: 'rgba(255,250,240,0.55)',
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: 4,
    padding: 16,
    marginBottom: 12,
  },
  cardLabel: { fontSize: 10, fontWeight: '600', color: COLORS.inkMuted, textTransform: 'uppercase', letterSpacing: 2, marginBottom: 4 },
  jobTitle: { fontSize: 18, fontWeight: '400', color: COLORS.ink },
  jobSalary: { fontSize: 14, fontWeight: '600', color: COLORS.goldDeep, marginTop: 2 },
  jobMeta: { fontSize: 13, color: COLORS.inkSoft, marginTop: 4, fontStyle: 'italic' },
  eduLine: { fontSize: 13, color: COLORS.inkSoft, marginBottom: 8, fontStyle: 'italic' },
  actions: { flexDirection: 'row', flexWrap: 'wrap', gap: 8, marginVertical: 12 },
  pill: {
    backgroundColor: COLORS.burgundy,
    borderRadius: 4,
    paddingHorizontal: 14,
    paddingVertical: 10,
    minHeight: 40,
    justifyContent: 'center',
    alignItems: 'center',
  },
  pillText: { color: '#f4e6c0', fontSize: 13, fontWeight: '600' },
  filterRow: { marginBottom: 12 },
  filterChip: {
    backgroundColor: 'rgba(255,250,240,0.5)',
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: 3,
    paddingHorizontal: 12,
    paddingVertical: 6,
    marginRight: 8,
  },
  filterChipActive: { backgroundColor: COLORS.burgundy, borderColor: COLORS.burgundy },
  filterChipText: { fontSize: 12, fontWeight: '600', color: COLORS.inkSoft },
  filterChipTextActive: { color: '#f4e6c0' },
  listings: { gap: 4 },
  jobRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 12,
    paddingHorizontal: 10,
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(138,99,40,0.15)',
    backgroundColor: 'rgba(255,250,240,0.5)',
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: 3,
  },
  jobRowTitle: { fontSize: 15, fontWeight: '500', color: COLORS.ink },
  jobRowSalary: { fontSize: 12, color: COLORS.goldDeep, marginTop: 2, fontWeight: '600' },
  catTag: {
    backgroundColor: 'rgba(138,99,40,0.1)',
    borderRadius: 3,
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  catTagText: { fontSize: 10, fontWeight: '600', color: COLORS.goldDeep },
  emptyText: { fontSize: 13, color: COLORS.inkMuted, textAlign: 'center', paddingVertical: 20, fontStyle: 'italic' },
});
