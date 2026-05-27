import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import Svg, { Path, Circle, Line, Rect, G, Defs, RadialGradient, Stop, Ellipse } from 'react-native-svg';
import { COLORS, TYPE } from '../design-system';

// ─── Gold Ornament Divider ───────────────────────────────────────────────────

export function OrnamentDivider({ width = 200 }) {
  return (
    <Svg width={width} height={20} viewBox="0 0 200 20" fill="none">
      <Path d="M10 10 L80 10" stroke={COLORS.goldDeep} strokeWidth={0.8} strokeLinecap="round" />
      <Path d="M120 10 L190 10" stroke={COLORS.goldDeep} strokeWidth={0.8} strokeLinecap="round" />
      <G fill={COLORS.goldDeep}>
        <Circle cx="100" cy="10" r="2.5" />
        <Path d="M100 4 Q95 7 90 10 Q95 13 100 16 Q105 13 110 10 Q105 7 100 4Z" opacity="0.65" />
      </G>
      <Circle cx="82" cy="10" r="1.4" fill={COLORS.goldDeep} />
      <Circle cx="118" cy="10" r="1.4" fill={COLORS.goldDeep} />
    </Svg>
  );
}

// ─── Corner Ornament ─────────────────────────────────────────────────────────

export function CornerOrnament({ size = 24, flip = false }) {
  return (
    <View style={flip ? { transform: [{ scaleX: -1 }] } : undefined}>
      <Svg width={size} height={size} viewBox="0 0 24 24">
        <G stroke={COLORS.goldDeep} strokeWidth={0.8} fill="none">
          <Path d="M2 2 L18 2 M2 2 L2 18" />
          <Path d="M2 6 L14 6 M6 2 L6 14" />
          <Circle cx="6" cy="6" r="1.5" fill={COLORS.goldDeep} />
        </G>
      </Svg>
    </View>
  );
}

// ─── Portrait Frame ──────────────────────────────────────────────────────────

export function PortraitFrame({ children, size = 180 }) {
  return (
    <View style={[styles.portraitFrame, { width: size, padding: 6 }]}>
      <View style={styles.portraitInner}>
        {children}
      </View>
    </View>
  );
}

// ─── Stat Bar (storybook style) ──────────────────────────────────────────────

export function StatBar({ label, value, c1, c2 }) {
  const pct = Math.max(0, Math.min(100, value));
  return (
    <View style={styles.statRow}>
      <Text style={styles.statLabel}>{label}</Text>
      <View style={styles.statTrack}>
        <View style={[styles.statFill, { width: `${pct}%`, backgroundColor: c1 }]} />
      </View>
      <Text style={styles.statValue}>{Math.round(value)}</Text>
    </View>
  );
}

// ─── Tiny Caps Label ─────────────────────────────────────────────────────────

export function TinyCaps({ children, style }) {
  return (
    <Text style={[styles.tinyCaps, style]}>{children}</Text>
  );
}

// ─── Gold Rule (section divider) ─────────────────────────────────────────────

export function GoldRule({ label }) {
  return (
    <View style={styles.ruleRow}>
      <View style={styles.ruleLine} />
      {label && <TinyCaps style={styles.ruleLabel}>{label}</TinyCaps>}
      <View style={styles.ruleLine} />
    </View>
  );
}

// ─── Event Card ──────────────────────────────────────────────────────────────

export function EventCard({ children, style }) {
  return (
    <View style={[styles.eventCard, style]}>
      {children}
    </View>
  );
}

// ─── Money Pill ──────────────────────────────────────────────────────────────

export function MoneyPill({ amount }) {
  return (
    <View style={styles.moneyPill}>
      <Text style={styles.moneySymbol}>§</Text>
      <Text style={styles.moneyValue}>{(amount || 0).toLocaleString()}</Text>
    </View>
  );
}

// ─── Portrait (age-based painterly SVG) ──────────────────────────────────────

function hash(s) {
  let h = 2166136261;
  for (let i = 0; i < String(s).length; i++) {
    h = (h ^ String(s).charCodeAt(i)) * 16777619 >>> 0;
  }
  return h;
}
function rnd(seed, salt = 0) {
  const x = Math.sin((seed + salt) * 9999) * 10000;
  return x - Math.floor(x);
}

