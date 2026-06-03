/**
 * @file travelImmigration.js
 * @description Travel & Immigration system for Another Life — emigration, citizenship,
 * illegal immigration, deportation, passport tiers, and tax implications.
 * Exports a Zustand slice factory `createTravelImmigrationSlice(set, get)` plus
 * named data constants COUNTRY_TIERS and IMMIGRATION_EVENTS.
 * Matches the doActivity() return signature: { ok, outcome, title, emoji, died }
 *
 * @module systems/travelImmigration
 */

import { COUNTRIES } from "../data/names.js";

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
 * @typedef {"S"|"A"|"B"|"C"|"D"} PassportTier
 */

/**
 * Country tier definitions — passport strength, emigration difficulty, tax rates,
 * citizenship requirements, and fees.
 * @type {Object.<string, {tier: PassportTier, approvalBonus: number, emigrationFee: number, incomeTaxRate: number, hasEstateTax: boolean, citizenshipYears: number, citizenshipFee: number, languageTest: boolean}>}
 */
export const COUNTRY_TIERS = {
  Japan: { tier: "S", approvalBonus: 0.4, emigrationFee: 4000, incomeTaxRate: 0.33, hasEstateTax: true, citizenshipYears: 8, citizenshipFee: 4000, languageTest: true },
  Germany: { tier: "S", approvalBonus: 0.4, emigrationFee: 3500, incomeTaxRate: 0.42, hasEstateTax: true, citizenshipYears: 7, citizenshipFee: 3500, languageTest: true },
  France: { tier: "A", approvalBonus: 0.25, emigrationFee: 3000, incomeTaxRate: 0.45, hasEstateTax: true, citizenshipYears: 5, citizenshipFee: 2500, languageTest: true },
  UK: { tier: "A", approvalBonus: 0.25, emigrationFee: 3500, incomeTaxRate: 0.40, hasEstateTax: true, citizenshipYears: 5, citizenshipFee: 3000, languageTest: true },
  USA: { tier: "A", approvalBonus: 0.25, emigrationFee: 4000, incomeTaxRate: 0.37, hasEstateTax: true, citizenshipYears: 5, citizenshipFee: 3500, languageTest: true },
  Australia: { tier: "A", approvalBonus: 0.25, emigrationFee: 3500, incomeTaxRate: 0.39, hasEstateTax: false, citizenshipYears: 4, citizenshipFee: 2500, languageTest: true },
  "South Korea": { tier: "A", approvalBonus: 0.25, emigrationFee: 3000, incomeTaxRate: 0.38, hasEstateTax: true, citizenshipYears: 5, citizenshipFee: 3000, languageTest: true },
  Brazil: { tier: "B", approvalBonus: 0.1, emigrationFee: 1500, incomeTaxRate: 0.275, hasEstateTax: false, citizenshipYears: 4, citizenshipFee: 1000, languageTest: false },
  Mexico: { tier: "B", approvalBonus: 0.1, emigrationFee: 1200, incomeTaxRate: 0.30, hasEstateTax: false, citizenshipYears: 4, citizenshipFee: 800, languageTest: false },
  Argentina: { tier: "B", approvalBonus: 0.1, emigrationFee: 1000, incomeTaxRate: 0.35, hasEstateTax: false, citizenshipYears: 3, citizenshipFee: 700, languageTest: false },
  India: { tier: "C", approvalBonus: 0, emigrationFee: 800, incomeTaxRate: 0.30, hasEstateTax: false, citizenshipYears: 5, citizenshipFee: 500, languageTest: false },
  Russia: { tier: "C", approvalBonus: 0, emigrationFee: 1000, incomeTaxRate: 0.13, hasEstateTax: false, citizenshipYears: 5, citizenshipFee: 600, languageTest: true },
  Egypt: { tier: "C", approvalBonus: 0, emigrationFee: 600, incomeTaxRate: 0.225, hasEstateTax: false, citizenshipYears: 5, citizenshipFee: 500, languageTest: false },
  Ghana: { tier: "D", approvalBonus: -0.2, emigrationFee: 400, incomeTaxRate: 0.25, hasEstateTax: false, citizenshipYears: 3, citizenshipFee: 300, languageTest: false },
  Nigeria: { tier: "D", approvalBonus: -0.2, emigrationFee: 500, incomeTaxRate: 0.24, hasEstateTax: false, citizenshipYears: 3, citizenshipFee: 400, languageTest: false },
};

