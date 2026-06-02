/**
 * @file lawsuitsExpanded.js
 * @description Expanded civil lawsuits system for Another Life — file suits (plaintiff),
 * defend against suits (defendant), hire lawyers, settle or fight in court, counter-sue.
 * 18 lawsuit types across 5 categories, 4 lawyer tiers, contingency fees, and realistic
 * settlement economics. Exports a Zustand slice factory `createLawsuitsExpandedSlice(set, get)`
 * plus named data constants: LAWSUIT_TYPES, LAWYER_TIERS, COURT_OUTCOMES.
 * Matches the doActivity() return signature: { ok, outcome, title, emoji, died }
 *
 * @module systems/lawsuitsExpanded
 */

// ─── Helpers ─────────────────────────────────────────────────────────────────

/** @param {number} val @param {number} min @param {number} max */
function clamp(val, min = 0, max = 1) {
  return Math.max(min, Math.min(max, val));
}

/** @param {number} a @param {number} b @returns {number} */
function rand(a, b) {
  return a + Math.floor(Math.random() * (b - a + 1));
}

/** @param {number} p @returns {boolean} */
function chance(p) {
  return Math.random() < p;
}

/** @param {Array} arr @returns {*} */
function pick(arr) {
  return arr[Math.floor(Math.random() * arr.length)];
}

/** @param {number} min @param {number} max @returns {number} */
function randFloat(min, max) {
  return min + Math.random() * (max - min);
}

/** Generate a simple unique id */
function uid() {
  return Date.now().toString(36) + Math.random().toString(36).slice(2, 8);
}

// ─── Data Tables ─────────────────────────────────────────────────────────────

/**
 * @typedef {Object} LawsuitType
 * @property {string} id
 * @property {string} name
 * @property {string} category
 * @property {string} role - "plaintiff" | "defendant" | "either"
 * @property {number[]} damagesRange - [min, max]
 * @property {number} baseStrength - 0.0–1.0
 * @property {number} statuteYears - years before claim expires
 * @property {boolean} contingencyEligible
 */