export function Portrait({ seed = 'luna', age = 8, size = 168 }) {
  const h = hash(String(seed));
  const skinTones = ['#F0CFA9', '#E0B080', '#9C6840', '#F4D8B5', '#C68A5C'];
  const hairColors = ['#2A1810', '#4A2818', '#7C4A22', '#B8854A', '#D9A86B', '#5C1E12'];
  const bgColors = ['#3A2E22', '#1F2E2A', '#2E1F2E', '#2A2218', '#1F2A36'];

  const skin = skinTones[Math.floor(rnd(h, 1) * skinTones.length)];
  const hairColor = hairColors[Math.floor(rnd(h, 2) * hairColors.length)];
  const bg = bgColors[Math.floor(rnd(h, 3) * bgColors.length)];
  const eyeColor = ['#4A3520', '#2E4A6E', '#3E5E3A', '#5C2A1A'][Math.floor(rnd(h, 7) * 4)];

  const baby = age <= 2;
  const child = age > 2 && age <= 11;
  const elder = age > 50;

  const headY = baby ? 88 : 78;
  const headR = baby ? 56 : 50;

  return (
    <Svg width={size} height={size * 1.2} viewBox="0 0 200 240">
      <Defs>
        <RadialGradient id="bgGrad" cx="50%" cy="40%" r="70%">
          <Stop offset="0%" stopColor={bg} stopOpacity="0.8" />
          <Stop offset="100%" stopColor="#0a0805" />
        </RadialGradient>
      </Defs>
      <Rect width="200" height="240" fill="url(#bgGrad)" />
      {/* Shoulders */}
      {!baby && (
        <Ellipse cx="100" cy={baby ? 200 : 195} rx={baby ? 40 : 55} ry={baby ? 30 : 45} fill={elder ? '#D4A574' : '#4A3520'} />
      )}
      {/* Head */}
      <Circle cx="100" cy={headY} r={headR} fill={skin} />
      {/* Hair */}
      {!baby && (
        <Path
          d={`M${100 - headR + 5} ${headY - 10} Q100 ${headY - headR - 15} ${100 + headR - 5} ${headY - 10}`}
          fill={hairColor}
        />
      )}
      {baby && (
        <G>
          <Circle cx="88" cy={headY - 20} r="4" fill={hairColor} opacity="0.6" />
          <Circle cx="100" cy={headY - 24} r="5" fill={hairColor} opacity="0.7" />
          <Circle cx="112" cy={headY - 20} r="4" fill={hairColor} opacity="0.6" />
        </G>
      )}
      {/* Eyes */}
      <Circle cx="88" cy={headY - 4} r={baby ? 6 : 5} fill="white" />
      <Circle cx="112" cy={headY - 4} r={baby ? 6 : 5} fill="white" />
      <Circle cx="88" cy={headY - 4} r={baby ? 3.5 : 3} fill={eyeColor} />
      <Circle cx="112" cy={headY - 4} r={baby ? 3.5 : 3} fill={eyeColor} />
      {/* Cheeks */}
      <Circle cx="78" cy={headY + 8} r="8" fill="#E8A090" opacity="0.25" />
      <Circle cx="122" cy={headY + 8} r="8" fill="#E8A090" opacity="0.25" />
      {/* Mouth */}
      <Path
        d={`M92 ${headY + 16} Q100 ${headY + 22} 108 ${headY + 16}`}
        stroke={COLORS.inkSoft}
        strokeWidth="1.5"
        fill="none"
      />
      {/* Elder wrinkles */}
      {elder && (
        <G stroke={COLORS.inkMuted} strokeWidth="0.5" opacity="0.4">
          <Path d={`M82 ${headY - 14} Q88 ${headY - 16} 94 ${headY - 14}`} fill="none" />
          <Path d={`M106 ${headY - 14} Q112 ${headY - 16} 118 ${headY - 14}`} fill="none" />
        </G>
      )}
    </Svg>
  );
}

// ─── Age Illustration (delegates to Portrait) ────────────────────────────────

export function AgeIllustration({ age, size = 80, seed }) {
  return <Portrait seed={seed || `age-${age}`} age={age} size={size} />;
}

// ─── Event Scene Illustrations ───────────────────────────────────────────────

