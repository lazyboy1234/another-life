/**
 * @file royalty.js — Royalty / Monarchy system for Another Life
 * @description Full monarchy simulation: titles, succession, respect, executions,
 * public disservice scandals, abdication, dethronement, exile, royal estates, and
 * royal family events. Available in 17 monarchy countries.
 * Exports a zustand slice factory (createRoyaltySlice) plus static data tables.
 *
 * Usage: merge into the root store via `...createRoyaltySlice(set, get)`
 *
 * ─── State Keys ──────────────────────────────────────────────────────────────
 * @property {string|null} royalTitle - Current royal title id or null
 * @property {number} respect - 0-100, public approval rating
 * @property {boolean} isMonarch - Whether character is the reigning head of state
 * @property {boolean} isExiled - Whether character has been exiled
 * @property {boolean} hasAbdicated - Whether character voluntarily abdicated
 * @property {string|null} exileCountry - Country exiled to, or null
 * @property {number} reignYears - Years on the throne
 * @property {number} executionCount - Total people executed
 * @property {object|null} royalEstate - {name, condition, haunted} or null
 * @property {string|null} heirId - ID of the eldest child / heir
 * @property {string} monarchyCountry - Country of the monarchy
 * @property {boolean} isAbsoluteMonarchy - Japan/Saudi Arabia cannot be deposed
 *
 * ─── Action Signatures ───────────────────────────────────────────────────────
 * @function publicService() → {ok, outcome, title, emoji}
 * @function publicDisservice() → {ok, outcome, title, emoji}
 * @function executeSubject(targetName) → {ok, outcome, title, emoji}
 * @function abdicate() → {ok, outcome, title, emoji}
 * @function approveLaw(isGood) → {ok, outcome, title, emoji}
 * @function renovateEstate() → {ok, outcome, title, emoji}
 * @function exorciseEstate() → {ok, outcome, title, emoji}
 * @function royaltyAnnualTick() → void (called by ageUp)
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
 * Royal title hierarchy from lowest to highest power.
 * Only 'prince'/'princess' and above can succeed to the throne.
 * @type {Array<{id: string, label: string, labelFemale: string, salary: number, canSucceed: boolean, canExecute: boolean}>}
 */
export const ROYAL_TITLES = [
  { id: 'baron', label: 'Baron', labelFemale: 'Baroness', salary: 80000, canSucceed: false, canExecute: false },
  { id: 'viscount', label: 'Viscount', labelFemale: 'Viscountess', salary: 120000, canSucceed: false, canExecute: false },
  { id: 'earl', label: 'Earl', labelFemale: 'Countess', salary: 180000, canSucceed: false, canExecute: false },
  { id: 'marquess', label: 'Marquess', labelFemale: 'Marchioness', salary: 250000, canSucceed: false, canExecute: false },
  { id: 'duke', label: 'Duke', labelFemale: 'Duchess', salary: 500000, canSucceed: false, canExecute: false },
  { id: 'prince', label: 'Prince', labelFemale: 'Princess', salary: 1200000, canSucceed: true, canExecute: false },
  { id: 'king', label: 'King', labelFemale: 'Queen', salary: 5000000, canSucceed: false, canExecute: true },
  { id: 'emperor', label: 'Emperor', labelFemale: 'Empress', salary: 8000000, canSucceed: false, canExecute: true },
  { id: 'emir', label: 'Emir', labelFemale: 'Emira', salary: 10000000, canSucceed: false, canExecute: true },
];

/**
 * Succession order rules. Eldest child inherits. Only prince/princess tier can ascend.
 * @type {Array<string>}
 */
export const SUCCESSION_ORDER = [
  'eldest_child',
  'second_child',
  'third_child',
  'eldest_sibling',
  'second_sibling',
];

/**
 * Random royal events that can occur during annual tick.
 * @type {Array<{id: string, label: string, emoji: string, respectDelta: number, type: string}>}
 */
