/**
 * @file specialCareers.js — Special Careers system for Another Life
 * @description Careers outside the normal job-listing system: astronaut, spy, hitman,
 * influencer, streamer, mob boss, drug kingpin, cult leader, casino owner, street hustler,
 * OnlyFans creator, and podcast host. Each has unique requirements, progression ranks,
 * income scaling, life events, legal risk, and fame/infamy mechanics.
 * Exports a zustand slice factory (createSpecialCareersSlice) plus the SPECIAL_CAREERS list.
 *
 * Usage: merge into the root store via `...createSpecialCareersSlice(set, get)`
 *
 * ─── State Keys (all prefixed `specialCareer` to avoid collision) ────────────
 * @property {object|null} specialCareerCurrent - Active special career object or null
 * @property {number} specialCareerRank - Current rank index in progression (0-based)
 * @property {number} specialCareerYears - Years active in current special career
 * @property {number} specialCareerReputation - 0-100, affects events/income
 * @property {number} specialCareerHeat - 0-100, police/legal attention (criminal careers)
 * @property {number} specialCareerInfamy - 0-100, criminal notoriety
 * @property {number} specialCareerFollowers - Social media follower count (influencer/streamer)
 * @property {number} specialCareerEarningsLifetime - Cumulative earnings from special career
 * @property {object|null} specialCareerCoverBusiness - Spy cover business or null
 * @property {object|null} specialCareerCommune - Cult commune object or null
 * @property {object|null} specialCareerCasino - Casino object or null
 * @property {string|null} specialCareerSyndicate - Mob syndicate name or null
 * @property {string|null} specialCareerCartel - Drug cartel name or null
 * @property {string|null} specialCareerHustleType - Street hustle sub-type or null
 * @property {boolean} specialCareerIsActive - Whether currently engaged in special career
 *
 * ─── Action Signatures ───────────────────────────────────────────────────────
 * @function joinSpecialCareer(careerId, options) → {ok, outcome, title, emoji}
 * @function specialCareerDoMission() → {ok, outcome, title, emoji}
 * @function specialCareerPromote() → {ok, outcome, title, emoji}
 * @function specialCareerQuit() → {ok, outcome, title, emoji}
 * @function specialCareerAnnualTick() → void (called by ageUp)
 *
 * @author Another Life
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
 * @typedef {object} SpecialCareer
 * @property {string} id - Unique identifier
 * @property {string} title - Display name
 * @property {string} emoji - Representative emoji
 * @property {string} category - 'job_pack'|'expansion'|'crime'|'fame'|'social_media'
 * @property {number} minAge - Minimum age to join
 * @property {number} smartsRequired - Minimum smarts stat
 * @property {number} looksRequired - Minimum looks stat
 * @property {number} capitalRequired - Starting money needed
 * @property {string|null} educationRequired - Education level id or null
 * @property {string[]} ranks - Ordered progression titles
 * @property {number[]} rankSalaries - Annual income at each rank
 * @property {number} yearsPerRank - Average years to advance one rank
 * @property {string} legalRisk - 'none'|'low'|'moderate'|'high'|'extreme'
 * @property {string} fameType - 'positive'|'infamy'|'none'
 * @property {number} deathRisk - 0.0-1.0 annual chance of death event at max rank
 * @property {string[]} lifeEvents - Pool of possible annual events
 */

