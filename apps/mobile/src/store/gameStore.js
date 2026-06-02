import { create } from "zustand";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { generateCharacter, generatePersonName } from "../data/names";
import { LIFE_EVENTS } from "../data/events";
import { createCareerSlice } from "../systems/career";
import { createRelationshipsSlice } from "../systems/relationships";
import { createCrimeSlice } from "../systems/crime";
import { createActivitiesSlice } from "../systems/activities";
import { createAssetsSlice } from "../systems/assets";
import { createPoliticsSlice } from "../systems/politics";
import { createFameSlice } from "../systems/fame";
import { createRoyaltySlice } from "../systems/royalty";

// ─── Constants ───────────────────────────────────────────────────────────────

export const RELATIONSHIP_STATUS = {
  SINGLE: "Single",
  DATING: "Dating",
  MARRIED: "Married 💍",
  DIVORCED: "Divorced",
  WIDOWED: "Widowed",
};

export const CAREER_LEVELS = {
  NONE: { label: "Unemployed", emoji: "🪑", tier: 0, salary: 0 },
  ENTRY: { label: "Entry Level", emoji: "📋", tier: 1, salary: 22000 },
  MID: { label: "Mid-Level", emoji: "💼", tier: 2, salary: 48000 },
  SENIOR: { label: "Senior", emoji: "🏅", tier: 3, salary: 95000 },
  EXEC: { label: "Executive", emoji: "🏆", tier: 4, salary: 220000 },
  LEGEND: { label: "Legend", emoji: "👑", tier: 5, salary: 600000 },
};

export const EDUCATION_LEVELS = {
  NONE: { label: "Pre-school", emoji: "🧸", tier: 0 },
  ELEMENTARY: { label: "Elementary", emoji: "🎒", tier: 1 },
  MIDDLE: { label: "Middle School", emoji: "📓", tier: 2 },
  HIGH: { label: "High School", emoji: "🎓", tier: 3 },
  UNIVERSITY: { label: "University", emoji: "🏛️", tier: 4 },
  GRADUATE: { label: "Graduate", emoji: "📜", tier: 5 },
};

const STORAGE_KEY = "@another_life:save_v2";
const ARCHIVE_KEY = "@another_life:archive_v2";
const CLOUD_ID_KEY = "@another_life:cloud_device_id";
const CLOUD_API = "https://anotherlife.tech/api/saves";

async function getOrCreateDeviceId() {
  let id = await AsyncStorage.getItem(CLOUD_ID_KEY);
  if (!id) {
    id = "xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx".replace(/[xy]/g, (c) => {
      const r = (Math.random() * 16) | 0;
      return (c === "x" ? r : (r & 0x3) | 0x8).toString(16);
    });
    await AsyncStorage.setItem(CLOUD_ID_KEY, id);
  }
  return id;
}

// Default state for all system slices — used to reset on new game / resetLife
const SLICE_DEFAULT_STATE = {
  // Career slice
  currentJob: null,
  jobPerformance: 50,
  jobYearsInRole: 0,
  jobYearsInCompany: 0,
  jobHoursPerWeek: 40,
  supervisorRelationship: 50,
  isRetired: false,
  pension: 0,
  partTimeJob: null,
  sideHustle: null,
  educationLevel: null,
  enrolledSchool: null,
  schoolYearsRemaining: 0,
  fame: 0,
  mentor: null,
  completedEducation: [],
  freelanceGig: null,
  // Relationships slice
  relationships: [],
  pets: [],
  pregnancies: [],
  marriedTo: null,
  datingId: null,
  engagedId: null,
  exes: [],
  anniversaryYear: null,
  prenupSigned: false,
  // Crime slice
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
  // Activities slice
  addictions: {},
  drivingLicense: false,
  hobbies: [],
  vacationHistory: [],
  substancesUsed: {},
  lotteryTicketsThisYear: 0,
  lastTherapy: null,
  // Assets slice
  housesOwned: [],
  carsOwned: [],
  businessesOwned: [],
  investments: [],
  insurances: {},
  debts: [],
  totalDebt: 0,
  netWorth: 0,
  bankruptcyHistory: [],
  lastAssetTickAge: -1,
};

// ─── Default state ───────────────────────────────────────────────────────────