export const ROYAL_EVENTS = [
  { id: 'charity_gala', label: 'You hosted a charity gala for the public.', emoji: '🎭', respectDelta: 5, type: 'positive' },
  { id: 'hospital_visit', label: 'You visited a children\'s hospital.', emoji: '🏥', respectDelta: 4, type: 'positive' },
  { id: 'national_address', label: 'You gave a rousing national address.', emoji: '📢', respectDelta: 6, type: 'positive' },
  { id: 'disaster_relief', label: 'You personally funded disaster relief.', emoji: '🌊', respectDelta: 8, type: 'positive' },
  { id: 'scandal_photo', label: 'Paparazzi caught you in a compromising photo.', emoji: '📸', respectDelta: -8, type: 'negative' },
  { id: 'tax_evasion_rumor', label: 'Rumors of tax evasion surfaced.', emoji: '💸', respectDelta: -6, type: 'negative' },
  { id: 'affair_leaked', label: 'An alleged affair was leaked to the press.', emoji: '💋', respectDelta: -10, type: 'negative' },
  { id: 'drunk_public', label: 'You were seen drunk at a state event.', emoji: '🍺', respectDelta: -7, type: 'negative' },
  { id: 'military_parade', label: 'You led a military parade.', emoji: '🎖️', respectDelta: 3, type: 'positive' },
  { id: 'cultural_festival', label: 'You sponsored a national cultural festival.', emoji: '🎉', respectDelta: 4, type: 'positive' },
  { id: 'peasant_uprising_rumor', label: 'Whispers of unrest among the people.', emoji: '⚠️', respectDelta: -3, type: 'negative' },
  { id: 'heir_born', label: 'The birth of your heir delighted the nation.', emoji: '👶', respectDelta: 7, type: 'positive' },
];

/** Countries with monarchies */
const MONARCHY_COUNTRIES = [
  'Belgium', 'Denmark', 'Japan', 'Jordan', 'Kuwait', 'Malaysia', 'Monaco',
  'Morocco', 'Netherlands', 'Norway', 'Qatar', 'Saudi Arabia', 'Spain',
  'Sweden', 'Thailand', 'UAE', 'United Kingdom',
];

/** Absolute monarchies that cannot be deposed */
const ABSOLUTE_MONARCHIES = ['Japan', 'Saudi Arabia'];

/** Public Disservice scandal actions */
const DISSERVICE_ACTS = [
  'banned all movies in the country',
  'defunded every hospital in the nation',
  'created a national Hunger Games',
  'built a porn studio on sacred ground',
  'cut all funding for celebrities',
  'shut off the national power grid for a day',
  'declared cheese illegal',
  'replaced the national anthem with a fart noise',
  'made homework mandatory for adults',
  'outlawed smiling on Tuesdays',
  'forced everyone to wear clown shoes',
  'taxed breathing',
  'banned the internet for a week',
  'made it illegal to be left-handed',
  'replaced all street signs with riddles',
  'mandated that all pets wear tuxedos',
  'cancelled every national holiday',
  'made the national bird a pigeon',
  'required citizens to bow to squirrels',
  'outlawed umbrellas during rain',
];

/** Execution methods */
const EXECUTION_METHODS = [
  'Burn at Stake',
  'Iron Maiden',
  'Running of the Bulls',
  'Rat Torture',
  'Firing Squad',
  'Turned into Puppy Chow',
  'Catapulted into the Sea',
  'Fed to Crocodiles',
  'Dropped from a Tower',
  'Buried Alive',
];

/** Royal estate names */
const ESTATE_NAMES = [
  'Kensington Palace', 'Château de Versailles', 'Windsor Castle', 'Buckingham Manor',
  'Alhambra Estate', 'Neuschwanstein Lodge', 'Topkapi Residence', 'Forbidden Palace',
  'Schönbrunn Villa', 'Peterhof Estate', 'Balmoral House', 'Sandringham Hall',
];

/** Exile destination countries */
const EXILE_COUNTRIES = [
  'Argentina', 'Brazil', 'Chile', 'New Zealand', 'Iceland', 'Madagascar',
  'Fiji', 'Bhutan', 'Mongolia', 'Paraguay', 'Namibia', 'Suriname',
];

// ─── Slice Factory ───────────────────────────────────────────────────────────

/**
 * Creates the royalty zustand slice.
 * @param {Function} set - Zustand set function
 * @param {Function} get - Zustand get function
 * @returns {object} Slice state and actions
 */