export const SPECIAL_CAREERS = [
  {
    id: 'astronaut',
    title: 'Astronaut',
    emoji: '🚀',
    category: 'job_pack',
    minAge: 22,
    smartsRequired: 80,
    looksRequired: 0,
    capitalRequired: 0,
    educationRequired: 'bachelors_science',
    ranks: ['Trainee', 'Junior Astronaut', 'Senior Astronaut', 'Commander'],
    rankSalaries: [70000, 95000, 130000, 200000],
    yearsPerRank: 4,
    legalRisk: 'none',
    fameType: 'positive',
    deathRisk: 0.03,
    lifeEvents: [
      'Completed ISS docking simulation with perfect score.',
      'Selected for Moon mission — launch in 6 months.',
      'Mars orbital mission successful. Media coverage worldwide.',
      'Space radiation exposure detected — health monitoring increased.',
      'Mission abort due to technical failure. Crew safe.',
      'Awarded NASA Distinguished Service Medal.',
      'Zero-gravity experiment yielded breakthrough results.',
      'Emergency EVA repair saved the station.',
    ],
  },
  {
    id: 'spy',
    title: 'Secret Agent',
    emoji: '🕵️',
    category: 'expansion',
    minAge: 18,
    smartsRequired: 50,
    looksRequired: 0,
    capitalRequired: 1000000,
    educationRequired: null,
    ranks: ['Agency Founder', 'Field Operative', 'Senior Agent', 'Spymaster'],
    rankSalaries: [80000, 200000, 500000, 2000000],
    yearsPerRank: 3,
    legalRisk: 'moderate',
    fameType: 'none',
    deathRisk: 0.05,
    lifeEvents: [
      'Server infiltration successful — extracted classified intel.',
      'Cover business generated strong passive income this year.',
      'Recruited a rival agent to your agency.',
      'Assassination mission completed without detection.',
      'Cover nearly blown during a routine inspection.',
      'New gadget purchase improved mission success rate.',
      'Rival agency attempted to poach your top operative.',
      'International operation netted a massive payout.',
    ],
  },
  {
    id: 'hitman',
    title: 'Hitman',
    emoji: '🔫',
    category: 'crime',
    minAge: 18,
    smartsRequired: 0,
    looksRequired: 0,
    capitalRequired: 0,
    educationRequired: null,
    ranks: ['Amateur', 'Contract Killer', 'Professional', 'Ghost'],
    rankSalaries: [30000, 80000, 200000, 500000],
    yearsPerRank: 2,
    legalRisk: 'extreme',
    fameType: 'infamy',
    deathRisk: 0.08,
    lifeEvents: [
      'Contract completed cleanly. Payment received.',
      'Target survived — had to flee the scene.',
      'Witness spotted you. Laying low for a while.',
      'High-value target eliminated. Double payment.',
      'Police investigation opened — evidence is thin.',
      'Mafia offered an exclusive contract. Big money.',
      'Close call — target fought back. Minor injury.',
      'Reputation growing in the underworld.',
    ],
  },
  {
    id: 'influencer',
    title: 'Social Media Influencer',
    emoji: '📱',
    category: 'fame',
    minAge: 13,
    smartsRequired: 0,
    looksRequired: 60,
    capitalRequired: 0,
    educationRequired: null,
    ranks: ['Micro-Influencer', 'Verified Creator', 'Major Influencer', 'Mega Influencer'],
    rankSalaries: [15000, 100000, 500000, 2000000],
    yearsPerRank: 2,
    legalRisk: 'none',
    fameType: 'positive',
    deathRisk: 0.0,
    lifeEvents: [
      'Post went viral — gained 50K followers overnight.',
      'Brand deal signed. Steady sponsorship income.',
      'Got verified on Instagram. Credibility boost.',
      'Controversial post lost 10K followers.',
      'Paparazzi spotted you at a restaurant.',
      'Collaboration with another creator doubled reach.',
      'Tabloid ran a story about your personal life.',
      'Hit 1 million followers milestone.',
    ],
  },
  {
    id: 'streamer',
    title: 'Streamer',
    emoji: '🎮',
    category: 'social_media',
    minAge: 13,
    smartsRequired: 0,
    looksRequired: 0,
    capitalRequired: 0,
    educationRequired: null,
    ranks: ['Affiliate', 'Partner', 'Top Streamer', 'Platform Star'],
    rankSalaries: [10000, 80000, 300000, 1000000],
    yearsPerRank: 2,
    legalRisk: 'none',
    fameType: 'positive',
    deathRisk: 0.0,
    lifeEvents: [
      'Stream went viral — raid from a major creator.',
      'Reached Twitch Partner status.',
      'Subscriber count doubled this month.',
      'Got banned for 3 days — controversial clip.',
      'Signed exclusive platform deal.',
      'Charity stream raised $50K. Great PR.',
      'Burnout hitting hard — took a week off.',
      'Gaming tournament win boosted viewership.',
    ],
  },
  {
    id: 'onlyfans_creator',
    title: 'OnlyFans Creator',
    emoji: '🔥',
    category: 'social_media',
    minAge: 18,
    smartsRequired: 0,
    looksRequired: 80,
    capitalRequired: 0,
    educationRequired: null,
    ranks: ['New Creator', 'Rising Star', 'Top Percent', 'Elite Creator'],
    rankSalaries: [20000, 100000, 400000, 1500000],
    yearsPerRank: 2,
    legalRisk: 'none',
    fameType: 'positive',
    deathRisk: 0.0,
    lifeEvents: [
      'Subscriber surge after a viral tweet.',
      'Family found out — awkward conversation.',
      'Partner expressed jealousy over content.',
      'Hit top 1% of creators on the platform.',
      'Tabloid exposed your account publicly.',
      'Collaboration with another creator boosted subs.',
      'Content leaked — dealing with DMCA takedowns.',
      'Monthly income exceeded $100K for the first time.',
    ],
  },
  {
    id: 'podcast_host',
    title: 'Podcast Host',
    emoji: '🎙️',
    category: 'fame',
    minAge: 16,
    smartsRequired: 30,
    looksRequired: 0,
    capitalRequired: 0,
    educationRequired: null,
    ranks: ['Indie Podcaster', 'Growing Show', 'Top 100 Podcast', 'Media Empire'],
    rankSalaries: [5000, 60000, 300000, 2000000],
    yearsPerRank: 3,
    legalRisk: 'none',
    fameType: 'positive',
    deathRisk: 0.0,
    lifeEvents: [
      'Episode went viral — downloads tripled.',
      'Landed a celebrity guest. Huge exposure.',
      'Spotify exclusive deal offered.',
      'Controversial episode sparked online debate.',
      'Ad revenue doubled after hitting Top 100.',
      'Live show sold out in minutes.',
      'Guest cancelled last minute — solo episode saved it.',
      'Podcast network acquisition offer on the table.',
    ],
  },
  {
    id: 'mob_boss',
    title: 'Mob Boss',
    emoji: '🤵',
    category: 'crime',
    minAge: 18,
    smartsRequired: 20,
    looksRequired: 0,
    capitalRequired: 0,
    educationRequired: null,
    ranks: ['Associate', 'Soldier', 'Caporegime', 'Underboss', 'Godfather'],
    rankSalaries: [40000, 100000, 300000, 700000, 5000000],
    yearsPerRank: 3,
    legalRisk: 'high',
    fameType: 'infamy',
    deathRisk: 0.06,
    lifeEvents: [
      'Boss ordered you to whack a rival. Complied.',
      'Extortion racket brought in extra cash.',
      'Took the oath — no turning back now.',
      'Rat detected in the family. Handled it.',
      'Rival family left a calling card. Threat received.',
      'Police sting narrowly avoided.',
      'Promoted after a successful shakedown operation.',
      'Witness Protection offered — declined.',
    ],
  },
  {
    id: 'drug_kingpin',
    title: 'Drug Kingpin',
    emoji: '💊',
    category: 'crime',
    minAge: 18,
    smartsRequired: 25,
    looksRequired: 0,
    capitalRequired: 0,
    educationRequired: null,
    ranks: ['Dealer', 'Runner', 'Manufacturer', 'Lieutenant', 'Supplier', 'Kingpin'],
    rankSalaries: [30000, 80000, 150000, 350000, 1000000, 5000000],
    yearsPerRank: 2,
    legalRisk: 'extreme',
    fameType: 'infamy',
    deathRisk: 0.07,
    lifeEvents: [
      'Sold a large batch — big payday.',
      'Rival dealer encroached on your turf. Ran them off.',
      'Bribed a local cop to look the other way.',
      'International shipment landed successfully.',
      'DEA opened an investigation. Laying low.',
      'Cartel infighting — chose the winning side.',
      'Mutiny attempt crushed. Loyalty enforced.',
      'New manufacturing lab operational. Output doubled.',
    ],
  },
  {
    id: 'cult_leader',
    title: 'Cult Leader',
    emoji: '🙏',
    category: 'expansion',
    minAge: 18,
    smartsRequired: 30,
    looksRequired: 0,
    capitalRequired: 200000,
    educationRequired: null,
    ranks: ['Commune Founder', 'Spiritual Guide', 'Prophet', 'Supreme Leader'],
    rankSalaries: [30000, 100000, 300000, 1000000],
    yearsPerRank: 3,
    legalRisk: 'high',
    fameType: 'infamy',
    deathRisk: 0.02,
    lifeEvents: [
      'Recruited 20 new followers this year.',
      'Follower defected and spoke to media.',
      'Commune expansion completed — capacity doubled.',
      'Government investigation opened. Lawyers hired.',
      'Doomsday prophecy kept followers loyal.',
      'Donation drive exceeded expectations.',
      'Internal power struggle — challenger removed.',
      'Documentary crew requested access. Denied.',
    ],
  },
  {
    id: 'casino_owner',
    title: 'Casino Owner',
    emoji: '🎰',
    category: 'expansion',
    minAge: 21,
    smartsRequired: 40,
    looksRequired: 0,
    capitalRequired: 500000,
    educationRequired: null,
    ranks: ['Gambling Den', 'Game Parlor', 'Clubhouse', 'Casino', 'Luxury Casino'],
    rankSalaries: [100000, 300000, 800000, 2000000, 10000000],
    yearsPerRank: 3,
    legalRisk: 'moderate',
    fameType: 'none',
    deathRisk: 0.0,
    lifeEvents: [
      'High roller lost big — house profits soared.',
      'Caught a card counter. Banned and fined them.',
      'Expanded the floor — added new game rooms.',
      'Health inspector visit — passed with flying colors.',
      'VIP event attracted wealthy clientele.',
      'Employee caught skimming. Fired and prosecuted.',
      'Competitor opened nearby — marketing war began.',
      'Record-breaking revenue month.',
    ],
  },
  {
    id: 'street_hustler',
    title: 'Street Hustler',
    emoji: '🎸',
    category: 'job_pack',
    minAge: 18,
    smartsRequired: 0,
    looksRequired: 0,
    capitalRequired: 0,
    educationRequired: 'high_school',
    ranks: ['Panhandler', 'Busker', 'Scam Artist', 'Hustle King'],
    rankSalaries: [8000, 25000, 60000, 150000],
    yearsPerRank: 2,
    legalRisk: 'low',
    fameType: 'none',
    deathRisk: 0.01,
    lifeEvents: [
      'Generous passerby dropped a $100 bill.',
      'Crowd gathered for your performance. Great tips.',
      'Scam worked perfectly — mark never noticed.',
      'Cop told you to move along. Relocated.',
      'Found a prime high-traffic corner.',
      'Song request from a tourist — big tip.',
      'Got caught running a scam. Warning issued.',
      'Earned more today than most make in a week.',
    ],
  },
];

