import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';

const VARIANT_COLORS = { good: '#10B981', bad: '#EF4444', neutral: '#06B6D4' };

export default function EventBubble({ Icon, iconColor, title, body, age, variant = 'neutral', onDismiss, actions }) {
  const color = VARIANT_COLORS[variant] || VARIANT_COLORS.neutral;

  return (
    <View style={styles.wrapper}>
      <View style={styles.card}>
        <LinearGradient colors={[color, color]} style={styles.header}>
          <View style={styles.headerLeft}>
            {Icon && <Icon size={24} color={iconColor || '#FFFFFF'} />}
            <Text style={styles.title}>{title.toUpperCase()}</Text>
          </View>
          <View style={[styles.ageBadge]}>
            <Text style={[styles.ageText, { color }]}>{age}</Text>
          </View>
          {onDismiss && (
            <TouchableOpacity style={styles.dismiss} onPress={onDismiss} hitSlop={8}>
              <Text style={styles.dismissText}>×</Text>
            </TouchableOpacity>
          )}
        </LinearGradient>

        <View style={styles.body}>
          <Text style={styles.bodyText}>{body}</Text>
        </View>

        {actions && actions.length > 0 && (
          <View style={styles.actions}>
            {actions.map((action, i) => (
              <TouchableOpacity key={i} style={[styles.pill, { backgroundColor: color }]} onPress={action.onPress}>
                <Text style={styles.pillText}>{action.label}</Text>
              </TouchableOpacity>
            ))}
          </View>
        )}
      </View>

      <View style={[styles.pointer, { borderTopColor: '#FFFFFF' }]} />
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: { width: '90%', alignSelf: 'center', alignItems: 'flex-start' },
  card: { width: '100%', borderRadius: 22, backgroundColor: '#FFFFFF', overflow: 'hidden', elevation: 4, shadowColor: '#000', shadowOpacity: 0.12, shadowRadius: 8, shadowOffset: { width: 0, height: 4 } },
  header: { height: 60, borderTopLeftRadius: 22, borderTopRightRadius: 22, flexDirection: 'row', alignItems: 'center', paddingHorizontal: 14 },
  headerLeft: { flexDirection: 'row', alignItems: 'center', gap: 8, flex: 1 },
  title: { color: '#FFFFFF', fontSize: 13, fontWeight: '800' },
  ageBadge: { width: 24, height: 24, borderRadius: 12, backgroundColor: '#FFFFFF', alignItems: 'center', justifyContent: 'center', marginRight: 30 },
  ageText: { fontSize: 11, fontWeight: '800' },
  dismiss: { position: 'absolute', top: 8, right: 10 },
  dismissText: { color: '#FFFFFF', fontSize: 22, fontWeight: '600', lineHeight: 24 },
  body: { padding: 18 },
  bodyText: { fontSize: 15, color: '#0F172A', lineHeight: 22 },
  actions: { flexDirection: 'row', flexWrap: 'wrap', gap: 10, paddingHorizontal: 18, paddingBottom: 16 },
  pill: { paddingHorizontal: 18, paddingVertical: 10, borderRadius: 20 },
  pillText: { color: '#FFFFFF', fontSize: 13, fontWeight: '700' },
  pointer: { width: 0, height: 0, marginLeft: 28, borderLeftWidth: 8, borderRightWidth: 8, borderTopWidth: 10, borderLeftColor: 'transparent', borderRightColor: 'transparent' },
});
