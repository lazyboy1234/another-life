import React from 'react';
import { View, Text, Pressable, ScrollView, Alert, StyleSheet } from 'react-native';
import { useRouter } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Briefcase, Users, Skull, Dices, Home, Plus } from 'lucide-react-native';
import { useGameStore } from '../store/gameStore';
import { AgeIllustration } from '../components/Illustrations';

function StatBar({ label, value, color }) {
  return (
    <View style={styles.statRow}>
      <View style={styles.statLabelRow}>
        <Text style={[styles.statLabel, { color }]}>{label}</Text>
        <Text style={[styles.statValue, { color }]}>{Math.round(value)}</Text>
      </View>
      <View style={styles.statTrack}>
        <View style={[styles.statFill, { width: `${clamp(value)}%`, backgroundColor: color }]} />
      </View>
    </View>
  );
}

function clamp(v) {
  return Math.max(0, Math.min(100, v));
}

export default function LifeScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();

  const age = useGameStore((s) => s.age);
  const name = useGameStore((s) => s.name);
  const flag = useGameStore((s) => s.flag);
  const stats = useGameStore((s) => s.stats);
  const pendingEvent = useGameStore((s) => s.pendingEvent);
  const eventLog = useGameStore((s) => s.eventLog);
  const lifeMoments = useGameStore((s) => s.lifeMoments);
  const ageUp = useGameStore((s) => s.ageUp);
  const resolveEvent = useGameStore((s) => s.resolveEvent);

  const handleAgeUp = () => {
    const result = ageUp();
    if (!result) return;
    if (result.died) {
      router.replace('/death');
    } else if (result.hasEvent) {
      router.push('/event');
    }
  };

  const handleResolveEvent = (choiceIndex) => {
    const result = resolveEvent(choiceIndex);
    if (result && result.died) {
      router.replace('/death');
    }
  };

  const recentEvents = [...(lifeMoments || [])].reverse().slice(0, 10);

  const tabs = [
    { label: 'Career', color: '#3B82F6', icon: Briefcase, route: '/career' },
    { label: 'People', color: '#EC4899', icon: Users, route: '/relationships' },
    { label: 'Crime', color: '#EF4444', icon: Skull, route: '/crime' },
    { label: 'Activities', color: '#F59E0B', icon: Dices, route: '/activities' },
    { label: 'Wealth', color: '#10B981', icon: Home, route: '/assets' },
  ];

  return (
    <View style={[styles.container, { paddingTop: insets.top }]}>
      {/* Header */}
      <View style={styles.header}>
        <AgeIllustration age={age} size={80} />
        <Text style={styles.name}>{name}</Text>
        <Text style={styles.age}>{age}</Text>
        <Text style={styles.flag}>{flag}</Text>
      </View>

      {/* Stat Bars */}
      <View style={styles.statsContainer}>
        <StatBar label="Health" value={stats.health} color="#22C55E" />
        <StatBar label="Happiness" value={stats.happiness} color="#06B6D4" />
        <StatBar label="Smarts" value={stats.smarts} color="#F59E0B" />
        <StatBar label="Looks" value={stats.looks} color="#A855F7" />
      </View>

      {/* Event Feed */}
      <ScrollView style={styles.feed} contentContainerStyle={styles.feedContent}>
        {pendingEvent && (
          <View style={styles.pendingCard}>
            <Text style={styles.pendingTitle}>
              {pendingEvent.emoji} {pendingEvent.title}
            </Text>
            <Text style={styles.pendingDesc}>{pendingEvent.description}</Text>
            <View style={styles.choicesRow}>
              {pendingEvent.choices.map((choice, i) => (
                <Pressable
                  key={i}
                  style={[styles.choiceBtn, { backgroundColor: i === 0 ? '#22C55E' : '#3B82F6' }]}
                  onPress={() => handleResolveEvent(i)}
                >
                  <Text style={styles.choiceBtnText}>{choice.text}</Text>
                </Pressable>
              ))}
            </View>
          </View>
        )}
        {recentEvents.map((event, i) => (
          <View key={i} style={styles.eventRow}>
            <View style={[styles.eventDot, { backgroundColor: getEventColor(event.type) }]} />
            <Text style={styles.eventText} numberOfLines={2}>
              {event.text}
            </Text>
            <Text style={styles.eventAge}>{event.age}</Text>
          </View>
        ))}
        {recentEvents.length === 0 && !pendingEvent && (
          <Text style={styles.emptyText}>Tap + to start your life!</Text>
        )}
      </ScrollView>

      {/* Age Up Button */}
      <Pressable style={[styles.ageUpBtn, { bottom: 80 + insets.bottom }]} onPress={handleAgeUp}>
        <Plus color="#FFFFFF" size={32} strokeWidth={3} />
      </Pressable>

      {/* Bottom Tab Bar */}
      <View style={[styles.tabBar, { paddingBottom: insets.bottom }]}>
        {tabs.map((tab) => (
          <Pressable key={tab.label} style={styles.tabItem} onPress={() => router.push(tab.route)}>
            <View style={[styles.tabCircle, { backgroundColor: tab.color }]}>
              <tab.icon color="#FFFFFF" size={22} />
            </View>
          </Pressable>
        ))}
      </View>
    </View>
  );
}