/**
 * Immigration events that can occur during emigration or while living abroad.
 * @type {Object.<string, {emoji: string, text: string, happiness: number, money: number, health?: number, deported?: boolean}>}
 */
export const IMMIGRATION_EVENTS = {
  culture_shock: { emoji: "😵", text: "Experienced severe culture shock", happiness: -8, money: 0 },
  homesick: { emoji: "🏠", text: "Felt deeply homesick", happiness: -5, money: 0 },
  new_friends: { emoji: "🤝", text: "Made great friends in your new country", happiness: 10, money: 0 },
  job_opportunity: { emoji: "💼", text: "Found an amazing job opportunity abroad", happiness: 8, money: 5000 },
  language_barrier: { emoji: "🗣️", text: "Struggled with the language barrier", happiness: -6, money: -500 },
  discrimination: { emoji: "😤", text: "Faced discrimination as an immigrant", happiness: -10, money: 0 },
  community_welcome: { emoji: "🎉", text: "Your new community welcomed you warmly", happiness: 12, money: 0 },
  deportation_scare: { emoji: "🚨", text: "Had a close call with immigration authorities", happiness: -15, money: -2000 },
  workplace_raid: { emoji: "👮", text: "Immigration raid at your workplace", happiness: -12, money: -1000, deported: true },
  citizenship_celebration: { emoji: "🎊", text: "Celebrated becoming a citizen", happiness: 15, money: 0 },
};

/** @type {string[]} */
const DENIAL_REASONS = [
  "You have a criminal record.",
  "Your application was denied due to insufficient documentation.",
  "The country has reached its immigration quota.",
  "Your financial situation does not meet requirements.",
];

// ─── Slice Factory ───────────────────────────────────────────────────────────

/**
 * Creates the travel & immigration Zustand slice.
 * @param {Function} set - Zustand set function
 * @param {Function} get - Zustand get function
 * @returns {Object} Slice state and actions
 */
