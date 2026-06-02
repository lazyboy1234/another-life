/**
 * @file crime.js
 * @description Crime & Prison system for Another Life — commit crimes, face court,
 * serve prison sentences, escape, join gangs, file lawsuits, and manage karma/notoriety.
 * Exports a Zustand slice factory `createCrimeSlice(set, get)` plus named data constants:
 * CRIMES, PRISON_EVENTS, ESCAPE_METHODS, GANGS, COURT_OUTCOMES.
 * Matches the doActivity() return signature: { ok, outcome, title, emoji, died }
 *
 * @module systems/crime
 */

// ─── Helpers ─────────────────────────────────────────────────────────────────

function clamp(val, min = 0, max = 100) {
  return Math.max(min, Math.min(max, val));
}

function clampKarma(val) {
  return Math.max(-100, Math.min(100, val));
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

function roll(threshold) {
  return Math.random() * 100 < threshold;
}

// ─── Data Tables ─────────────────────────────────────────────────────────────

export const CRIMES = [
  { id: "pickpocket", name: "Pickpocket", minAge: 8, baseSuccessRate: 65, lootRange: [20, 500], sentenceRange: [0.5, 1], smartsFactor: 0.15, karmaImpact: -5, notorietyGain: 2, requiresWeapon: false },
  { id: "mug", name: "Mugging", minAge: 14, baseSuccessRate: 55, lootRange: [100, 2000], sentenceRange: [1, 5], smartsFactor: 0.10, karmaImpact: -10, notorietyGain: 4, requiresWeapon: false },
  { id: "burglary", name: "Burglary", minAge: 10, baseSuccessRate: 50, lootRange: [500, 5000], sentenceRange: [1, 5], smartsFactor: 0.18, karmaImpact: -8, notorietyGain: 3, requiresWeapon: false },
  { id: "grandTheftAuto", name: "Grand Theft Auto", minAge: 14, baseSuccessRate: 40, lootRange: [5000, 50000], sentenceRange: [2, 8], smartsFactor: 0.15, karmaImpact: -10, notorietyGain: 5, requiresWeapon: false },
  { id: "bankRobbery", name: "Bank Robbery", minAge: 18, baseSuccessRate: 20, lootRange: [20000, 500000], sentenceRange: [5, 25], smartsFactor: 0.22, karmaImpact: -20, notorietyGain: 10, requiresWeapon: true },
  { id: "armedRobbery", name: "Armed Robbery", minAge: 18, baseSuccessRate: 35, lootRange: [2000, 30000], sentenceRange: [3, 15], smartsFactor: 0.12, karmaImpact: -18, notorietyGain: 8, requiresWeapon: true },
  { id: "murder", name: "Murder", minAge: 14, baseSuccessRate: 30, lootRange: [0, 0], sentenceRange: [15, 99], smartsFactor: 0.20, karmaImpact: -25, notorietyGain: 15, requiresWeapon: false },
  { id: "hitJob", name: "Hit Job", minAge: 18, baseSuccessRate: 25, lootRange: [10000, 100000], sentenceRange: [20, 99], smartsFactor: 0.25, karmaImpact: -30, notorietyGain: 12, requiresWeapon: true },
  { id: "arson", name: "Arson", minAge: 14, baseSuccessRate: 45, lootRange: [0, 0], sentenceRange: [3, 10], smartsFactor: 0.12, karmaImpact: -15, notorietyGain: 6, requiresWeapon: false },
  { id: "fraud", name: "Fraud", minAge: 18, baseSuccessRate: 55, lootRange: [5000, 100000], sentenceRange: [2, 10], smartsFactor: 0.30, karmaImpact: -12, notorietyGain: 4, requiresWeapon: false },
  { id: "scam", name: "Scam", minAge: 16, baseSuccessRate: 60, lootRange: [1000, 20000], sentenceRange: [1, 5], smartsFactor: 0.25, karmaImpact: -10, notorietyGain: 3, requiresWeapon: false },
  { id: "drugDeal", name: "Drug Deal", minAge: 16, baseSuccessRate: 50, lootRange: [1000, 30000], sentenceRange: [2, 15], smartsFactor: 0.15, karmaImpact: -12, notorietyGain: 5, requiresWeapon: false },
  { id: "smuggling", name: "Smuggling", minAge: 18, baseSuccessRate: 40, lootRange: [5000, 80000], sentenceRange: [3, 12], smartsFactor: 0.20, karmaImpact: -14, notorietyGain: 6, requiresWeapon: false },
  { id: "kidnap", name: "Kidnapping", minAge: 18, baseSuccessRate: 25, lootRange: [10000, 200000], sentenceRange: [8, 25], smartsFactor: 0.18, karmaImpact: -22, notorietyGain: 12, requiresWeapon: false },
  { id: "shoplifting", name: "Shoplifting", minAge: 8, baseSuccessRate: 75, lootRange: [10, 200], sentenceRange: [0.5, 1], smartsFactor: 0.10, karmaImpact: -3, notorietyGain: 1, requiresWeapon: false },
  { id: "extortion", name: "Extortion", minAge: 18, baseSuccessRate: 45, lootRange: [2000, 50000], sentenceRange: [3, 10], smartsFactor: 0.20, karmaImpact: -15, notorietyGain: 7, requiresWeapon: false },
];

export const PRISON_EVENTS = [
  { id: "fight", name: "Inmate Fight", emoji: "👊" },
  { id: "riot", name: "Prison Riot", emoji: "🔥" },
  { id: "parole_hearing", name: "Parole Hearing", emoji: "⚖️" },
  { id: "work_detail", name: "Work Detail", emoji: "🔨" },
  { id: "visit", name: "Visitor", emoji: "👥" },
  { id: "gang_recruit", name: "Gang Recruitment", emoji: "🤝" },
  { id: "guard_interaction", name: "Guard Interaction", emoji: "👮" },
  { id: "infirmary", name: "Infirmary", emoji: "🏥" },
  { id: "escape_opportunity", name: "Escape Opportunity", emoji: "🏃" },
  { id: "contraband", name: "Contraband Offer", emoji: "📦" },
];

export const ESCAPE_METHODS = [
  { id: "tunnel", name: "Dig a Tunnel", baseSuccess: 25, failPenalty: 2, smartsBonus: 0.25 },
  { id: "fight", name: "Fight Your Way Out", baseSuccess: 15, failPenalty: 2, smartsBonus: 0.05 },
  { id: "sneak", name: "Sneak Out", baseSuccess: 20, failPenalty: 2, smartsBonus: 0.20 },
  { id: "riot", name: "Start a Riot", baseSuccess: 18, failPenalty: 1, smartsBonus: 0.10 },
  { id: "bribe-guard", name: "Bribe a Guard", baseSuccess: 35, failPenalty: 1, smartsBonus: 0.10 },
];

export const GANGS = [
  { id: "iron_brotherhood", name: "Iron Brotherhood", protection: 0.7, violenceRisk: 0.3, income: [50, 200] },
  { id: "los_diablos", name: "Los Diablos", protection: 0.8, violenceRisk: 0.5, income: [80, 300] },
  { id: "ghost_syndicate", name: "Ghost Syndicate", protection: 0.6, violenceRisk: 0.2, income: [100, 400] },
  { id: "blood_wolves", name: "Blood Wolves", protection: 0.75, violenceRisk: 0.4, income: [60, 250] },
  { id: "the_family", name: "The Family", protection: 0.85, violenceRisk: 0.35, income: [120, 500] },
];

export const COURT_OUTCOMES = [
  { id: "acquitted", name: "Acquitted", emoji: "✅" },
  { id: "guilty", name: "Found Guilty", emoji: "⚖️" },
  { id: "reduced", name: "Reduced Sentence", emoji: "📉" },
  { id: "dismissed", name: "Case Dismissed", emoji: "🗑️" },
  { id: "mistrial", name: "Mistrial", emoji: "❓" },
  { id: "death_penalty", name: "Death Penalty", emoji: "💀" },
  { id: "life_sentence", name: "Life Sentence", emoji: "🔒" },
];

// ─── Slice Factory ───────────────────────────────────────────────────────────

export function createCrimeSlice(set, get) {
  // ─── Internal helpers ────────────────────────────────────────────────────

  function getState() {
    return get();
  }

  function countPriorConvictions(record, crimeId) {
    return record.filter((r) => r.crime === crimeId).length;
  }

  function isViolentCrime(crimeId) {
    return ["mug", "armedRobbery", "murder", "hitJob", "kidnap", "bankRobbery"].includes(crimeId);
  }

  function cappedRecord(record) {
    return record.length > 50 ? record.slice(-50) : record;
  }

  function calculateSuccessChance(crime, smarts, age, notoriety, wantedLevel, syndicateRank) {
    let successChance = crime.baseSuccessRate
      + (smarts / 100) * (crime.smartsFactor * 100)
      - (age > 60 ? (age - 60) : 0)
      + (notoriety > 50 ? -10 : 0)
      - (wantedLevel * 5)
      + (syndicateRank !== null ? 10 : 0);
    return Math.max(5, Math.min(95, successChance));
  }

  function calculateArrestChance(smarts, wantedLevel, notoriety) {
    let arrestChance = 60
      + wantedLevel * 10
      - (smarts / 100) * 15
      + (notoriety > 70 ? 15 : 0);
    return Math.max(10, Math.min(95, arrestChance));
  }

  function calculateSentence(crime, record, age) {
    const [minYrs, maxYrs] = crime.sentenceRange;
    let sentence = minYrs + Math.random() * (maxYrs - minYrs);
    const priors = countPriorConvictions(record, crime.id);
    if (priors === 1) sentence *= 1.5;
    if (priors >= 2) sentence *= 2.0;
    if (age < 18) {
      sentence = Math.min(sentence, 3);
    }
    sentence = Math.min(sentence, 99);
    return Math.round(sentence * 10) / 10;
  }

  function calculateCourtWinChance(smarts, lawyerQuality, bribeAmount, record) {
    let winChance = 30
      + (smarts / 100) * 20
      + (lawyerQuality || 0) * 20
      + Math.min(20, (bribeAmount || 0) / 5000);
    const totalConvictions = record.length;
    winChance -= totalConvictions * 5;
    return Math.max(5, Math.min(90, winChance));
  }

  // ─── Returned slice actions ──────────────────────────────────────────────

  return {
    // ─── Crime State ─────────────────────────────────────────────────────
    criminalRecord: [],
    isInPrison: false,
    prisonSentence: 0,
    yearsServed: 0,
    karma: 0,
    notoriety: 0,
    wantedLevel: 0,
    syndicateRank: null,
    activeLawsuits: [],
    prisonGang: null,
    onParole: false,
    paroleYearsLeft: 0,
    isEscapedConvict: false,
    escapedSentenceRemaining: 0,
    lawyerQuality: 0,
    bribeAmount: 0,
    pendingCourt: null,
    deathRowYears: 0,
    isOnDeathRow: false,

    // ─── commitCrime ─────────────────────────────────────────────────────
    commitCrime: (crimeId) => {
      const state = getState();
      if (!state.isAlive) return { ok: false, reason: "You are dead." };
      if (state.isInPrison) return { ok: false, reason: "You are in prison." };

      const crime = CRIMES.find((c) => c.id === crimeId);
      if (!crime) return { ok: false, reason: "Unknown crime." };
      if (state.age < crime.minAge) return { ok: false, reason: `Must be at least ${crime.minAge} years old.` };

      if (state.onParole) {
        set({
          onParole: false,
          paroleYearsLeft: 0,
          isInPrison: true,
          prisonSentence: state.escapedSentenceRemaining || 3,
          yearsServed: 0,
        });
        return { ok: true, outcome: "Parole violated! Sent back to prison immediately.", title: "Parole Violation", emoji: "🚨", died: false };
      }

      const smarts = state.stats?.smarts || 50;
      const successChance = calculateSuccessChance(crime, smarts, state.age, state.notoriety, state.wantedLevel, state.syndicateRank);
      const succeeded = roll(successChance);

      if (succeeded) {
        const [minLoot, maxLoot] = crime.lootRange;
        const loot = rand(minLoot, maxLoot);
        const newKarma = clampKarma((state.karma || 0) + crime.karmaImpact);
        const newNotoriety = clamp((state.notoriety || 0) + rand(1, crime.notorietyGain));
        const newMoney = (state.money || 0) + loot;

        set({
          money: newMoney,
          karma: newKarma,
          notoriety: newNotoriety,
        });

        return { ok: true, outcome: `Success! You got away with $${loot.toLocaleString()}.`, title: crime.name, emoji: "💰", died: false };
      }

      const arrestChance = calculateArrestChance(smarts, state.wantedLevel, state.notoriety);
      const arrested = roll(arrestChance);

      if (!arrested) {
        const newKarma = clampKarma((state.karma || 0) + Math.floor(crime.karmaImpact / 2));
        set({ karma: newKarma });
        return { ok: true, outcome: "Failed but escaped. Close call.", title: crime.name, emoji: "😰", died: false };
      }

      const sentence = calculateSentence(crime, state.criminalRecord || [], state.age);
      set({
        pendingCourt: { crime: crime.id, sentence, isJuvenile: state.age < 18 },
        wantedLevel: Math.min(5, (state.wantedLevel || 0) + 1),
        karma: clampKarma((state.karma || 0) + crime.karmaImpact),
        notoriety: clamp((state.notoriety || 0) + crime.notorietyGain),
      });

      return { ok: true, outcome: `Caught by police! Facing ${sentence} year(s) for ${crime.name}.`, title: "Arrested", emoji: "🚔", died: false };
    },

    // ─── runFromPolice ───────────────────────────────────────────────────
    runFromPolice: () => {
      const state = getState();
      if (!state.pendingCourt) return { ok: false, reason: "Not under arrest." };

      const smarts = state.stats?.smarts || 50;
      const health = state.stats?.health || 50;
      const age = state.age || 25;
      let runChance = 30
        + (health / 100) * 20
        + (age < 30 ? 10 : 0)
        - (state.wantedLevel || 0) * 5;
      runChance = Math.max(5, Math.min(80, runChance));

      if (roll(runChance)) {
        const newWanted = Math.min(5, (state.wantedLevel || 0) + 1);
        set({
          pendingCourt: null,
          wantedLevel: newWanted,
          isEscapedConvict: true,
          escapedSentenceRemaining: state.pendingCourt.sentence,
        });
        return { ok: true, outcome: "You outran the police! But they'll be looking for you.", title: "Escaped Arrest", emoji: "🏃", died: false };
      }

      const extraYears = rand(1, 2);
      const newSentence = Math.min(99, state.pendingCourt.sentence + extraYears);
      set({
        pendingCourt: { ...state.pendingCourt, sentence: newSentence },
      });
      return { ok: true, outcome: `Failed to escape. Resisting arrest adds ${extraYears} year(s). Now facing ${newSentence} years.`, title: "Failed Escape", emoji: "🚨", died: false };
    },

    // ─── surrenderToPolice ───────────────────────────────────────────────
    surrenderToPolice: () => {
      const state = getState();
      if (!state.pendingCourt) return { ok: false, reason: "Not under arrest." };
      return { ok: true, outcome: "You surrendered peacefully. Awaiting court.", title: "Surrendered", emoji: "🙌", died: false };
    },

    // ─── pleadGuilty ─────────────────────────────────────────────────────
    pleadGuilty: () => {
      const state = getState();
      if (!state.pendingCourt) return { ok: false, reason: "No pending court case." };

      const court = state.pendingCourt;
      const reducedSentence = Math.max(0.5, court.sentence * (0.6 + Math.random() * 0.2));
      const finalSentence = Math.round(reducedSentence * 10) / 10;
      const isJuvenile = court.isJuvenile;

      const record = cappedRecord([...(state.criminalRecord || []), { crime: court.crime,
      year: state.age,
      outcome: "guilty_plea",
      sentence: finalSentence, }]);

      if (finalSentence < 1 && isJuvenile) {
        set({
          criminalRecord: record,
          pendingCourt: null,
          karma: clampKarma((state.karma || 0) - 2),
        });
        return { ok: true, outcome: `Juvenile detention: ${finalSentence} year(s). Released with a warning.`, title: "Juvenile Sentence", emoji: "👶", died: false };
      }

      set({
        criminalRecord: record,
        pendingCourt: null,
        isInPrison: true,
        prisonSentence: finalSentence,
        yearsServed: 0,
      });
      return { ok: true, outcome: `Pleaded guilty. Sentenced to ${finalSentence} year(s) in prison.`, title: "Guilty Plea", emoji: "⚖️", died: false };
    },

    // ─── pleadNotGuilty ──────────────────────────────────────────────────
    pleadNotGuilty: () => {
      const state = getState();
      if (!state.pendingCourt) return { ok: false, reason: "No pending court case." };

      const court = state.pendingCourt;
      const smarts = state.stats?.smarts || 50;
      const winChance = calculateCourtWinChance(smarts, state.lawyerQuality || 0, state.bribeAmount || 0, state.criminalRecord || []);

      if (roll(winChance)) {
        set({
          pendingCourt: null,
          lawyerQuality: 0,
          bribeAmount: 0,
        });
        return { ok: true, outcome: "Not guilty! You walk free.", title: "Acquitted", emoji: "✅", died: false };
      }

      const crime = CRIMES.find((c) => c.id === court.crime);
      const isRepeatMurderer = court.crime === "murder" && countPriorConvictions(state.criminalRecord || [], "murder") >= 1;
      const karmaVeryBad = (state.karma || 0) <= -50;

      if ((court.crime === "murder" || court.crime === "hitJob") && isRepeatMurderer && karmaVeryBad && chance(0.2)) {
        const record = cappedRecord([...(state.criminalRecord || []), { crime: court.crime,
        year: state.age,
        outcome: "death_penalty",
        sentence: 99, }]);
        set({
          criminalRecord: record,
          pendingCourt: null,
          isInPrison: true,
          isOnDeathRow: true,
          deathRowYears: 0,
          prisonSentence: 99,
          yearsServed: 0,
          lawyerQuality: 0,
          bribeAmount: 0,
        });
        return { ok: true, outcome: "Found guilty. Sentenced to DEATH.", title: "Death Penalty", emoji: "💀", died: false };
      }

      if (court.sentence >= 99 || (isRepeatMurderer && karmaVeryBad)) {
        const record = cappedRecord([...(state.criminalRecord || []), { crime: court.crime,
        year: state.age,
        outcome: "life_sentence",
        sentence: 99, }]);
        set({
          criminalRecord: record,
          pendingCourt: null,
          isInPrison: true,
          prisonSentence: 99,
          yearsServed: 0,
          lawyerQuality: 0,
          bribeAmount: 0,
        });
        return { ok: true, outcome: "Found guilty. Sentenced to LIFE in prison.", title: "Life Sentence", emoji: "🔒", died: false };
      }

      const record = cappedRecord([...(state.criminalRecord || []), { crime: court.crime,
      year: state.age,
      outcome: "guilty",
      sentence: court.sentence, }]);

      const isJuvenile = court.isJuvenile;
      const finalSentence = isJuvenile ? Math.min(court.sentence, 3) : court.sentence;

      set({
        criminalRecord: record,
        pendingCourt: null,
        isInPrison: true,
        prisonSentence: finalSentence,
        yearsServed: 0,
        lawyerQuality: 0,
        bribeAmount: 0,
      });
      return { ok: true, outcome: `Found guilty. Sentenced to ${finalSentence} year(s).`, title: "Convicted", emoji: "⚖️", died: false };
    },

    // ─── bribeJudge ──────────────────────────────────────────────────────
    bribeJudge: (amount) => {
      const state = getState();
      if (!state.pendingCourt) return { ok: false, reason: "No pending court case." };
      if ((state.money || 0) < amount) return { ok: false, reason: "Not enough money." };

      const bribeSuccess = 40 + Math.min(30, (amount / 100000) * 30);
      if (roll(bribeSuccess)) {
        set({
          money: (state.money || 0) - amount,
          bribeAmount: (state.bribeAmount || 0) + amount,
        });
        return { ok: true, outcome: `Bribe accepted. The judge will be lenient. ($${amount.toLocaleString()} paid)`, title: "Bribe Successful", emoji: "🤫", died: false };
      }

      const extraYears = 5;
      set({
        money: (state.money || 0) - amount,
        pendingCourt: { ...state.pendingCourt, sentence: Math.min(99, state.pendingCourt.sentence + extraYears) },
        karma: clampKarma((state.karma || 0) - 5),
      });
      return { ok: true, outcome: `Bribe attempt FAILED. Caught! +${extraYears} years added to sentence.`, title: "Bribe Failed", emoji: "😱", died: false };
    },

    // ─── hireLawyer ──────────────────────────────────────────────────────
    hireLawyer: (quality) => {
      const state = getState();
      if (!state.pendingCourt) return { ok: false, reason: "No pending court case." };

      const qualityLevel = Math.max(1, Math.min(3, quality));
      const costs = { 1: 5000, 2: 20000, 3: 50000 };
      const cost = costs[qualityLevel];
      if ((state.money || 0) < cost) return { ok: false, reason: `Need $${cost.toLocaleString()} for this lawyer.` };

      set({
        money: (state.money || 0) - cost,
        lawyerQuality: qualityLevel,
      });

      const labels = { 1: "Public Defender", 2: "Private Attorney", 3: "Elite Defense Team" };
      return { ok: true, outcome: `Hired ${labels[qualityLevel]} for $${cost.toLocaleString()}.`, title: "Lawyer Hired", emoji: "👔", died: false };
    },

    // ─── escapePrison ────────────────────────────────────────────────────
    escapePrison: (method) => {
      const state = getState();
      if (!state.isInPrison) return { ok: false, reason: "Not in prison." };
      if (state.isOnDeathRow) return { ok: false, reason: "Cannot escape death row." };

      const escapeMethod = ESCAPE_METHODS.find((m) => m.id === method);
      if (!escapeMethod) return { ok: false, reason: "Unknown escape method." };

      const smarts = state.stats?.smarts || 50;
      const health = state.stats?.health || 50;
      const statForMethod = (method === "fight" || method === "riot") ? health : smarts;
      let escapeChance = escapeMethod.baseSuccess + (statForMethod / 100) * (escapeMethod.smartsBonus * 100);

      if (method === "bribe-guard") {
        if ((state.money || 0) < 5000) return { ok: false, reason: "Need at least $5,000 to bribe a guard." };
        const bribeCost = rand(5000, 20000);
        set({ money: Math.max(0, (state.money || 0) - bribeCost) });
        escapeChance += 15;
      }

      escapeChance = Math.max(5, Math.min(75, escapeChance));

      if (roll(escapeChance)) {
        set({
          isInPrison: false,
          isEscapedConvict: true,
          escapedSentenceRemaining: state.prisonSentence,
          prisonSentence: 0,
          yearsServed: 0,
          prisonGang: null,
          wantedLevel: Math.min(5, (state.wantedLevel || 0) + 2),
        });
        return { ok: true, outcome: "You escaped prison! But you're now a fugitive.", title: "Prison Escape", emoji: "🏃", died: false };
      }

      const penalty = escapeMethod.failPenalty;
      const healthLoss = method === "fight" || method === "riot" ? rand(5, 15) : 0;
      const newHealth = clamp((state.stats?.health || 50) - healthLoss);

      set({
        prisonSentence: Math.min(99, (state.prisonSentence || 0) + penalty),
        stats: { ...(state.stats || {}), health: newHealth },
      });

      if (newHealth <= 0) {
        set({ isAlive: false, causeOfDeath: "died during a failed prison escape" });
        return { ok: true, outcome: "Escape failed. You died in the attempt.", title: "Death", emoji: "💀", died: true };
      }

      return { ok: true, outcome: `Escape failed! +${penalty} year(s) added to sentence.`, title: "Escape Failed", emoji: "🚫", died: false };
    },

    // ─── startRiot ───────────────────────────────────────────────────────
    startRiot: () => {
      const state = getState();
      if (!state.isInPrison) return { ok: false, reason: "Not in prison." };

      const health = state.stats?.health || 50;
      const riotSuccess = chance(0.3);

      if (riotSuccess) {
        const escapeRoll = chance(0.25);
        if (escapeRoll) {
          set({
            isInPrison: false,
            isEscapedConvict: true,
            escapedSentenceRemaining: state.prisonSentence,
            prisonSentence: 0,
            yearsServed: 0,
            prisonGang: null,
            wantedLevel: Math.min(5, (state.wantedLevel || 0) + 2),
            notoriety: clamp((state.notoriety || 0) + 10),
          });
          return { ok: true, outcome: "Riot chaos! You escaped in the confusion!", title: "Riot Escape", emoji: "🔥", died: false };
        }
        set({
          notoriety: clamp((state.notoriety || 0) + 5),
          stats: { ...(state.stats || {}), health: clamp(health - rand(5, 10)) },
        });
        return { ok: true, outcome: "Riot erupted but guards regained control. You survived.", title: "Riot", emoji: "🔥", died: false };
      }

      const healthLoss = rand(8, 15);
      const newHealth = clamp(health - healthLoss);
      const extraTime = 1;

      set({
        prisonSentence: Math.min(99, (state.prisonSentence || 0) + extraTime),
        stats: { ...(state.stats || {}), health: newHealth },
      });

      if (newHealth <= 0) {
        set({ isAlive: false, causeOfDeath: "killed during a prison riot" });
        return { ok: true, outcome: "The riot turned deadly. You didn't make it.", title: "Death", emoji: "💀", died: true };
      }

      return { ok: true, outcome: `Riot failed. +${extraTime} year added. Health damaged.`, title: "Riot Failed", emoji: "🚫", died: false };
    },

    // ─── joinGang ────────────────────────────────────────────────────────
    joinGang: (name) => {
      const state = getState();
      if (!state.isInPrison) return { ok: false, reason: "Must be in prison to join a gang." };
      if (state.prisonGang) return { ok: false, reason: "Already in a gang." };

      const gang = GANGS.find((g) => g.name === name || g.id === name);
      if (!gang) return { ok: false, reason: "Unknown gang." };

      set({ prisonGang: { id: gang.id, name: gang.name, reputation: 10 } });
      return { ok: true, outcome: `Joined ${gang.name}. You have protection now.`, title: "Joined Gang", emoji: "🤝", died: false };
    },

    // ─── leaveGang ───────────────────────────────────────────────────────
    leaveGang: () => {
      const state = getState();
      if (!state.prisonGang) return { ok: false, reason: "Not in a gang." };

      const gangName = state.prisonGang.name;
      const attacked = chance(0.6);
      let healthLoss = 0;

      if (attacked) {
        healthLoss = rand(10, 25);
        const newHealth = clamp((state.stats?.health || 50) - healthLoss);
        set({
          prisonGang: null,
          stats: { ...(state.stats || {}), health: newHealth },
        });
        if (newHealth <= 0) {
          set({ isAlive: false, causeOfDeath: "killed by former gang members" });
          return { ok: true, outcome: `Left ${gangName}. They killed you for it.`, title: "Death", emoji: "💀", died: true };
        }
        return { ok: true, outcome: `Left ${gangName}. They beat you badly. (-${healthLoss} health)`, title: "Left Gang", emoji: "💢", died: false };
      }

      set({ prisonGang: null });
      return { ok: true, outcome: `Left ${gangName} without incident.`, title: "Left Gang", emoji: "🚶", died: false };
    },

    // ─── suePerson ───────────────────────────────────────────────────────
    suePerson: (personId, reason, claimAmount) => {
      const state = getState();
      if (!state.isAlive) return { ok: false, reason: "You are dead." };
      if (state.isInPrison) return { ok: false, reason: "Cannot sue from prison." };

      const legalFee = rand(2000, 10000);
      if ((state.money || 0) < legalFee) return { ok: false, reason: `Need at least $${legalFee.toLocaleString()} for legal fees.` };

      const lawsuit = {
        id: Date.now().toString(),
        personId,
        reason,
        claimAmount,
        legalFee,
        filed: state.age,
        status: "pending",
      };

      set({
        money: (state.money || 0) - legalFee,
        activeLawsuits: [...(state.activeLawsuits || []), lawsuit],
      });

      return { ok: true, outcome: `Filed lawsuit against ${personId} for ${reason}. Legal fees: $${legalFee.toLocaleString()}.`, title: "Lawsuit Filed", emoji: "📋", died: false };
    },

    // ─── settleLawsuit ───────────────────────────────────────────────────
    settleLawsuit: (amount) => {
      const state = getState();
      const lawsuits = state.activeLawsuits || [];
      if (!lawsuits.length) return { ok: false, reason: "No active lawsuits." };

      const lawsuit = lawsuits[0];
      const settleCost = amount || Math.round(lawsuit.claimAmount * (0.3 + Math.random() * 0.3));

      if ((state.money || 0) < settleCost) return { ok: false, reason: `Need $${settleCost.toLocaleString()} to settle.` };

      set({
        money: (state.money || 0) - settleCost,
        activeLawsuits: lawsuits.slice(1),
      });

      return { ok: true, outcome: `Settled lawsuit for $${settleCost.toLocaleString()}.`, title: "Lawsuit Settled", emoji: "🤝", died: false };
    },

    // ─── goToCourt (for lawsuits) ────────────────────────────────────────
    goToCourt: () => {
      const state = getState();
      const lawsuits = state.activeLawsuits || [];
      if (!lawsuits.length) return { ok: false, reason: "No active lawsuits." };

      const lawsuit = lawsuits[0];
      const smarts = state.stats?.smarts || 50;
      const winChance = 40 + (smarts / 100) * 15 + (state.lawyerQuality || 0) * 20;

      if (roll(winChance)) {
        const payout = rand(Math.floor(lawsuit.claimAmount * 0.5), lawsuit.claimAmount);
        set({
          money: (state.money || 0) + payout,
          activeLawsuits: lawsuits.slice(1),
          karma: clampKarma((state.karma || 0) + 3),
        });
        return { ok: true, outcome: `Won the case! Awarded $${payout.toLocaleString()}.`, title: "Case Won", emoji: "🏆", died: false };
      }

      set({
        activeLawsuits: lawsuits.slice(1),
        karma: clampKarma((state.karma || 0) - 2),
      });
      return { ok: true, outcome: "Lost the case. No payout.", title: "Case Lost", emoji: "😞", died: false };
    },

    // ─── prisonAnnualTick ────────────────────────────────────────────────
    // Called instead of normal ageUp when isInPrison === true.
    // Decrements sentence, rolls for events, applies stat drift.
    prisonAnnualTick: () => {
      const state = getState();
      if (!state.isInPrison) return { ok: false, reason: "Not in prison." };
      if (!state.isAlive) return { ok: false, reason: "You are dead." };

      let stats = { ...(state.stats || { health: 50, happiness: 50, smarts: 50, looks: 50 }) };
      let money = state.money || 0;
      let prisonSentence = state.prisonSentence || 0;
      let yearsServed = (state.yearsServed || 0) + 1;
      let prisonGang = state.prisonGang;
      let karma = state.karma || 0;
      let notoriety = state.notoriety || 0;
      let isInPrison = true;
      let isAlive = true;
      let causeOfDeath = "";
      let outcome = "";
      let emoji = "🔒";
      let title = "Prison Year";
      let died = false;
      let onParole = state.onParole || false;
      let paroleYearsLeft = state.paroleYearsLeft || 0;
      let isOnDeathRow = state.isOnDeathRow || false;
      let deathRowYears = state.deathRowYears || 0;

      // Death row logic
      if (isOnDeathRow) {
        deathRowYears += 1;
        if (deathRowYears >= 3) {
          const appealSuccess = chance(0.15);
          if (appealSuccess) {
            isOnDeathRow = false;
            prisonSentence = 99;
            outcome = "Death row appeal GRANTED. Commuted to life sentence.";
            emoji = "⚖️";
            title = "Appeal Granted";
          } else {
            isAlive = false;
            causeOfDeath = "execution";
            died = true;
            outcome = "All appeals exhausted. Executed by the state.";
            emoji = "💀";
            title = "Execution";
          }
        } else {
          const appealSuccess = chance(0.15);
          if (appealSuccess) {
            isOnDeathRow = false;
            prisonSentence = 99;
            outcome = `Death row appeal GRANTED (year ${deathRowYears}). Commuted to life.`;
            emoji = "⚖️";
            title = "Appeal Granted";
          } else {
            outcome = `Year ${deathRowYears} on death row. Appeal denied.`;
            emoji = "💀";
            title = "Death Row";
          }
        }

        stats.health = clamp(stats.health - rand(2, 4));
        stats.happiness = clamp(stats.happiness - rand(5, 10));

        set({
          stats,
          yearsServed,
          isOnDeathRow,
          deathRowYears,
          prisonSentence,
          isAlive,
          causeOfDeath,
        });
        return { ok: true, outcome, title, emoji, died };
      }

      // Normal prison health/happiness drift
      stats.health = clamp(stats.health - rand(2, 4));
      stats.happiness = clamp(stats.happiness - rand(3, 6));

      // Gang protection bonus
      if (prisonGang) {
        const gang = GANGS.find((g) => g.id === prisonGang.id);
        if (gang) {
          const [minIncome, maxIncome] = gang.income;
          money += rand(minIncome, maxIncome);
        }
      }

      // Decrement sentence
      if (prisonSentence < 99) {
        prisonSentence = Math.max(0, prisonSentence - 1);
      }

      // Roll for prison event
      const event = pick(PRISON_EVENTS);
      switch (event.id) {
        case "fight": {
          const hasProtection = prisonGang && chance(GANGS.find((g) => g.id === prisonGang.id)?.protection || 0);
          if (hasProtection) {
            outcome = "An inmate tried to fight you but your gang stepped in.";
            emoji = "🤝";
            title = "Gang Protection";
          } else {
            const fightBack = chance(0.5);
            if (fightBack) {
              const dmg = rand(5, 15);
              stats.health = clamp(stats.health - dmg);
              notoriety = clamp(notoriety + 2);
              outcome = `Got into a fight. Held your own but took damage. (-${dmg} health)`;
            } else {
              stats.happiness = clamp(stats.happiness - 10);
              stats.health = clamp(stats.health - rand(3, 8));
              outcome = "Attacked by an inmate. You didn't fight back.";
            }
            emoji = "👊";
            title = "Prison Fight";
          }
          break;
        }
        case "riot": {
          const healthLoss = rand(3, 10);
          stats.health = clamp(stats.health - healthLoss);
          notoriety = clamp(notoriety + 3);
          outcome = `A riot broke out. You survived but took damage. (-${healthLoss} health)`;
          emoji = "🔥";
          title = "Prison Riot";
          break;
        }
        case "parole_hearing": {
          if (prisonSentence >= 99) {
            outcome = "Life sentence. No parole eligibility.";
            emoji = "🔒";
            title = "No Parole";
          } else {
            const violent = isViolentCrime(state.criminalRecord?.[state.criminalRecord.length - 1]?.crime || "");
            const servedRatio = yearsServed / ((state.prisonSentence || 1) + yearsServed);
            const eligible = violent ? servedRatio >= 0.7 : servedRatio >= 0.5;

            if (eligible) {
              const goodBehavior = prisonGang ? 5 : 20;
              let paroleChance = 30 + goodBehavior + (karma / 5);
              paroleChance -= countPriorConvictions(state.criminalRecord || [], state.criminalRecord?.[state.criminalRecord.length - 1]?.crime || "") * 15;
              paroleChance = Math.max(5, Math.min(80, paroleChance));

              if (roll(paroleChance)) {
                isInPrison = false;
                onParole = true;
                paroleYearsLeft = Math.max(1, Math.ceil(prisonSentence / 2));
                prisonSentence = 0;
                outcome = "Parole GRANTED! You're free (with conditions).";
                emoji = "🎉";
                title = "Parole Granted";
              } else {
                outcome = "Parole DENIED. Serve more time.";
                emoji = "❌";
                title = "Parole Denied";
              }
            } else {
              outcome = "Not yet eligible for parole.";
              emoji = "⏳";
              title = "Parole Hearing";
            }
          }
          break;
        }
        case "work_detail": {
          money += rand(50, 200);
          stats.smarts = clamp(stats.smarts + 1);
          stats.happiness = clamp(stats.happiness + 1);
          outcome = "Worked a prison job. Small income and kept busy.";
          emoji = "🔨";
          title = "Work Detail";
          break;
        }
        case "visit": {
          stats.happiness = clamp(stats.happiness + rand(3, 8));
          outcome = "Received a visitor. Spirits lifted.";
          emoji = "👥";
          title = "Visitor";
          break;
        }
        case "gang_recruit": {
          if (!prisonGang) {
            outcome = "A gang offered you membership. Use joinGang() to accept.";
            emoji = "🤝";
            title = "Gang Recruitment";
          } else {
            const [minInc, maxInc] = GANGS.find((g) => g.id === prisonGang.id)?.income || [50, 200];
            money += rand(minInc, maxInc);
            outcome = "Gang business brought in some extra cash.";
            emoji = "💵";
            title = "Gang Income";
          }
          break;
        }
        case "guard_interaction": {
          if (chance(0.3)) {
            stats.happiness = clamp(stats.happiness - rand(3, 6));
            outcome = "A guard harassed you.";
            emoji = "👮";
            title = "Guard Trouble";
          } else {
            outcome = "Kept your head down. Uneventful.";
            emoji = "👮";
            title = "Guard Interaction";
          }
          break;
        }
        case "infirmary": {
          stats.health = clamp(stats.health + rand(5, 12));
          outcome = "Spent time in the infirmary. Health improved.";
          emoji = "🏥";
          title = "Infirmary";
          break;
        }
        case "escape_opportunity": {
          outcome = "You spotted a weakness in security. Use escapePrison() to attempt.";
          emoji = "🏃";
          title = "Escape Opportunity";
          break;
        }
        case "contraband": {
          if (chance(0.4)) {
            money += rand(100, 500);
            karma = clampKarma(karma - 2);
            outcome = "Smuggled contraband for cash.";
            emoji = "📦";
            title = "Contraband";
          } else {
            prisonSentence = Math.min(99, prisonSentence + 0.5);
            outcome = "Caught with contraband. +6 months added.";
            emoji = "🚫";
            title = "Caught";
          }
          break;
        }
      }

      // Release check
      if (prisonSentence <= 0 && isInPrison && !isOnDeathRow) {
        isInPrison = false;
        prisonSentence = 0;
        if (yearsServed > 5) {
          onParole = true;
          paroleYearsLeft = 2;
        }
        outcome += " RELEASED from prison!";
        emoji = "🎉";
        title = "Released";
      }

      // Death check
      if (stats.health <= 0) {
        isAlive = false;
        causeOfDeath = "died in prison";
        died = true;
        outcome = "You died in prison.";
        emoji = "💀";
        title = "Death";
      }

      set({
        stats,
        money,
        prisonSentence,
        yearsServed,
        prisonGang,
        karma,
        notoriety,
        isInPrison,
        isAlive,
        causeOfDeath,
        onParole,
        paroleYearsLeft,
        isOnDeathRow,
        deathRowYears,
      });

      return { ok: true, outcome, title, emoji, died };
    },

    // ─── fugitiveCheck ───────────────────────────────────────────────────
    // Called each year for escaped convicts. 15% chance of recapture.
    fugitiveCheck: () => {
      const state = getState();
      if (!state.isEscapedConvict) return { ok: true, outcome: "Not a fugitive.", title: "Clear", emoji: "✅", died: false };

      if (chance(0.15)) {
        const extraYears = 3;
        const totalSentence = (state.escapedSentenceRemaining || 3) + extraYears;
        set({
          isEscapedConvict: false,
          escapedSentenceRemaining: 0,
          isInPrison: true,
          prisonSentence: totalSentence,
          yearsServed: 0,
          wantedLevel: Math.min(5, (state.wantedLevel || 0) + 1),
        });
        return { ok: true, outcome: `Recognized and re-arrested! Serving ${totalSentence} years (original + ${extraYears} extra).`, title: "Recaptured", emoji: "🚔", died: false };
      }

      return { ok: true, outcome: "Stayed under the radar this year.", title: "Fugitive", emoji: "🕶️", died: false };
    },

    // ─── paroleDecay ─────────────────────────────────────────────────────
    // Called each year while on parole. Decrements parole timer.
    paroleDecay: () => {
      const state = getState();
      if (!state.onParole) return { ok: false, reason: "Not on parole." };

      const remaining = (state.paroleYearsLeft || 1) - 1;
      if (remaining <= 0) {
        set({ onParole: false, paroleYearsLeft: 0 });
        return { ok: true, outcome: "Parole complete. You're fully free.", title: "Parole Complete", emoji: "✅", died: false };
      }

      set({ paroleYearsLeft: remaining });
      return { ok: true, outcome: `${remaining} year(s) of parole remaining.`, title: "On Parole", emoji: "⚠️", died: false };
    },
  };
}
