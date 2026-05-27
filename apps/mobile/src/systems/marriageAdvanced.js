/**
 * @file marriageAdvanced.js
 * @description Advanced marriage mechanics for Another Life — prenups, alimony, same-sex marriage,
 * arranged marriages, royal weddings, infidelity types, open marriage, annulment, remarriage,
 * polygamy (country-gated), and multi-divorce financial compounding.
 * Exports a Zustand slice factory `createMarriageAdvancedSlice(set, get)` plus named data constants.
 * Returns { ok, outcome, emoji, died } from action functions.
 * State keys prefixed `marriage_` to avoid collisions with relationships slice.
 *
 * @module systems/marriageAdvanced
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
 * @typedef {Object} PrenupTier
 * @property {string} label
 * @property {number} protectionRate - fraction of pre-marriage wealth shielded (0-1)
 * @property {number} partnerRefuseChance - base chance partner refuses to sign
 * @property {number} smartsRefuseMod - added refusal per smarts point above 50
 */

/** @type {Record<string, PrenupTier>} */
export const PRENUP_TIERS = {
  none: { label: "No Prenup", protectionRate: 0, partnerRefuseChance: 0, smartsRefuseMod: 0 },
  standard: { label: "Standard Prenup", protectionRate: 0.85, partnerRefuseChance: 0.20, smartsRefuseMod: 0.003 },
  ironclad: { label: "Ironclad Prenup", protectionRate: 0.95, partnerRefuseChance: 0.35, smartsRefuseMod: 0.005 },
};

/**
 * @typedef {Object} MarriageType
 * @property {string} label
 * @property {boolean} requiresLegality
 * @property {number} relBarStart - starting relationship bar override (null = keep current)
 */

/** @type {Record<string, MarriageType>} */
export const MARRIAGE_TYPES = {
  traditional: { label: "Traditional", requiresLegality: false, relBarStart: null },
  sameSex: { label: "Same-Sex", requiresLegality: true, relBarStart: null },
  arranged: { label: "Arranged", requiresLegality: false, relBarStart: 35 },
  royal: { label: "Royal", requiresLegality: false, relBarStart: null },
  convenience: { label: "Convenience", requiresLegality: false, relBarStart: 25 },
};

/**
 * @typedef {Object} InfidelityType
 * @property {string} label
 * @property {number} detectionRate
 * @property {number} relDamage - relationship bar damage if caught
 * @property {number} happinessDelta
 * @property {boolean} stdRisk
 */

/** @type {Record<string, InfidelityType>} */
export const INFIDELITY_TYPES = {
  hookup: { label: "Hookup", detectionRate: 0.35, relDamage: 60, happinessDelta: 3, stdRisk: true },
  bootyCall: { label: "Booty Call", detectionRate: 0.30, relDamage: 55, happinessDelta: 2, stdRisk: true },
  threesome: { label: "Threesome", detectionRate: 0.45, relDamage: 70, happinessDelta: 4, stdRisk: true },
  emotional: { label: "Emotional Affair", detectionRate: 0.20, relDamage: 45, happinessDelta: 1, stdRisk: false },
  online: { label: "Online Affair", detectionRate: 0.15, relDamage: 35, happinessDelta: 1, stdRisk: false },
};

/**
 * @typedef {Object} AlimonyFormula
 * @property {string} label
 * @property {function(number, number, boolean): number} calculate - (totalWealth, yearsMarried, hasPrenup) => settlement
 */

/** @type {Record<string, AlimonyFormula>} */
export const ALIMONY_FORMULAS = {
  noPrenup: {
    label: "No Prenup — 50/50 Split",
    calculate: (totalWealth, yearsMarried, _hasPrenup) => {
      const variance = rand(40, 55) / 100;
      return Math.round(totalWealth * variance);
    },
  },
  withPrenup: {
    label: "Prenup — Post-Marriage Only",
    calculate: (totalWealth, yearsMarried, _hasPrenup) => {
      const postMarriageShare = Math.min(yearsMarried * 0.03, 0.30);
      const variance = rand(35, 50) / 100;
      return Math.round(totalWealth * postMarriageShare * variance);
    },
  },
  judgeFavor: {
    label: "Judge Rules in Your Favor",
    calculate: (totalWealth, _yearsMarried, _hasPrenup) => {
      return -Math.round(totalWealth * (rand(5, 15) / 100));
    },
  },
};