export function EventScene({ kind = 'garden', width = 300, height = 120 }) {
  const scenes = {
    garden: { sky: '#8BA888', ground: '#5C7A55', accent: '#D4B070' },
    harbor: { sky: '#6B8CA8', ground: '#2E4870', accent: '#D4B070' },
    market: { sky: '#C9986A', ground: '#8A6328', accent: '#F4D88A' },
    school: { sky: '#A8B8C8', ground: '#4A5568', accent: '#D4B070' },
    love: { sky: '#C88A8A', ground: '#6E1F2A', accent: '#F4D88A' },
    work: { sky: '#8A9AAA', ground: '#3A4A5A', accent: '#D4B070' },
    cafe: { sky: '#C9B89A', ground: '#6E5A3A', accent: '#F4D88A' },
    mountain: { sky: '#7A9AAA', ground: '#4A6A5A', accent: '#D4B070' },
    wealth: { sky: '#2A2218', ground: '#1A1208', accent: '#D4B070' },
    born: { sky: '#F4E6C0', ground: '#E8DCC4', accent: '#D4B070' },
    blossom: { sky: '#C8A8B8', ground: '#8A6878', accent: '#F4D88A' },
    elder: { sky: '#A89888', ground: '#6E5A4A', accent: '#D4B070' },
  };
  const s = scenes[kind] || scenes.garden;

  return (
    <Svg width={width} height={height} viewBox={`0 0 ${width} ${height}`}>
      <Rect width={width} height={height * 0.6} fill={s.sky} />
      <Rect y={height * 0.6} width={width} height={height * 0.4} fill={s.ground} />
      <Circle cx={width * 0.8} cy={height * 0.25} r={12} fill={s.accent} opacity="0.6" />
      <Path
        d={`M0 ${height * 0.55} Q${width * 0.3} ${height * 0.45} ${width * 0.5} ${height * 0.58} Q${width * 0.7} ${height * 0.65} ${width} ${height * 0.55}`}
        fill={s.ground}
        opacity="0.7"
      />
    </Svg>
  );
}

// Keep old exports for backward compat
export function MoneyIllustration({ size = 80 }) {
  return <EventScene kind="wealth" width={size} height={size * 0.7} />;
}
export function HeartIllustration({ size = 80 }) {
  return <EventScene kind="love" width={size} height={size * 0.7} />;
}
export function SchoolIllustration({ size = 80 }) {
  return <EventScene kind="school" width={size} height={size * 0.7} />;
}
export function TrophyIllustration({ size = 80 }) {
  return <EventScene kind="work" width={size} height={size * 0.7} />;
}
export function PartyIllustration({ size = 80 }) {
  return <EventScene kind="cafe" width={size} height={size * 0.7} />;
}
export function SadIllustration({ size = 80 }) {
  return <EventScene kind="mountain" width={size} height={size * 0.7} />;
}
export function CrimeIllustration({ size = 80 }) {
  return <EventScene kind="market" width={size} height={size * 0.7} />;
}
export function BabyIllustration({ size = 80 }) {
  return <Portrait seed="baby" age={0} size={size} />;
}
export function KidIllustration({ size = 80 }) {
  return <Portrait seed="kid" age={8} size={size} />;
}
export function TeenIllustration({ size = 80 }) {
  return <Portrait seed="teen" age={15} size={size} />;
}
export function AdultIllustration({ size = 80 }) {
  return <Portrait seed="adult" age={30} size={size} />;
}
export function ElderIllustration({ size = 80 }) {
  return <Portrait seed="elder" age={70} size={size} />;
}

// ─── Styles ──────────────────────────────────────────────────────────────────

const styles = StyleSheet.create({
  portraitFrame: {
    borderRadius: 6,
    overflow: 'hidden',
    shadowColor: '#3C1E0A',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.35,
    shadowRadius: 24,
    elevation: 12,
    borderWidth: 3,
    borderColor: COLORS.goldDeep,
    backgroundColor: COLORS.goldDeep,
  },
  portraitInner: {
    borderRadius: 2,
    overflow: 'hidden',
    backgroundColor: '#2a1f16',
  },
  statRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  statLabel: {
    fontStyle: 'italic',
    fontSize: 14,
    color: COLORS.inkSoft,
    width: 78,
  },
  statTrack: {
    flex: 1,
    height: 10,
    backgroundColor: 'rgba(31,26,20,0.08)',
    borderRadius: 999,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: 'rgba(31,26,20,0.15)',
  },
  statFill: {
    height: '100%',
    borderRadius: 999,
  },
  statValue: {
    fontWeight: '600',
    fontSize: 14,
    width: 32,
    textAlign: 'right',
    color: COLORS.ink,
  },
  tinyCaps: {
    textTransform: 'uppercase',
    letterSpacing: 2.5,
    fontWeight: '600',
    fontSize: 10,
    color: COLORS.inkMuted,
  },
  ruleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  ruleLine: {
    flex: 1,
    height: 1,
    backgroundColor: COLORS.gold,
    opacity: 0.5,
  },
  ruleLabel: {
    backgroundColor: COLORS.paper,
    paddingHorizontal: 8,
  },
  eventCard: {
    backgroundColor: 'rgba(255,250,240,0.55)',
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: 4,
    padding: 14,
  },
  moneyPill: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    backgroundColor: 'rgba(31,26,20,0.05)',
    borderWidth: 1,
    borderColor: COLORS.border,
    paddingHorizontal: 9,
    paddingVertical: 4,
    borderRadius: 99,
  },
  moneySymbol: {
    color: COLORS.goldDeep,
    fontSize: 14,
    fontWeight: '600',
  },
  moneyValue: {
    fontWeight: '600',
    fontSize: 14,
    color: COLORS.ink,
  },
});
