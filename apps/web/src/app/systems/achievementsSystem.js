/**
 * @file achievementsSystem.js
 * @description Ribbon & lifetime-achievement tracking system for Another Life.
 * Implements 40 ribbons (36 regular + 4 secret) with priority hierarchy,
 * a checkAchievements helper for post-mortem evaluation, and an annual tick
 * for accumulating lifetime stats used by ribbon conditions.
 * Does NOT conflict with data/achievements.js (simple badge list).
 *
 * @module systems/achievementsSystem
 */

// ─── Helpers ─────────────────────────────────────────────────────────────────

/** @param {number} val @param {number} min @param {number} max */
function clamp(val, min = 0, max = 100) {
  return Math.max(min, Math.min(max, val));
}

// ─── Ribbons Data (40 total: 36 regular + 4 secret) ─────────────────────────

/**
 * @typedef {Object} Ribbon
 * @property {string} id - Unique identifier
 * @property {string} name - Display name
 * @property {string} emoji - Display emoji
 * @property {number} priority - Higher = wins ties (Wasteful=100, Famous=90, etc.)
 * @property {boolean} secret - Whether ribbon is hidden until earned
 * @property {string|null} genderLock - 'male'|'female'|null
 * @property {string} difficulty - Easy|Medium|Hard|Very Hard|Extreme|Luck-based
 * @property {string} rarity - Very Common|Common|Uncommon|Rare|Very Rare
 * @property {string} hint - Short description of trigger condition
 * @property {function} check - (state) => boolean
 */