function getEventColor(type) {
  switch (type) {
    case 'career': return '#3B82F6';
    case 'education': return '#8B5CF6';
    case 'relationship': return '#EC4899';
    case 'family': return '#F59E0B';
    case 'loss': return '#64748B';
    case 'event': return '#06B6D4';
    case 'activity': return '#22C55E';
    default: return '#94A3B8';
  }
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 12,
    gap: 10,
  },

  name: {
    fontSize: 18,
    fontWeight: '800',
    color: '#0F172A',
    flex: 1,
  },
  age: {
    fontSize: 32,
    fontWeight: '800',
    color: '#0F172A',
  },
  flag: {
    fontSize: 24,
  },
  statsContainer: {
    paddingHorizontal: 20,
    gap: 10,
    paddingBottom: 12,
  },
  statRow: {
    gap: 4,
  },
  statLabelRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  statLabel: {
    fontSize: 12,
    fontWeight: '600',
  },
  statValue: {
    fontSize: 12,
    fontWeight: '800',
  },
  statTrack: {
    height: 10,
    backgroundColor: '#E2E8F0',
    borderRadius: 8,
    overflow: 'hidden',
  },
  statFill: {
    height: 10,
    borderRadius: 8,
  },
  feed: {
    flex: 1,
    paddingHorizontal: 20,
  },
  feedContent: {
    paddingBottom: 160,
  },
  pendingCard: {
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#22C55E',
    borderRadius: 16,
    padding: 16,
    marginBottom: 12,
  },
  pendingTitle: {
    fontSize: 16,
    fontWeight: '800',
    color: '#0F172A',
    marginBottom: 6,
  },
  pendingDesc: {
    fontSize: 15,
    color: '#0F172A',
    marginBottom: 12,
  },
  choicesRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  choiceBtn: {
    paddingHorizontal: 20,
    paddingVertical: 12,
    borderRadius: 50,
    minHeight: 48,
    justifyContent: 'center',
    alignItems: 'center',
  },
  choiceBtnText: {
    color: '#FFFFFF',
    fontSize: 15,
    fontWeight: '600',
  },
  eventRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 8,
    gap: 10,
  },
  eventDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
  },
  eventText: {
    flex: 1,
    fontSize: 15,
    color: '#0F172A',
  },
  eventAge: {
    fontSize: 12,
    color: '#94A3B8',
    fontWeight: '600',
  },
  emptyText: {
    fontSize: 15,
    color: '#94A3B8',
    textAlign: 'center',
    marginTop: 40,
  },
  ageUpBtn: {
    position: 'absolute',
    alignSelf: 'center',
    width: 72,
    height: 72,
    borderRadius: 36,
    backgroundColor: '#22C55E',
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 8,
    elevation: 6,
  },
  tabBar: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    borderTopWidth: 1,
    borderTopColor: '#E2E8F0',
    paddingTop: 10,
    height: 64,
  },
  tabItem: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  tabCircle: {
    width: 44,
    height: 44,
    borderRadius: 22,
    justifyContent: 'center',
    alignItems: 'center',
  },
});
