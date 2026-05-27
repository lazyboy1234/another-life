/**
 * DESIGN SYSTEM — Another Life (BitLife-style, kid-friendly)
 *
 * Visual DNA: White background, colorful accents, big touch targets,
 * simple text-based events, playful but readable. NOT dark/techy/premium.
 * Think: Duolingo meets BitLife meets a children's book.
 *
 * Reference: BitLife iOS app (Candywriter)
 * Target: Kids 10-16, casual mobile gamers
 */

// ─── Colors ──────────────────────────────────────────────────────────────────

export const COLORS = {
  // Backgrounds
  bg: '#FFFFFF',
  bgSecondary: '#F8FAFC',    // very light gray for cards
  bgDark: '#1E293B',         // only for modals/overlays

  // Primary action (Age Up button)
  green: '#22C55E',
  greenDark: '#16A34A',

  // Tab bar / category colors (solid, saturated, kid-friendly)
  career: '#3B82F6',         // blue
  relationships: '#EC4899',  // pink
  crime: '#EF4444',          // red
  activities: '#F59E0B',     // amber/gold
  wealth: '#10B981',         // emerald
  politics: '#6366F1',       // indigo
  fame: '#F97316',           // orange
  royalty: '#A855F7',        // purple
  sports: '#14B8A6',         // teal
  education: '#8B5CF6',      // violet
  mafia: '#64748B',          // slate

  // Stats
  health: '#22C55E',         // green
  happiness: '#06B6D4',      // cyan
  smarts: '#F59E0B',         // amber
  looks: '#A855F7',          // purple

  // Text
  textPrimary: '#0F172A',    // near-black
  textSecondary: '#64748B',  // gray
  textMuted: '#94A3B8',      // light gray

  // Borders
  border: '#E2E8F0',
  borderLight: '#F1F5F9',
};

// ─── Typography ──────────────────────────────────────────────────────────────

export const TYPE = {
  // System font stack — no custom fonts needed
  family: undefined, // uses RN default (San Francisco on iOS, Roboto on Android)

  // Scale
  hero: 32,          // age number, big stats
  title: 22,         // screen titles
  subtitle: 16,      // section headers
  body: 15,          // event text, descriptions
  caption: 12,       // labels, timestamps
  tiny: 10,          // badges

  // Weights
  bold: '800',
  semibold: '600',
  regular: '400',
};

// ─── Layout ──────────────────────────────────────────────────────────────────

export const LAYOUT = {
  // Spacing
  screenPadding: 20,
  cardPadding: 16,
  sectionGap: 20,
  itemGap: 12,

  // Radii
  cardRadius: 16,
  buttonRadius: 50,  // fully rounded pill buttons
  chipRadius: 20,
  barRadius: 8,

  // Sizes
  ageButtonSize: 72,
  tabBarHeight: 64,
  statBarHeight: 10,
  avatarSize: 80,
  touchTarget: 48,   // minimum tap target for kids
};

// ─── Component Patterns ──────────────────────────────────────────────────────

/**
 * MAIN LIFE SCREEN LAYOUT (top to bottom):
 * 1. Avatar (emoji or simple illustration) + Name + Age badge
 * 2. 4 stat bars (horizontal, colored, with labels)
 * 3. Event feed (scrolling text list — most recent at top)
 * 4. Big green circular AGE UP button (fixed at bottom-center, above tab bar)
 * 5. Bottom tab bar (5 colored icons, no labels)
 *
 * EVENT ITEM:
 * - Simple row: age badge (small circle) + text
 * - White bg, subtle bottom border
 * - Choices: 2-3 pill buttons below event text
 *
 * STAT BAR:
 * - Full-width, 10px tall, rounded
 * - Colored fill on light gray track
 * - Label left, value right
 *
 * BOTTOM TAB BAR:
 * - 5 tabs: Career, People, Crime, Activities, Wealth
 * - Each is a colored circle with white Lucide icon inside
 * - Active tab slightly larger + shadow
 * - Fixed at bottom, white bg, subtle top border
 *
 * SUB-SCREENS (Career, Crime, etc):
 * - White bg
 * - Colored header bar (category color, 60px, white text)
 * - Content is simple list items (not cards)
 * - Actions are pill buttons (category color bg, white text)
 * - Back arrow top-left
 */