// ─── Syndicate / Cartel Options ──────────────────────────────────────────────

const SYNDICATES = ['Italian Mafia', 'Irish Mob', 'Latin Mafia', 'Russian Mafia', 'Triad', 'Yakuza'];
const CARTELS = ['Sinaloa Cartel', 'Gulf Cartel', 'Los Zetas', 'Medellín Cartel', 'Cali Cartel', 'Norte del Valle'];
const HUSTLE_TYPES = ['panhandler', 'busker', 'scam_artist', 'street_performer'];

// ─── Slice Factory ───────────────────────────────────────────────────────────

/**
 * Creates the special careers zustand slice.
 * @param {Function} set - Zustand set function
 * @param {Function} get - Zustand get function
 * @returns {object} State keys and action methods
 */
export function createSpecialCareersSlice(set, get) {
  return {
    // ─── State ─────────────────────────────────────────────────────────────
    specialCareerCurrent: null,
    specialCareerRank: 0,
    specialCareerYears: 0,
    specialCareerReputation: 0,
    specialCareerHeat: 0,
    specialCareerInfamy: 0,
    specialCareerFollowers: 0,
    specialCareerEarningsLifetime: 0,
    specialCareerCoverBusiness: null,
    specialCareerCommune: null,
    specialCareerCasino: null,
    specialCareerSyndicate: null,
    specialCareerCartel: null,
    specialCareerHustleType: null,
    specialCareerIsActive: false,

    // ─── Actions ───────────────────────────────────────────────────────────

    /**
     * Join a special career.
     * @param {string} careerId - ID from SPECIAL_CAREERS
     * @param {object} [options] - Extra options (syndicate, cartel, hustleType)
     * @returns {{ok: boolean, outcome?: string, reason?: string, title?: string, emoji?: string}}
     */
    joinSpecialCareer: (careerId, options = {}) => {
      const state = get();
      if (!state.isAlive) return { ok: false, reason: 'Not alive.' };
      if (state.specialCareerIsActive) return { ok: false, reason: 'Already in a special career. Quit first.' };

      const career = SPECIAL_CAREERS.find((c) => c.id === careerId);
      if (!career) return { ok: false, reason: 'Unknown special career.' };

      if (state.age < career.minAge) return { ok: false, reason: `Must be at least ${career.minAge} years old.` };
      if (state.stats.smarts < career.smartsRequired) return { ok: false, reason: `Need at least ${career.smartsRequired} smarts.` };
      if (state.stats.looks < career.looksRequired) return { ok: false, reason: `Need at least ${career.looksRequired} looks.` };
      if (state.money < career.capitalRequired) return { ok: false, reason: `Need $${career.capitalRequired.toLocaleString()} starting capital.` };

      if (career.educationRequired) {
        const hasEdu = state.completedEducation && state.completedEducation.includes(career.educationRequired);
        if (!hasEdu) return { ok: false, reason: `Requires completed education: ${career.educationRequired}.` };
      }

      // Career-specific setup
      let coverBusiness = null;
      let commune = null;
      let casino = null;
      let syndicate = null;
      let cartel = null;
      let hustleType = null;
      let moneySpent = career.capitalRequired;

      if (careerId === 'spy') {
        coverBusiness = { name: pick(['Import/Export Co.', 'Consulting Firm', 'Art Gallery', 'Tech Startup', 'Travel Agency']), monthlyIncome: rand(3000, 8000) };
      } else if (careerId === 'cult_leader') {
        commune = { appeal: rand(30, 70), followers: rand(5, 15), capacity: 50 };
      } else if (careerId === 'casino_owner') {
        casino = { tier: 0, entertainmentSlots: 1, amenitySlots: 2, gameRooms: 3 };
      } else if (careerId === 'mob_boss') {
        syndicate = options.syndicate || pick(SYNDICATES);
      } else if (careerId === 'drug_kingpin') {
        cartel = options.cartel || pick(CARTELS);
      } else if (careerId === 'street_hustler') {
        hustleType = options.hustleType || pick(HUSTLE_TYPES);
      }

      set({
        specialCareerCurrent: career,
        specialCareerRank: 0,
        specialCareerYears: 0,
        specialCareerReputation: 20,
        specialCareerHeat: 0,
        specialCareerInfamy: 0,
        specialCareerFollowers: careerId === 'influencer' || careerId === 'streamer' || careerId === 'onlyfans_creator' ? rand(100, 1000) : 0,
        specialCareerCoverBusiness: coverBusiness,
        specialCareerCommune: commune,
        specialCareerCasino: casino,
        specialCareerSyndicate: syndicate,
        specialCareerCartel: cartel,
        specialCareerHustleType: hustleType,
        specialCareerIsActive: true,
        money: Math.round(state.money - moneySpent),
        stats: { ...state.stats, happiness: clamp(state.stats.happiness + rand(5, 12)) },
      });

      return { ok: true, outcome: `Joined as ${career.ranks[0]} in ${career.title}. The journey begins.`, title: 'Special Career', emoji: career.emoji };
    },

    /**
     * Perform a mission/activity in the current special career.
     * @returns {{ok: boolean, outcome?: string, reason?: string, title?: string, emoji?: string}}
     */
    specialCareerDoMission: () => {
      const state = get();
      if (!state.isAlive) return { ok: false, reason: 'Not alive.' };
      if (!state.specialCareerIsActive || !state.specialCareerCurrent) return { ok: false, reason: 'No active special career.' };

      const career = state.specialCareerCurrent;
      const event = pick(career.lifeEvents);
      const success = chance(0.6 + (state.specialCareerReputation / 200));

      let moneyGain = 0;
      let repChange = 0;
      let heatChange = 0;
      let infamyChange = 0;
      let followerChange = 0;
      let happChange = 0;
      let healthChange = 0;

      if (success) {
        const rankSalary = career.rankSalaries[state.specialCareerRank] || career.rankSalaries[career.rankSalaries.length - 1];
        moneyGain = Math.round(rankSalary * (rand(5, 20) / 100));
        repChange = rand(2, 8);
        happChange = rand(2, 6);

        if (career.fameType === 'infamy') {
          infamyChange = rand(1, 5);
          heatChange = rand(1, 4);
        }
        if (['influencer', 'streamer', 'onlyfans_creator', 'podcast_host'].includes(career.id)) {
          followerChange = rand(500, 10000) * (state.specialCareerRank + 1);
        }
      } else {
        repChange = -rand(1, 5);
        happChange = -rand(2, 5);

        if (career.legalRisk === 'extreme') {
          heatChange = rand(5, 15);
        } else if (career.legalRisk === 'high') {
          heatChange = rand(3, 10);
        } else if (career.legalRisk === 'moderate') {
          heatChange = rand(1, 5);
        }

        if (career.deathRisk > 0 && chance(career.deathRisk * 0.3)) {
          healthChange = -rand(10, 25);
        }
      }

      set({
        specialCareerReputation: clamp(state.specialCareerReputation + repChange),
        specialCareerHeat: clamp(state.specialCareerHeat + heatChange),
        specialCareerInfamy: clamp(state.specialCareerInfamy + infamyChange),
        specialCareerFollowers: Math.max(0, state.specialCareerFollowers + followerChange),
        specialCareerEarningsLifetime: state.specialCareerEarningsLifetime + moneyGain,
        money: Math.round(state.money + moneyGain),
        stats: {
          ...state.stats,
          happiness: clamp(state.stats.happiness + happChange),
          health: clamp(state.stats.health + healthChange),
        },
      });

      return { ok: true, outcome: event, title: career.title, emoji: career.emoji };
    },

    /**
     * Attempt promotion to next rank in special career.
     * @returns {{ok: boolean, outcome?: string, reason?: string, title?: string, emoji?: string}}
     */
    specialCareerPromote: () => {
      const state = get();
      if (!state.isAlive) return { ok: false, reason: 'Not alive.' };
      if (!state.specialCareerIsActive || !state.specialCareerCurrent) return { ok: false, reason: 'No active special career.' };

      const career = state.specialCareerCurrent;
      const maxRank = career.ranks.length - 1;

      if (state.specialCareerRank >= maxRank) return { ok: false, reason: 'Already at the highest rank.' };
      if (state.specialCareerYears < career.yearsPerRank) return { ok: false, reason: `Need at least ${career.yearsPerRank} years at current rank.` };

      const baseChance = 0.3;
      const repBonus = (state.specialCareerReputation / 100) * 0.35;
      const yearsBonus = Math.min((state.specialCareerYears - career.yearsPerRank) * 0.05, 0.2);
      const smartsBonus = (state.stats.smarts / 100) * 0.15;
      const promoChance = clamp(baseChance + repBonus + yearsBonus + smartsBonus, 0.1, 0.9);

      if (!chance(promoChance)) {
        set({ stats: { ...state.stats, happiness: clamp(state.stats.happiness - rand(2, 5)) } });
        return { ok: true, outcome: `Not ready for promotion to ${career.ranks[state.specialCareerRank + 1]} yet.`, title: 'Promotion Denied', emoji: '😤' };
      }

      const newRank = state.specialCareerRank + 1;
      set({
        specialCareerRank: newRank,
        specialCareerYears: 0,
        specialCareerReputation: clamp(state.specialCareerReputation + rand(5, 15)),
        stats: { ...state.stats, happiness: clamp(state.stats.happiness + rand(8, 15)) },
      });

      return { ok: true, outcome: `Promoted to ${career.ranks[newRank]}! Income: $${career.rankSalaries[newRank].toLocaleString()}/yr.`, title: 'Promoted!', emoji: '⬆️' };
    },

    /**
     * Quit the current special career.
     * @returns {{ok: boolean, outcome?: string, reason?: string, title?: string, emoji?: string}}
     */
    specialCareerQuit: () => {
      const state = get();
      if (!state.isAlive) return { ok: false, reason: 'Not alive.' };
      if (!state.specialCareerIsActive || !state.specialCareerCurrent) return { ok: false, reason: 'No active special career.' };

      const career = state.specialCareerCurrent;
      let outcome = `Left your career as ${career.ranks[state.specialCareerRank]} (${career.title}).`;
      let happChange = rand(0, 5);
      let healthChange = 0;

      // Leaving crime careers is dangerous
      if (career.category === 'crime' && state.specialCareerRank >= 2) {
        if (chance(0.3)) {
          outcome += ' The organization did not take kindly to your departure.';
          healthChange = -rand(10, 30);
          happChange = -rand(5, 10);
        }
      }

      set({
        specialCareerCurrent: null,
        specialCareerRank: 0,
        specialCareerYears: 0,
        specialCareerReputation: 0,
        specialCareerHeat: Math.max(0, state.specialCareerHeat - 20),
        specialCareerCoverBusiness: null,
        specialCareerCommune: null,
        specialCareerCasino: null,
        specialCareerSyndicate: null,
        specialCareerCartel: null,
        specialCareerHustleType: null,
        specialCareerIsActive: false,
        stats: {
          ...state.stats,
          happiness: clamp(state.stats.happiness + happChange),
          health: clamp(state.stats.health + healthChange),
        },
      });

      return { ok: true, outcome, title: 'Quit Special Career', emoji: '🚪' };
    },

    /**
     * Annual tick for special career progression. Called by ageUp.
     */
    specialCareerAnnualTick: () => {
      const state = get();
      if (!state.isAlive || !state.specialCareerIsActive || !state.specialCareerCurrent) return;

      const career = state.specialCareerCurrent;
      const rankSalary = career.rankSalaries[state.specialCareerRank] || career.rankSalaries[career.rankSalaries.length - 1];

      let moneyGain = rankSalary;
      let repDelta = rand(-2, 5);
      let heatDelta = 0;
      let infamyDelta = 0;
      let followerDelta = 0;
      let happDelta = 0;
      let healthDelta = 0;
      let fameDelta = 0;

      // Cover business passive income (spy)
      if (state.specialCareerCoverBusiness) {
        moneyGain += state.specialCareerCoverBusiness.monthlyIncome * 12;
      }

      // Commune donations (cult leader)
      if (state.specialCareerCommune) {
        const donations = state.specialCareerCommune.followers * rand(500, 2000);
        moneyGain += donations;
        // Follower growth
        const newFollowers = state.specialCareerCommune.followers + rand(-2, 8);
        set({ specialCareerCommune: { ...state.specialCareerCommune, followers: Math.max(1, Math.min(newFollowers, state.specialCareerCommune.capacity)) } });
      }

      // Casino revenue scaling
      if (state.specialCareerCasino) {
        const tierMultiplier = 1 + state.specialCareerCasino.tier * 0.5;
        moneyGain = Math.round(moneyGain * tierMultiplier);
      }

      // Social media follower growth
      if (['influencer', 'streamer', 'onlyfans_creator', 'podcast_host'].includes(career.id)) {
        const growthRate = 0.1 + (state.specialCareerReputation / 500);
        followerDelta = Math.round(state.specialCareerFollowers * growthRate) + rand(100, 2000);
        // Income scales with followers
        const followerBonus = Math.floor(state.specialCareerFollowers / 10000) * 5000;
        moneyGain += followerBonus;
        fameDelta = rand(1, 5);
      }

      // Heat decay over time
      if (state.specialCareerHeat > 0) {
        heatDelta = -rand(2, 8);
      }

      // Criminal careers: heat and infamy
      if (career.fameType === 'infamy') {
        infamyDelta = rand(1, 4);
        heatDelta += rand(0, 3);
      }

      // Arrest check for criminal careers
      if (state.specialCareerHeat > 50 && career.legalRisk !== 'none') {
        const arrestChance = (state.specialCareerHeat - 50) / 200;
        if (chance(arrestChance)) {
          happDelta -= rand(15, 30);
          moneyGain = Math.round(moneyGain * 0.3);
          heatDelta = -rand(10, 20);
          // Arrest event handled externally; we just apply financial/happiness penalty
        }
      }

      // Death risk check
      if (career.deathRisk > 0 && chance(career.deathRisk * 0.5)) {
        healthDelta = -rand(15, 40);
      }

      // Fame from positive-fame careers
      if (career.fameType === 'positive') {
        fameDelta += state.specialCareerRank >= 2 ? rand(3, 8) : rand(1, 3);
      }

      // Work stress
      if (career.category === 'crime') {
        happDelta -= rand(0, 3);
      }

      const newFame = clamp((state.fame || 0) + fameDelta);

      set({
        specialCareerYears: state.specialCareerYears + 1,
        specialCareerReputation: clamp(state.specialCareerReputation + repDelta),
        specialCareerHeat: clamp(state.specialCareerHeat + heatDelta),
        specialCareerInfamy: clamp(state.specialCareerInfamy + infamyDelta),
        specialCareerFollowers: Math.max(0, state.specialCareerFollowers + followerDelta),
        specialCareerEarningsLifetime: state.specialCareerEarningsLifetime + moneyGain,
        money: Math.round(state.money + moneyGain),
        fame: newFame,
        stats: {
          ...state.stats,
          happiness: clamp(state.stats.happiness + happDelta),
          health: clamp(state.stats.health + healthDelta),
        },
      });
    },
  };
}
