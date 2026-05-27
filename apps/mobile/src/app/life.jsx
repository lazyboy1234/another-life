import React from 'react';
import { View, Text, Pressable, ScrollView, StyleSheet } from 'react-native';
import { useRouter } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useGameStore } from '../store/gameStore';
import { COLORS } from '../design-system';
import {
  OrnamentDivider,
  PortraitFrame,
  Portrait,
  StatBar,
  TinyCaps,
  GoldRule,
  EventCard,
  MoneyPill,
} from '../components/Illustrations';

export default function LifeScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();

  const age = useGameStore((s) => s.age);
  const name = useGameStore((s) => s.name);
  const stats = useGameStore((s) => s.stats);
  const pendingEvent = useGameStore((s) => s.pendingEvent);
  const lifeMoments = useGameStore((s) => s.lifeMoments);
  const ageUp = useGameStore((s) => s.ageUp);
  const resolveEvent = useGameStore((s) => s.resolveEvent);
  const country = useGameStore((s) => s.country);
  const money = useGameStore((s) => s.money);

  const handleAgeUp = () => {
    const result = ageUp();
    if (!result) return;
    if (result.died) {
      router.replace('/death');
    } else if (result.hasEvent) {
      router.push('/event');
    }
  };

  const recentEvents = [...(lifeMoments || [])].reverse().slice(0, 8);
  const lastLog = recentEvents[0]?.text || 'A new chapter begins. The page is still empty.';

  const tabs = [
    { label: 'Career', route: '/jobs' },
    { label: 'People', route: '/relationships' },
    { label: 'Crime', route: '/crime' },
    { label: 'Activities', route: '/activities' },
    { label: 'Wealth', route: '/wealth' },
  ];

  return (
    <View style={[s.container, { paddingTop: insets.top }]}>
      {/* Header */}
      <View style={s.header}>
        <View style={{ flex: 1 }}>
          <TinyCaps>Chapter {age}</TinyCaps>
          <Text style={s.name} numberOfLines={1}>{name}</Text>
          <Text style={s.location}>{age} years · {country}</Text>
        </View>
        <MoneyPill amount={money || 0} />
      </View>

      {/* Portrait */}
      <View style={s.portraitWrap}>
        <PortraitFrame size={180}>
          <Portrait seed={name} age={age} size={168} />
        </PortraitFrame>
      </View>

      {/* Stats */}
      <View style={s.statsContainer}>
        <StatBar label="Happiness" value={stats.happiness} c1={COLORS.terracotta} />
        <StatBar label="Health" value={stats.health} c1={COLORS.health} />
        <StatBar label="Smarts" value={stats.smarts} c1="#7A6CA4" />
        <StatBar label="Looks" value={stats.looks} c1={COLORS.looks} />
      </View>

      {/* Event Feed */}
      <ScrollView style={s.feed} contentContainerStyle={s.feedContent} showsVerticalScrollIndicator={false}>
        <GoldRule label="Recent" />

        <EventCard style={{ marginTop: 14 }}>
          <View style={{ flexDirection: 'row', alignItems: 'center', gap: 6, marginBottom: 6 }}>
            <View style={s.pulseDot} />
            <TinyCaps>Age {age}</TinyCaps>
          </View>
          <Text style={s.eventText}>{lastLog}</Text>
        </EventCard>

        {recentEvents.length > 1 && (
          <View style={{ marginTop: 14 }}>
            {recentEvents.slice(1).map((e, i) => (
              <View key={i} style={s.logRow}>
                <TinyCaps style={{ marginRight: 8 }}>{e.age}</TinyCaps>
                <Text style={s.logText} numberOfLines={1}>{e.text}</Text>
              </View>
            ))}
          </View>
        )}
      </ScrollView>

      {/* Bottom Actions */}
      <View style={[s.bottomBar, { paddingBottom: insets.bottom + 8 }]}>
        <Pressable style={({ pressed }) => [s.ageBtn, pressed && { opacity: 0.9, transform: [{ translateY: 1 }] }]} onPress={handleAgeUp}>
          <Text style={s.ageBtnText}>Age <Text style={{ fontStyle: 'italic', opacity: 0.8 }}>+ 1</Text></Text>
        </Pressable>
        <Pressable onPress={() => router.push('/activities')} style={s.gridBtn}>
          <Text style={s.gridBtnIcon}>⊞</Text>
        </Pressable>
      </View>

      {/* Tab Bar */}
      <View style={[s.tabBar, { paddingBottom: insets.bottom }]}>
        {tabs.map((tab) => (
          <Pressable key={tab.label} style={s.tabItem} onPress={() => router.push(tab.route)}>
            <Text style={s.tabLabel}>{tab.label}</Text>
          </Pressable>
        ))}
      </View>
    </View>
  );
}

const s = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.paper,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    paddingHorizontal: 20,
    paddingTop: 16,
    paddingBottom: 4,
    gap: 8,
  },
  name: {
    fontSize: 24,
    fontWeight: '400',
    color: COLORS.ink,
    lineHeight: 28,
  },
  location: {
    fontSize: 13,
    fontStyle: 'italic',
    color: COLORS.inkSoft,
  },
  portraitWrap: {
    alignItems: 'center',
    paddingVertical: 12,
  },
  statsContainer: {
    paddingHorizontal: 24,
    gap: 6,
  },
  feed: {
    flex: 1,
    paddingHorizontal: 20,
    marginTop: 16,
  },
  feedContent: {
    paddingBottom: 180,
  },
  pulseDot: {
    width: 7,
    height: 7,
    borderRadius: 99,
    backgroundColor: COLORS.burgundy,
  },
  eventText: {
    fontSize: 16,
    lineHeight: 23,
    color: COLORS.ink,
  },
  logRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 6,
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(138,99,40,0.15)',
    borderStyle: 'dashed',
  },
  logText: {
    flex: 1,
    fontSize: 13,
    color: COLORS.inkSoft,
    fontStyle: 'italic',
  },
  bottomBar: {
    flexDirection: 'row',
    paddingHorizontal: 16,
    paddingTop: 12,
    gap: 10,
  },
  ageBtn: {
    flex: 1,
    backgroundColor: COLORS.burgundy,
    paddingVertical: 14,
    borderRadius: 4,
    alignItems: 'center',
    shadowColor: '#3C0A0F',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 12,
    elevation: 6,
  },
  ageBtnText: {
    color: '#f4e6c0',
    fontSize: 20,
    fontWeight: '400',
    letterSpacing: 0.5,
  },
  gridBtn: {
    width: 56,
    backgroundColor: '#2E2418',
    borderRadius: 4,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 12,
    elevation: 6,
  },
  gridBtnIcon: {
    color: COLORS.goldLight,
    fontSize: 22,
  },
  tabBar: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'center',
    backgroundColor: COLORS.paper,
    borderTopWidth: 1,
    borderTopColor: COLORS.border,
    paddingTop: 10,
    height: 52,
  },
  tabItem: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 8,
  },
  tabLabel: {
    fontSize: 11,
    fontWeight: '600',
    textTransform: 'uppercase',
    letterSpacing: 1,
    color: COLORS.inkMuted,
  },
});