const DEFAULT_STATE = {
  // Identity
  name: "",
  country: "",
  flag: "",
  gender: "",
  age: 0,

  // Stats (0–100)
  stats: { health: 100, happiness: 50, smarts: 50, looks: 60 },

  // Money & possessions
  money: 0, // actual $
  wealth: 0, // 0–100 derived display
  possessions: [], // [{id, emoji, name, value, ageBought}]

  // Relationships
  relationship: RELATIONSHIP_STATUS.SINGLE,
  partner: null, // {name, mood, ageMet, since}
  parents: [], // [{name, role, alive, mood}]
  children: [], // [{name, age, mood, ageBorn}]
  friends: [], // [{name, mood, since}]

  // Career & education
  career: CAREER_LEVELS.NONE,
  education: EDUCATION_LEVELS.NONE,

  // Story
  eventLog: [],
  usedEventIds: [],
  choiceCount: 0,
  lifeMoments: [],
  activityCount: 0,

  // Death tracking
  lowestHealth: 100,
  peakWealth: 0,
  peakMoney: 0,
  causeOfDeath: "",
  isAlive: true,
  pendingEvent: null,

  // Meta
  hydrated: false,
};

// ─── Helpers ─────────────────────────────────────────────────────────────────

function clamp(val, min = 0, max = 100) {
  return Math.max(min, Math.min(max, val));
}

function moneyToWealth(money) {
  // Map money ($) to a 0–100 wealth display on a log curve
  if (money <= 0) return 0;
  if (money >= 5_000_000) return 100;
  // log scale: $1k → 25, $10k → 40, $100k → 60, $1M → 80, $5M → 100
  const v = Math.log10(money + 1) * 14;
  return clamp(Math.round(v));
}

function eventRequiresMet(req, ctx) {
  if (!req) return true;
  if (typeof req === "function") {
    try { return !!req(ctx); } catch { return false; }
  }
  if (typeof req === "object") {
    for (const [key, need] of Object.entries(req)) {
      if (key === "kids" || key === "children") {
        const hasKids = (ctx.children?.length || 0) > 0;
        if (need ? !hasKids : hasKids) return false;
      } else if (key === "married") {
        const isMarried = !!ctx.marriedTo || /married/i.test(ctx.relationship || "");
        if (need ? !isMarried : isMarried) return false;
      } else if (key === "career") {
        const tier = ctx.career?.tier ?? 0;
        if (tier < need) return false;
      } else {
        const val = ctx[key];
        if (typeof need === "boolean") {
          if (need ? !val : val) return false;
        } else if ((val ?? 0) < need) {
          return false;
        }
      }
    }
    return true;
  }
  return true;
}

function pickRandomEvent(age, usedIds, ctx) {
  const eligible = LIFE_EVENTS.filter((e) => {
    if (age < e.minAge || age > e.maxAge) return false;
    if (usedIds.includes(e.id)) return false;
    if (!eventRequiresMet(e.requires, ctx)) return false;
    return true;
  });
  if (!eligible.length) return null;
  return eligible[Math.floor(Math.random() * eligible.length)];
}

function getDeathCause(stats, age) {
  if (age < 20) return "a tragic accident";
  if (age < 40) {
    if (stats.health < 20) return "deteriorating health";
    return "unforeseen circumstances";
  }
  if (age < 65) {
    if (stats.health < 30) return "a serious illness";
    if (stats.happiness < 20) return "a broken spirit";
    return "a sudden health event";
  }
  const causes = [
    "peacefully in their sleep",
    "surrounded by loved ones",
    "after a full and remarkable life",
    "quietly, at home",
    "with a smile on their face",
  ];
  return causes[Math.floor(Math.random() * causes.length)];
}

function naturalLifeDrift(age, stats, money, career) {
  // Salary income + small expenses
  const yearlyIncome = career.salary || 0;
  // Minors are dependents: parents cover living costs. Small, never-negative allowance.
  const isDependent = age < 18;
  const yearlyExpense = isDependent ? 0 : 8000 + age * 120; // grows with age
  const moneyDelta = isDependent
    ? Math.round(Math.random() * 150)
    : yearlyIncome - yearlyExpense + (Math.random() - 0.5) * 1500;

  // Natural health decline steepens with age
  const healthDecline =
    age > 60
      ? -1.5 - Math.random() * 0.8
      : age > 40
        ? -0.8 - Math.random() * 0.6
        : -0.3 - Math.random() * 0.4;

  // Happiness influenced by money + relationships
  const moneyBonus = money > 200_000 ? 0.4 : money < 0 ? -0.5 : 0;
  const happinessDrift = moneyBonus + (Math.random() - 0.45) * 1.5;

  // Smarts grows until 35, then slowly declines
  const smartsDrift =
    age < 35
      ? (Math.random() - 0.2) * 0.9
      : age > 70
        ? -Math.random() * 0.5
        : (Math.random() - 0.4) * 0.6;

  // Looks peak at 25, decline slowly after 35
  const looksDrift =
    age < 25
      ? (Math.random() - 0.3) * 0.8
      : age > 35
        ? -Math.random() * 0.7
        : (Math.random() - 0.5) * 0.5;

  return {
    health: healthDecline,
    happiness: happinessDrift,
    smarts: smartsDrift,
    looks: looksDrift,
    money: moneyDelta,
  };
}

