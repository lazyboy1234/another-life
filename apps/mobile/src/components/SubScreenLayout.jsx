import React from 'react';
import { View, Text, Pressable, StyleSheet } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { COLORS } from '../design-system';
import { OrnamentDivider, TinyCaps } from './Illustrations';

/**
 * Shared sub-screen layout with storybook header.
 * Wraps Career, Crime, Relationships, etc.
 */
export function SubScreenLayout({ title, subtitle, children }) {
  const insets = useSafeAreaInsets();
  const router = useRouter();

  return (
    <View style={[s.container, { paddingTop: insets.top }]}>
      <View style={s.header}>
        <Pressable onPress={() => router.back()} hitSlop={12}>
          <Text style={s.backBtn}>‹ Back</Text>
        </Pressable>
        <View style={{ alignItems: 'center' }}>
          {subtitle && <TinyCaps>{subtitle}</TinyCaps>}
          <Text style={s.headerTitle}>{title}</Text>
        </View>
        <View style={{ width: 50 }} />
      </View>
      <View style={{ paddingHorizontal: 18, marginBottom: 8 }}>
        <OrnamentDivider width={300} />
      </View>
      {children}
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
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    paddingVertical: 12,
  },
  backBtn: {
    fontSize: 15,
    fontWeight: '600',
    color: COLORS.inkSoft,
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: '400',
    color: COLORS.ink,
  },
});