const SAME_SEX_LEGAL_COUNTRIES = [
  "USA", "Canada", "United Kingdom", "Australia", "New Zealand", "Netherlands",
  "Belgium", "Spain", "France", "Germany", "Sweden", "Norway", "Denmark",
  "Argentina", "Brazil", "South Africa", "Ireland", "Portugal", "Iceland",
  "Finland", "Austria", "Taiwan", "Colombia", "Ecuador", "Costa Rica", "Chile",
  "Mexico", "Thailand",
];

const ARRANGED_MARRIAGE_COUNTRIES = [
  "Afghanistan", "Bolivia", "China", "DR Congo", "Georgia", "Hong Kong", "India",
  "Iran", "Iraq", "Israel", "Japan", "Kazakhstan", "Kenya", "Malaysia", "Mongolia",
  "Nigeria", "Pakistan", "Saudi Arabia", "Ukraine",
];

const MONARCHY_COUNTRIES = [
  "Belgium", "Denmark", "Japan", "Jordan", "Kuwait", "Malaysia", "Monaco",
  "Morocco", "Netherlands", "Norway", "Qatar", "Saudi Arabia", "Spain",
  "Sweden", "Thailand", "UAE", "United Kingdom",
];

const POLYGAMY_LEGAL_COUNTRIES = [
  "Saudi Arabia", "UAE", "Qatar", "Nigeria", "Afghanistan", "Iran", "Iraq",
  "Pakistan", "Malaysia", "Kenya",
];

const ROYAL_TIERS_EUROPEAN = [
  "Baron", "Viscount", "Earl", "Marquess", "Duke", "Prince", "King",
];

const ROYAL_TIERS_EUROPEAN_F = [
  "Baroness", "Viscountess", "Countess", "Marchioness", "Duchess", "Princess", "Queen",
];

const ROYAL_TITLE_OVERRIDES = {
  Japan: { male: "Emperor", female: "Empress" },
  Jordan: { male: "King", female: "Queen" },
  Malaysia: { male: "King", female: "Queen" },
  Morocco: { male: "King", female: "Queen" },
  "Saudi Arabia": { male: "King", female: "Queen" },
  Thailand: { male: "King", female: "Queen" },
  Kuwait: { male: "Emir", female: "Emira" },
  Qatar: { male: "Emir", female: "Emira" },
  UAE: { male: "Emir", female: "Emira" },
};


// ─── Slice Factory ───────────────────────────────────────────────────────────

/**
 * Creates the marriage advanced Zustand slice.
 * @param {Function} set - Zustand set
 * @param {Function} get - Zustand get
 * @returns {Object} slice state + actions
 */