function maybeProgressCareer(age, smarts, education, currentCareer) {
  if (age < 16) return currentCareer;
  const tier = currentCareer.tier;
  const eduBonus = (education?.tier || 0) * 0.04;
  const chance = (smarts / 100) * 0.18 + eduBonus;
  if (Math.random() < chance) {
    if (tier === 0 && age >= 16) return CAREER_LEVELS.ENTRY;
    if (tier === 1 && age >= 22) return CAREER_LEVELS.MID;
    if (tier === 2 && age >= 30) return CAREER_LEVELS.SENIOR;
    if (tier === 3 && age >= 42 && (education?.tier || 0) >= 4)
      return CAREER_LEVELS.EXEC;
    if (tier === 4 && age >= 55) return CAREER_LEVELS.LEGEND;
  }
  return currentCareer;
}

function maybeProgressEducation(age, currentEdu) {
  // Auto-progresses with age — feels more authentic than user-driven enrollment
  if (age >= 6 && currentEdu.tier < 1) return EDUCATION_LEVELS.ELEMENTARY;
  if (age >= 11 && currentEdu.tier < 2) return EDUCATION_LEVELS.MIDDLE;
  if (age >= 14 && currentEdu.tier < 3) return EDUCATION_LEVELS.HIGH;
  return currentEdu;
}

function maybeChangeRelationship(age, happiness, looks, relationship, partner) {
  if (age < 16) return { relationship, partner };
  const r = Math.random();
  const charm = (happiness + looks) / 200; // 0–1

  if (relationship === RELATIONSHIP_STATUS.SINGLE) {
    if (r < 0.06 + charm * 0.08 && age >= 16) {
      return {
        relationship: RELATIONSHIP_STATUS.DATING,
        partner: {
          name: generatePersonName(),
          mood: 70,
          ageMet: age,
          since: age,
        },
      };
    }
  } else if (relationship === RELATIONSHIP_STATUS.DATING) {
    if (r < 0.1) {
      return {
        relationship: RELATIONSHIP_STATUS.MARRIED,
        partner: { ...(partner || { name: generatePersonName() }), since: age },
      };
    }
    if (r < 0.04) return { relationship: RELATIONSHIP_STATUS.SINGLE, partner: null };
  } else if (relationship === RELATIONSHIP_STATUS.MARRIED) {
    if (r < 0.025 && (happiness < 40 || (partner?.mood || 60) < 30))
      return { relationship: RELATIONSHIP_STATUS.DIVORCED, partner: null };
    if (r < 0.012 && age > 60)
      return { relationship: RELATIONSHIP_STATUS.WIDOWED, partner: null };
  } else if (relationship === RELATIONSHIP_STATUS.DIVORCED) {
    if (r < 0.05)
      return {
        relationship: RELATIONSHIP_STATUS.DATING,
        partner: {
          name: generatePersonName(),
          mood: 65,
          ageMet: age,
          since: age,
        },
      };
  }
  return { relationship, partner };
}

function maybeMakeFriends(age, friends) {
  if (Math.random() < 0.06 && friends.length < 6) {
    return [
      ...friends,
      { name: generatePersonName(), mood: 60 + Math.floor(Math.random() * 30), since: age },
    ];
  }
  return friends;
}

function ageRelationshipsBy1(age, partner, parents, children, friends) {
  // Mood drift on relationships
  const driftMood = (m) =>
    clamp(m + (Math.random() - 0.5) * 4 + (Math.random() < 0.05 ? -8 : 0));

  const newPartner = partner ? { ...partner, mood: driftMood(partner.mood ?? 70) } : partner;

  // Parents may pass away
  const newParents = parents.map((p) => {
    if (!p.alive) return p;
    const baseAge = (p.bornEarlier || 28) + age; // p was X older
    const deathChance =
      baseAge > 90 ? 0.18 : baseAge > 75 ? 0.06 : baseAge > 60 ? 0.02 : 0.003;
    if (Math.random() < deathChance) return { ...p, alive: false };
    return { ...p, mood: driftMood(p.mood ?? 70) };
  });

  // Children grow + friends drift
  const newChildren = children.map((c) => ({
    ...c,
    age: c.age + 1,
    mood: driftMood(c.mood ?? 70),
  }));

  const newFriends = friends.map((f) => ({ ...f, mood: driftMood(f.mood ?? 60) }));

  return { newPartner, newParents, newChildren, newFriends };
}