export function createRoyaltySlice(set, get) {
  return {
    // ─── Royalty State ───────────────────────────────────────────────────────
    royalTitle: null,
    respect: 50,
    isMonarch: false,
    isExiled: false,
    hasAbdicated: false,
    exileCountry: null,
    reignYears: 0,
    executionCount: 0,
    royalEstate: null,
    heirId: null,
    monarchyCountry: null,
    isAbsoluteMonarchy: false,

    // ─── Actions ─────────────────────────────────────────────────────────────

    /**
     * Initialize a character as royal at birth or via marriage.
     * @param {string} titleId - Royal title id
     * @param {string} country - Monarchy country
     * @returns {{ok: boolean, outcome: string, title: string, emoji: string}}
     */
    initRoyalty: (titleId, country) => {
      const titleDef = ROYAL_TITLES.find((t) => t.id === titleId);
      if (!titleDef) return { ok: false, reason: 'Unknown royal title.' };
      if (!MONARCHY_COUNTRIES.includes(country)) return { ok: false, reason: 'Not a monarchy country.' };

      const estate = {
        name: pick(ESTATE_NAMES),
        condition: rand(60, 95),
        haunted: chance(0.15),
      };

      set({
        royalTitle: titleId,
        respect: rand(45, 70),
        isMonarch: titleId === 'king' || titleId === 'emperor' || titleId === 'emir',
        monarchyCountry: country,
        isAbsoluteMonarchy: ABSOLUTE_MONARCHIES.includes(country),
        royalEstate: estate,
        isExiled: false,
        hasAbdicated: false,
        exileCountry: null,
        reignYears: 0,
        executionCount: 0,
      });
      return { ok: true, outcome: `You are ${titleDef.label} of ${country}. Long may you reign.`, title: 'Royal Birth', emoji: '👑' };
    },

    /**
     * Succeed to the throne when the reigning monarch dies.
     * @returns {{ok: boolean, outcome: string, title: string, emoji: string}}
     */
    succeedToThrone: () => {
      const state = get();
      if (!state.royalTitle) return { ok: false, reason: 'You are not royal.' };
      if (state.isMonarch) return { ok: false, reason: 'You are already the monarch.' };
      if (state.isExiled || state.hasAbdicated) return { ok: false, reason: 'You have lost your royal standing.' };

      const titleDef = ROYAL_TITLES.find((t) => t.id === state.royalTitle);
      if (!titleDef || !titleDef.canSucceed) return { ok: false, reason: 'Your title cannot succeed to the throne.' };

      const monarchTitle = state.monarchyCountry === 'Japan' ? 'emperor'
        : ['Kuwait', 'Qatar', 'UAE'].includes(state.monarchyCountry) ? 'emir'
        : 'king';

      set({
        royalTitle: monarchTitle,
        isMonarch: true,
        respect: clamp(state.respect + rand(5, 15)),
        reignYears: 0,
      });
      const newTitleDef = ROYAL_TITLES.find((t) => t.id === monarchTitle);
      return { ok: true, outcome: `You have ascended the throne as ${newTitleDef.label}. The nation watches.`, title: 'Succession', emoji: '👑' };
    },

    /**
     * Perform a public service to increase respect.
     * @returns {{ok: boolean, outcome: string, title: string, emoji: string}}
     */
    publicService: () => {
      const state = get();
      if (!state.isAlive) return { ok: false, reason: 'Not alive.' };
      if (!state.royalTitle) return { ok: false, reason: 'You are not royal.' };
      if (state.isExiled || state.hasAbdicated) return { ok: false, reason: 'You have lost your royal standing.' };

      const gain = rand(3, 10);
      set({
        respect: clamp(state.respect + gain),
        stats: { ...state.stats, happiness: clamp(state.stats.happiness + rand(1, 4)) },
      });
      return { ok: true, outcome: 'You performed a public service. The people are pleased.', title: 'Public Service', emoji: '🤝' };
    },

    /**
     * Commit a public disservice scandal. Decreases respect.
     * @returns {{ok: boolean, outcome: string, title: string, emoji: string}}
     */
    publicDisservice: () => {
      const state = get();
      if (!state.isAlive) return { ok: false, reason: 'Not alive.' };
      if (!state.royalTitle) return { ok: false, reason: 'You are not royal.' };
      if (state.isExiled || state.hasAbdicated) return { ok: false, reason: 'You have lost your royal standing.' };
      if (state.age < 6) return { ok: false, reason: 'Too young for public disservice.' };

      const act = pick(DISSERVICE_ACTS);
      const loss = rand(5, 15);
      set({
        respect: clamp(state.respect - loss),
        stats: { ...state.stats, happiness: clamp(state.stats.happiness + rand(1, 5)) },
      });
      return { ok: true, outcome: `You ${act}. The media is outraged.`, title: 'Public Disservice', emoji: '😈' };
    },

    /**
     * Execute a subject. Only available to the reigning monarch at age 16+.
     * Drops respect to 0% on first use.
     * @param {string} targetName - Name of the person to execute
     * @returns {{ok: boolean, outcome: string, title: string, emoji: string}}
     */
    executeSubject: (targetName) => {
      const state = get();
      if (!state.isAlive) return { ok: false, reason: 'Not alive.' };
      if (!state.isMonarch) return { ok: false, reason: 'Only the reigning monarch can execute people.' };
      if (state.isExiled || state.hasAbdicated) return { ok: false, reason: 'You have lost your royal standing.' };
      if (state.age < 16) return { ok: false, reason: 'Must be at least 16 to order executions.' };

      const method = pick(EXECUTION_METHODS);
      const newCount = state.executionCount + 1;
      const newRespect = state.executionCount === 0 ? 0 : clamp(state.respect - rand(10, 25));

      set({
        respect: newRespect,
        executionCount: newCount,
      });
      return { ok: true, outcome: `You executed ${targetName} via ${method}. ${state.executionCount === 0 ? 'The nation is horrified. Respect dropped to 0%.' : 'The people grow more fearful.'}`, title: 'Execution', emoji: '⚔️' };
    },

    /**
     * Abdicate the throne. Irreversible. Must be 18+.
     * @returns {{ok: boolean, outcome: string, title: string, emoji: string}}
     */
    abdicate: () => {
      const state = get();
      if (!state.isAlive) return { ok: false, reason: 'Not alive.' };
      if (!state.royalTitle) return { ok: false, reason: 'You are not royal.' };
      if (state.isExiled || state.hasAbdicated) return { ok: false, reason: 'You have already lost your royal standing.' };
      if (state.age < 18) return { ok: false, reason: 'Must be at least 18 to abdicate.' };

      set({
        royalTitle: null,
        isMonarch: false,
        hasAbdicated: true,
        respect: 0,
        royalEstate: null,
        reignYears: 0,
      });
      return { ok: true, outcome: 'You have abdicated the throne. Your title, estate, and royal privileges are gone forever.', title: 'Abdication', emoji: '🚪' };
    },

    /**
     * Approve or reject a law. Good laws increase respect, bad laws decrease it.
     * @param {boolean} isGood - Whether the law is beneficial
     * @returns {{ok: boolean, outcome: string, title: string, emoji: string}}
     */
    approveLaw: (isGood) => {
      const state = get();
      if (!state.isAlive) return { ok: false, reason: 'Not alive.' };
      if (!state.isMonarch) return { ok: false, reason: 'Only the monarch can approve laws.' };
      if (state.isExiled || state.hasAbdicated) return { ok: false, reason: 'You have lost your royal standing.' };

      const delta = isGood ? rand(3, 8) : -rand(4, 10);
      set({ respect: clamp(state.respect + delta) });

      if (isGood) {
        return { ok: true, outcome: 'You approved a popular law. The people are grateful.', title: 'Law Approved', emoji: '📜' };
      }
      return { ok: true, outcome: 'You approved a controversial law. Public opinion soured.', title: 'Bad Law', emoji: '📜' };
    },

    /**
     * Renovate the royal estate to improve its condition.
     * @returns {{ok: boolean, outcome: string, title: string, emoji: string}}
     */
    renovateEstate: () => {
      const state = get();
      if (!state.isAlive) return { ok: false, reason: 'Not alive.' };
      if (!state.royalEstate) return { ok: false, reason: 'You do not have a royal estate.' };

      const cost = rand(50000, 200000);
      if (state.money < cost) return { ok: false, reason: `Cannot afford renovation ($${cost.toLocaleString()}).` };

      const improvement = rand(10, 25);
      set({
        royalEstate: { ...state.royalEstate, condition: clamp(state.royalEstate.condition + improvement) },
        money: Math.round(state.money - cost),
      });
      return { ok: true, outcome: `You renovated ${state.royalEstate.name}. Condition improved. Cost: $${cost.toLocaleString()}.`, title: 'Renovation', emoji: '🏰' };
    },

    /**
     * Exorcise a haunted royal estate.
     * @returns {{ok: boolean, outcome: string, title: string, emoji: string}}
     */
    exorciseEstate: () => {
      const state = get();
      if (!state.isAlive) return { ok: false, reason: 'Not alive.' };
      if (!state.royalEstate) return { ok: false, reason: 'You do not have a royal estate.' };
      if (!state.royalEstate.haunted) return { ok: false, reason: 'Your estate is not haunted.' };

      const cost = rand(10000, 50000);
      if (state.money < cost) return { ok: false, reason: `Cannot afford exorcism ($${cost.toLocaleString()}).` };

      const success = chance(0.7);
      set({
        royalEstate: { ...state.royalEstate, haunted: !success },
        money: Math.round(state.money - cost),
      });

      if (success) {
        return { ok: true, outcome: 'The exorcism was successful. The spirits have departed.', title: 'Exorcism', emoji: '👻' };
      }
      return { ok: true, outcome: 'The exorcism failed. The ghosts remain.', title: 'Exorcism Failed', emoji: '👻' };
    },

    /**
     * Marry into royalty from commoner status.
     * @param {string} spouseTitleId - The title of the royal spouse
     * @param {string} country - Monarchy country
     * @returns {{ok: boolean, outcome: string, title: string, emoji: string}}
     */
    marryIntoRoyalty: (spouseTitleId, country) => {
      const state = get();
      if (!state.isAlive) return { ok: false, reason: 'Not alive.' };
      if (state.royalTitle) return { ok: false, reason: 'You are already royal.' };

      const titleDef = ROYAL_TITLES.find((t) => t.id === spouseTitleId);
      if (!titleDef) return { ok: false, reason: 'Unknown royal title.' };
      if (!MONARCHY_COUNTRIES.includes(country)) return { ok: false, reason: 'Not a monarchy country.' };

      const estate = {
        name: pick(ESTATE_NAMES),
        condition: rand(60, 90),
        haunted: chance(0.15),
      };

      set({
        royalTitle: spouseTitleId,
        respect: rand(40, 65),
        isMonarch: false,
        monarchyCountry: country,
        isAbsoluteMonarchy: ABSOLUTE_MONARCHIES.includes(country),
        royalEstate: estate,
      });

      const achievement = country === 'United Kingdom' ? ' Achievement unlocked: Markle!' : '';
      return { ok: true, outcome: `You married into the ${country} royal family as ${titleDef.label}.${achievement}`, title: 'Royal Marriage', emoji: '💍' };
    },

    /**
     * Annual tick for the royalty system. Handles respect drift, random events,
     * dethronement checks, salary, and estate decay.
     */
    royaltyAnnualTick: () => {
      const state = get();
      if (!state.isAlive) return;
      if (!state.royalTitle) return;
      if (state.isExiled || state.hasAbdicated) return;

      let respectDelta = 0;
      let moneyDelta = 0;
      let happDelta = 0;

      // ── Royal salary ─────────────────────────────────────────────────────
      const titleDef = ROYAL_TITLES.find((t) => t.id === state.royalTitle);
      if (titleDef) {
        moneyDelta += titleDef.salary;
      }

      // ── Reign years ──────────────────────────────────────────────────────
      let newReignYears = state.reignYears;
      if (state.isMonarch) {
        newReignYears += 1;
      }

      // ── Random royal event ───────────────────────────────────────────────
      if (chance(0.3)) {
        const event = pick(ROYAL_EVENTS);
        respectDelta += event.respectDelta;
      }

      // ── Natural respect drift ────────────────────────────────────────────
      respectDelta += rand(-2, 2);

      // ── Estate decay ─────────────────────────────────────────────────────
      let newEstate = state.royalEstate;
      if (newEstate) {
        const decay = rand(1, 3);
        newEstate = { ...newEstate, condition: clamp(newEstate.condition - decay) };
        if (newEstate.condition < 30) {
          happDelta -= rand(1, 3);
        }
        // Small chance estate becomes haunted
        if (!newEstate.haunted && chance(0.03)) {
          newEstate = { ...newEstate, haunted: true };
        }
      }

      // ── Apply respect ────────────────────────────────────────────────────
      const newRespect = clamp(state.respect + respectDelta);

      // ── Dethronement check ───────────────────────────────────────────────
      if (newRespect === 0 && state.isMonarch && !state.isAbsoluteMonarchy) {
        const exileDest = pick(EXILE_COUNTRIES);
        set({
          royalTitle: null,
          isMonarch: false,
          isExiled: true,
          exileCountry: exileDest,
          respect: 0,
          royalEstate: null,
          reignYears: newReignYears,
          money: Math.round(state.money * 0.1),
          stats: { ...state.stats, happiness: clamp(state.stats.happiness - rand(20, 35)) },
        });
        return;
      }

      // ── Normal update ────────────────────────────────────────────────────
      set({
        respect: newRespect,
        reignYears: newReignYears,
        royalEstate: newEstate,
        money: Math.round(state.money + moneyDelta),
        stats: { ...state.stats, happiness: clamp(state.stats.happiness + happDelta) },
      });
    },
  };
}