export function createMarriageAdvancedSlice(set, get) {
  return {
    // ─── State ─────────────────────────────────────────────────────────────────
    marriage_prenupTier: "none",
    marriage_prenupNetWorthAtSign: 0,
    marriage_type: null,
    marriage_yearsMarried: 0,
    marriage_divorceCount: 0,
    marriage_totalAlimonyPaid: 0,
    marriage_royalTitle: null,
    marriage_royalRespect: 50,
    marriage_arrangedPending: null,
    marriage_arrangedRefusals: 0,
    marriage_openMarriage: false,
    marriage_spouseConsent: false,
    marriage_annulmentWindow: 0,
    marriage_vowRenewalYear: null,
    marriage_polygamySpouses: [],
    marriage_infidelityHistory: [],

    // ─── Prenup ────────────────────────────────────────────────────────────────

    /**
     * Propose a prenup to partner before wedding.
     * @param {string} personId - partner ID
     * @param {string} tier - key from PRENUP_TIERS
     * @returns {{ok: boolean, outcome: string, emoji: string, died: boolean}}
     */
    marriage_proposePrenup: (personId, tier) => {
      const state = get();
      const person = (state.relationships || []).find((p) => p.id === personId);
      if (!person) return { ok: false, outcome: "Person not found.", emoji: "❌", died: false };

      const prenup = PRENUP_TIERS[tier];
      if (!prenup || tier === "none") {
        set({ marriage_prenupTier: "none", marriage_prenupNetWorthAtSign: 0 });
        return { ok: true, outcome: "Proceeding without a prenup.", emoji: "📝", died: false };
      }

      const smarts = person.smarts || 50;
      const relBar = person.relationshipBar || 50;
      const refuseChance = prenup.partnerRefuseChance + Math.max(0, smarts - 50) * prenup.smartsRefuseMod - (relBar - 50) * 0.003;

      if (chance(Math.max(0.05, Math.min(0.8, refuseChance)))) {
        set({ marriage_prenupTier: "none", marriage_prenupNetWorthAtSign: 0 });
        return { ok: true, outcome: `${person.firstName} refused the prenup and called off the wedding!`, emoji: "💔", died: false };
      }

      const netWorth = state.money || 0;
      set({ marriage_prenupTier: tier, marriage_prenupNetWorthAtSign: netWorth });
      return { ok: true, outcome: `${person.firstName} signed the ${prenup.label}.`, emoji: "📝", died: false };
    },

    /**
     * Calculate and execute divorce settlement using alimony formulas.
     * @param {string} personId - spouse ID
     * @returns {{ok: boolean, outcome: string, emoji: string, died: boolean, settlement: number}}
     */
    marriage_divorceSettlement: (personId) => {
      const state = get();
      const person = (state.relationships || []).find((p) => p.id === personId);
      if (!person) return { ok: false, outcome: "Person not found.", emoji: "❌", died: false, settlement: 0 };

      const totalWealth = state.money || 0;
      const years = state.marriage_yearsMarried || 1;
      const hasPrenup = state.marriage_prenupTier !== "none";

      // 10% chance judge rules in player's favor
      let formula;
      if (chance(0.10)) {
        formula = ALIMONY_FORMULAS.judgeFavor;
      } else if (hasPrenup) {
        formula = ALIMONY_FORMULAS.withPrenup;
      } else {
        formula = ALIMONY_FORMULAS.noPrenup;
      }

      const settlement = formula.calculate(totalWealth, years, hasPrenup);
      const newMoney = totalWealth - settlement;
      const newDivorceCount = (state.marriage_divorceCount || 0) + 1;

      set({
        money: newMoney,
        marriage_prenupTier: "none",
        marriage_prenupNetWorthAtSign: 0,
        marriage_yearsMarried: 0,
        marriage_divorceCount: newDivorceCount,
        marriage_totalAlimonyPaid: (state.marriage_totalAlimonyPaid || 0) + Math.max(0, settlement),
        marriage_type: null,
        marriage_openMarriage: false,
        marriage_spouseConsent: false,
        marriage_annulmentWindow: 0,
        marriage_royalTitle: null,
      });

      if (settlement < 0) {
        return { ok: true, outcome: `Judge ruled in your favor! ${person.firstName} pays you $${Math.abs(settlement)}.`, emoji: "⚖️", died: false, settlement };
      }
      return { ok: true, outcome: `Divorce settlement: you pay ${person.firstName} $${settlement}. (${formula.label})`, emoji: "⚖️", died: false, settlement };
    },

    /**
     * Request annulment (available within first 2 years, no financial penalty).
     * @param {string} personId - spouse ID
     * @returns {{ok: boolean, outcome: string, emoji: string, died: false}}
     */
    marriage_annul: (personId) => {
      const state = get();
      const person = (state.relationships || []).find((p) => p.id === personId);
      if (!person) return { ok: false, outcome: "Person not found.", emoji: "❌", died: false };
      if ((state.marriage_annulmentWindow || 0) > 2) {
        return { ok: false, outcome: "Annulment window expired (>2 years). Must divorce.", emoji: "🚫", died: false };
      }

      set({
        marriage_prenupTier: "none",
        marriage_prenupNetWorthAtSign: 0,
        marriage_yearsMarried: 0,
        marriage_type: null,
        marriage_openMarriage: false,
        marriage_spouseConsent: false,
        marriage_annulmentWindow: 0,
        marriage_royalTitle: null,
      });
      return { ok: true, outcome: `Marriage to ${person.firstName} annulled. No financial settlement.`, emoji: "📜", died: false };
    },

    // ─── Same-Sex Marriage ──────────────────────────────────────────────────────

    /**
     * Check if same-sex marriage is legal in the given country.
     * @param {string} country
     * @returns {boolean}
     */
    marriage_isSameSexLegal: (country) => {
      return SAME_SEX_LEGAL_COUNTRIES.includes(country);
    },

    /**
     * Attempt same-sex marriage — blocked if country doesn't allow it.
     * @param {string} personId
     * @param {string} country
     * @returns {{ok: boolean, outcome: string, emoji: string, died: boolean}}
     */
    marriage_sameSexMarry: (personId, country) => {
      const state = get();
      const person = (state.relationships || []).find((p) => p.id === personId);
      if (!person) return { ok: false, outcome: "Person not found.", emoji: "❌", died: false };

      if (!SAME_SEX_LEGAL_COUNTRIES.includes(country)) {
        return { ok: false, outcome: `Same-sex marriage is against the law in ${country}.`, emoji: "🚫", died: false };
      }

      set({ marriage_type: "sameSex", marriage_yearsMarried: 0, marriage_annulmentWindow: 0 });
      return { ok: true, outcome: `Married ${person.firstName} in ${country}!`, emoji: "🏳️‍🌈", died: false };
    },

    // ─── Arranged Marriage ──────────────────────────────────────────────────────

    /**
     * Trigger an arranged marriage proposal from parents.
     * @param {string} country
     * @param {number} parentReligiousness - 0-100
     * @returns {{ok: boolean, outcome: string, emoji: string, died: boolean, pending: Object|null}}
     */
    marriage_triggerArranged: (country, parentReligiousness) => {
      const state = get();
      if (!ARRANGED_MARRIAGE_COUNTRIES.includes(country)) {
        return { ok: false, outcome: "Arranged marriages not practiced here.", emoji: "🚫", died: false, pending: null };
      }
      if ((state.age || 0) < 18) {
        return { ok: false, outcome: "Must be 18+ for arranged marriage.", emoji: "🚫", died: false, pending: null };
      }

      const spouseGender = state.gender === "male" ? "female" : "male";
      const pending = {
        id: Date.now().toString(36) + Math.random().toString(36).slice(2, 10),
        firstName: "Arranged",
        gender: spouseGender,
        age: (state.age || 20) + rand(-3, 3),
        smarts: rand(30, 70),
        looks: rand(30, 70),
        religiousness: parentReligiousness,
      };

      set({ marriage_arrangedPending: pending, marriage_arrangedRefusals: 0 });
      return { ok: true, outcome: "Your parents have arranged a marriage for you.", emoji: "👪", died: false, pending };
    },

    /**
     * Respond to arranged marriage proposal.
     * @param {boolean} accept
     * @returns {{ok: boolean, outcome: string, emoji: string, died: boolean}}
     */
    marriage_respondArranged: (accept) => {
      const state = get();
      const pending = state.marriage_arrangedPending;
      if (!pending) return { ok: false, outcome: "No arranged marriage pending.", emoji: "❌", died: false };

      if (accept) {
        set({
          marriage_arrangedPending: null,
          marriage_arrangedRefusals: 0,
          marriage_type: "arranged",
          marriage_yearsMarried: 0,
          marriage_annulmentWindow: 0,
          marriage_prenupTier: "none",
          marriage_prenupNetWorthAtSign: 0,
        });
        return { ok: true, outcome: "You agreed to the arranged marriage. Relationship starts low.", emoji: "💍", died: false };
      }

      const refusals = (state.marriage_arrangedRefusals || 0) + 1;
      const religiousness = pending.religiousness || 50;

      if (refusals >= 2 && religiousness > 60) {
        set({ marriage_arrangedPending: null, marriage_arrangedRefusals: refusals });
        return { ok: true, outcome: "You refused again. Your parents' relationship dropped to zero.", emoji: "💔", died: false };
      }

      if (religiousness > 70 && refusals === 1) {
        set({ marriage_arrangedRefusals: refusals });
        return { ok: true, outcome: "Your parents demand you reconsider.", emoji: "😠", died: false };
      }

      set({ marriage_arrangedPending: null, marriage_arrangedRefusals: refusals });
      return { ok: true, outcome: "Your parents accepted your refusal. Relationship slightly lowered.", emoji: "😐", died: false };
    },

    // ─── Royal Wedding ─────────────────────────────────────────────────────────

    /**
     * Attempt to marry into royalty.
     * @param {string} personId
     * @param {string} country
     * @param {string} playerGender
     * @returns {{ok: boolean, outcome: string, emoji: string, died: boolean, title: string|null}}
     */
    marriage_royalWedding: (personId, country, playerGender) => {
      const state = get();
      if (!MONARCHY_COUNTRIES.includes(country)) {
        return { ok: false, outcome: `${country} has no monarchy.`, emoji: "🚫", died: false, title: null };
      }

      const person = (state.relationships || []).find((p) => p.id === personId);
      if (!person) return { ok: false, outcome: "Person not found.", emoji: "❌", died: false, title: null };

      const stats = state.stats || {};
      const looksReq = (stats.looks || 0) >= 60;
      const smartsReq = (stats.smarts || 0) >= 50;
      if (!looksReq || !smartsReq) {
        return { ok: false, outcome: "Stats too low to attract royalty (need 60+ looks, 50+ smarts).", emoji: "🚫", died: false, title: null };
      }

      const override = ROYAL_TITLE_OVERRIDES[country];
      let title;
      if (override) {
        title = playerGender === "female" ? override.female : override.male;
      } else {
        const tierIdx = rand(4, 5);
        title = playerGender === "female" ? ROYAL_TIERS_EUROPEAN_F[tierIdx] : ROYAL_TIERS_EUROPEAN[tierIdx];
      }

      set({
        marriage_type: "royal",
        marriage_royalTitle: title,
        marriage_royalRespect: 60,
        marriage_yearsMarried: 0,
        marriage_annulmentWindow: 0,
      });
      return { ok: true, outcome: `Royal wedding! You are now ${title} of ${country}.`, emoji: "👑", died: false, title };
    },

    /**
     * Modify royal respect based on actions.
     * @param {number} delta
     * @param {string} reason
     * @returns {{ok: boolean, outcome: string, emoji: string, died: boolean}}
     */
    marriage_modifyRespect: (delta, reason) => {
      const state = get();
      if (!state.marriage_royalTitle) return { ok: false, outcome: "Not royalty.", emoji: "❌", died: false };
      const newRespect = clamp((state.marriage_royalRespect || 50) + delta);
      set({ marriage_royalRespect: newRespect });
      return { ok: true, outcome: `Royal respect ${delta > 0 ? "+" : ""}${delta}: ${reason} (now ${newRespect}).`, emoji: "👑", died: false };
    },

    // ─── Infidelity ────────────────────────────────────────────────────────────

    /**
     * Commit infidelity of a specific type.
     * @param {string} spouseId
     * @param {string} type - key from INFIDELITY_TYPES
     * @returns {{ok: boolean, outcome: string, emoji: string, died: boolean, caught: boolean}}
     */
    marriage_commitInfidelity: (spouseId, type) => {
      const state = get();
      const spouse = (state.relationships || []).find((p) => p.id === spouseId);
      if (!spouse) return { ok: false, outcome: "Spouse not found.", emoji: "❌", died: false, caught: false };

      const infType = INFIDELITY_TYPES[type];
      if (!infType) return { ok: false, outcome: "Unknown infidelity type.", emoji: "❌", died: false, caught: false };

      if ((state.age || 0) < 18) return { ok: false, outcome: "Too young.", emoji: "🚫", died: false, caught: false };

      // Open marriage reduces detection to near zero for physical types
      const isOpen = state.marriage_openMarriage && state.marriage_spouseConsent;
      const effectiveDetection = isOpen && infType.stdRisk ? infType.detectionRate * 0.1 : infType.detectionRate;

      const caught = chance(effectiveDetection);
      const entry = { type, year: state.age || 0, caught };
      const history = [...(state.marriage_infidelityHistory || []), entry];

      if (caught) {
        const newBar = clamp((spouse.relationshipBar || 50) - infType.relDamage);
        const autoEnd = newBar < 15;
        set({
          marriage_infidelityHistory: history,
          relationships: (state.relationships || []).map((p) =>
            p.id === spouseId ? { ...p, relationshipBar: newBar, status: autoEnd ? "ex" : p.status } : p
          ),
        });
        const msg = autoEnd
          ? `${spouse.firstName} caught your ${infType.label.toLowerCase()}! Marriage over.`
          : `${spouse.firstName} caught your ${infType.label.toLowerCase()}! Relationship devastated.`;
        return { ok: true, outcome: msg, emoji: "🔥", died: false, caught: true };
      }

      set({ marriage_infidelityHistory: history });
      return { ok: true, outcome: `${infType.label} committed. No one knows.`, emoji: "🤫", died: false, caught: false };
    },

    // ─── Open Marriage ─────────────────────────────────────────────────────────

    /**
     * Propose open marriage to spouse.
     * @param {string} spouseId
     * @returns {{ok: boolean, outcome: string, emoji: string, died: boolean}}
     */
    marriage_proposeOpenMarriage: (spouseId) => {
      const state = get();
      const spouse = (state.relationships || []).find((p) => p.id === spouseId);
      if (!spouse) return { ok: false, outcome: "Spouse not found.", emoji: "❌", died: false };

      const personality = spouse.personality || "chill";
      const acceptMod = personality === "chill" ? 0.2 : personality === "independent" ? 0.15 : personality === "jealous" ? -0.3 : 0;
      const acceptChance = 0.15 + ((spouse.relationshipBar || 50) - 50) * 0.004 + acceptMod;

      if (!chance(Math.max(0.05, Math.min(0.6, acceptChance)))) {
        set({
          relationships: (state.relationships || []).map((p) =>
            p.id === spouseId ? { ...p, relationshipBar: clamp((p.relationshipBar || 50) - rand(10, 20)) } : p
          ),
        });
        return { ok: true, outcome: `${spouse.firstName} is offended by the suggestion.`, emoji: "😡", died: false };
      }

      set({ marriage_openMarriage: true, marriage_spouseConsent: true });
      return { ok: true, outcome: `${spouse.firstName} agreed to an open marriage.`, emoji: "🔓", died: false };
    },

    /**
     * Close the open marriage arrangement.
     * @returns {{ok: boolean, outcome: string, emoji: string, died: boolean}}
     */
    marriage_closeOpenMarriage: () => {
      set({ marriage_openMarriage: false, marriage_spouseConsent: false });
      return { ok: true, outcome: "Open marriage arrangement ended.", emoji: "🔒", died: false };
    },

    // ─── Marriage of Convenience ───────────────────────────────────────────────

    /**
     * Enter a marriage of convenience (citizenship/tax/status benefits).
     * @param {string} personId
     * @param {string} reason - "citizenship" | "tax" | "status"
     * @returns {{ok: boolean, outcome: string, emoji: string, died: boolean}}
     */
    marriage_convenienceMarry: (personId, reason) => {
      const state = get();
      const person = (state.relationships || []).find((p) => p.id === personId);
      if (!person) return { ok: false, outcome: "Person not found.", emoji: "❌", died: false };

      const reasons = { citizenship: "immigration benefits", tax: "tax advantages", status: "social status" };
      const label = reasons[reason] || "convenience";

      set({
        marriage_type: "convenience",
        marriage_yearsMarried: 0,
        marriage_annulmentWindow: 0,
        marriage_prenupTier: "none",
      });
      return { ok: true, outcome: `Married ${person.firstName} for ${label}.`, emoji: "🤝", died: false };
    },

    // ─── Polygamy ──────────────────────────────────────────────────────────────

    /**
     * Attempt polygamous marriage (country-gated).
     * @param {string} personId
     * @param {string} country
     * @returns {{ok: boolean, outcome: string, emoji: string, died: boolean}}
     */
    marriage_polygamyMarry: (personId, country) => {
      const state = get();
      if (!POLYGAMY_LEGAL_COUNTRIES.includes(country)) {
        return { ok: false, outcome: `Polygamy is illegal in ${country}.`, emoji: "🚫", died: false };
      }

      const person = (state.relationships || []).find((p) => p.id === personId);
      if (!person) return { ok: false, outcome: "Person not found.", emoji: "❌", died: false };

      const spouses = state.marriage_polygamySpouses || [];
      if (spouses.length >= 4) {
        return { ok: false, outcome: "Maximum 4 spouses reached.", emoji: "🚫", died: false };
      }

      set({ marriage_polygamySpouses: [...spouses, personId] });
      return { ok: true, outcome: `Took ${person.firstName} as an additional spouse.`, emoji: "💍", died: false };
    },

    // ─── Remarriage ────────────────────────────────────────────────────────────

    /**
     * Remarry an ex-spouse (requires rebuilding relationship).
     * @param {string} exId
     * @returns {{ok: boolean, outcome: string, emoji: string, died: boolean}}
     */
    marriage_remarryEx: (exId) => {
      const state = get();
      const ex = (state.relationships || []).find((p) => p.id === exId);
      if (!ex) return { ok: false, outcome: "Person not found.", emoji: "❌", died: false };

      const exes = state.exes || [];
      if (!exes.includes(exId)) return { ok: false, outcome: "Not an ex-spouse.", emoji: "❌", died: false };

      if ((ex.relationshipBar || 0) < 60) {
        return { ok: false, outcome: `Relationship with ${ex.firstName} too low to remarry (need 60+).`, emoji: "💔", died: false };
      }

      set({
        marriage_type: "traditional",
        marriage_yearsMarried: 0,
        marriage_annulmentWindow: 0,
      });
      return { ok: true, outcome: `Remarried ${ex.firstName}! A fresh start.`, emoji: "💒", died: false };
    },

    // ─── Vow Renewal ───────────────────────────────────────────────────────────

    /**
     * Renew vows (available after 10+ years married).
     * @param {string} spouseId
     * @returns {{ok: boolean, outcome: string, emoji: string, died: boolean}}
     */
    marriage_renewVows: (spouseId) => {
      const state = get();
      const years = state.marriage_yearsMarried || 0;
      if (years < 10) return { ok: false, outcome: "Must be married 10+ years for vow renewal.", emoji: "🚫", died: false };

      const lastRenewal = state.marriage_vowRenewalYear || 0;
      if (lastRenewal > 0 && (state.age || 0) - lastRenewal < 10) {
        return { ok: false, outcome: "Wait at least 10 years between renewals.", emoji: "🚫", died: false };
      }

      const spouse = (state.relationships || []).find((p) => p.id === spouseId);
      if (!spouse) return { ok: false, outcome: "Spouse not found.", emoji: "❌", died: false };

      set({
        marriage_vowRenewalYear: state.age || 0,
        relationships: (state.relationships || []).map((p) =>
          p.id === spouseId ? { ...p, relationshipBar: clamp((p.relationshipBar || 50) + rand(8, 15)) } : p
        ),
      });
      return { ok: true, outcome: `Renewed vows with ${spouse.firstName}! Relationship strengthened.`, emoji: "💕", died: false };
    },

    // ─── Annual Tick ───────────────────────────────────────────────────────────

    /**
     * Advance marriage state by one year. Call alongside tickRelationships.
     * @returns {{ok: boolean, outcome: string, emoji: string, died: boolean, events: string[]}}
     */
    marriage_tick: () => {
      const state = get();
      const events = [];

      const years = (state.marriage_yearsMarried || 0) + (state.marriage_type ? 1 : 0);
      const window = (state.marriage_annulmentWindow || 0) + (state.marriage_type ? 1 : 0);

      // Royal respect decay if no positive actions
      let respect = state.marriage_royalRespect || 50;
      if (state.marriage_royalTitle) {
        respect = clamp(respect - rand(1, 3));
        if (respect < 20) events.push("Royal respect dangerously low!");
      }

      // Arranged marriage random trigger (5% per year in eligible countries)
      let arrangedPending = state.marriage_arrangedPending;
      if (!state.marriage_type && !arrangedPending) {
        const country = state.country || "";
        if (ARRANGED_MARRIAGE_COUNTRIES.includes(country) && (state.age || 0) >= 18 && chance(0.05)) {
          arrangedPending = {
            id: Date.now().toString(36) + Math.random().toString(36).slice(2, 10),
            firstName: "Arranged",
            gender: state.gender === "male" ? "female" : "male",
            age: (state.age || 20) + rand(-3, 3),
            smarts: rand(30, 70),
            looks: rand(30, 70),
            religiousness: rand(40, 90),
          };
          events.push("Your parents have arranged a marriage for you!");
        }
      }

      set({
        marriage_yearsMarried: years,
        marriage_annulmentWindow: window,
        marriage_royalRespect: respect,
        marriage_arrangedPending: arrangedPending,
      });

      return { ok: true, outcome: "Marriage year advanced.", emoji: "📅", died: false, events };
    },
  };
}