/** @type {Ribbon[]} */
export const RIBBONS = [
  {
    id: "wasteful",
    name: "Wasteful",
    emoji: "🗑️",
    priority: 100,
    secret: false,
    genderLock: null,
    difficulty: "Extremely Easy",
    rarity: "Very Common",
    hint: "Surrender your life or die with negative net worth while stats > 50%.",
    check: (s) => s.ribbonFlags.surrendered || (s.netWorth < 0 && avgStats(s) > 50),
  },
  {
    id: "deadly",
    name: "Deadly",
    emoji: "💀",
    priority: 95,
    secret: false,
    genderLock: null,
    difficulty: "Hard",
    rarity: "Rare",
    hint: "Kill 5+ people in one life.",
    check: (s) => (s.ribbonFlags.kills || 0) >= 5,
  },
  {
    id: "houdini",
    name: "Houdini",
    emoji: "🎩",
    priority: 92,
    secret: false,
    genderLock: null,
    difficulty: "Extreme",
    rarity: "Very Rare",
    hint: "Escape from prison 10+ times.",
    check: (s) => (s.ribbonFlags.prisonEscapes || 0) >= 10,
  },
  {
    id: "famous",
    name: "Famous",
    emoji: "⭐",
    priority: 90,
    secret: false,
    genderLock: null,
    difficulty: "Hard",
    rarity: "Common",
    hint: "Achieve fame through a career.",
    check: (s) => (s.fame || 0) >= 80,
  },
  {
    id: "model_bitizen",
    name: "Model Bitizen",
    emoji: "🌟",
    priority: 88,
    secret: true,
    genderLock: null,
    difficulty: "Extreme",
    rarity: "Very Rare",
    hint: "Perfect karma life with generous acts and no negative actions.",
    check: (s) => {
      const f = s.ribbonFlags;
      return (f.compliments || 0) >= 10 && (f.timeWithChildren || 0) >= 10 &&
        (f.moneyGiven || 0) >= 10 && (s.karma || 0) >= 50 &&
        (s.netWorth || 0) >= 50000 && (f.negativeActions || 0) === 0;
    },
  },
  {
    id: "big_boss",
    name: "Big Boss",
    emoji: "🏢",
    priority: 86,
    secret: true,
    genderLock: null,
    difficulty: "Hard",
    rarity: "Rare",
    hint: "Rise to corporate president with $20M+ net worth via business school.",
    check: (s) => {
      const f = s.ribbonFlags;
      return f.reachedCorporatePresident && (s.netWorth || 0) >= 20_000_000 &&
        f.completedBusinessSchool;
    },
  },
  {
    id: "influencer",
    name: "Influencer",
    emoji: "📱",
    priority: 85,
    secret: false,
    genderLock: null,
    difficulty: "Hard",
    rarity: "Rare",
    hint: "End life with 10M+ social media followers.",
    check: (s) => (s.ribbonFlags.socialFollowers || 0) >= 10_000_000,
  },
  {
    id: "veteran",
    name: "Veteran",
    emoji: "🎖️",
    priority: 83,
    secret: false,
    genderLock: null,
    difficulty: "Very Hard",
    rarity: "Rare",
    hint: "Complete 3+ military deployments and reach highest rank.",
    check: (s) => {
      const f = s.ribbonFlags;
      return (f.deployments || 0) >= 3 && f.reachedHighestMilitaryRank;
    },
  },
  {
    id: "loaded",
    name: "Loaded",
    emoji: "💰",
    priority: 80,
    secret: false,
    genderLock: null,
    difficulty: "Very Hard",
    rarity: "Uncommon",
    hint: "Die with net worth $20M+. Not famous. No crime.",
    check: (s) => (s.netWorth || 0) >= 20_000_000 && (s.fame || 0) < 80 &&
      (s.ribbonFlags.crimesCommitted || 0) === 0,
  },
  {
    id: "gold_digger",
    name: "Gold Digger",
    emoji: "💍",
    priority: 78,
    secret: false,
    genderLock: null,
    difficulty: "Hard",
    rarity: "Rare",
    hint: "Never work. Marry rich and acquire $1.5M+ through divorce/inheritance.",
    check: (s) => {
      const f = s.ribbonFlags;
      return !f.everEmployed && (f.divorceInheritanceIncome || 0) >= 1_500_000;
    },
  },
  {
    id: "geriatric",
    name: "Geriatric",
    emoji: "🧓",
    priority: 76,
    secret: false,
    genderLock: null,
    difficulty: "Medium",
    rarity: "Rare",
    hint: "Live to age 120+.",
    check: (s) => (s.age || 0) >= 120,
  },
  {
    id: "addict",
    name: "Addict",
    emoji: "💊",
    priority: 74,
    secret: false,
    genderLock: null,
    difficulty: "Extreme",
    rarity: "Rare",
    hint: "Die with 2+ active addictions. Never go to rehab.",
    check: (s) => {
      const addictions = Object.values(s.addictions || {}).filter(Boolean);
      return addictions.length >= 2 && !(s.ribbonFlags.wentToRehab);
    },
  },
  {
    id: "cunning",
    name: "Cunning",
    emoji: "🦊",
    priority: 72,
    secret: false,
    genderLock: null,
    difficulty: "Medium",
    rarity: "Uncommon",
    hint: "Commit crime, go to jail, escape, get gender reassignment.",
    check: (s) => {
      const f = s.ribbonFlags;
      return f.wasImprisoned && (f.prisonEscapes || 0) >= 1 && f.genderReassignment;
    },
  },
  {
    id: "bandit",
    name: "Bandit",
    emoji: "🤠",
    priority: 70,
    secret: true,
    genderLock: null,
    difficulty: "Easy",
    rarity: "Rare",
    hint: "Successfully rob a train.",
    check: (s) => !!(s.ribbonFlags.robbedTrain),
  },
  {
    id: "teammate",
    name: "Teammate",
    emoji: "🤝",
    priority: 68,
    secret: true,
    genderLock: null,
    difficulty: "Luck-based",
    rarity: "Very Rare",
    hint: "Work as an app developer for the game company.",
    check: (s) => !!(s.ribbonFlags.workedForGameCompany),
  },
  {
    id: "monopoly",
    name: "Monopoly",
    emoji: "🏠",
    priority: 66,
    secret: false,
    genderLock: null,
    difficulty: "Medium",
    rarity: "Uncommon",
    hint: "Flip 10+ houses with $1M+ real estate profit.",
    check: (s) => {
      const f = s.ribbonFlags;
      return (f.housesFlipped || 0) >= 10 && (f.realEstateProfit || 0) >= 1_000_000;
    },
  },
  {
    id: "highroller",
    name: "Highroller",
    emoji: "🎰",
    priority: 64,
    secret: false,
    genderLock: null,
    difficulty: "Luck-based",
    rarity: "Uncommon",
    hint: "Earn $1M+ lifetime gambling winnings. Keep under $10M net worth.",
    check: (s) => (s.ribbonFlags.gamblingWinnings || 0) >= 1_000_000 &&
      (s.netWorth || 0) < 10_000_000,
  },
  {
    id: "globetrotter",
    name: "Globetrotter",
    emoji: "✈️",
    priority: 62,
    secret: false,
    genderLock: null,
    difficulty: "Medium",
    rarity: "Uncommon",
    hint: "Visit 20+ different countries.",
    check: (s) => (s.ribbonFlags.countriesVisited || 0) >= 20,
  },
  {
    id: "barbie_girl",
    name: "Barbie Girl",
    emoji: "💅",
    priority: 60,
    secret: false,
    genderLock: "female",
    difficulty: "Easy",
    rarity: "Uncommon",
    hint: "Female: undergo every plastic surgery procedure.",
    check: (s) => s.gender === "female" && (s.ribbonFlags.uniqueSurgeries || 0) >= 8,
  },
  {
    id: "cat_lady",
    name: "Cat Lady",
    emoji: "🐱",
    priority: 58,
    secret: false,
    genderLock: "female",
    difficulty: "Varies",
    rarity: "Uncommon",
    hint: "Female: own 30+ cats throughout life.",
    check: (s) => s.gender === "female" && (s.ribbonFlags.totalCatsOwned || 0) >= 30,
  },
  {
    id: "tarzan",
    name: "Tarzan",
    emoji: "🦁",
    priority: 56,
    secret: false,
    genderLock: "male",
    difficulty: "Varies",
    rarity: "Uncommon",
    hint: "Male: own 20+ exotic pets throughout life.",
    check: (s) => s.gender === "male" && (s.ribbonFlags.exoticPetsOwned || 0) >= 20,
  },
  {
    id: "family_guy",
    name: "Family Guy",
    emoji: "👨‍👩‍👧‍👦",
    priority: 54,
    secret: false,
    genderLock: "male",
    difficulty: "Varies",
    rarity: "Uncommon",
    hint: "Male with wife + 2-3 children. High family relationships. One spouse only.",
    check: (s) => {
      const f = s.ribbonFlags;
      return s.gender === "male" && f.totalSpouses === 1 && f.isMarried &&
        (f.childrenCount || 0) >= 2 && (f.childrenCount || 0) <= 3 &&
        (f.crimesCommitted || 0) === 0 && (s.netWorth || 0) < 2_500_000;
    },
  },
  {
    id: "rich",
    name: "Rich",
    emoji: "🤑",
    priority: 52,
    secret: false,
    genderLock: null,
    difficulty: "Medium",
    rarity: "Common",
    hint: "Die with net worth $2.5M–$20M.",
    check: (s) => (s.netWorth || 0) >= 2_500_000 && (s.netWorth || 0) < 20_000_000,
  },
  {
    id: "successful",
    name: "Successful",
    emoji: "📈",
    priority: 50,
    secret: false,
    genderLock: null,
    difficulty: "Easy",
    rarity: "Common",
    hint: "Net worth $250K–$2.5M. Good job. No crime. Live to 65+.",
    check: (s) => (s.netWorth || 0) >= 250_000 && (s.netWorth || 0) < 2_500_000 &&
      (s.age || 0) >= 65 && (s.ribbonFlags.crimesCommitted || 0) === 0 &&
      (s.karma || 0) >= 0,
  },
  {
    id: "generous",
    name: "Generous",
    emoji: "🎁",
    priority: 48,
    secret: false,
    genderLock: null,
    difficulty: "Medium",
    rarity: "Uncommon",
    hint: "Give 30+ gifts per year to family/friends. Avoid arguments.",
    check: (s) => (s.ribbonFlags.giftsGiven || 0) >= 30 &&
      (s.ribbonFlags.arguments || 0) === 0,
  },
  {
    id: "fertile",
    name: "Fertile",
    emoji: "👶",
    priority: 46,
    secret: false,
    genderLock: null,
    difficulty: "Medium",
    rarity: "Common",
    hint: "Have 8+ children or (children×2)+grandchildren ≥ 15.",
    check: (s) => {
      const f = s.ribbonFlags;
      const c = f.childrenCount || 0;
      const g = f.grandchildrenCount || 0;
      return c >= 8 || (c * 2 + g) >= 15;
    },
  },
  {
    id: "thief",
    name: "Thief",
    emoji: "🦹",
    priority: 44,
    secret: false,
    genderLock: null,
    difficulty: "Varies",
    rarity: "Uncommon",
    hint: "Pickpocket 1+, steal 1+ car, burgle 1+ house. Total thefts ≥ 10.",
    check: (s) => {
      const f = s.ribbonFlags;
      return (f.pickpockets || 0) >= 1 && (f.carsStolen || 0) >= 1 &&
        (f.burglaries || 0) >= 1 && (f.totalThefts || 0) >= 10;
    },
  },
  {
    id: "wicked",
    name: "Wicked",
    emoji: "😈",
    priority: 42,
    secret: false,
    genderLock: null,
    difficulty: "Medium",
    rarity: "Uncommon",
    hint: "Spread STDs to 5+ people, abandon children/pets.",
    check: (s) => (s.ribbonFlags.stdsSpreaded || 0) >= 5 &&
      (s.ribbonFlags.abandonments || 0) >= 1,
  },
  {
    id: "rowdy",
    name: "Rowdy",
    emoji: "🥳",
    priority: 40,
    secret: false,
    genderLock: null,
    difficulty: "Medium",
    rarity: "Uncommon",
    hint: "Go clubbing 10+ times. Accept all drugs/alcohol offers.",
    check: (s) => (s.ribbonFlags.clubVisits || 0) >= 10 &&
      (s.ribbonFlags.drugsAccepted || 0) >= 5,
  },
  {
    id: "lustful",
    name: "Lustful",
    emoji: "❤️‍🔥",
    priority: 38,
    secret: false,
    genderLock: null,
    difficulty: "Easy",
    rarity: "Common",
    hint: "Have 20+ sexual partners.",
    check: (s) => (s.ribbonFlags.sexualPartners || 0) >= 20,
  },
  {
    id: "jailbird",
    name: "Jailbird",
    emoji: "🐦",
    priority: 36,
    secret: false,
    genderLock: null,
    difficulty: "Easy",
    rarity: "Common",
    hint: "Serve 2+ prison sentences. Escape and return at least once.",
    check: (s) => {
      const f = s.ribbonFlags;
      return (f.prisonSentences || 0) >= 2 && (f.prisonEscapes || 0) >= 1 &&
        (f.prisonEscapes || 0) < 10;
    },
  },
  {
    id: "scandalous",
    name: "Scandalous",
    emoji: "📰",
    priority: 34,
    secret: false,
    genderLock: null,
    difficulty: "Easy",
    rarity: "Common",
    hint: "Spend 5+ years in prison without escaping. Don't kill 5+ people.",
    check: (s) => (s.ribbonFlags.yearsInPrison || 0) >= 5 &&
      (s.ribbonFlags.prisonEscapes || 0) === 0 && (s.ribbonFlags.kills || 0) < 5,
  },
  {
    id: "hero",
    name: "Hero",
    emoji: "🦸",
    priority: 32,
    secret: false,
    genderLock: null,
    difficulty: "Easy",
    rarity: "Uncommon",
    hint: "Save someone's life or die during military deployment.",
    check: (s) => !!(s.ribbonFlags.savedLife || s.ribbonFlags.diedInDeployment),
  },
  {
    id: "academic",
    name: "Academic",
    emoji: "🎓",
    priority: 30,
    secret: false,
    genderLock: null,
    difficulty: "Easy",
    rarity: "Common",
    hint: "Complete postgraduate education.",
    check: (s) => !!(s.ribbonFlags.completedPostgrad),
  },
  {
    id: "movie_buff",
    name: "Movie Buff",
    emoji: "🎬",
    priority: 28,
    secret: false,
    genderLock: null,
    difficulty: "Easy",
    rarity: "Common",
    hint: "Watch 20+ movies at the theater.",
    check: (s) => (s.ribbonFlags.moviesWatched || 0) >= 20,
  },
  {
    id: "stupid",
    name: "Stupid",
    emoji: "🤪",
    priority: 26,
    secret: false,
    genderLock: null,
    difficulty: "Medium",
    rarity: "Uncommon",
    hint: "Smarts below 10%. Never improve intelligence.",
    check: (s) => (s.stats?.smarts || 0) < 10 && !(s.ribbonFlags.improvedSmarts),
  },
  {
    id: "unlucky",
    name: "Unlucky",
    emoji: "☠️",
    priority: 24,
    secret: false,
    genderLock: null,
    difficulty: "Luck-based",
    rarity: "Rare",
    hint: "Die young (under 30) from disease or freak accident.",
    check: (s) => (s.age || 0) < 30 && !!(s.ribbonFlags.diedFromBadLuck),
  },
  {
    id: "mooch",
    name: "Mooch",
    emoji: "🤲",
    priority: 22,
    secret: false,
    genderLock: null,
    difficulty: "Very Easy",
    rarity: "Common",
    hint: "Ask for money 10+ times. Stay unemployed. Never give money.",
    check: (s) => {
      const f = s.ribbonFlags;
      return (f.moneyAsked || 0) >= 10 && !f.everEmployed && (f.moneyGiven || 0) === 0;
    },
  },
  {
    id: "lazy",
    name: "Lazy",
    emoji: "🦥",
    priority: 20,
    secret: false,
    genderLock: null,
    difficulty: "Extremely Easy",
    rarity: "Very Common",
    hint: "No job, no activities, no relationships. Live to 50+. Smarts > 10%.",
    check: (s) => {
      const f = s.ribbonFlags;
      return !f.everEmployed && (f.activitiesDone || 0) === 0 &&
        (f.relationshipsFormed || 0) === 0 && (s.age || 0) >= 50 &&
        (s.stats?.smarts || 0) > 10;
    },
  },
  {
    id: "mediocre",
    name: "Mediocre",
    emoji: "😐",
    priority: 10,
    secret: false,
    genderLock: null,
    difficulty: "Extremely Easy",
    rarity: "Very Common",
    hint: "Live a completely ordinary life. Nothing notable.",
    check: (s) => {
      const f = s.ribbonFlags;
      return (s.age || 0) >= 30 && (s.netWorth || 0) < 250_000 &&
        (f.crimesCommitted || 0) === 0 && (s.fame || 0) < 20 &&
        (f.kills || 0) === 0 && (f.activitiesDone || 0) > 0;
    },
  },
];