// ─── Persistence ─────────────────────────────────────────────────────────────

async function persistState(state) {
  try {
    const slim = {
      ...state,
      pendingEvent: null,
      hydrated: true,
    };
    await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(slim));
  } catch {}
}

async function loadPersistedState() {
  try {
    const raw = await AsyncStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    return JSON.parse(raw);
  } catch {
    return null;
  }
}

async function archiveLife(life) {
  try {
    const raw = await AsyncStorage.getItem(ARCHIVE_KEY);
    const arr = raw ? JSON.parse(raw) : [];
    const entry = {
      id: Date.now().toString(),
      name: life.name,
      country: life.country,
      flag: life.flag,
      age: life.age,
      causeOfDeath: life.causeOfDeath,
      stats: life.stats,
      money: life.money,
      career: life.career,
      relationship: life.relationship,
      eventLogCount: (life.eventLog || []).length,
      timestamp: Date.now(),
      avgStat: Math.round(
        (life.stats.health + life.stats.happiness + life.stats.smarts + life.stats.looks) / 4,
      ),
    };
    const next = [entry, ...arr].slice(0, 50);
    await AsyncStorage.setItem(ARCHIVE_KEY, JSON.stringify(next));
    return next;
  } catch {
    return [];
  }
}

export async function loadArchive() {
  try {
    const raw = await AsyncStorage.getItem(ARCHIVE_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

export async function clearArchive() {
  await AsyncStorage.removeItem(ARCHIVE_KEY);
}

// ─── Store ───────────────────────────────────────────────────────────────────

export const useGameStore = create((set, get) => ({
  ...DEFAULT_STATE,
  // ─── BitLife system slices (career / relationships / crime) ───────────────
  // These are merged BEFORE the existing actions so any name collision
  // resolves in favor of the legacy gameStore action.
  ...createCareerSlice(set, get),
  ...createRelationshipsSlice(set, get),
  ...createCrimeSlice(set, get),
  ...createActivitiesSlice(set, get),
  ...createAssetsSlice(set, get),
  ...createPoliticsSlice(set, get),
  ...createFameSlice(set, get),
  ...createRoyaltySlice(set, get),

  hydrate: async () => {
    const persisted = await loadPersistedState();
    if (persisted && persisted.isAlive && persisted.name) {
      set({ ...DEFAULT_STATE, ...SLICE_DEFAULT_STATE, ...persisted, pendingEvent: null, hydrated: true });
    } else {
      const loaded = await get().loadFromCloud();
      if (!loaded) set({ hydrated: true });
    }
  },

  startNewGame: () => {
    const char = generateCharacter();
    const motherName = generatePersonName({ countryName: char.country });
    const fatherName = generatePersonName({ countryName: char.country });
    const startingMoney = Math.floor(Math.random() * 500);

    const fresh = {
      ...DEFAULT_STATE,
      ...SLICE_DEFAULT_STATE,
      name: char.name,
      country: char.country,
      flag: char.flag,
      gender: char.gender,
      stats: {
        health: 100,
        happiness: 40 + Math.floor(Math.random() * 30),
        smarts: 40 + Math.floor(Math.random() * 30),
        looks: 40 + Math.floor(Math.random() * 40),
      },
      money: startingMoney,
      wealth: moneyToWealth(startingMoney),
      relationship: RELATIONSHIP_STATUS.SINGLE,
      career: CAREER_LEVELS.NONE,
      education: EDUCATION_LEVELS.NONE,
      parents: [
        {
          name: motherName,
          role: "Mother",
          alive: true,
          mood: 80,
          bornEarlier: 25 + Math.floor(Math.random() * 15),
        },
        {
          name: fatherName,
          role: "Father",
          alive: true,
          mood: 75,
          bornEarlier: 27 + Math.floor(Math.random() * 18),
        },
      ],
      hydrated: true,
    };
    set(fresh);
    persistState(get());
  },

  ageUp: () => {
    const state = get();
    const {
      age,
      stats,
      money,
      career,
      education,
      relationship,
      partner,
      parents,
      children,
      friends,
      usedEventIds,
      isAlive,
    } = state;
    if (!isAlive) return;

    const newAge = age + 1;
    const drift = naturalLifeDrift(newAge, stats, money, career);

    const newStats = {
      health: clamp(stats.health + drift.health),
      happiness: clamp(stats.happiness + drift.happiness),
      smarts: clamp(stats.smarts + drift.smarts),
      looks: clamp(stats.looks + drift.looks),
    };
    const newMoney = Math.round(money + drift.money);
    const newWealth = moneyToWealth(newMoney);
    const newLowestHealth = Math.min(state.lowestHealth, newStats.health);
    const newPeakWealth = Math.max(state.peakWealth, newWealth);
    const newPeakMoney = Math.max(state.peakMoney, newMoney);

    const newEducation = maybeProgressEducation(newAge, education);
    const newCareer = maybeProgressCareer(newAge, newStats.smarts, newEducation, career);

    const relUpdate = maybeChangeRelationship(
      newAge,
      newStats.happiness,
      newStats.looks,
      relationship,
      partner,
    );

    // Age all relationships by 1
    const aged = ageRelationshipsBy1(
      newAge,
      relUpdate.partner,
      parents,
      children,
      friends,
    );
    let nextChildren = aged.newChildren;
    let nextFriends = maybeMakeFriends(newAge, aged.newFriends);
    let nextPartner = aged.newPartner;
    const nextParents = aged.newParents;

    // Maybe a child if married & 18+
    let bornChild = null;
    if (
      relUpdate.relationship === RELATIONSHIP_STATUS.MARRIED &&
      newAge >= 18 &&
      newAge <= 50 &&
      nextChildren.length < 5 &&
      Math.random() < 0.06
    ) {
      bornChild = {
        name: generatePersonName(),
        age: 0,
        mood: 80,
        ageBorn: newAge,
      };
      nextChildren = [...nextChildren, bornChild];
    }

    // Record milestones
    const newMoments = [...state.lifeMoments];
    if (newCareer.tier > career.tier) {
      newMoments.push({
        age: newAge,
        text: `Promoted to ${newCareer.label} ${newCareer.emoji}`,
        type: "career",
      });
    }
    if (newEducation.tier > education.tier) {
      newMoments.push({
        age: newAge,
        text: `Started ${newEducation.label} ${newEducation.emoji}`,
        type: "education",
      });
    }
    if (relUpdate.relationship !== relationship) {
      newMoments.push({
        age: newAge,
        text: `Status: ${relUpdate.relationship}${
          relUpdate.partner?.name ? ` with ${relUpdate.partner.name}` : ""
        }`,
        type: "relationship",
      });
    }
    if (bornChild) {
      newMoments.push({
        age: newAge,
        text: `Welcomed a child: ${bornChild.name} 👶`,
        type: "family",
      });
    }
    // Note newly deceased parents
    parents.forEach((p, i) => {
      if (p.alive && !nextParents[i].alive) {
        newMoments.push({
          age: newAge,
          text: `${p.role} ${p.name} passed away 🕊️`,
          type: "loss",
        });
      }
    });

    // Death check
    if (newStats.health <= 0 || newAge >= 105) {
      const causeOfDeath =
        newStats.health <= 0
          ? getDeathCause(newStats, newAge)
          : "old age, gracefully";
      const finalState = {
        age: newAge,
        stats: newStats,
        money: newMoney,
        wealth: newWealth,
        isAlive: false,
        causeOfDeath,
        lowestHealth: newLowestHealth,
        peakWealth: newPeakWealth,
        peakMoney: newPeakMoney,
        career: newCareer,
        education: newEducation,
        relationship: relUpdate.relationship,
        partner: relUpdate.partner,
        parents: nextParents,
        children: nextChildren,
        friends: nextFriends,
        lifeMoments: newMoments,
      };
      set(finalState);
      const merged = get();
      archiveLife(merged);
      persistState(merged);
      return { died: true };
    }

    // Event chance — rises with age
    const eventChance = Math.min(0.55, 0.32 + newAge / 200);
    let pendingEvent = null;
    if (Math.random() < eventChance) {
      pendingEvent = pickRandomEvent(newAge, usedEventIds, {
        ...state,
        age: newAge,
        stats: newStats,
        money: newMoney,
        education: newEducation,
        career: newCareer,
        relationship: relUpdate.relationship,
        children: nextChildren,
      });
    }

    set({
      age: newAge,
      stats: newStats,
      money: newMoney,
      wealth: newWealth,
      pendingEvent,
      lowestHealth: newLowestHealth,
      peakWealth: newPeakWealth,
      peakMoney: newPeakMoney,
      career: newCareer,
      education: newEducation,
      relationship: relUpdate.relationship,
      partner: relUpdate.partner,
      parents: nextParents,
      children: nextChildren,
      friends: nextFriends,
      lifeMoments: newMoments,
    });

    // ─── BitLife system annual ticks (additive — each slice mutates only its own keys) ───
    const tick = get();
    try { tick.careerAnnualTick && tick.careerAnnualTick(); } catch (e) { console.warn("careerAnnualTick", e); }
    try { tick.tickRelationships && tick.tickRelationships(); } catch (e) { console.warn("tickRelationships", e); }
    try { tick.prisonAnnualTick && tick.prisonAnnualTick(); } catch (e) { console.warn("prisonAnnualTick", e); }
    try { tick.fugitiveCheck && tick.fugitiveCheck(); } catch (e) { console.warn("fugitiveCheck", e); }
    try { tick.paroleDecay && tick.paroleDecay(); } catch (e) { console.warn("paroleDecay", e); }
    try { tick.activitiesAnnualTick && tick.activitiesAnnualTick(); } catch (e) { console.warn("activitiesAnnualTick", e); }
    try { tick.assetsAnnualTick && tick.assetsAnnualTick(); } catch (e) { console.warn("assetsAnnualTick", e); }
    try { tick.politicsAnnualTick && tick.politicsAnnualTick(); } catch (e) { console.warn("politicsAnnualTick", e); }
    try { tick.fameAnnualTick && tick.fameAnnualTick(); } catch (e) { console.warn("fameAnnualTick", e); }
    try { tick.royaltyAnnualTick && tick.royaltyAnnualTick(); } catch (e) { console.warn("royaltyAnnualTick", e); }

    persistState(get());
    get().syncToCloud();

    return { died: false, hasEvent: !!pendingEvent };
  },

  resolveEvent: (choiceIndex) => {
    const state = get();
    const { pendingEvent, stats, money, usedEventIds, eventLog, choiceCount, lifeMoments } =
      state;
    if (!pendingEvent) return;

    const choice = pendingEvent.choices[choiceIndex];
    const effects = choice.effects || {};

    const newStats = {
      health: clamp(stats.health + (effects.health || 0)),
      happiness: clamp(stats.happiness + (effects.happiness || 0)),
      smarts: clamp(stats.smarts + (effects.smarts || 0)),
      looks: clamp(stats.looks + (effects.looks || 0)),
    };
    const newMoney = Math.round(money + (effects.money || 0));
    const newWealth = moneyToWealth(newMoney);
    const newLowestHealth = Math.min(state.lowestHealth, newStats.health);
    const newPeakWealth = Math.max(state.peakWealth, newWealth);
    const newPeakMoney = Math.max(state.peakMoney, newMoney);

    const logEntry = {
      age: state.age,
      title: pendingEvent.title,
      emoji: pendingEvent.emoji,
      choice: choice.text,
      outcome: choice.outcome,
      effects,
    };

    const newMoments = [
      ...lifeMoments,
      {
        age: state.age,
        text: `${pendingEvent.emoji} ${pendingEvent.title}`,
        type: "event",
      },
    ];

    const died = newStats.health <= 0;
    const causeOfDeath = died ? "complications from a life event" : "";

    set({
      stats: newStats,
      money: newMoney,
      wealth: newWealth,
      pendingEvent: null,
      usedEventIds: [...usedEventIds, pendingEvent.id],
      eventLog: [...eventLog, logEntry],
      choiceCount: choiceCount + 1,
      lowestHealth: newLowestHealth,
      peakWealth: newPeakWealth,
      peakMoney: newPeakMoney,
      isAlive: !died,
      causeOfDeath,
      lifeMoments: newMoments,
    });

    if (died) {
      archiveLife(get());
    }
    persistState(get());

    return { died };
  },

  clearEvent: () => set({ pendingEvent: null }),

  // ─── Activities (BitLife-style always-available actions) ───────────────────

  doActivity: (activityId) => {
    const state = get();
    if (!state.isAlive) return { ok: false };

    const newStats = { ...state.stats };
    let newMoney = state.money;
    let outcome = "";
    let title = "";
    let emoji = "🎯";
    let possessions = [...state.possessions];
    let success = true;

    const chance = (p) => Math.random() < p;
    const rand = (a, b) => a + Math.floor(Math.random() * (b - a + 1));

    switch (activityId) {
      case "gym":
        if (state.age < 12) return { ok: false, reason: "Too young for the gym." };
        title = "Hit the gym";
        emoji = "🏋️";
        newStats.health = clamp(newStats.health + rand(2, 6));
        newStats.looks = clamp(newStats.looks + rand(1, 3));
        newStats.happiness = clamp(newStats.happiness + rand(0, 2));
        newMoney -= 30;
        outcome = "You felt the burn. Endorphins for days.";
        break;

      case "library":
        if (state.age < 6) return { ok: false, reason: "Learn to read first." };
        title = "Studied at the library";
        emoji = "📚";
        newStats.smarts = clamp(newStats.smarts + rand(2, 5));
        newStats.happiness = clamp(newStats.happiness - 1);
        outcome = "You learned something new today.";
        break;

      case "doctor":
        if (newMoney < 200) return { ok: false, reason: "Can't afford the doctor." };
        title = "Visited the doctor";
        emoji = "🩺";
        newStats.health = clamp(newStats.health + rand(8, 14));
        newMoney -= 200;
        outcome = "Clean bill of health. Mostly.";
        break;

      case "spa":
        if (newMoney < 150) return { ok: false, reason: "Can't afford the spa." };
        title = "Spa day";
        emoji = "💆";
        newStats.happiness = clamp(newStats.happiness + rand(4, 8));
        newStats.looks = clamp(newStats.looks + rand(2, 5));
        newMoney -= 150;
        outcome = "You feel reborn. Glowing.";
        break;

      case "party":
        if (state.age < 14) return { ok: false, reason: "Too young to party." };
        title = "Went out partying";
        emoji = "🎉";
        if (chance(0.18)) {
          newStats.health = clamp(newStats.health - rand(8, 14));
          newStats.happiness = clamp(newStats.happiness + rand(2, 6));
          newMoney -= rand(80, 200);
          outcome = "Brutal hangover. Worth it… probably.";
        } else {
          newStats.happiness = clamp(newStats.happiness + rand(5, 12));
          newStats.health = clamp(newStats.health - rand(1, 4));
          newMoney -= rand(40, 120);
          outcome = "What a night. Great vibes.";
        }
        break;

      case "meditate":
        title = "Meditated";
        emoji = "🧘";
        newStats.happiness = clamp(newStats.happiness + rand(2, 5));
        newStats.smarts = clamp(newStats.smarts + rand(0, 2));
        outcome = "Inner peace. Briefly.";
        break;

      case "job_hunt":
        if (state.age < 16) return { ok: false, reason: "Too young to work." };
        title = "Job hunting";
        emoji = "💼";
        if (state.career.tier === 0 && chance(0.55)) {
          set({ career: CAREER_LEVELS.ENTRY });
          outcome = "You landed an entry-level gig!";
        } else if (chance(0.2 + state.stats.smarts / 300)) {
          // Try a promotion
          const tiers = [
            CAREER_LEVELS.NONE,
            CAREER_LEVELS.ENTRY,
            CAREER_LEVELS.MID,
            CAREER_LEVELS.SENIOR,
            CAREER_LEVELS.EXEC,
            CAREER_LEVELS.LEGEND,
          ];
          const next = tiers[Math.min(5, state.career.tier + 1)];
          set({ career: next });
          outcome = `Big break — promoted to ${next.label}!`;
        } else {
          newStats.happiness = clamp(newStats.happiness - rand(1, 4));
          outcome = "No callbacks. Better luck next year.";
          success = false;
        }
        break;

      case "buy_car":
        if (newMoney < 15000) return { ok: false, reason: "Need at least $15,000." };
        title = "Bought a car";
        emoji = "🚗";
        newMoney -= 15000;
        possessions = [
          ...possessions,
          { id: "car_" + Date.now(), emoji: "🚗", name: "Car", value: 15000, ageBought: state.age },
        ];
        newStats.happiness = clamp(newStats.happiness + rand(4, 8));
        outcome = "Brand new ride. Smell of fresh leather.";
        break;

      case "buy_house":
        if (newMoney < 250000) return { ok: false, reason: "Need at least $250,000." };
        title = "Bought a house";
        emoji = "🏠";
        newMoney -= 250000;
        possessions = [
          ...possessions,
          { id: "house_" + Date.now(), emoji: "🏠", name: "House", value: 250000, ageBought: state.age },
        ];
        newStats.happiness = clamp(newStats.happiness + rand(8, 14));
        outcome = "Keys in hand. The mortgage is real, but so is the joy.";
        break;

      case "buy_yacht":
        if (newMoney < 1500000) return { ok: false, reason: "Need at least $1,500,000." };
        title = "Bought a yacht";
        emoji = "🛥️";
        newMoney -= 1500000;
        possessions = [
          ...possessions,
          { id: "yacht_" + Date.now(), emoji: "🛥️", name: "Yacht", value: 1500000, ageBought: state.age },
        ];
        newStats.happiness = clamp(newStats.happiness + rand(15, 25));
        outcome = "Christened her with champagne. Living the dream.";
        break;

      default:
        return { ok: false, reason: "Unknown activity." };
    }

    const newMoments = [
      ...state.lifeMoments,
      { age: state.age, text: `${emoji} ${title}`, type: "activity" },
    ];

    const logEntry = {
      age: state.age,
      title,
      emoji,
      choice: success ? "Did it" : "Tried it",
      outcome,
      effects: {},
    };

    const died = newStats.health <= 0;
    const causeOfDeath = died ? "an unfortunate activity" : state.causeOfDeath;

    set({
      stats: newStats,
      money: Math.round(newMoney),
      wealth: moneyToWealth(newMoney),
      possessions,
      lifeMoments: newMoments,
      eventLog: [...state.eventLog, logEntry],
      activityCount: state.activityCount + 1,
      lowestHealth: Math.min(state.lowestHealth, newStats.health),
      peakWealth: Math.max(state.peakWealth, moneyToWealth(newMoney)),
      peakMoney: Math.max(state.peakMoney, newMoney),
      isAlive: !died,
      causeOfDeath,
    });
    if (died) archiveLife(get());
    persistState(get());

    return { ok: true, outcome, title, emoji, died };
  },

  // ─── Relationship interactions ─────────────────────────────────────────────

  interactPartner: (kind) => {
    const s = get();
    if (!s.partner) return { ok: false, reason: "No partner." };
    const partner = { ...s.partner };
    const stats = { ...s.stats };
    let money = s.money;
    let outcome = "";
    let emoji = "💞";

    if (kind === "compliment") {
      partner.mood = clamp(partner.mood + 4 + Math.floor(Math.random() * 5));
      stats.happiness = clamp(stats.happiness + 2);
      outcome = `${partner.name} blushed.`;
      emoji = "💖";
    } else if (kind === "gift") {
      if (money < 100) return { ok: false, reason: "Need at least $100." };
      money -= 100;
      partner.mood = clamp(partner.mood + 8 + Math.floor(Math.random() * 5));
      stats.happiness = clamp(stats.happiness + 4);
      outcome = `${partner.name} loved the gift.`;
      emoji = "🎁";
    } else if (kind === "argue") {
      partner.mood = clamp(partner.mood - 8 - Math.floor(Math.random() * 8));
      stats.happiness = clamp(stats.happiness - 4);
      outcome = `${partner.name} stormed off.`;
      emoji = "💢";
    } else if (kind === "propose") {
      if (s.relationship !== RELATIONSHIP_STATUS.DATING)
        return { ok: false, reason: "Can only propose while dating." };
      if (partner.mood < 55)
        return { ok: false, reason: `${partner.name} isn't ready.` };
      set({
        relationship: RELATIONSHIP_STATUS.MARRIED,
        partner: { ...partner, since: s.age },
        stats: { ...stats, happiness: clamp(stats.happiness + 12) },
        money,
        lifeMoments: [
          ...s.lifeMoments,
          { age: s.age, text: `Married ${partner.name} 💍`, type: "relationship" },
        ],
      });
      persistState(get());
      return { ok: true, outcome: `${partner.name} said yes!`, emoji: "💍" };
    } else if (kind === "breakup") {
      set({
        relationship:
          s.relationship === RELATIONSHIP_STATUS.MARRIED
            ? RELATIONSHIP_STATUS.DIVORCED
            : RELATIONSHIP_STATUS.SINGLE,
        partner: null,
        stats: { ...stats, happiness: clamp(stats.happiness - 10) },
        lifeMoments: [
          ...s.lifeMoments,
          { age: s.age, text: `Broke up with ${partner.name}`, type: "relationship" },
        ],
      });
      persistState(get());
      return { ok: true, outcome: `It's over.`, emoji: "💔" };
    }

    set({
      partner,
      stats,
      money,
      wealth: moneyToWealth(money),
    });
    persistState(get());
    return { ok: true, outcome, emoji };
  },

  syncToCloud: async () => {
    try {
      const id = await getOrCreateDeviceId();
      const state = get();
      const gameState = { ...state, pendingEvent: null, hydrated: true };
      await fetch(CLOUD_API, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id, gameState }),
      });
    } catch {}
  },

  loadFromCloud: async () => {
    try {
      const id = await getOrCreateDeviceId();
      const res = await fetch(`${CLOUD_API}?id=${id}`);
      if (!res.ok) return false;
      const data = await res.json();
      const gs = data && data.gameState ? data.gameState : data;
      if (gs && gs.name) {
        set({ ...DEFAULT_STATE, ...SLICE_DEFAULT_STATE, ...gs, pendingEvent: null, hydrated: true });
        persistState(get());
        return true;
      }
      return false;
    } catch {
      return false;
    }
  },

  // Reset only the active life — archive stays
  resetLife: () => {
    set({ ...DEFAULT_STATE, ...SLICE_DEFAULT_STATE, hydrated: true });
    AsyncStorage.removeItem(STORAGE_KEY).catch(() => {});
  },
}));
