/**
 * @file mafia.js
 * @description Organized Crime / Mafia system for Another Life — join a crime family,
 * rise through ranks, complete hits, extort businesses, handle rats, face RICO indictments,
 * and enter witness protection. Exports a Zustand slice factory `createMafiaSlice(set, get)`
 * plus named data constants: MAFIA_FAMILIES, MAFIA_RANKS, MAFIA_EVENTS.
 * Matches the doActivity() return signature: { ok, outcome, title, emoji, died }
 *
 * @module systems/mafia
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

function roll(threshold) {
  return Math.random() * 100 < threshold;
}

// ─── Data Tables ─────────────────────────────────────────────────────────────

/** @type {Array<{id: string, name: string, leaderTitle: string, region: string, callingCards: string[]}>} */
export const MAFIA_FAMILIES = [
  { id: "italian_mafia", name: "Italian Mafia", leaderTitle: "Godfather", region: "USA", callingCards: ["Portrait of The Pope", "Knitting Needles", "Adult Molars", "Alarm Clock", "Fingernails", "Sweaty Jockstraps", "Bucket of Intestines", "Baby Teeth"] },
  { id: "russian_mafia", name: "Russian Mafia", leaderTitle: "Czar", region: "Russia", callingCards: ["An Empty Perfume Bottle"] },
  { id: "yakuza", name: "Yakuza", leaderTitle: "Chairman", region: "Japan", callingCards: ["A Baby Shoe", "A Dead Tuna", "A Fermented Tofu"] },
  { id: "triad", name: "Triad", leaderTitle: "Chairman", region: "China", callingCards: ["A Horse Head", "Rotten Steak Meat", "A Rusty Coathanger"] },
  { id: "irish_mob", name: "Irish Mob", leaderTitle: "Boss", region: "Ireland", callingCards: ["A Daisy With One Petal"] },
  { id: "latin_mafia", name: "Latin Mafia", leaderTitle: "Padrino", region: "Latin America", callingCards: ["A Peach Cobbler"] },
];

/** @type {Array<{id: string, name: string, rank: number, earningsMultiplier: number}>} */
export const MAFIA_RANKS = [
  { id: "associate", name: "Associate", rank: 5, earningsMultiplier: 1.0 },
  { id: "soldier", name: "Soldier", rank: 4, earningsMultiplier: 1.5 },
  { id: "caporegime", name: "Caporegime", rank: 3, earningsMultiplier: 2.5 },
  { id: "underboss", name: "Underboss", rank: 2, earningsMultiplier: 4.0 },
  { id: "godfather", name: "Godfather", rank: 1, earningsMultiplier: 8.0 },
];

/** @type {Array<{id: string, name: string, emoji: string}>} */
export const MAFIA_EVENTS = [
  { id: "boss_task", name: "Boss Task", emoji: "📋" },
  { id: "extortion_opportunity", name: "Extortion Opportunity", emoji: "💰" },
  { id: "rat_suspicion", name: "Rat Suspicion", emoji: "🐀" },
  { id: "rival_encounter", name: "Rival Encounter", emoji: "⚔️" },
  { id: "family_war", name: "Family War", emoji: "🔫" },
  { id: "sting_operation", name: "Sting Operation", emoji: "🚨" },
  { id: "promotion_opportunity", name: "Promotion Opportunity", emoji: "⬆️" },
  { id: "made_man_ceremony", name: "Made Man Ceremony", emoji: "🤝" },
  { id: "disguise_shop", name: "Disguise Illegal Shop", emoji: "🏪" },
  { id: "culture_event", name: "Culture Event", emoji: "🎭" },
];

// ─── Slice Factory ───────────────────────────────────────────────────────────

/**
 * Creates the mafia Zustand slice.
 * @param {Function} set - Zustand set function
 * @param {Function} get - Zustand get function
 * @returns {object} Mafia state + actions
 */