// ─── Internal Helpers ────────────────────────────────────────────────────────

/**
 * Average of the four core stats.
 * @param {Object} s - Game state
 * @returns {number}
 */
function avgStats(s) {
  const st = s.stats || {};
  return ((st.health || 0) + (st.happiness || 0) + (st.smarts || 0) + (st.looks || 0)) / 4;
}

// ─── checkAchievements ───────────────────────────────────────────────────────

/**
 * Evaluates all ribbon conditions against the current state and returns the
 * single highest-priority ribbon the player qualifies for (post-mortem).
 * Also returns all qualifying ribbons for collection tracking.
 * @param {Object} state - Full game state (must include ribbonFlags, stats, etc.)
 * @returns {{ awarded: Ribbon|null, qualified: Ribbon[] }}
 */
export function checkAchievements(state) {
  const qualified = RIBBONS
    .filter((r) => {
      if (r.genderLock && r.genderLock !== state.gender) return false;
      try { return r.check(state); } catch { return false; }
    })
    .sort((a, b) => b.priority - a.priority);

  return { awarded: qualified[0] || null, qualified };
}

// ─── achievementsAnnualTick ──────────────────────────────────────────────────

/**
 * Called once per age-up to accumulate lifetime tracking flags used by ribbon checks.
 * Reads from the broader game state and increments ribbonFlags counters.
 * @param {function} set - Zustand set
 * @param {function} get - Zustand get
 */