/** @type {LawsuitType[]} */
export const LAWSUIT_TYPES = [
  // Personal Injury & Tort
  { id: "assault", name: "Assault & Battery", category: "personalInjury", role: "plaintiff", damagesRange: [5000, 250000], baseStrength: 0.65, statuteYears: 2, contingencyEligible: true },
  { id: "personalInjury", name: "Personal Injury", category: "personalInjury", role: "plaintiff", damagesRange: [10000, 500000], baseStrength: 0.55, statuteYears: 3, contingencyEligible: true },
  { id: "slipAndFall", name: "Slip-and-Fall / Premises Liability", category: "personalInjury", role: "plaintiff", damagesRange: [5000, 200000], baseStrength: 0.50, statuteYears: 2, contingencyEligible: true },
  { id: "medicalMalpractice", name: "Medical Malpractice", category: "personalInjury", role: "plaintiff", damagesRange: [50000, 2000000], baseStrength: 0.60, statuteYears: 3, contingencyEligible: true },
  { id: "wrongfulDeath", name: "Wrongful Death", category: "personalInjury", role: "plaintiff", damagesRange: [100000, 5000000], baseStrength: 0.55, statuteYears: 3, contingencyEligible: true },
  { id: "defamation", name: "Defamation (Libel/Slander)", category: "personalInjury", role: "either", damagesRange: [10000, 1000000], baseStrength: 0.45, statuteYears: 2, contingencyEligible: false },
  // Employment
  { id: "wrongfulTermination", name: "Wrongful Termination", category: "employment", role: "plaintiff", damagesRange: [20000, 500000], baseStrength: 0.70, statuteYears: 3, contingencyEligible: false },
  { id: "workplaceDiscrimination", name: "Workplace Discrimination", category: "employment", role: "plaintiff", damagesRange: [15000, 400000], baseStrength: 0.50, statuteYears: 3, contingencyEligible: false },
  { id: "sexualHarassment", name: "Sexual Harassment", category: "employment", role: "plaintiff", damagesRange: [25000, 750000], baseStrength: 0.55, statuteYears: 3, contingencyEligible: false },
  // Family & Domestic
  { id: "divorceInfidelity", name: "Divorce / Infidelity", category: "family", role: "either", damagesRange: [10000, 2000000], baseStrength: 0.35, statuteYears: 4, contingencyEligible: false },
  { id: "childCustody", name: "Child Custody", category: "family", role: "either", damagesRange: [5000, 100000], baseStrength: 0.50, statuteYears: 4, contingencyEligible: false },
  // Contract & Business
  { id: "breachOfContract", name: "Breach of Contract", category: "business", role: "either", damagesRange: [10000, 1000000], baseStrength: 0.50, statuteYears: 4, contingencyEligible: false },
  { id: "copyrightInfringement", name: "Copyright Infringement", category: "business", role: "either", damagesRange: [25000, 2000000], baseStrength: 0.45, statuteYears: 3, contingencyEligible: false },
  { id: "patentInfringement", name: "Patent Infringement", category: "business", role: "either", damagesRange: [50000, 5000000], baseStrength: 0.40, statuteYears: 4, contingencyEligible: false },
  { id: "trademarkInfringement", name: "Trademark Infringement", category: "business", role: "either", damagesRange: [20000, 1000000], baseStrength: 0.45, statuteYears: 4, contingencyEligible: false },
  // Class Action & Special
  { id: "classActionPlaintiff", name: "Class Action (Plaintiff)", category: "classAction", role: "plaintiff", damagesRange: [500, 50000], baseStrength: 0.70, statuteYears: 4, contingencyEligible: false },
  { id: "classActionDefendant", name: "Class Action (Defendant)", category: "classAction", role: "defendant", damagesRange: [100000, 10000000], baseStrength: 0.40, statuteYears: 4, contingencyEligible: false },
  { id: "robberyTheft", name: "Robbery / Theft", category: "classAction", role: "plaintiff", damagesRange: [1000, 100000], baseStrength: 0.50, statuteYears: 2, contingencyEligible: true },
];

/**
 * @typedef {Object} LawyerTier
 * @property {number} tier
 * @property {string} label
 * @property {number[]} costRange - [min, max] retainer
 * @property {number[]} bonusRange - [min, max] win-rate modifier (0–1)
 * @property {boolean} offersContingency
 * @property {number[]} contingencyRate - [min, max] percentage taken from winnings
 */

/** @type {LawyerTier[]} */
export const LAWYER_TIERS = [
  { tier: 1, label: "Budget Attorney", costRange: [500, 2000], bonusRange: [0.05, 0.10], offersContingency: false, contingencyRate: [0, 0] },
  { tier: 2, label: "Standard Attorney", costRange: [2000, 10000], bonusRange: [0.20, 0.30], offersContingency: true, contingencyRate: [0.33, 0.36] },
  { tier: 3, label: "Premium Law Firm", costRange: [10000, 50000], bonusRange: [0.40, 0.55], offersContingency: true, contingencyRate: [0.36, 0.40] },
  { tier: 4, label: "Elite / Celebrity Attorney", costRange: [50000, 200000], bonusRange: [0.60, 0.75], offersContingency: false, contingencyRate: [0, 0] },
];

/**
 * @typedef {Object} CourtOutcome
 * @property {string} id
 * @property {string} name
 * @property {string} emoji
 */

/** @type {CourtOutcome[]} */
export const COURT_OUTCOMES = [
  { id: "plaintiff_win", name: "Plaintiff Wins", emoji: "🏆" },
  { id: "defendant_win", name: "Defendant Wins", emoji: "🛡️" },
  { id: "settled", name: "Settled Out of Court", emoji: "🤝" },
  { id: "dismissed", name: "Case Dismissed", emoji: "🗑️" },
  { id: "expired", name: "Statute Expired", emoji: "⏰" },
  { id: "counter_sued", name: "Counter-Sued", emoji: "🔄" },
  { id: "mistrial", name: "Mistrial", emoji: "❓" },
];

