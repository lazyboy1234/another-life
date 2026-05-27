/**
 * @file hobbiesPro.js
 * @description Pro Hobbies system for Another Life — hobbies that escalate into
 * professional income streams with progression tiers, fame generation, and career mechanics.
 * Covers: Chess, Art, Writing, Music, Filmmaking, Podcasting, Photography, Collecting.
 * Exports a Zustand slice factory `createHobbiesProSlice(set, get)` plus named data constants.
 * Returns doActivity() signature: { ok, outcome, title, emoji, died }
 *
 * @module systems/hobbiesPro
 */

// ─── Helpers ─────────────────────────────────────────────────────────────────

function clamp(val, min = 0, max = 100) {
  return Math.max(min, Math.min(max, val));
}

function rand(a, b) {
  return a + Math.floor(Math.random() * (b - a + 1));
}

function chance(p) {
  return Math.random() < p;
}

function pick(arr) {
  return arr[Math.floor(Math.random() * arr.length)];
}

// ─── Data Tables ─────────────────────────────────────────────────────────────

/**
 * @typedef {Object} ProHobby
 * @property {string} id
 * @property {string} label
 * @property {string} emoji
 * @property {number} minAge - Minimum age to start
 * @property {number} lessonCost - Cost per practice session
 * @property {number[]} skillGain - [min, max] skill % gained per practice
 * @property {string} primaryStat - Stat that influences success
 */

/** @type {ProHobby[]} */
export const PRO_HOBBIES = [
  { id: "pro_chess", label: "Chess", emoji: "♟️", minAge: 6, lessonCost: 30, skillGain: [2, 5], primaryStat: "smarts" },
  { id: "pro_art", label: "Art", emoji: "🎨", minAge: 8, lessonCost: 45, skillGain: [2, 4], primaryStat: "smarts" },
  { id: "pro_writing", label: "Writing", emoji: "✍️", minAge: 12, lessonCost: 0, skillGain: [1, 3], primaryStat: "smarts" },
  { id: "pro_music", label: "Music", emoji: "🎵", minAge: 6, lessonCost: 60, skillGain: [2, 4], primaryStat: "smarts" },
  { id: "pro_film", label: "Filmmaking", emoji: "🎬", minAge: 16, lessonCost: 80, skillGain: [1, 3], primaryStat: "smarts" },
  { id: "pro_podcast", label: "Podcasting", emoji: "🎙️", minAge: 18, lessonCost: 0, skillGain: [2, 4], primaryStat: "smarts" },
  { id: "pro_photo", label: "Photography", emoji: "📸", minAge: 14, lessonCost: 50, skillGain: [2, 4], primaryStat: "smarts" },
  { id: "pro_collecting", label: "Collecting", emoji: "🏛️", minAge: 18, lessonCost: 0, skillGain: [1, 3], primaryStat: "smarts" },
];

/**
 * @typedef {Object} ProgressionTier
 * @property {string} hobbyId
 * @property {number} tier - 0-indexed tier level
 * @property {string} title - Tier title
 * @property {number} skillReq - Minimum skill % required
 * @property {number} winsReq - Minimum event wins required
 * @property {number} fameGain - Fame % gained on reaching tier
 * @property {number[]} incomeRange - [min, max] annual income unlocked
 */