export function achievementsAnnualTick(set, get) {
  const state = get();
  if (!state.isAlive) return;

  const flags = { ...(state.ribbonFlags || {}) };

  // Track years in prison
  if (state.isInPrison) {
    flags.yearsInPrison = (flags.yearsInPrison || 0) + 1;
  }

  // Track employment status
  if (state.currentJob) {
    flags.everEmployed = true;
  }

  // Track vacation countries
  const history = state.vacationHistory || [];
  const uniqueCountries = new Set(history.map((v) => v.city || v.country));
  flags.countriesVisited = uniqueCountries.size;

  // Track children count
  flags.childrenCount = (state.children || []).length;

  // Track marriage status
  flags.isMarried = !!(state.marriedTo);
  if (state.marriedTo && !flags.totalSpouses) {
    flags.totalSpouses = 1;
  }

  // Track movies watched (cinema visits from nightlife)
  // Accumulated externally via recordRibbonFlag

  // Track net worth for ribbon evaluation
  // (netWorth is already on state from assets slice)

  set({ ribbonFlags: flags });
}

// ─── Zustand Slice Factory ───────────────────────────────────────────────────

/**
 * Creates the achievements/ribbon tracking slice for the game store.
 * Provides ribbonFlags state and actions to record lifetime events.
 * @param {function} set - Zustand set
 * @param {function} get - Zustand get
 * @returns {Object} Slice state and actions
 */
