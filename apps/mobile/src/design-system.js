/**
 * DESIGN SYSTEM — Another Life (Painterly Storybook)
 *
 * Visual DNA: Parchment paper textures, serif typography, gold ornamental
 * accents, burgundy primary actions, oil-portrait character art, ornate
 * frames and dividers. Think: illuminated manuscript meets life simulator.
 *
 * Reference: Claude Design prototype (storybook-styled, not flat BitLife)
 */

// ─── Colors ──────────────────────────────────────────────────────────────────

export const COLORS = {
  // Paper backgrounds
  paper: '#F2E9D8',
  paperWarm: '#E8DCC4',
  paperDeep: '#D9C9A8',

  // Ink / text
  ink: '#1F1A14',
  inkSoft: '#4A3F30',
  inkMuted: '#8A7A60',

  // Primary accent
  burgundy: '#6E1F2A',
  burgundyDeep: '#4A1218',

  // Gold ornamental
  gold: '#B5894A',
  goldLight: '#D4B070',
  goldDeep: '#8A6328',

  // Secondary accents
  sage: '#5C7A55',
  terracotta: '#B7572F',
  plum: '#5B3F5C',
  cobalt: '#2E4870',

  // Stats
  health: '#7A9F6E',
  happiness: '#B7572F',
  smarts: '#7A6CA4',
  looks: '#D4A862',

  // Outer frame / device bg
  frameBg: '#1a1612',
  frameBgGrad: '#0f0c08',

  // Borders
  border: 'rgba(138,99,40,0.3)',
  borderStrong: 'rgba(138,99,40,0.5)',
  borderGold: 'rgba(212,168,98,0.6)',

  // Overlays
  overlay: 'rgba(15,10,5,0.55)',

  // Error / negative
  error: '#8C2F39',
};

// ─── Typography ──────────────────────────────────────────────────────────────

export const TYPE = {
  serif: 'CormorantGaramond_400Regular',
  serifItalic: 'CormorantGaramond_400Regular_Italic',
  serifBold: 'CormorantGaramond_700Bold',
  display: 'DMSerifDisplay_400Regular',
  sans: undefined, // system default (Manrope-like)

  // Scale
  hero: 52,
  title: 24,
  subtitle: 18,
  body: 16,
  caption: 13,
  tiny: 10,

  // Weights (for system font fallback)
  bold: '700',
  semibold: '600',
  regular: '400',
};

// ─── Layout ──────────────────────────────────────────────────────────────────

export const LAYOUT = {
  screenPadding: 20,
  cardPadding: 16,
  sectionGap: 16,
  itemGap: 10,

  // Radii (subtle, not pill-shaped)
  cardRadius: 6,
  buttonRadius: 4,
  chipRadius: 3,
  barRadius: 999,

  // Sizes
  portraitSize: 168,
  portraitFrameSize: 180,
  statBarHeight: 10,
  touchTarget: 48,
};

// ─── Category Meta (storybook labels) ────────────────────────────────────────

export const CATEGORY_META = {
  occupation: { label: 'Occupation', subtitle: 'Work, study, advance', color: COLORS.cobalt },
  relations: { label: 'Relationships', subtitle: 'Family, friends, love', color: COLORS.terracotta },
  mind: { label: 'Mind & Body', subtitle: 'Health and the inner life', color: COLORS.sage },
  pastimes: { label: 'Pastimes', subtitle: 'What you do for yourself', color: COLORS.goldDeep },
  assets: { label: 'Assets', subtitle: 'Money, property, lottery', color: COLORS.gold },
  crime: { label: 'Mischief', subtitle: 'Risks. Some greater than others.', color: COLORS.burgundy },
};