export function createMafiaSlice(set, get) {
  // ─── Internal helpers ────────────────────────────────────────────────────

  function getState() {
    return get();
  }

  function getRankObj(rankId) {
    return MAFIA_RANKS.find((r) => r.id === rankId) || MAFIA_RANKS[0];
  }

  function getNextRank(currentRankId) {
    const current = getRankObj(currentRankId);
    return MAFIA_RANKS.find((r) => r.rank === current.rank - 1) || null;
  }

  function getFamilyObj(familyId) {
    return MAFIA_FAMILIES.find((f) => f.id === familyId) || null;
  }

  // ─── Returned slice ──────────────────────────────────────────────────────

  return {
    // ─── Mafia State ─────────────────────────────────────────────────────
    mafiaFamily: null,
    mafiaRank: null,
    mafiaStanding: 0,
    mafiaNotoriety: 0,
    mafiaStress: 0,
    mafiaMadeMan: false,
    mafiaOathTaken: false,
    mafiaPendingHit: null,
    mafiaIsRat: false,
    mafiaRatEvidence: 0,
    mafiaRatDeadline: 0,
    mafiaWitsec: false,
    mafiaWitsecCountry: null,
    mafiaYearsInFamily: 0,
    mafiaContribution: 0,
    mafiaMembers: [],
    mafiaRivalFamily: null,

    /**
     * Attempt to join a crime family.
     * @param {string} familyId - ID from MAFIA_FAMILIES
     * @returns {{ok: boolean, outcome?: string, title?: string, emoji?: string, died?: boolean, reason?: string}}
     */
    mafiaJoinFamily: (familyId) => {
      const state = getState();
      if (!state.isAlive) return { ok: false, reason: "You are dead." };
      if (state.isInPrison) return { ok: false, reason: "You are in prison." };
      if (state.mafiaFamily) return { ok: false, reason: "Already in a crime family." };
      if (state.age < 18) return { ok: false, reason: "Must be at least 18 years old." };

      const family = getFamilyObj(familyId);
      if (!family) return { ok: false, reason: "Unknown crime family." };

      const crimesCommitted = (state.criminalRecord || []).length;
      if (crimesCommitted < 5) return { ok: false, reason: "Must have committed at least 5 crimes to apply." };

      const hasMurder = (state.criminalRecord || []).some((r) => r.crime === "murder" || r.crime === "hitJob");
      const hasJailTime = (state.criminalRecord || []).some((r) => r.outcome === "guilty" || r.outcome === "guilty_plea");
      let acceptChance = 40 + crimesCommitted * 3 + (hasMurder ? 20 : 0) + (hasJailTime ? 10 : 0) + ((state.notoriety || 0) / 5);
      acceptChance = Math.max(15, Math.min(90, acceptChance));

      if (!roll(acceptChance)) {
        return { ok: true, outcome: `The ${family.name} rejected your application. Try again later.`, title: "Rejected", emoji: "❌", died: false };
      }

      const rivals = MAFIA_FAMILIES.filter((f) => f.id !== familyId);
      const rival = pick(rivals);

      const members = Array.from({ length: rand(8, 15) }, (_, i) => ({
        id: `member_${Date.now()}_${i}`,
        name: `Member ${i + 1}`,
        rank: pick(["associate", "associate", "associate", "soldier", "soldier", "caporegime"]),
        relationship: rand(20, 60),
        isRat: false,
        alive: true,
      }));

      set({
        mafiaFamily: familyId,
        mafiaRank: "associate",
        mafiaStanding: 10,
        mafiaNotoriety: 0,
        mafiaStress: 0,
        mafiaMadeMan: false,
        mafiaOathTaken: false,
        mafiaPendingHit: null,
        mafiaIsRat: false,
        mafiaRatEvidence: 0,
        mafiaRatDeadline: 0,
        mafiaYearsInFamily: 0,
        mafiaContribution: 0,
        mafiaMembers: members,
        mafiaRivalFamily: rival.id,
      });

      return { ok: true, outcome: `Accepted into the ${family.name} as an Associate.`, title: "Joined Family", emoji: "🤝", died: false };
    },

    /**
     * Leave the crime family. If made man, triggers retaliation.
     * @returns {{ok: boolean, outcome?: string, title?: string, emoji?: string, died?: boolean, reason?: string}}
     */
    mafiaLeaveFamily: () => {
      const state = getState();
      if (!state.mafiaFamily) return { ok: false, reason: "Not in a crime family." };

      const family = getFamilyObj(state.mafiaFamily);
      const familyName = family ? family.name : "the family";

      if (state.mafiaOathTaken) {
        const retaliationChance = 60 + (state.mafiaStanding / 2);
        if (roll(retaliationChance)) {
          const severity = rand(1, 3);
          if (severity === 3) {
            const health = (state.stats?.health || 50) - rand(30, 50);
            if (health <= 0) {
              set({ mafiaFamily: null, mafiaRank: null, mafiaMadeMan: false, mafiaOathTaken: false, mafiaMembers: [], mafiaRivalFamily: null, isAlive: false, causeOfDeath: `whacked by ${familyName} for breaking the oath` });
              return { ok: true, outcome: `You broke the oath. ${familyName} had you whacked.`, title: "Whacked", emoji: "💀", died: true };
            }
            set({ mafiaFamily: null, mafiaRank: null, mafiaMadeMan: false, mafiaOathTaken: false, mafiaMembers: [], mafiaRivalFamily: null, stats: { ...(state.stats || {}), health: clamp(health) } });
            return { ok: true, outcome: `Left ${familyName}. They attacked you severely. (-${50 - health} health)`, title: "Retaliation", emoji: "🔪", died: false };
          }
          set({ mafiaFamily: null, mafiaRank: null, mafiaMadeMan: false, mafiaOathTaken: false, mafiaMembers: [], mafiaRivalFamily: null, stats: { ...(state.stats || {}), health: clamp((state.stats?.health || 50) - rand(10, 20)) } });
          return { ok: true, outcome: `Left ${familyName}. They roughed you up as a warning.`, title: "Left Family", emoji: "💢", died: false };
        }
      }

      set({ mafiaFamily: null, mafiaRank: null, mafiaMadeMan: false, mafiaOathTaken: false, mafiaPendingHit: null, mafiaMembers: [], mafiaRivalFamily: null, mafiaStanding: 0, mafiaNotoriety: 0, mafiaStress: 0, mafiaYearsInFamily: 0, mafiaContribution: 0 });
      return { ok: true, outcome: `Left ${familyName} without incident.`, title: "Left Family", emoji: "🚶", died: false };
    },

    /**
     * Check and attempt promotion based on standing/notoriety.
     * @returns {{ok: boolean, outcome?: string, title?: string, emoji?: string, died?: boolean, reason?: string}}
     */
    mafiaCheckPromotion: () => {
      const state = getState();
      if (!state.mafiaFamily) return { ok: false, reason: "Not in a crime family." };

      const currentRank = getRankObj(state.mafiaRank);
      const nextRank = getNextRank(state.mafiaRank);
      if (!nextRank) return { ok: false, reason: "Already at the top rank." };

      if (state.mafiaRank === "associate") {
        if (!state.mafiaPendingHit && !state.mafiaMadeMan) {
          return { ok: false, reason: "Must complete a murder task and take the oath first. Wait for a made-man ceremony event." };
        }
        if (!state.mafiaMadeMan) {
          return { ok: false, reason: "Must complete the made-man ceremony first." };
        }
      }

      let promoChance = (state.mafiaStanding / 2) + (state.mafiaNotoriety / 4) + (state.mafiaYearsInFamily * 3) - (currentRank.rank * 10);
      promoChance = Math.max(5, Math.min(80, promoChance));

      if (!roll(promoChance)) {
        return { ok: true, outcome: "Not promoted this time. Keep building standing.", title: "No Promotion", emoji: "⏳", died: false };
      }

      const family = getFamilyObj(state.mafiaFamily);
      const displayTitle = nextRank.rank === 1 && family ? family.leaderTitle : nextRank.name;

      set({
        mafiaRank: nextRank.id,
        mafiaStress: clamp((state.mafiaStress || 0) + (nextRank.rank === 1 ? 20 : 5)),
      });

      return { ok: true, outcome: `Promoted to ${displayTitle}!`, title: "Promotion", emoji: "⬆️", died: false };
    },

    /**
     * Complete the made-man ceremony (Associate → Soldier gate).
     * Requires mafiaPendingHit to have been completed.
     * @returns {{ok: boolean, outcome?: string, title?: string, emoji?: string, died?: boolean, reason?: string}}
     */
    mafiaCompleteMadeManCeremony: () => {
      const state = getState();
      if (!state.mafiaFamily) return { ok: false, reason: "Not in a crime family." };
      if (state.mafiaRank !== "associate") return { ok: false, reason: "Ceremony is only for Associates." };
      if (state.mafiaMadeMan) return { ok: false, reason: "Already a made man." };
      if (state.mafiaPendingHit !== "completed") return { ok: false, reason: "Must complete the murder task first." };

      set({
        mafiaMadeMan: true,
        mafiaOathTaken: true,
        mafiaPendingHit: null,
        mafiaRank: "soldier",
        mafiaStanding: clamp((state.mafiaStanding || 0) + 15),
        mafiaNotoriety: clamp((state.mafiaNotoriety || 0) + 10),
      });

      return { ok: true, outcome: "You took the oath. You are now a made man — a Soldier.", title: "Made Man", emoji: "🤝", died: false };
    },

    /**
     * Extort a business owner.
     * @param {"scare"|"shakedown"|"whack"} method - Escalation method if they refuse
     * @returns {{ok: boolean, outcome?: string, title?: string, emoji?: string, died?: boolean, reason?: string}}
     */
    mafiaDoExtortion: (method) => {
      const state = getState();
      if (!state.mafiaFamily) return { ok: false, reason: "Not in a crime family." };
      if (!state.isAlive) return { ok: false, reason: "You are dead." };
      if (state.isInPrison) return { ok: false, reason: "You are in prison." };

      const paysUp = chance(0.4);
      const payout = rand(2000, 50000);

      if (paysUp) {
        const contribution = Math.floor(payout * 0.5);
        set({
          money: (state.money || 0) + (payout - contribution),
          mafiaContribution: (state.mafiaContribution || 0) + contribution,
          mafiaStanding: clamp((state.mafiaStanding || 0) + 3),
          mafiaNotoriety: clamp((state.mafiaNotoriety || 0) + 2),
        });
        return { ok: true, outcome: `Business paid up $${payout.toLocaleString()}. Contributed $${contribution.toLocaleString()} to the family.`, title: "Extortion Success", emoji: "💰", died: false };
      }

      const policeRisk = 15 + (method === "whack" ? 20 : method === "shakedown" ? 10 : 5);
      const notorietyGain = method === "whack" ? 12 : method === "shakedown" ? 6 : 3;

      if (method === "scare") {
        const success = chance(0.6);
        if (success) {
          const scaredPayout = rand(1000, 20000);
          const contribution = Math.floor(scaredPayout * 0.5);
          set({
            money: (state.money || 0) + (scaredPayout - contribution),
            mafiaContribution: (state.mafiaContribution || 0) + contribution,
            mafiaStanding: clamp((state.mafiaStanding || 0) + 2),
            mafiaNotoriety: clamp((state.mafiaNotoriety || 0) + notorietyGain),
          });
          return { ok: true, outcome: `Scared them into paying $${scaredPayout.toLocaleString()}.`, title: "Intimidation", emoji: "😨", died: false };
        }
        set({ mafiaNotoriety: clamp((state.mafiaNotoriety || 0) + 1) });
        return { ok: true, outcome: "They didn't scare. No payout.", title: "Failed Scare", emoji: "😤", died: false };
      }

      if (method === "shakedown") {
        const shakePayout = rand(3000, 40000);
        const contribution = Math.floor(shakePayout * 0.5);
        set({
          money: (state.money || 0) + (shakePayout - contribution),
          mafiaContribution: (state.mafiaContribution || 0) + contribution,
          mafiaStanding: clamp((state.mafiaStanding || 0) + 4),
          mafiaNotoriety: clamp((state.mafiaNotoriety || 0) + notorietyGain),
        });
        if (roll(policeRisk)) {
          set({ wantedLevel: Math.min(5, (state.wantedLevel || 0) + 1) });
          return { ok: true, outcome: `Shook them down for $${shakePayout.toLocaleString()} but police are investigating.`, title: "Shakedown", emoji: "🚨", died: false };
        }
        return { ok: true, outcome: `Shook them down for $${shakePayout.toLocaleString()}.`, title: "Shakedown", emoji: "💪", died: false };
      }

      if (method === "whack") {
        set({
          mafiaStanding: clamp((state.mafiaStanding || 0) + 6),
          mafiaNotoriety: clamp((state.mafiaNotoriety || 0) + notorietyGain),
        });
        if (roll(policeRisk)) {
          set({ wantedLevel: Math.min(5, (state.wantedLevel || 0) + 2) });
          return { ok: true, outcome: "Whacked the business owner. Police have a lead on you.", title: "Whacked Target", emoji: "🔫", died: false };
        }
        return { ok: true, outcome: "Whacked the business owner. Message sent.", title: "Whacked Target", emoji: "🔫", died: false };
      }

      return { ok: false, reason: "Invalid method. Use 'scare', 'shakedown', or 'whack'." };
    },

    /**
     * Execute a boss-ordered hit.
     * @param {"do_it"|"excuse"|"refuse"|"delegate"} response - How to handle the task
     * @returns {{ok: boolean, outcome?: string, title?: string, emoji?: string, died?: boolean, reason?: string}}
     */
    mafiaDoHit: (response) => {
      const state = getState();
      if (!state.mafiaFamily) return { ok: false, reason: "Not in a crime family." };
      if (!state.isAlive) return { ok: false, reason: "You are dead." };

      if (response === "delegate") {
        const rankObj = getRankObj(state.mafiaRank);
        if (rankObj.rank > 4) return { ok: false, reason: "Must be Soldier or higher to delegate." };
        set({ mafiaStanding: clamp((state.mafiaStanding || 0) + 2) });
        return { ok: true, outcome: "Delegated the hit to a subordinate. Task completed.", title: "Hit Delegated", emoji: "📋", died: false };
      }

      if (response === "refuse") {
        const punishment = chance(0.3);
        if (punishment) {
          const dmg = rand(10, 25);
          set({
            mafiaStanding: clamp((state.mafiaStanding || 0) - 20),
            stats: { ...(state.stats || {}), health: clamp((state.stats?.health || 50) - dmg) },
          });
          return { ok: true, outcome: `Refused the boss. Got beaten as punishment. (-${dmg} health)`, title: "Punished", emoji: "💢", died: false };
        }
        set({ mafiaStanding: clamp((state.mafiaStanding || 0) - 15) });
        return { ok: true, outcome: "Refused the boss. Standing dropped significantly.", title: "Refused", emoji: "😠", died: false };
      }

      if (response === "excuse") {
        const believed = chance(0.5);
        if (believed) {
          set({ mafiaStanding: clamp((state.mafiaStanding || 0) - 5) });
          return { ok: true, outcome: "Made an excuse. Boss accepted it reluctantly.", title: "Excused", emoji: "🤷", died: false };
        }
        set({ mafiaStanding: clamp((state.mafiaStanding || 0) - 12) });
        return { ok: true, outcome: "Boss didn't buy the excuse. Standing dropped.", title: "Excuse Failed", emoji: "😒", died: false };
      }

      // do_it
      const success = chance(0.75);
      if (success) {
        const policeDetect = chance(0.2);
        set({
          mafiaStanding: clamp((state.mafiaStanding || 0) + 10),
          mafiaNotoriety: clamp((state.mafiaNotoriety || 0) + 8),
        });
        if (policeDetect) {
          set({ wantedLevel: Math.min(5, (state.wantedLevel || 0) + 1) });
          return { ok: true, outcome: "Hit completed. Boss is pleased. But police have a lead.", title: "Hit Complete", emoji: "🔫", died: false };
        }
        return { ok: true, outcome: "Hit completed cleanly. Boss is very pleased.", title: "Hit Complete", emoji: "🔫", died: false };
      }

      const caughtByTarget = chance(0.3);
      if (caughtByTarget) {
        const dmg = rand(10, 30);
        const newHealth = clamp((state.stats?.health || 50) - dmg);
        set({ stats: { ...(state.stats || {}), health: newHealth }, mafiaStanding: clamp((state.mafiaStanding || 0) - 5) });
        if (newHealth <= 0) {
          set({ isAlive: false, causeOfDeath: "killed during a botched hit" });
          return { ok: true, outcome: "The target fought back. You didn't survive.", title: "Death", emoji: "💀", died: true };
        }
        return { ok: true, outcome: `Hit failed. Target fought back. (-${dmg} health)`, title: "Hit Failed", emoji: "😰", died: false };
      }

      set({ mafiaStanding: clamp((state.mafiaStanding || 0) - 3) });
      return { ok: true, outcome: "Hit failed. Target escaped. Boss is disappointed.", title: "Hit Failed", emoji: "❌", died: false };
    },

    /**
     * Whack a fellow family member.
     * @param {string} memberId - ID of the member to whack
     * @returns {{ok: boolean, outcome?: string, title?: string, emoji?: string, died?: boolean, reason?: string}}
     */
    mafiaWhackMember: (memberId) => {
      const state = getState();
      if (!state.mafiaFamily) return { ok: false, reason: "Not in a crime family." };
      if (!state.isAlive) return { ok: false, reason: "You are dead." };

      const members = state.mafiaMembers || [];
      const target = members.find((m) => m.id === memberId && m.alive);
      if (!target) return { ok: false, reason: "Target not found or already dead." };

      const success = chance(0.7);
      if (!success) {
        const discovered = chance(0.5);
        if (discovered) {
          const dmg = rand(20, 40);
          const newHealth = clamp((state.stats?.health || 50) - dmg);
          set({ stats: { ...(state.stats || {}), health: newHealth } });
          if (newHealth <= 0) {
            set({ isAlive: false, causeOfDeath: "whacked by your own family for attempted murder" });
            return { ok: true, outcome: "Failed to whack the target. Family discovered you and had you killed.", title: "Whacked", emoji: "💀", died: true };
          }
          set({ mafiaStanding: clamp((state.mafiaStanding || 0) - 30) });
          return { ok: true, outcome: `Failed. Family found out and beat you severely. (-${dmg} health)`, title: "Discovered", emoji: "🔪", died: false };
        }
        return { ok: true, outcome: "Failed to whack the target. They escaped.", title: "Hit Failed", emoji: "❌", died: false };
      }

      const updatedMembers = members.map((m) => m.id === memberId ? { ...m, alive: false } : m);
      const policeDetect = chance(0.15);

      set({
        mafiaMembers: updatedMembers,
        mafiaNotoriety: clamp((state.mafiaNotoriety || 0) + 10),
      });

      if (policeDetect) {
        set({ wantedLevel: Math.min(5, (state.wantedLevel || 0) + 1) });
        return { ok: true, outcome: `Whacked ${target.name}. Police are investigating.`, title: "Member Whacked", emoji: "🔫", died: false };
      }
      return { ok: true, outcome: `Whacked ${target.name}. No witnesses.`, title: "Member Whacked", emoji: "🔫", died: false };
    },

    /**
     * Expose a suspected rat in the family.
     * @param {string} memberId - ID of the suspected rat
     * @returns {{ok: boolean, outcome?: string, title?: string, emoji?: string, died?: boolean, reason?: string}}
     */
    mafiaExposeRat: (memberId) => {
      const state = getState();
      if (!state.mafiaFamily) return { ok: false, reason: "Not in a crime family." };

      const members = state.mafiaMembers || [];
      const target = members.find((m) => m.id === memberId && m.alive);
      if (!target) return { ok: false, reason: "Target not found." };

      if (target.isRat) {
        const updatedMembers = members.map((m) => m.id === memberId ? { ...m, alive: false, isRat: false } : m);
        set({
          mafiaMembers: updatedMembers,
          mafiaStanding: clamp((state.mafiaStanding || 0) + 20),
        });
        return { ok: true, outcome: `Correct! ${target.name} was the rat. They've been dealt with.`, title: "Rat Spotter", emoji: "🐀", died: false };
      }

      const isGodfather = state.mafiaRank === "godfather";
      if (isGodfather) {
        return { ok: true, outcome: "Wrong accusation, but as the boss nobody questions you.", title: "Wrong Call", emoji: "🤷", died: false };
      }

      const retaliation = chance(0.5);
      if (retaliation) {
        const dmg = rand(10, 25);
        const newHealth = clamp((state.stats?.health || 50) - dmg);
        set({
          stats: { ...(state.stats || {}), health: newHealth },
          mafiaStanding: clamp((state.mafiaStanding || 0) - 15),
        });
        if (newHealth <= 0) {
          set({ isAlive: false, causeOfDeath: "killed by family for false rat accusation" });
          return { ok: true, outcome: "Wrong! Family attacked you for the false accusation.", title: "Death", emoji: "💀", died: true };
        }
        return { ok: true, outcome: `Wrong! Family beat you for the false accusation. (-${dmg} health)`, title: "Wrong Accusation", emoji: "💢", died: false };
      }

      set({ mafiaStanding: clamp((state.mafiaStanding || 0) - 10) });
      return { ok: true, outcome: "Wrong accusation. Standing dropped.", title: "Wrong Accusation", emoji: "❌", died: false };
    },

    /**
     * Become a rat / informant (voluntary or after arrest).
     * @param {boolean} [voluntary=true] - Whether this is voluntary or forced by police
     * @returns {{ok: boolean, outcome?: string, title?: string, emoji?: string, died?: boolean, reason?: string}}
     */
    mafiaBecomeRat: (voluntary = true) => {
      const state = getState();
      if (!state.mafiaFamily) return { ok: false, reason: "Not in a crime family." };
      if (state.mafiaIsRat) return { ok: false, reason: "Already an informant." };

      const deadline = rand(3, 5);
      set({
        mafiaIsRat: true,
        mafiaRatEvidence: 0,
        mafiaRatDeadline: deadline,
      });

      const reason = voluntary ? "You chose to become an informant." : "Accepted the police deal. You are now a confidential informant.";
      return { ok: true, outcome: `${reason} Collect enough evidence within ${deadline} years.`, title: "Informant", emoji: "🐀", died: false };
    },

    /**
     * Collect evidence against a family member (rat action).
     * @param {string} memberId - Target member to snitch on
     * @returns {{ok: boolean, outcome?: string, title?: string, emoji?: string, died?: boolean, reason?: string}}
     */
    mafiaCollectEvidence: (memberId) => {
      const state = getState();
      if (!state.mafiaFamily) return { ok: false, reason: "Not in a crime family." };
      if (!state.mafiaIsRat) return { ok: false, reason: "Not an informant." };

      const members = state.mafiaMembers || [];
      const target = members.find((m) => m.id === memberId && m.alive);
      if (!target) return { ok: false, reason: "Target not found." };

      const detected = chance(0.12);
      if (detected) {
        const escape = chance(0.4);
        if (!escape) {
          const dmg = rand(30, 50);
          const newHealth = clamp((state.stats?.health || 50) - dmg);
          set({ stats: { ...(state.stats || {}), health: newHealth } });
          if (newHealth <= 0) {
            set({ isAlive: false, causeOfDeath: "exposed as a rat and whacked" });
            return { ok: true, outcome: "Exposed as a rat! The family had you whacked.", title: "Whacked", emoji: "💀", died: true };
          }
          set({ mafiaIsRat: false, mafiaRatEvidence: 0, mafiaStanding: clamp((state.mafiaStanding || 0) - 40) });
          return { ok: true, outcome: `Exposed as a rat! Barely survived the beating. (-${dmg} health)`, title: "Exposed", emoji: "🔪", died: false };
        }
        return { ok: true, outcome: "Someone got suspicious but you talked your way out.", title: "Close Call", emoji: "😰", died: false };
      }

      const evidenceGain = rand(15, 30);
      const newEvidence = Math.min(100, (state.mafiaRatEvidence || 0) + evidenceGain);
      set({ mafiaRatEvidence: newEvidence });

      if (newEvidence >= 100) {
        return { ok: true, outcome: `Evidence collected (${newEvidence}%). You have enough! Turn it in to police.`, title: "Evidence Complete", emoji: "📋", died: false };
      }
      return { ok: true, outcome: `Collected evidence against ${target.name}. Progress: ${newEvidence}%.`, title: "Evidence Gathered", emoji: "🕵️", died: false };
    },

    /**
     * Turn in collected evidence to police (triggers WITSEC option).
     * @returns {{ok: boolean, outcome?: string, title?: string, emoji?: string, died?: boolean, reason?: string}}
     */
    mafiaTurnInEvidence: () => {
      const state = getState();
      if (!state.mafiaIsRat) return { ok: false, reason: "Not an informant." };
      if ((state.mafiaRatEvidence || 0) < 100) return { ok: false, reason: `Need 100% evidence. Currently at ${state.mafiaRatEvidence || 0}%.` };

      set({
        mafiaIsRat: false,
        mafiaRatEvidence: 0,
        mafiaRatDeadline: 0,
        mafiaFamily: null,
        mafiaRank: null,
        mafiaMadeMan: false,
        mafiaOathTaken: false,
        mafiaMembers: [],
        mafiaStanding: 0,
        mafiaNotoriety: 0,
        mafiaYearsInFamily: 0,
        mafiaContribution: 0,
        criminalRecord: [],
      });

      return { ok: true, outcome: "Evidence turned in. All charges dropped. The family has been indicted. You can now enter Witness Protection.", title: "Evidence Delivered", emoji: "🚨", died: false };
    },

    /**
     * Enter the Witness Protection Program after turning in evidence.
     * @param {string} newCountry - Country to relocate to
     * @returns {{ok: boolean, outcome?: string, title?: string, emoji?: string, died?: boolean, reason?: string}}
     */
    mafiaEnterWitsec: (newCountry) => {
      const state = getState();
      if (state.mafiaFamily) return { ok: false, reason: "Must turn in evidence and leave the family first." };
      if (state.mafiaWitsec) return { ok: false, reason: "Already in witness protection." };

      set({
        mafiaWitsec: true,
        mafiaWitsecCountry: newCountry,
      });

      return { ok: true, outcome: `Entered Witness Protection. Relocated to ${newCountry} with a new identity.`, title: "WITSEC", emoji: "🛡️", died: false };
    },

    /**
     * Handle a rival family encounter.
     * @param {"attack"|"reason"|"beg"|"run"} response - Player's response
     * @returns {{ok: boolean, outcome?: string, title?: string, emoji?: string, died?: boolean, reason?: string}}
     */
    mafiaRivalEncounter: (response) => {
      const state = getState();
      if (!state.isAlive) return { ok: false, reason: "You are dead." };

      if (response === "attack") {
        const success = chance(0.45);
        if (success) {
          set({ mafiaNotoriety: clamp((state.mafiaNotoriety || 0) + 8) });
          return { ok: true, outcome: "Attacked the rival and won. They won't bother you again.", title: "Rival Defeated", emoji: "⚔️", died: false };
        }
        const dmg = rand(25, 50);
        const newHealth = clamp((state.stats?.health || 50) - dmg);
        set({ stats: { ...(state.stats || {}), health: newHealth } });
        if (newHealth <= 0) {
          set({ isAlive: false, causeOfDeath: "killed by a rival family member" });
          return { ok: true, outcome: "Attacked the rival but they overpowered you.", title: "Death", emoji: "💀", died: true };
        }
        return { ok: true, outcome: `Lost the fight. (-${dmg} health)`, title: "Fight Lost", emoji: "💢", died: false };
      }

      if (response === "reason") {
        const success = chance(0.35);
        if (success) {
          return { ok: true, outcome: "Talked your way out. They let you go.", title: "Reasoned", emoji: "🗣️", died: false };
        }
        const dmg = rand(15, 35);
        const newHealth = clamp((state.stats?.health || 50) - dmg);
        set({ stats: { ...(state.stats || {}), health: newHealth } });
        if (newHealth <= 0) {
          set({ isAlive: false, causeOfDeath: "killed by a rival family member" });
          return { ok: true, outcome: "They didn't want to talk.", title: "Death", emoji: "💀", died: true };
        }
        return { ok: true, outcome: `Reasoning failed. They attacked you. (-${dmg} health)`, title: "Reasoning Failed", emoji: "😰", died: false };
      }

      if (response === "beg") {
        const success = chance(0.25);
        if (success) {
          set({ mafiaStanding: clamp((state.mafiaStanding || 0) - 10) });
          return { ok: true, outcome: "Begged for your life. They showed mercy. Standing dropped.", title: "Mercy", emoji: "🙏", died: false };
        }
        const dmg = rand(20, 40);
        const newHealth = clamp((state.stats?.health || 50) - dmg);
        set({ stats: { ...(state.stats || {}), health: newHealth } });
        if (newHealth <= 0) {
          set({ isAlive: false, causeOfDeath: "killed by a rival family member" });
          return { ok: true, outcome: "They showed no mercy.", title: "Death", emoji: "💀", died: true };
        }
        return { ok: true, outcome: `Begging didn't help. (-${dmg} health)`, title: "No Mercy", emoji: "💢", died: false };
      }

      // run
      const success = chance(0.5);
      if (success) {
        return { ok: true, outcome: "Ran for your life and escaped.", title: "Escaped", emoji: "🏃", died: false };
      }
      const dmg = rand(15, 30);
      const newHealth = clamp((state.stats?.health || 50) - dmg);
      set({ stats: { ...(state.stats || {}), health: newHealth } });
      if (newHealth <= 0) {
        set({ isAlive: false, causeOfDeath: "killed by a rival family member while fleeing" });
        return { ok: true, outcome: "Couldn't outrun them.", title: "Death", emoji: "💀", died: true };
      }
      return { ok: true, outcome: `Caught while running. (-${dmg} health)`, title: "Caught", emoji: "💢", died: false };
    },

    /**
     * Annual tick for mafia members. Called each year while in a family.
     * Handles earnings, contribution check, events, rat deadline, stress, and WITSEC calling cards.
     * @returns {{ok: boolean, outcome?: string, title?: string, emoji?: string, died?: boolean, reason?: string}}
     */
    mafiaAnnualTick: () => {
      const state = getState();
      if (!state.mafiaFamily) return { ok: false, reason: "Not in a crime family." };
      if (!state.isAlive) return { ok: false, reason: "You are dead." };

      const family = getFamilyObj(state.mafiaFamily);
      const rankObj = getRankObj(state.mafiaRank);
      let standing = state.mafiaStanding || 0;
      let notoriety = state.mafiaNotoriety || 0;
      let stress = state.mafiaStress || 0;
      let money = state.money || 0;
      let contribution = state.mafiaContribution || 0;
      let yearsInFamily = (state.mafiaYearsInFamily || 0) + 1;
      let members = [...(state.mafiaMembers || [])];
      let outcome = "";
      let emoji = "🏛️";
      let title = "Family Year";
      let died = false;
      let pendingHit = state.mafiaPendingHit;
      let ratDeadline = state.mafiaRatDeadline || 0;
      let isRat = state.mafiaIsRat || false;
      let stats = { ...(state.stats || { health: 50, happiness: 50, smarts: 50, looks: 50 }) };

      // Annual earnings based on rank
      const baseEarnings = rand(20000, 80000);
      const earnings = Math.floor(baseEarnings * rankObj.earningsMultiplier);
      money += earnings;

      // Godfather has no contribution requirement
      if (rankObj.rank !== 1) {
        const requiredContribution = Math.floor(earnings * 0.3);
        contribution += requiredContribution;
        money -= requiredContribution;
      }

      // Stress from rank
      if (rankObj.rank <= 2) {
        stress = clamp(stress + rand(5, 12));
        if (stress > 70) {
          stats.health = clamp(stats.health - rand(2, 5));
        }
      } else {
        stress = clamp(stress + rand(1, 4));
      }

      // Rat deadline check
      if (isRat && ratDeadline > 0) {
        ratDeadline -= 1;
        if (ratDeadline <= 0 && (state.mafiaRatEvidence || 0) < 100) {
          isRat = false;
          outcome += " Informant deadline expired. Deal is off. ";
          emoji = "⏰";
          title = "Deadline Expired";
        }
      }

      // Standing natural drift
      standing = clamp(standing + rand(-2, 3));

      // Contribution check — low earners get punished
      if (rankObj.rank !== 1 && yearsInFamily > 1 && contribution < 5000 && chance(0.3)) {
        const punishment = chance(0.2);
        if (punishment) {
          const dmg = rand(10, 25);
          stats.health = clamp(stats.health - dmg);
          if (stats.health <= 0) {
            set({ isAlive: false, causeOfDeath: "killed by the boss for not earning enough" });
            return { ok: true, outcome: "Boss had you killed for not contributing enough.", title: "Whacked", emoji: "💀", died: true };
          }
          outcome += ` Boss punished you for low earnings. (-${dmg} health) `;
          standing = clamp(standing - 10);
        } else {
          outcome += " Boss warned you about low contributions. ";
          standing = clamp(standing - 5);
        }
      }

      // Random event roll
      const event = pick(MAFIA_EVENTS);
      switch (event.id) {
        case "boss_task": {
          if (rankObj.rank >= 4) {
            pendingHit = "assigned";
            outcome += "Boss assigned you a hit. Use mafiaDoHit() to respond.";
            emoji = "📋";
            title = "Boss Task";
          } else {
            outcome += "Managed family operations this year.";
          }
          break;
        }
        case "extortion_opportunity": {
          outcome += "An extortion opportunity arose. Use mafiaDoExtortion() to act.";
          emoji = "💰";
          title = "Extortion Opportunity";
          break;
        }
        case "rat_suspicion": {
          const hasRat = members.some((m) => m.isRat && m.alive);
          if (!hasRat && chance(0.15)) {
            const candidate = members.find((m) => m.alive && !m.isRat);
            if (candidate) {
              members = members.map((m) => m.id === candidate.id ? { ...m, isRat: true } : m);
            }
          }
          if (members.some((m) => m.isRat && m.alive)) {
            outcome += "Rumors of a rat in the family. Someone is collecting evidence.";
            emoji = "🐀";
            title = "Rat Suspicion";
          } else {
            outcome += "Family is tight. No suspicions this year.";
          }
          break;
        }
        case "rival_encounter": {
          if (chance(0.3)) {
            outcome += "A rival family member confronted you. Use mafiaRivalEncounter() to respond.";
            emoji = "⚔️";
            title = "Rival Encounter";
          } else {
            outcome += "Quiet year on the rival front.";
          }
          break;
        }
        case "family_war": {
          if (chance(0.1)) {
            outcome += "Rival family whacked one of your real family members.";
            emoji = "🔫";
            title = "Family War";
            stats.happiness = clamp(stats.happiness - rand(15, 30));
          } else {
            outcome += "Tensions with the rival family but no casualties.";
          }
          break;
        }
        case "sting_operation": {
          const ratActive = members.some((m) => m.isRat && m.alive);
          if (ratActive && chance(0.2)) {
            outcome += "FBI sting operation! The family is under indictment. Use mafiaBecomeRat(false) to accept a deal or face racketeering charges.";
            emoji = "🚨";
            title = "Sting Operation";
          } else {
            outcome += "Law enforcement sniffing around but nothing stuck.";
          }
          break;
        }
        case "promotion_opportunity": {
          if (standing > 50 && notoriety > 30) {
            outcome += "Your reputation is growing. Promotion may be near. Use mafiaCheckPromotion().";
            emoji = "⬆️";
            title = "Promotion Opportunity";
          } else {
            outcome += "Keep building your reputation.";
          }
          break;
        }
        case "made_man_ceremony": {
          if (state.mafiaRank === "associate" && !state.mafiaMadeMan && yearsInFamily >= 2) {
            pendingHit = "murder_task";
            outcome += "Boss assigned you a murder task for the made-man ceremony. Complete it and use mafiaCompleteMadeManCeremony().";
            emoji = "🤝";
            title = "Made Man Ceremony";
          } else {
            outcome += "Family business as usual.";
          }
          break;
        }
        case "disguise_shop": {
          outcome += "Boss asked you to set up a front business for the family.";
          emoji = "🏪";
          title = "Front Business";
          standing = clamp(standing + 3);
          break;
        }
        case "culture_event": {
          outcome += family ? `Attended a ${family.name} cultural gathering. Bonds strengthened.` : "Attended a family gathering.";
          emoji = "🎭";
          title = "Culture Event";
          standing = clamp(standing + 2);
          stats.happiness = clamp(stats.happiness + rand(2, 5));
          break;
        }
      }

      // WITSEC calling card check (post-witsec threat)
      if (state.mafiaWitsec && chance(0.1)) {
        const rivalFamily = getFamilyObj(state.mafiaRivalFamily) || family;
        if (rivalFamily) {
          const card = pick(rivalFamily.callingCards);
          outcome = `Found a calling card: "${card}". A former associate is looking for you.`;
          emoji = "⚠️";
          title = "Calling Card";
        }
      }

      // Reset annual contribution tracker
      set({
        mafiaStanding: standing,
        mafiaNotoriety: notoriety,
        mafiaStress: stress,
        money,
        mafiaContribution: 0,
        mafiaYearsInFamily: yearsInFamily,
        mafiaMembers: members,
        mafiaPendingHit: pendingHit,
        mafiaRatDeadline: ratDeadline,
        mafiaIsRat: isRat,
        stats,
      });

      return { ok: true, outcome: outcome || `Year ${yearsInFamily} in the ${family ? family.name : "family"}. Earned $${earnings.toLocaleString()}.`, title, emoji, died };
    },
  };
}