export function createAchievementsSlice(set, get) {
  return {
    // ─── State ─────────────────────────────────────────────────────────────
    ribbonFlags: {
      surrendered: false,
      kills: 0,
      prisonEscapes: 0,
      prisonSentences: 0,
      yearsInPrison: 0,
      wasImprisoned: false,
      crimesCommitted: 0,
      everEmployed: false,
      completedPostgrad: false,
      completedBusinessSchool: false,
      reachedCorporatePresident: false,
      reachedHighestMilitaryRank: false,
      deployments: 0,
      genderReassignment: false,
      robbedTrain: false,
      workedForGameCompany: false,
      housesFlipped: 0,
      realEstateProfit: 0,
      gamblingWinnings: 0,
      countriesVisited: 0,
      uniqueSurgeries: 0,
      totalCatsOwned: 0,
      exoticPetsOwned: 0,
      totalSpouses: 0,
      isMarried: false,
      childrenCount: 0,
      grandchildrenCount: 0,
      giftsGiven: 0,
      arguments: 0,
      sexualPartners: 0,
      savedLife: false,
      diedInDeployment: false,
      moviesWatched: 0,
      improvedSmarts: false,
      diedFromBadLuck: false,
      moneyAsked: 0,
      moneyGiven: 0,
      activitiesDone: 0,
      relationshipsFormed: 0,
      clubVisits: 0,
      drugsAccepted: 0,
      stdsSpreaded: 0,
      abandonments: 0,
      compliments: 0,
      timeWithChildren: 0,
      negativeActions: 0,
      socialFollowers: 0,
      divorceInheritanceIncome: 0,
      wentToRehab: false,
      pickpockets: 0,
      carsStolen: 0,
      burglaries: 0,
      totalThefts: 0,
    },

    /** Ribbon earned on last death (null if alive) */
    earnedRibbon: null,

    /** All ribbons ever collected across lives */
    ribbonCollection: [],

    // ─── Actions ───────────────────────────────────────────────────────────

    /**
     * Record a ribbon-relevant event. Increments or sets a flag.
     * @param {string} flag - Key in ribbonFlags
     * @param {number|boolean} [value] - Value to set (boolean) or amount to add (number). Defaults to increment by 1.
     */
    recordRibbonFlag: (flag, value) => {
      set((prev) => {
        const flags = { ...prev.ribbonFlags };
        if (typeof value === "boolean") {
          flags[flag] = value;
        } else {
          flags[flag] = (flags[flag] || 0) + (value ?? 1);
        }
        return { ribbonFlags: flags };
      });
    },

    /**
     * Evaluate ribbons at death and award the highest-priority qualifying ribbon.
     * Adds to ribbonCollection for cemetery display.
     */
    awardRibbon: () => {
      const state = get();
      const { awarded } = checkAchievements(state);
      if (awarded && !state.ribbonCollection.includes(awarded.id)) {
        set({
          earnedRibbon: awarded,
          ribbonCollection: [...state.ribbonCollection, awarded.id],
        });
      } else {
        set({ earnedRibbon: awarded });
      }
    },

    /**
     * Reset ribbon flags for a new life (keeps ribbonCollection persistent).
     */
    resetRibbonFlags: () => {
      set((prev) => ({
        ribbonFlags: {
          surrendered: false,
          kills: 0,
          prisonEscapes: 0,
          prisonSentences: 0,
          yearsInPrison: 0,
          wasImprisoned: false,
          crimesCommitted: 0,
          everEmployed: false,
          completedPostgrad: false,
          completedBusinessSchool: false,
          reachedCorporatePresident: false,
          reachedHighestMilitaryRank: false,
          deployments: 0,
          genderReassignment: false,
          robbedTrain: false,
          workedForGameCompany: false,
          housesFlipped: 0,
          realEstateProfit: 0,
          gamblingWinnings: 0,
          countriesVisited: 0,
          uniqueSurgeries: 0,
          totalCatsOwned: 0,
          exoticPetsOwned: 0,
          totalSpouses: 0,
          isMarried: false,
          childrenCount: 0,
          grandchildrenCount: 0,
          giftsGiven: 0,
          arguments: 0,
          sexualPartners: 0,
          savedLife: false,
          diedInDeployment: false,
          moviesWatched: 0,
          improvedSmarts: false,
          diedFromBadLuck: false,
          moneyAsked: 0,
          moneyGiven: 0,
          activitiesDone: 0,
          relationshipsFormed: 0,
          clubVisits: 0,
          drugsAccepted: 0,
          stdsSpreaded: 0,
          abandonments: 0,
          compliments: 0,
          timeWithChildren: 0,
          negativeActions: 0,
          socialFollowers: 0,
          divorceInheritanceIncome: 0,
          wentToRehab: false,
          pickpockets: 0,
          carsStolen: 0,
          burglaries: 0,
          totalThefts: 0,
        },
        earnedRibbon: null,
        ribbonCollection: prev.ribbonCollection,
      }));
    },
  };
}