/** @type {ProgressionTier[]} */
export const HOBBY_PROGRESSION_TIERS = [
  // Chess
  { hobbyId: "pro_chess", tier: 0, title: "Beginner", skillReq: 0, winsReq: 0, fameGain: 0, incomeRange: [0, 0] },
  { hobbyId: "pro_chess", tier: 1, title: "Club Player", skillReq: 25, winsReq: 0, fameGain: 0, incomeRange: [500, 5000] },
  { hobbyId: "pro_chess", tier: 2, title: "Rated Player", skillReq: 40, winsReq: 3, fameGain: 2, incomeRange: [5000, 20000] },
  { hobbyId: "pro_chess", tier: 3, title: "National Master", skillReq: 60, winsReq: 8, fameGain: 8, incomeRange: [10000, 50000] },
  { hobbyId: "pro_chess", tier: 4, title: "International Master", skillReq: 80, winsReq: 15, fameGain: 20, incomeRange: [50000, 200000] },
  { hobbyId: "pro_chess", tier: 5, title: "Grandmaster", skillReq: 95, winsReq: 25, fameGain: 35, incomeRange: [200000, 1000000] },
  // Art
  { hobbyId: "pro_art", tier: 0, title: "Hobbyist", skillReq: 0, winsReq: 0, fameGain: 0, incomeRange: [100, 5000] },
  { hobbyId: "pro_art", tier: 1, title: "Emerging Artist", skillReq: 40, winsReq: 0, fameGain: 2, incomeRange: [5000, 20000] },
  { hobbyId: "pro_art", tier: 2, title: "Established", skillReq: 55, winsReq: 3, fameGain: 5, incomeRange: [20000, 50000] },
  { hobbyId: "pro_art", tier: 3, title: "Renowned", skillReq: 80, winsReq: 10, fameGain: 15, incomeRange: [50000, 500000] },
  { hobbyId: "pro_art", tier: 4, title: "Master", skillReq: 95, winsReq: 20, fameGain: 30, incomeRange: [500000, 5000000] },
  // Writing
  { hobbyId: "pro_writing", tier: 0, title: "Aspiring Writer", skillReq: 0, winsReq: 0, fameGain: 0, incomeRange: [0, 0] },
  { hobbyId: "pro_writing", tier: 1, title: "Published Author", skillReq: 35, winsReq: 0, fameGain: 3, incomeRange: [50000, 200000] },
  { hobbyId: "pro_writing", tier: 2, title: "Famous Author", skillReq: 60, winsReq: 3, fameGain: 10, incomeRange: [200000, 1000000] },
  { hobbyId: "pro_writing", tier: 3, title: "Bestselling Author", skillReq: 85, winsReq: 8, fameGain: 25, incomeRange: [1000000, 10000000] },
  // Music
  { hobbyId: "pro_music", tier: 0, title: "Musical Child", skillReq: 0, winsReq: 0, fameGain: 0, incomeRange: [0, 0] },
  { hobbyId: "pro_music", tier: 1, title: "Skilled Musician", skillReq: 50, winsReq: 0, fameGain: 2, incomeRange: [10000, 50000] },
  { hobbyId: "pro_music", tier: 2, title: "Signed Artist", skillReq: 70, winsReq: 0, fameGain: 15, incomeRange: [100000, 500000] },
  { hobbyId: "pro_music", tier: 3, title: "Certified Artist", skillReq: 85, winsReq: 5, fameGain: 30, incomeRange: [500000, 5000000] },
  { hobbyId: "pro_music", tier: 4, title: "Legend", skillReq: 95, winsReq: 15, fameGain: 50, incomeRange: [5000000, 50000000] },
  // Filmmaking
  { hobbyId: "pro_film", tier: 0, title: "Film Student", skillReq: 0, winsReq: 0, fameGain: 0, incomeRange: [0, 10000] },
  { hobbyId: "pro_film", tier: 1, title: "Indie Filmmaker", skillReq: 35, winsReq: 3, fameGain: 5, incomeRange: [50000, 200000] },
  { hobbyId: "pro_film", tier: 2, title: "Festival Darling", skillReq: 55, winsReq: 6, fameGain: 18, incomeRange: [200000, 1000000] },
  { hobbyId: "pro_film", tier: 3, title: "Established Director", skillReq: 75, winsReq: 10, fameGain: 28, incomeRange: [1000000, 20000000] },
  { hobbyId: "pro_film", tier: 4, title: "Auteur", skillReq: 92, winsReq: 20, fameGain: 45, incomeRange: [20000000, 100000000] },
  // Podcasting
  { hobbyId: "pro_podcast", tier: 0, title: "Hobbyist", skillReq: 0, winsReq: 0, fameGain: 0, incomeRange: [0, 500] },
  { hobbyId: "pro_podcast", tier: 1, title: "Growing Show", skillReq: 25, winsReq: 0, fameGain: 2, incomeRange: [500, 5000] },
  { hobbyId: "pro_podcast", tier: 2, title: "Popular", skillReq: 50, winsReq: 0, fameGain: 8, incomeRange: [5000, 50000] },
  { hobbyId: "pro_podcast", tier: 3, title: "Top Podcast", skillReq: 75, winsReq: 0, fameGain: 22, incomeRange: [50000, 200000] },
  { hobbyId: "pro_podcast", tier: 4, title: "Media Empire", skillReq: 92, winsReq: 0, fameGain: 40, incomeRange: [200000, 2000000] },
  // Photography
  { hobbyId: "pro_photo", tier: 0, title: "Amateur", skillReq: 0, winsReq: 0, fameGain: 0, incomeRange: [50, 500] },
  { hobbyId: "pro_photo", tier: 1, title: "Freelancer", skillReq: 40, winsReq: 0, fameGain: 2, incomeRange: [1000, 10000] },
  { hobbyId: "pro_photo", tier: 2, title: "Professional", skillReq: 60, winsReq: 3, fameGain: 8, incomeRange: [10000, 50000] },
  { hobbyId: "pro_photo", tier: 3, title: "Renowned", skillReq: 80, winsReq: 10, fameGain: 18, incomeRange: [50000, 500000] },
  { hobbyId: "pro_photo", tier: 4, title: "Agency Owner", skillReq: 92, winsReq: 18, fameGain: 25, incomeRange: [200000, 2000000] },
  // Collecting
  { hobbyId: "pro_collecting", tier: 0, title: "Enthusiast", skillReq: 0, winsReq: 0, fameGain: 0, incomeRange: [0, 0] },
  { hobbyId: "pro_collecting", tier: 1, title: "Serious Collector", skillReq: 25, winsReq: 0, fameGain: 2, incomeRange: [10000, 50000] },
  { hobbyId: "pro_collecting", tier: 2, title: "Elite", skillReq: 55, winsReq: 5, fameGain: 8, incomeRange: [50000, 500000] },
  { hobbyId: "pro_collecting", tier: 3, title: "Legend", skillReq: 80, winsReq: 12, fameGain: 20, incomeRange: [500000, 5000000] },
];