/** Damage tier multipliers and labels */
const DAMAGE_TIERS = [
  { id: "conservative", label: "Conservative", multiplier: 0.2, penalty: 0.05 },
  { id: "moderate", label: "Moderate", multiplier: 0.4, penalty: 0.10 },
  { id: "aggressive", label: "Aggressive", multiplier: 0.65, penalty: 0.18 },
  { id: "maximum", label: "Maximum", multiplier: 0.85, penalty: 0.25 },
  { id: "outrageous", label: "Outrageous", multiplier: 1.0, penalty: 0.30 },
];


// ─── Slice Factory ───────────────────────────────────────────────────────────

/**
 * Creates the expanded lawsuits Zustand slice.
 * @param {Function} set - Zustand set
 * @param {Function} get - Zustand get
 * @returns {Object} Slice state + actions
 */
export function createLawsuitsExpandedSlice(set, get) {
  // ─── Internal helpers ────────────────────────────────────────────────────

  function getState() {
    return get();
  }

  /**
   * Calculate win probability for a case.
   * @param {number} baseStrength - 0–1
   * @param {number} lawyerBonus - 0–1
   * @param {number} amountPenalty - 0–0.3
   * @returns {number} clamped 0.05–0.95
   */
  function calcWinProbability(baseStrength, lawyerBonus, amountPenalty) {
    return clamp(baseStrength + lawyerBonus - amountPenalty, 0.05, 0.95);
  }

  /**
   * Get the retainer cost for a lawyer tier.
   * @param {number} tier - 1–4
   * @returns {number}
   */
  function getLawyerCost(tier) {
    const t = LAWYER_TIERS.find((l) => l.tier === tier);
    if (!t) return 5000;
    return rand(t.costRange[0], t.costRange[1]);
  }

  /**
   * Get the win-rate bonus for a lawyer tier.
   * @param {number} tier - 1–4
   * @returns {number}
   */
  function getLawyerBonus(tier) {
    const t = LAWYER_TIERS.find((l) => l.tier === tier);
    if (!t) return 0.1;
    return randFloat(t.bonusRange[0], t.bonusRange[1]);
  }

  /**
   * Calculate settlement offer as 40–70% of claimed damages.
   * @param {number} claimedDamages
   * @returns {number}
   */
  function calcSettlementOffer(claimedDamages) {
    return Math.round(claimedDamages * randFloat(0.40, 0.70));
  }

  /**
   * Get damages amount for a given type and tier selection.
   * @param {LawsuitType} lawType
   * @param {string} damageTierId
   * @returns {number}
   */
  function calcDamagesAmount(lawType, damageTierId) {
    const tier = DAMAGE_TIERS.find((d) => d.id === damageTierId) || DAMAGE_TIERS[1];
    const [min, max] = lawType.damagesRange;
    const base = min + (max - min) * tier.multiplier;
    return Math.round(base + rand(0, Math.round(base * 0.1)));
  }

  /**
   * Check if player has lawyer career bonus.
   * @param {Object} state
   * @returns {number} 0 or 0.10
   */
  function careerBonus(state) {
    const job = state.job || state.career || "";
    if (typeof job === "string" && job.toLowerCase().includes("lawyer")) return 0.10;
    if (typeof job === "object" && job?.title?.toLowerCase().includes("lawyer")) return 0.10;
    return 0;
  }

  /**
   * Check if player is a judge (cannot file suits).
   * @param {Object} state
   * @returns {boolean}
   */
  function isJudge(state) {
    const job = state.job || state.career || "";
    if (typeof job === "string") return job.toLowerCase().includes("judge");
    if (typeof job === "object") return (job?.title || "").toLowerCase().includes("judge");
    return false;
  }


  // ─── Returned slice ──────────────────────────────────────────────────────

  return {
    // ─── Lawsuits State ──────────────────────────────────────────────────
    lawsuits: [],          // all lawsuit records (active + resolved)
    pendingSuitsAgainst: [], // suits filed against the player (defendant)

    // ─── fileLawsuit (Plaintiff Flow) ────────────────────────────────────
    /**
     * File a lawsuit as plaintiff.
     * @param {Object} params
     * @param {string} params.typeId - LAWSUIT_TYPES id
     * @param {string} params.targetName - defendant name
     * @param {number} params.lawyerTier - 1–4
     * @param {string} params.damageTier - DAMAGE_TIERS id
     * @param {boolean} [params.contingency=false] - use contingency fee
     * @returns {{ ok: boolean, outcome?: string, title?: string, emoji?: string, died?: boolean, reason?: string }}
     */
    fileLawsuit: ({ typeId, targetName, lawyerTier, damageTier, contingency = false }) => {
      const state = getState();
      if (!state.isAlive) return { ok: false, reason: "You are dead." };
      if (state.isInPrison) return { ok: false, reason: "Cannot file lawsuits from prison." };
      if ((state.age || 0) < 18) return { ok: false, reason: "Must be 18+ to file a lawsuit." };
      if (isJudge(state)) return { ok: false, reason: "Judges cannot file lawsuits while serving." };

      const lawType = LAWSUIT_TYPES.find((t) => t.id === typeId);
      if (!lawType) return { ok: false, reason: "Unknown lawsuit type." };
      if (lawType.role === "defendant") return { ok: false, reason: "This type can only be defended against." };

      const tier = LAWYER_TIERS.find((l) => l.tier === lawyerTier);
      if (!tier) return { ok: false, reason: "Invalid lawyer tier." };

      // Contingency validation
      if (contingency) {
        if (!lawType.contingencyEligible) return { ok: false, reason: "Contingency not available for this case type." };
        if (!tier.offersContingency) return { ok: false, reason: `${tier.label} does not offer contingency.` };
        // Weak case check — contingency lawyers refuse weak cases
        if (lawType.baseStrength < 0.4 && chance(0.5)) {
          return { ok: false, reason: "Contingency lawyer refused — case too weak." };
        }
      }

      // Calculate costs
      const retainerCost = contingency ? 0 : getLawyerCost(lawyerTier);
      if ((state.money || 0) < retainerCost) {
        return { ok: false, reason: `Need $${retainerCost.toLocaleString()} for ${tier.label} retainer.` };
      }

      // Calculate damages and win probability
      const damagesRequested = calcDamagesAmount(lawType, damageTier);
      const damageTierObj = DAMAGE_TIERS.find((d) => d.id === damageTier) || DAMAGE_TIERS[1];
      const lawyerBonus = getLawyerBonus(lawyerTier);
      const amountPenalty = damageTierObj.penalty;
      const careerMod = careerBonus(state);
      const winProb = calcWinProbability(lawType.baseStrength + careerMod, lawyerBonus, amountPenalty);

      // Resolve case
      const won = chance(winProb);
      const contingencyRate = contingency ? randFloat(tier.contingencyRate[0], tier.contingencyRate[1]) : 0;

      const lawsuit = {
        id: uid(),
        typeId,
        typeName: lawType.name,
        targetName,
        playerRole: "plaintiff",
        lawyerTier,
        lawyerLabel: tier.label,
        feeArrangement: contingency ? "contingency" : "retainer",
        retainerPaid: retainerCost,
        damagesRequested,
        damageTier,
        filedAge: state.age,
        status: won ? "won" : "lost",
        outcomeAmount: 0,
        winProbability: Math.round(winProb * 100),
      };

      if (won) {
        const rawPayout = damagesRequested;
        const contingencyFee = contingency ? Math.round(rawPayout * contingencyRate) : 0;
        const netPayout = rawPayout - contingencyFee;
        lawsuit.outcomeAmount = netPayout;

        const newMoney = (state.money || 0) - retainerCost + netPayout;
        const happinessBoost = rand(5, 15);
        const fameBoost = (state.fame || 0) > 50 ? rand(2, 8) : rand(0, 3);

        set({
          money: newMoney,
          lawsuits: [...(state.lawsuits || []), lawsuit],
          stats: { ...(state.stats || {}), happiness: clamp(((state.stats?.happiness || 50) + happinessBoost) / 100, 0, 1) * 100 },
          fame: Math.min(100, (state.fame || 0) + fameBoost),
        });

        const feeNote = contingency ? ` (lawyer took $${contingencyFee.toLocaleString()} contingency fee)` : "";
        return { ok: true, outcome: `Won the ${lawType.name} case against ${targetName}! Awarded $${netPayout.toLocaleString()}${feeNote}.`, title: "Case Won", emoji: "🏆", died: false };
      }

      // Lost
      set({
        money: (state.money || 0) - retainerCost,
        lawsuits: [...(state.lawsuits || []), lawsuit],
        stats: { ...(state.stats || {}), happiness: Math.max(0, (state.stats?.happiness || 50) - rand(5, 10)) },
      });

      const costNote = contingency ? "No fees owed (contingency)." : `Lost $${retainerCost.toLocaleString()} in legal fees.`;
      return { ok: true, outcome: `Lost the ${lawType.name} case against ${targetName}. ${costNote}`, title: "Case Lost", emoji: "😞", died: false };
    },


    // ─── receiveLawsuit (Defendant Flow — incoming suit) ─────────────────
    /**
     * An NPC files a lawsuit against the player. Called by event system.
     * @param {Object} params
     * @param {string} params.typeId - LAWSUIT_TYPES id
     * @param {string} params.plaintiffName - who is suing
     * @param {number} params.claimedDamages - amount they want
     * @returns {{ ok: boolean, outcome?: string, title?: string, emoji?: string, died?: boolean }}
     */
    receiveLawsuit: ({ typeId, plaintiffName, claimedDamages }) => {
      const state = getState();
      if (!state.isAlive) return { ok: false, reason: "You are dead." };

      const lawType = LAWSUIT_TYPES.find((t) => t.id === typeId);
      if (!lawType) return { ok: false, reason: "Unknown lawsuit type." };

      const suit = {
        id: uid(),
        typeId,
        typeName: lawType.name,
        plaintiffName,
        playerRole: "defendant",
        claimedDamages,
        settlementOffer: calcSettlementOffer(claimedDamages),
        filedAge: state.age,
        status: "pending",
      };

      set({ pendingSuitsAgainst: [...(state.pendingSuitsAgainst || []), suit] });

      return { ok: true, outcome: `${plaintiffName} is suing you for ${lawType.name}! They want $${claimedDamages.toLocaleString()}.`, title: "You're Being Sued!", emoji: "📋", died: false };
    },

    // ─── settleLawsuit (Defendant settles) ───────────────────────────────
    /**
     * Settle a pending suit against the player.
     * @param {string} suitId - id of the pending suit
     * @returns {{ ok: boolean, outcome?: string, title?: string, emoji?: string, died?: boolean, reason?: string }}
     */
    settleLawsuit: (suitId) => {
      const state = getState();
      const pending = state.pendingSuitsAgainst || [];
      const suit = pending.find((s) => s.id === suitId);
      if (!suit) return { ok: false, reason: "No such pending lawsuit." };
      if (suit.status !== "pending") return { ok: false, reason: "Suit already resolved." };

      const cost = suit.settlementOffer;
      if ((state.money || 0) < cost) return { ok: false, reason: `Need $${cost.toLocaleString()} to settle.` };

      const resolved = { ...suit, status: "settled", outcomeAmount: cost };
      const remaining = pending.filter((s) => s.id !== suitId);

      set({
        money: (state.money || 0) - cost,
        pendingSuitsAgainst: remaining,
        lawsuits: [...(state.lawsuits || []), resolved],
      });

      return { ok: true, outcome: `Settled with ${suit.plaintiffName} for $${cost.toLocaleString()}. Case closed.`, title: "Lawsuit Settled", emoji: "🤝", died: false };
    },


    // ─── fightLawsuit (Defendant fights in court) ────────────────────────
    /**
     * Fight a pending suit in court as defendant.
     * @param {string} suitId - id of the pending suit
     * @param {number} lawyerTier - 1–4
     * @returns {{ ok: boolean, outcome?: string, title?: string, emoji?: string, died?: boolean, reason?: string }}
     */
    fightLawsuit: (suitId, lawyerTier) => {
      const state = getState();
      const pending = state.pendingSuitsAgainst || [];
      const suit = pending.find((s) => s.id === suitId);
      if (!suit) return { ok: false, reason: "No such pending lawsuit." };
      if (suit.status !== "pending") return { ok: false, reason: "Suit already resolved." };

      const tier = LAWYER_TIERS.find((l) => l.tier === lawyerTier);
      if (!tier) return { ok: false, reason: "Invalid lawyer tier." };

      const retainerCost = getLawyerCost(lawyerTier);
      if ((state.money || 0) < retainerCost) {
        return { ok: false, reason: `Need $${retainerCost.toLocaleString()} for ${tier.label}.` };
      }

      const lawType = LAWSUIT_TYPES.find((t) => t.id === suit.typeId);
      const plaintiffStrength = lawType ? lawType.baseStrength : 0.5;
      const defenseBonus = getLawyerBonus(lawyerTier);
      const careerMod = careerBonus(state);

      // Defendant wins if plaintiff's case fails
      const plaintiffWinProb = clamp(plaintiffStrength - defenseBonus - careerMod, 0.05, 0.95);
      const plaintiffWon = chance(plaintiffWinProb);

      const remaining = pending.filter((s) => s.id !== suitId);

      if (!plaintiffWon) {
        // Defendant wins
        const resolved = { ...suit, status: "won", lawyerTier, retainerPaid: retainerCost, outcomeAmount: 0 };
        set({
          money: (state.money || 0) - retainerCost,
          pendingSuitsAgainst: remaining,
          lawsuits: [...(state.lawsuits || []), resolved],
          stats: { ...(state.stats || {}), happiness: Math.min(100, (state.stats?.happiness || 50) + rand(3, 8)) },
        });
        return { ok: true, outcome: `Won against ${suit.plaintiffName}! Paid $${retainerCost.toLocaleString()} in legal fees only.`, title: "Defense Successful", emoji: "🛡️", died: false };
      }

      // Defendant loses — pay full damages + opponent fees
      const opponentFees = rand(2000, 20000);
      const totalLoss = suit.claimedDamages + opponentFees;
      const resolved = { ...suit, status: "lost", lawyerTier, retainerPaid: retainerCost, outcomeAmount: totalLoss };

      set({
        money: (state.money || 0) - retainerCost - totalLoss,
        pendingSuitsAgainst: remaining,
        lawsuits: [...(state.lawsuits || []), resolved],
        stats: { ...(state.stats || {}), happiness: Math.max(0, (state.stats?.happiness || 50) - rand(8, 15)) },
      });

      return { ok: true, outcome: `Lost to ${suit.plaintiffName}. Owe $${totalLoss.toLocaleString()} (damages + their fees) plus $${retainerCost.toLocaleString()} own fees.`, title: "Defense Failed", emoji: "💸", died: false };
    },

    // ─── counterSue (Defendant flips to plaintiff) ───────────────────────
    /**
     * Counter-sue the plaintiff of a pending suit.
     * @param {string} suitId - id of the pending suit
     * @param {number} lawyerTier - 1–4
     * @param {string} damageTier - DAMAGE_TIERS id
     * @returns {{ ok: boolean, outcome?: string, title?: string, emoji?: string, died?: boolean, reason?: string }}
     */
    counterSue: (suitId, lawyerTier, damageTier) => {
      const state = getState();
      const pending = state.pendingSuitsAgainst || [];
      const suit = pending.find((s) => s.id === suitId);
      if (!suit) return { ok: false, reason: "No such pending lawsuit." };
      if (suit.status !== "pending") return { ok: false, reason: "Suit already resolved." };

      const lawType = LAWSUIT_TYPES.find((t) => t.id === suit.typeId);
      if (!lawType || lawType.role === "plaintiff") {
        return { ok: false, reason: "Cannot counter-sue for this case type." };
      }

      // Dismiss original suit, file counter-suit as plaintiff
      const remaining = pending.filter((s) => s.id !== suitId);
      const dismissed = { ...suit, status: "counter_sued", outcomeAmount: 0 };

      set({
        pendingSuitsAgainst: remaining,
        lawsuits: [...(state.lawsuits || []), dismissed],
      });

      // File the counter-suit using fileLawsuit
      const result = get().fileLawsuit({
        typeId: suit.typeId,
        targetName: suit.plaintiffName,
        lawyerTier,
        damageTier,
        contingency: false,
      });

      if (result.ok) {
        return { ok: true, outcome: `Counter-sued ${suit.plaintiffName}! ${result.outcome}`, title: "Counter-Suit", emoji: "🔄", died: false };
      }
      return result;
    },

    // ─── generateRandomSuit (Event system hook) ──────────────────────────
    /**
     * Generate a random lawsuit against the player based on their life state.
     * Called by the annual tick / event system.
     * @returns {{ ok: boolean, outcome?: string, title?: string, emoji?: string, died?: boolean } | null}
     */
    generateRandomSuit: () => {
      const state = getState();
      if (!state.isAlive || (state.age || 0) < 18 || state.isInPrison) return null;

      // Base chance: 3% per year, +5% if famous, +5% if business owner
      let suitChance = 0.03;
      if ((state.fame || 0) > 50) suitChance += 0.05;
      const job = state.job || state.career || "";
      const isBizOwner = (typeof job === "string" && job.toLowerCase().includes("owner")) ||
        (typeof job === "object" && (job?.title || "").toLowerCase().includes("owner"));
      if (isBizOwner) suitChance += 0.05;

      if (!chance(suitChance)) return null;

      // Pick a type that can target the player
      const eligible = LAWSUIT_TYPES.filter((t) => t.role === "either" || t.role === "defendant");
      const chosen = pick(eligible);
      const [min, max] = chosen.damagesRange;
      const claimedDamages = rand(min, max);

      const names = ["Alex Rivera", "Jordan Chen", "Taylor Brooks", "Morgan Hayes", "Casey Williams", "Jamie Foster", "Quinn Parker", "Riley Thompson"];
      const plaintiffName = pick(names);

      return get().receiveLawsuit({ typeId: chosen.id, plaintiffName, claimedDamages });
    },

    // ─── getLawsuitHistory ───────────────────────────────────────────────
    /**
     * Get all resolved lawsuits.
     * @returns {Array}
     */
    getLawsuitHistory: () => {
      return getState().lawsuits || [];
    },

    // ─── getPendingSuits ─────────────────────────────────────────────────
    /**
     * Get all pending suits against the player.
     * @returns {Array}
     */
    getPendingSuits: () => {
      return (getState().pendingSuitsAgainst || []).filter((s) => s.status === "pending");
    },

    // ─── expireOldSuits ──────────────────────────────────────────────────
    /**
     * Expire suits that have passed their statute of limitations. Called on annual tick.
     */
    expireOldSuits: () => {
      const state = getState();
      const age = state.age || 0;
      const pending = state.pendingSuitsAgainst || [];
      const expired = [];
      const remaining = [];

      for (const suit of pending) {
        const lawType = LAWSUIT_TYPES.find((t) => t.id === suit.typeId);
        const statute = lawType ? lawType.statuteYears : 3;
        if (age - suit.filedAge >= statute) {
          expired.push({ ...suit, status: "expired", outcomeAmount: 0 });
        } else {
          remaining.push(suit);
        }
      }

      if (expired.length > 0) {
        set({
          pendingSuitsAgainst: remaining,
          lawsuits: [...(state.lawsuits || []), ...expired],
        });
      }
    },
  };
}