export function createTravelImmigrationSlice(set, get) {
  return {
    // ─── Immigration State ─────────────────────────────────────────────────
    currentCountry: null,
    birthCountry: null,
    citizenships: [],
    residencyYears: 0,
    isIllegalResident: false,
    emigrationHistory: [],
    hasGoldenPassport: false,
    deportationCount: 0,

    // ─── Actions ───────────────────────────────────────────────────────────

    /**
     * Initializes the character's birth country (called at character creation).
     * @param {string} countryName
     * @returns {{ok: boolean, outcome: string, title: string, emoji: string}}
     */
    setBirthCountry: (countryName) => {
      const country = COUNTRIES.find((c) => c.name === countryName);
      if (!country) return { ok: false, outcome: "Unknown country.", title: "Birth Country", emoji: "🌍" };

      set({
        currentCountry: countryName,
        birthCountry: countryName,
        citizenships: [{ country: countryName, type: "birth", acquiredAge: 0 }],
        residencyYears: 0,
        isIllegalResident: false,
      });
      return { ok: true, outcome: `Born in ${countryName} ${country.flag}.`, title: "Birth Country", emoji: country.flag };
    },

    /**
     * Returns 8 randomized countries available for emigration (excluding current).
     * @returns {Array<{name: string, flag: string, tier: string, fee: number}>}
     */
    getEmigrationOptions: () => {
      const state = get();
      const available = COUNTRIES.filter((c) => c.name !== state.currentCountry);
      const shuffled = [...available].sort(() => Math.random() - 0.5);
      const options = shuffled.slice(0, 8);
      return options.map((c) => {
        const tierData = COUNTRY_TIERS[c.name] || { tier: "C", emigrationFee: 800 };
        return { name: c.name, flag: c.flag, tier: tierData.tier, fee: tierData.fee };
      });
    },

    /**
     * Attempts legal emigration to a target country.
     * @param {string} targetCountry
     * @returns {{ok: boolean, outcome: string, title: string, emoji: string, died?: boolean}}
     */
    attemptEmigration: (targetCountry) => {
      const state = get();
      if (!state.isAlive) return { ok: false, outcome: "Not alive.", title: "Dead", emoji: "💀" };
      if (state.age < 18) return { ok: false, outcome: "Must be at least 18 to emigrate.", title: "Emigration", emoji: "✈️" };

      const country = COUNTRIES.find((c) => c.name === targetCountry);
      if (!country) return { ok: false, outcome: "Unknown country.", title: "Emigration", emoji: "✈️" };
      if (targetCountry === state.currentCountry) return { ok: false, outcome: "You already live there.", title: "Emigration", emoji: "✈️" };

      const tierData = COUNTRY_TIERS[targetCountry] || { tier: "C", approvalBonus: 0, emigrationFee: 800 };
      const fee = tierData.emigrationFee;

      if (!state.hasGoldenPassport && state.money < fee) {
        return { ok: false, outcome: `Can't afford the $${fee} emigration fee.`, title: "Emigration", emoji: "✈️" };
      }

      // Golden Passport bypasses approval and fee
      if (state.hasGoldenPassport) {
        const emigrationHistory = [...state.emigrationHistory, { from: state.currentCountry, to: targetCountry, age: state.age, legal: true }];
        set({
          currentCountry: targetCountry,
          residencyYears: 0,
          isIllegalResident: false,
          emigrationHistory,
        });
        return { ok: true, outcome: `Golden Passport activated. You moved to ${targetCountry} ${country.flag} with no hassle.`, title: "Emigration", emoji: "🪙" };
      }

      // Calculate approval chance
      const originTier = COUNTRY_TIERS[state.currentCountry] || { approvalBonus: 0 };
      let approvalChance = 0.5 + originTier.approvalBonus;

      // Criminal record penalty
      if (state.criminalRecord && state.criminalRecord.length > 0) {
        approvalChance -= 0.3;
      }

      // Wealth/education bonus
      if (state.money > 100000) approvalChance += 0.1;
      if (state.stats && state.stats.smarts > 70) approvalChance += 0.05;

      approvalChance = Math.max(0.05, Math.min(0.95, approvalChance));

      if (!chance(approvalChance)) {
        const reason = state.criminalRecord && state.criminalRecord.length > 0
          ? DENIAL_REASONS[0]
          : pick(DENIAL_REASONS.slice(1));
        return { ok: false, outcome: `Emigration denied: ${reason}`, title: "Emigration Denied", emoji: "🚫" };
      }

      // Approved — deduct fee and move
      const money = Math.round(state.money - fee);
      const emigrationHistory = [...state.emigrationHistory, { from: state.currentCountry, to: targetCountry, age: state.age, legal: true }];

      set({
        currentCountry: targetCountry,
        money,
        residencyYears: 0,
        isIllegalResident: false,
        emigrationHistory,
      });

      return { ok: true, outcome: `Emigration approved! You moved to ${targetCountry} ${country.flag}. Fee: $${fee}.`, title: "Emigration", emoji: "✈️" };
    },

    /**
     * Attempts illegal emigration after a denial.
     * @param {string} targetCountry
     * @returns {{ok: boolean, outcome: string, title: string, emoji: string}}
     */
    attemptIllegalEmigration: (targetCountry) => {
      const state = get();
      if (!state.isAlive) return { ok: false, outcome: "Not alive.", title: "Dead", emoji: "💀" };
      if (state.age < 18) return { ok: false, outcome: "Must be at least 18.", title: "Illegal Emigration", emoji: "🚨" };

      const country = COUNTRIES.find((c) => c.name === targetCountry);
      if (!country) return { ok: false, outcome: "Unknown country.", title: "Illegal Emigration", emoji: "🚨" };

      const successRate = 0.45;

      if (chance(successRate)) {
        const emigrationHistory = [...state.emigrationHistory, { from: state.currentCountry, to: targetCountry, age: state.age, legal: false }];
        set({
          currentCountry: targetCountry,
          residencyYears: 0,
          isIllegalResident: true,
          emigrationHistory,
        });
        return { ok: true, outcome: `You slipped into ${targetCountry} ${country.flag} undetected. You're an illegal resident.`, title: "Illegal Emigration", emoji: "🤫" };
      }

      // Caught — deported to birth country
      const birthCountry = state.birthCountry || state.currentCountry;
      const deportationCount = state.deportationCount + 1;
      const stats = { ...state.stats };
      stats.happiness = clamp(stats.happiness - rand(10, 20));

      set({
        currentCountry: birthCountry,
        deportationCount,
        stats,
        residencyYears: 0,
        isIllegalResident: false,
      });

      return { ok: true, outcome: `Caught by border police! Deported back to ${birthCountry}.`, title: "Deportation", emoji: "👮" };
    },

    /**
     * Applies for citizenship in the current country of residence.
     * @returns {{ok: boolean, outcome: string, title: string, emoji: string}}
     */
    applyCitizenship: () => {
      const state = get();
      if (!state.isAlive) return { ok: false, outcome: "Not alive.", title: "Dead", emoji: "💀" };
      if (state.isIllegalResident) return { ok: false, outcome: "Illegal residents cannot apply for citizenship.", title: "Citizenship", emoji: "📋" };

      const current = state.currentCountry;
      if (state.citizenships.some((c) => c.country === current)) {
        return { ok: false, outcome: `You are already a citizen of ${current}.`, title: "Citizenship", emoji: "📋" };
      }

      const tierData = COUNTRY_TIERS[current] || { citizenshipYears: 5, citizenshipFee: 1000, languageTest: false };

      if (state.residencyYears < tierData.citizenshipYears) {
        return { ok: false, outcome: `Need ${tierData.citizenshipYears} years of residency (you have ${state.residencyYears}).`, title: "Citizenship", emoji: "📋" };
      }

      if (state.money < tierData.citizenshipFee) {
        return { ok: false, outcome: `Can't afford the $${tierData.citizenshipFee} citizenship fee.`, title: "Citizenship", emoji: "📋" };
      }

      // Language test — smarts-based pass rate
      if (tierData.languageTest) {
        const passRate = clamp(0.3 + (state.stats.smarts / 150), 0.2, 0.9);
        if (!chance(passRate)) {
          return { ok: true, outcome: "You failed the language proficiency test. Try again next year.", title: "Citizenship", emoji: "🗣️" };
        }
      }

      const money = Math.round(state.money - tierData.citizenshipFee);
      const citizenships = [...state.citizenships, { country: current, type: "naturalized", acquiredAge: state.age }];
      const stats = { ...state.stats };
      stats.happiness = clamp(stats.happiness + rand(8, 15));

      set({ money, citizenships, stats });
      const country = COUNTRIES.find((c) => c.name === current);
      return { ok: true, outcome: `Congratulations! You are now a citizen of ${current} ${country ? country.flag : "🌍"}.`, title: "Citizenship Granted", emoji: "🎊" };
    },

    /**
     * Annual tick for immigration — increments residency, triggers random events,
     * handles deportation risk for illegal residents.
     * @returns {{event: Object|null}}
     */
    immigrationAnnualTick: () => {
      const state = get();
      if (!state.isAlive) return { event: null };

      const residencyYears = state.residencyYears + 1;
      let event = null;

      // Deportation risk for illegal residents
      if (state.isIllegalResident && chance(0.08)) {
        const birthCountry = state.birthCountry || state.currentCountry;
        const stats = { ...state.stats };
        stats.happiness = clamp(stats.happiness - rand(12, 20));
        const deportationCount = state.deportationCount + 1;

        set({
          currentCountry: birthCountry,
          residencyYears: 0,
          isIllegalResident: false,
          deportationCount,
          stats,
        });

        event = IMMIGRATION_EVENTS.workplace_raid;
        return { event };
      }

      // Random immigration life events (10% chance per year while abroad)
      if (state.currentCountry !== state.birthCountry && chance(0.10)) {
        const eventKeys = Object.keys(IMMIGRATION_EVENTS).filter(
          (k) => k !== "workplace_raid" && k !== "citizenship_celebration"
        );
        const eventKey = pick(eventKeys);
        const evt = IMMIGRATION_EVENTS[eventKey];

        const stats = { ...state.stats };
        stats.happiness = clamp(stats.happiness + (evt.happiness || 0));
        if (evt.health) stats.health = clamp(stats.health + evt.health);
        let money = state.money + (evt.money || 0);

        if (evt.deported) {
          const birthCountry = state.birthCountry || state.currentCountry;
          set({
            currentCountry: birthCountry,
            residencyYears: 0,
            isIllegalResident: false,
            deportationCount: state.deportationCount + 1,
            stats,
            money: Math.round(money),
          });
        } else {
          set({ residencyYears, stats, money: Math.round(money) });
        }

        event = evt;
        return { event };
      }

      set({ residencyYears });
      return { event };
    },

    /**
     * Calculates annual income tax based on current country.
     * @param {number} salary - Gross annual salary
     * @returns {number} Tax amount deducted
     */
    calculateIncomeTax: (salary) => {
      const state = get();
      const tierData = COUNTRY_TIERS[state.currentCountry] || { incomeTaxRate: 0.25 };
      return Math.round(salary * tierData.incomeTaxRate);
    },

    /**
     * Calculates estate tax on inheritance based on current country.
     * @param {number} inheritance - Gross inheritance amount
     * @returns {number} Amount after estate tax
     */
    calculateEstateTax: (inheritance) => {
      const state = get();
      const tierData = COUNTRY_TIERS[state.currentCountry] || { hasEstateTax: true };
      if (!tierData.hasEstateTax) return inheritance;
      const taxRate = 0.40;
      return Math.round(inheritance * (1 - taxRate));
    },

    /**
     * Purchases the Golden Passport (premium item — bypasses all emigration restrictions).
     * @returns {{ok: boolean, outcome: string, title: string, emoji: string}}
     */
    purchaseGoldenPassport: () => {
      const state = get();
      if (!state.isAlive) return { ok: false, outcome: "Not alive.", title: "Dead", emoji: "💀" };
      if (state.hasGoldenPassport) return { ok: false, outcome: "You already own a Golden Passport.", title: "Golden Passport", emoji: "🪙" };

      const cost = 50000;
      if (state.money < cost) return { ok: false, outcome: `Can't afford $${cost} for the Golden Passport.`, title: "Golden Passport", emoji: "🪙" };

      set({ hasGoldenPassport: true, money: Math.round(state.money - cost) });
      return { ok: true, outcome: "Golden Passport acquired! Emigrate anywhere, no fees, no approval needed.", title: "Golden Passport", emoji: "🪙" };
    },

    /**
     * Returns the passport tier for the character's birth country.
     * @returns {{tier: string, approvalBonus: number}}
     */
    getPassportStrength: () => {
      const state = get();
      const tierData = COUNTRY_TIERS[state.birthCountry] || { tier: "C", approvalBonus: 0 };
      return { tier: tierData.tier, approvalBonus: tierData.approvalBonus };
    },
  };
}