/**
 * @typedef {Object} HobbyEvent
 * @property {string} id
 * @property {string} hobbyId
 * @property {string} label
 * @property {string} emoji
 * @property {number} minTier - Minimum tier to trigger
 * @property {number} minSkill - Minimum skill % to trigger
 * @property {number} cost - Entry cost
 * @property {number} winChance - Base win probability (modified by skill/stat)
 * @property {number[]} prizeRange - [min, max] prize money on win
 * @property {number} fameOnWin - Fame % gained on win
 * @property {string} winText
 * @property {string} loseText
 */

/** @type {HobbyEvent[]} */
export const HOBBY_EVENTS = [
  // Chess events
  { id: "chess_local", hobbyId: "pro_chess", label: "Local Tournament", emoji: "♟️", minTier: 1, minSkill: 25, cost: 50, winChance: 0.45, prizeRange: [500, 5000], fameOnWin: 1, winText: "You dominated the local chess tournament!", loseText: "You were eliminated early. Need more practice." },
  { id: "chess_national", hobbyId: "pro_chess", label: "National Championship", emoji: "♟️", minTier: 3, minSkill: 60, cost: 200, winChance: 0.25, prizeRange: [10000, 50000], fameOnWin: 5, winText: "National champion! Your ELO soared.", loseText: "Tough competition at the national level. Close games." },
  { id: "chess_international", hobbyId: "pro_chess", label: "International Open", emoji: "♟️", minTier: 4, minSkill: 80, cost: 500, winChance: 0.15, prizeRange: [100000, 1000000], fameOnWin: 15, winText: "You won the international open! Grandmaster norms achieved.", loseText: "The world's best proved too strong this time." },
  // Art events
  { id: "art_local_show", hobbyId: "pro_art", label: "Local Art Show", emoji: "🎨", minTier: 1, minSkill: 40, cost: 100, winChance: 0.40, prizeRange: [5000, 20000], fameOnWin: 2, winText: "Your piece won Best in Show!", loseText: "Your work didn't resonate with the judges." },
  { id: "art_gallery", hobbyId: "pro_art", label: "Gallery Exhibition", emoji: "🖼️", minTier: 2, minSkill: 55, cost: 500, winChance: 0.30, prizeRange: [20000, 100000], fameOnWin: 8, winText: "Sold out exhibition! Critics raved.", loseText: "Low turnout at your gallery show. Disappointing." },
  { id: "art_auction", hobbyId: "pro_art", label: "Auction House Sale", emoji: "🔨", minTier: 3, minSkill: 80, cost: 1000, winChance: 0.25, prizeRange: [100000, 5000000], fameOnWin: 12, winText: "Bidding war! Your painting sold for a fortune.", loseText: "The piece didn't meet its reserve price." },
  // Writing events
  { id: "writing_publish", hobbyId: "pro_writing", label: "Publish Book", emoji: "📖", minTier: 1, minSkill: 35, cost: 0, winChance: 0.35, prizeRange: [50000, 500000], fameOnWin: 5, winText: "Your book was published to great reviews!", loseText: "Every publisher rejected your manuscript." },
  { id: "writing_bestseller", hobbyId: "pro_writing", label: "Bestseller Campaign", emoji: "📚", minTier: 2, minSkill: 60, cost: 5000, winChance: 0.20, prizeRange: [1000000, 10000000], fameOnWin: 20, winText: "NUMBER ONE BESTSELLER! Royalties pouring in.", loseText: "Decent sales but didn't crack the bestseller list." },
  // Music events
  { id: "music_audition", hobbyId: "pro_music", label: "Record Label Audition", emoji: "🎤", minTier: 1, minSkill: 50, cost: 0, winChance: 0.30, prizeRange: [50000, 200000], fameOnWin: 10, winText: "You got signed! Record deal secured.", loseText: "The label passed. Keep grinding." },
  { id: "music_album", hobbyId: "pro_music", label: "Release Album", emoji: "💿", minTier: 2, minSkill: 70, cost: 10000, winChance: 0.35, prizeRange: [100000, 5000000], fameOnWin: 15, winText: "Album went platinum! Certified hit.", loseText: "Album flopped. Poor sales and bad reviews." },
  { id: "music_tour", hobbyId: "pro_music", label: "World Tour", emoji: "🌍", minTier: 3, minSkill: 85, cost: 50000, winChance: 0.40, prizeRange: [1000000, 50000000], fameOnWin: 25, winText: "Sold-out world tour! Legendary performances.", loseText: "Tour cancelled due to poor ticket sales." },
  // Film events
  { id: "film_short", hobbyId: "pro_film", label: "Short Film", emoji: "🎥", minTier: 0, minSkill: 20, cost: 5000, winChance: 0.40, prizeRange: [0, 10000], fameOnWin: 2, winText: "Your short film was well received!", loseText: "Nobody watched your short film." },
  { id: "film_festival", hobbyId: "pro_film", label: "Film Festival", emoji: "🏆", minTier: 1, minSkill: 35, cost: 2000, winChance: 0.25, prizeRange: [50000, 500000], fameOnWin: 15, winText: "Festival award winner! Standing ovation.", loseText: "Your film wasn't selected for any awards." },
  { id: "film_studio", hobbyId: "pro_film", label: "Studio Feature", emoji: "🎬", minTier: 3, minSkill: 75, cost: 0, winChance: 0.30, prizeRange: [1000000, 20000000], fameOnWin: 25, winText: "Box office smash! Studios want your next film.", loseText: "The film bombed at the box office." },
  // Podcast events
  { id: "podcast_episode", hobbyId: "pro_podcast", label: "Publish Episode", emoji: "🎙️", minTier: 0, minSkill: 0, cost: 0, winChance: 0.50, prizeRange: [0, 500], fameOnWin: 1, winText: "Great episode! Listener count growing.", loseText: "Episode got barely any downloads." },
  { id: "podcast_sponsor", hobbyId: "pro_podcast", label: "Land Sponsorship", emoji: "💰", minTier: 1, minSkill: 25, cost: 0, winChance: 0.35, prizeRange: [5000, 50000], fameOnWin: 3, winText: "Major brand sponsorship deal signed!", loseText: "Sponsors aren't interested yet. Need more listeners." },
  { id: "podcast_live", hobbyId: "pro_podcast", label: "Live Show Tour", emoji: "🎪", minTier: 3, minSkill: 75, cost: 20000, winChance: 0.35, prizeRange: [100000, 2000000], fameOnWin: 12, winText: "Sold-out live tour! Fans went wild.", loseText: "Poor ticket sales. Tour lost money." },
  // Photography events
  { id: "photo_gig", hobbyId: "pro_photo", label: "Freelance Gig", emoji: "📸", minTier: 1, minSkill: 40, cost: 0, winChance: 0.50, prizeRange: [1000, 10000], fameOnWin: 1, winText: "Client loved the photos! Great payday.", loseText: "Client wasn't satisfied. No repeat business." },
  { id: "photo_magazine", hobbyId: "pro_photo", label: "Magazine Feature", emoji: "📰", minTier: 2, minSkill: 60, cost: 200, winChance: 0.30, prizeRange: [10000, 50000], fameOnWin: 5, winText: "Your work featured in a major magazine!", loseText: "Submission rejected by the editors." },
  { id: "photo_exhibition", hobbyId: "pro_photo", label: "Solo Exhibition", emoji: "🖼️", minTier: 3, minSkill: 80, cost: 5000, winChance: 0.25, prizeRange: [50000, 500000], fameOnWin: 10, winText: "Exhibition was a sensation! Prints sold out.", loseText: "Low attendance at your exhibition." },
  // Collecting events
  { id: "collect_show", hobbyId: "pro_collecting", label: "Collection Show", emoji: "🏛️", minTier: 1, minSkill: 25, cost: 500, winChance: 0.40, prizeRange: [10000, 100000], fameOnWin: 3, winText: "Your collection won Best Display!", loseText: "Judges weren't impressed with your collection." },
  { id: "collect_auction", hobbyId: "pro_collecting", label: "Sell at Auction", emoji: "🔨", minTier: 2, minSkill: 55, cost: 1000, winChance: 0.35, prizeRange: [50000, 1000000], fameOnWin: 8, winText: "Record-breaking auction sale!", loseText: "Items didn't reach reserve prices." },
  { id: "collect_museum", hobbyId: "pro_collecting", label: "Open Museum", emoji: "🏛️", minTier: 3, minSkill: 80, cost: 100000, winChance: 0.30, prizeRange: [500000, 5000000], fameOnWin: 20, winText: "Your museum is a hit! Visitors flooding in.", loseText: "Museum struggled to attract visitors." },
];

// ─── Internal Helpers ────────────────────────────────────────────────────────

/**
 * Get the current tier object for a pro hobby given skill and wins.
 * @param {string} hobbyId
 * @param {number} skill
 * @param {number} wins
 * @returns {ProgressionTier}
 */
function getCurrentTier(hobbyId, skill, wins) {
  const tiers = HOBBY_PROGRESSION_TIERS.filter((t) => t.hobbyId === hobbyId);
  let current = tiers[0];
  for (const t of tiers) {
    if (skill >= t.skillReq && wins >= t.winsReq) current = t;
  }
  return current;
}

/**
 * Calculate adjusted win chance based on skill and primary stat.
 * @param {number} baseChance
 * @param {number} skill
 * @param {number} statValue
 * @returns {number}
 */
function adjustedWinChance(baseChance, skill, statValue) {
  const skillBonus = (skill / 100) * 0.2;
  const statBonus = (statValue / 100) * 0.1;
  return clamp(baseChance + skillBonus + statBonus, 0.05, 0.85);
}

// ─── Slice Factory ───────────────────────────────────────────────────────────

/**
 * Creates the Pro Hobbies Zustand slice.
 * State keys prefixed with `proHobby` to avoid collision with `hobbies` in activities.js.
 * @param {Function} set - Zustand set
 * @param {Function} get - Zustand get
 * @returns {Object} Slice state and actions
 */
export function createHobbiesProSlice(set, get) {
  return {
    // ─── Pro Hobbies State ───────────────────────────────────────────────
    /** @type {Object.<string, {skill: number, wins: number, startedAge: number, totalEarnings: number, yearlyActions: number}>} */
    proHobbyProgress: {},
    /** @type {number} */
    proHobbyFame: 0,
    /** @type {Array<{hobbyId: string, eventId: string, age: number, won: boolean, prize: number}>} */
    proHobbyEventLog: [],
    /** @type {number} */
    proHobbyAnnualIncome: 0,

    // ─── Actions ─────────────────────────────────────────────────────────

    /**
     * Start practicing a pro hobby. Creates progress entry if new.
     * @param {string} hobbyId
     * @returns {{ok: boolean, outcome: string, title: string, emoji: string}}
     */
    startProHobby: (hobbyId) => {
      const state = get();
      if (!state.isAlive) return { ok: false, outcome: "Not alive.", title: "Dead", emoji: "💀" };

      const hobby = PRO_HOBBIES.find((h) => h.id === hobbyId);
      if (!hobby) return { ok: false, outcome: "Unknown pro hobby.", title: "Pro Hobby", emoji: "❓" };
      if (state.age < hobby.minAge) return { ok: false, outcome: `Must be at least ${hobby.minAge}.`, title: hobby.label, emoji: hobby.emoji };

      const progress = { ...state.proHobbyProgress };
      if (progress[hobbyId]) return { ok: false, outcome: "Already pursuing this hobby.", title: hobby.label, emoji: hobby.emoji };

      progress[hobbyId] = { skill: 0, wins: 0, startedAge: state.age, totalEarnings: 0, yearlyActions: 0 };
      set({ proHobbyProgress: progress });
      return { ok: true, outcome: `You started pursuing ${hobby.label} professionally.`, title: hobby.label, emoji: hobby.emoji };
    },

    /**
     * Practice a pro hobby to gain skill.
     * @param {string} hobbyId
     * @returns {{ok: boolean, outcome: string, title: string, emoji: string}}
     */
    practiceProHobby: (hobbyId) => {
      const state = get();
      if (!state.isAlive) return { ok: false, outcome: "Not alive.", title: "Dead", emoji: "💀" };

      const hobby = PRO_HOBBIES.find((h) => h.id === hobbyId);
      if (!hobby) return { ok: false, outcome: "Unknown pro hobby.", title: "Pro Hobby", emoji: "❓" };

      const progress = { ...state.proHobbyProgress };
      const entry = progress[hobbyId];
      if (!entry) return { ok: false, outcome: "You haven't started this hobby yet.", title: hobby.label, emoji: hobby.emoji };
      if (state.money < hobby.lessonCost) return { ok: false, outcome: `Can't afford $${hobby.lessonCost} for lessons.`, title: hobby.label, emoji: hobby.emoji };

      const statVal = state.stats[hobby.primaryStat] || 50;
      const statBonus = statVal > 70 ? 1 : 0;
      const gain = rand(hobby.skillGain[0], hobby.skillGain[1]) + statBonus;

      entry.skill = clamp(entry.skill + gain);
      entry.yearlyActions += 1;
      progress[hobbyId] = { ...entry };

      const stats = { ...state.stats };
      stats.happiness = clamp(stats.happiness + rand(1, 3));

      const oldTier = getCurrentTier(hobbyId, entry.skill - gain, entry.wins);
      const newTier = getCurrentTier(hobbyId, entry.skill, entry.wins);
      let outcome = `You practiced ${hobby.label}. Skill: ${entry.skill}%.`;
      let fameGain = 0;

      if (newTier.tier > oldTier.tier) {
        fameGain = newTier.fameGain;
        outcome += ` Promoted to ${newTier.title}!`;
      }

      set({
        proHobbyProgress: progress,
        proHobbyFame: clamp(state.proHobbyFame + fameGain),
        stats,
        money: Math.round(state.money - hobby.lessonCost),
      });

      return { ok: true, outcome, title: hobby.label, emoji: hobby.emoji };
    },

    /**
     * Enter a competitive event for a pro hobby.
     * @param {string} eventId
     * @returns {{ok: boolean, outcome: string, title: string, emoji: string}}
     */
    enterProHobbyEvent: (eventId) => {
      const state = get();
      if (!state.isAlive) return { ok: false, outcome: "Not alive.", title: "Dead", emoji: "💀" };

      const evt = HOBBY_EVENTS.find((e) => e.id === eventId);
      if (!evt) return { ok: false, outcome: "Unknown event.", title: "Pro Hobby Event", emoji: "❓" };

      const hobby = PRO_HOBBIES.find((h) => h.id === evt.hobbyId);
      const progress = { ...state.proHobbyProgress };
      const entry = progress[evt.hobbyId];
      if (!entry) return { ok: false, outcome: `You haven't started ${hobby.label} yet.`, title: evt.label, emoji: evt.emoji };

      const tier = getCurrentTier(evt.hobbyId, entry.skill, entry.wins);
      if (tier.tier < evt.minTier) return { ok: false, outcome: `Need ${HOBBY_PROGRESSION_TIERS.find((t) => t.hobbyId === evt.hobbyId && t.tier === evt.minTier).title} tier.`, title: evt.label, emoji: evt.emoji };
      if (entry.skill < evt.minSkill) return { ok: false, outcome: `Need at least ${evt.minSkill}% skill.`, title: evt.label, emoji: evt.emoji };
      if (state.money < evt.cost) return { ok: false, outcome: `Can't afford $${evt.cost} entry fee.`, title: evt.label, emoji: evt.emoji };

      const statVal = state.stats[hobby.primaryStat] || 50;
      const winProb = adjustedWinChance(evt.winChance, entry.skill, statVal);
      const won = chance(winProb);
      let money = state.money - evt.cost;
      let prize = 0;
      let fameGain = 0;
      let outcome = "";

      if (won) {
        prize = rand(evt.prizeRange[0], evt.prizeRange[1]);
        money += prize;
        fameGain = evt.fameOnWin;
        entry.wins += 1;
        entry.totalEarnings += prize;
        outcome = `${evt.winText} Won $${prize.toLocaleString()}.`;
      } else {
        outcome = evt.loseText;
      }

      entry.yearlyActions += 1;
      progress[evt.hobbyId] = { ...entry };

      const oldTier = getCurrentTier(evt.hobbyId, entry.skill, entry.wins - (won ? 1 : 0));
      const newTier = getCurrentTier(evt.hobbyId, entry.skill, entry.wins);
      if (newTier.tier > oldTier.tier) {
        fameGain += newTier.fameGain;
        outcome += ` Promoted to ${newTier.title}!`;
      }

      const logEntry = { hobbyId: evt.hobbyId, eventId, age: state.age, won, prize };
      const proHobbyEventLog = [...state.proHobbyEventLog, logEntry];

      const stats = { ...state.stats };
      stats.happiness = clamp(stats.happiness + (won ? rand(3, 8) : rand(-3, -1)));

      set({
        proHobbyProgress: progress,
        proHobbyFame: clamp(state.proHobbyFame + fameGain),
        proHobbyEventLog,
        stats,
        money: Math.round(money),
      });

      return { ok: true, outcome, title: evt.label, emoji: evt.emoji };
    },

    /**
     * Annual tick for pro hobbies — generates passive income based on tier, applies skill decay if inactive.
     */
    proHobbyAnnualTick: () => {
      const state = get();
      if (!state.isAlive) return;

      const progress = { ...state.proHobbyProgress };
      let totalIncome = 0;

      for (const [hobbyId, entry] of Object.entries(progress)) {
        const tier = getCurrentTier(hobbyId, entry.skill, entry.wins);
        const [minInc, maxInc] = tier.incomeRange;

        if (minInc > 0 || maxInc > 0) {
          const skillMult = entry.skill / 100;
          const income = Math.round(rand(minInc, maxInc) * skillMult);
          totalIncome += income;
          entry.totalEarnings += income;
        }

        if (entry.yearlyActions === 0 && entry.skill > 0) {
          entry.skill = clamp(entry.skill - rand(1, 3));
        }

        entry.yearlyActions = 0;
        progress[hobbyId] = { ...entry };
      }

      set({
        proHobbyProgress: progress,
        proHobbyAnnualIncome: totalIncome,
        money: Math.round(state.money + totalIncome),
      });
    },

    /**
     * Get summary info for a pro hobby.
     * @param {string} hobbyId
     * @returns {{hobby: ProHobby|null, progress: Object|null, tier: ProgressionTier|null, availableEvents: HobbyEvent[]}}
     */
    getProHobbyInfo: (hobbyId) => {
      const state = get();
      const hobby = PRO_HOBBIES.find((h) => h.id === hobbyId) || null;
      const entry = state.proHobbyProgress[hobbyId] || null;
      if (!hobby || !entry) return { hobby, progress: entry, tier: null, availableEvents: [] };

      const tier = getCurrentTier(hobbyId, entry.skill, entry.wins);
      const availableEvents = HOBBY_EVENTS.filter(
        (e) => e.hobbyId === hobbyId && entry.skill >= e.minSkill && tier.tier >= e.minTier
      );
      return { hobby, progress: entry, tier, availableEvents };
    },
  };
}
