import { create } from "zustand";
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
import { createSocialMediaSlice } from "../systems/socialMedia";
import { createSpecialCareersSlice } from "../systems/specialCareers";
import { createMarriageAdvancedSlice } from "../systems/marriageAdvanced";
import { createLawsuitsExpandedSlice } from "../systems/lawsuitsExpanded";
import { createHobbiesProSlice } from "../systems/hobbiesPro";
import { createTimeMechanicsSlice } from "../systems/timeMechanics";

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
const CLOUD_API = "/api/saves";

function getOrCreateDeviceId() {
  let id = localStorage.getItem(CLOUD_ID_KEY);
  if (!id) {
    id = "xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx".replace(/[xy]/g, (c) => {
      const r = (Math.random() * 16) | 0;
      return (c === "x" ? r : (r & 0x3) | 0x8).toString(16);
    });
    localStorage.setItem(CLOUD_ID_KEY, id);
  }
  return id;
}

// Default state for all system slices
const SLICE_DEFAULT_STATE = {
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
  relationships: [],
  pets: [],
  pregnancies: [],
  marriedTo: null,
  datingId: null,
  engagedId: null,
  exes: [],
  anniversaryYear: null,
  prenupSigned: false,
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
  addictions: {},
  drivingLicense: false,
  hobbies: [],
  vacationHistory: [],
  substancesUsed: {},
  lotteryTicketsThisYear: 0,
  lastTherapy: null,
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
  // Social Media
  socialAccounts: {},
  socialMediaPostsLifetime: 0,
  onlyfansPrice: null,
  activeDiseasesFromTrolling: [],
  trollCount: 0,
  hasStalker: false,
  // Special Careers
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
  // Marriage Advanced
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
  // Lawsuits
  lawsuits: [],
  pendingSuitsAgainst: [],
  // Pro Hobbies
  proHobbyProgress: {},
  proHobbyFame: 0,
  proHobbyEventLog: [],
  proHobbyAnnualIncome: 0,
  // Time Mechanics
  timeMachineCharges: 0,
  timeMachineUnlimited: false,
  snapshots: [],
  saveSlots: [],
  currentSlotId: null,
  generationCount: 0,
  generationUnlimited: false,
  godModeEnabled: false,
  goldenPassport: false,
};

const DEFAULT_STATE = {
  name: "",
  country: "",
  flag: "",
  gender: "",
  age: 0,
  stats: { health: 100, happiness: 50, smarts: 50, looks: 60 },
  money: 0,
  wealth: 0,
  possessions: [],
  relationship: RELATIONSHIP_STATUS.SINGLE,
  partner: null,
  parents: [],
  children: [],
  friends: [],
  career: CAREER_LEVELS.NONE,
  education: EDUCATION_LEVELS.NONE,
  eventLog: [],
  usedEventIds: [],
  choiceCount: 0,
  lifeMoments: [],
  activityCount: 0,
  lowestHealth: 100,
  peakWealth: 0,
  peakMoney: 0,
  causeOfDeath: "",
  isAlive: true,
  pendingEvent: null,
  hydrated: false,
  traits: [],
  legacyInheritance: null,
};

// ─── Character Traits ────────────────────────────────────────────────────────

export const CHARACTER_TRAITS = [
  { id: "lucky", label: "Lucky", emoji: "🍀", desc: "Good outcomes happen more often. Events favor you.", rarity: "rare",
    startMod: {}, driftMod: { happiness: 0.5 } },
  { id: "unlucky", label: "Unlucky", emoji: "🌧️", desc: "Bad luck follows you everywhere.", rarity: "common",
    startMod: {}, driftMod: { happiness: -0.5 } },
  { id: "gifted", label: "Gifted", emoji: "🎓", desc: "Born with extraordinary intelligence.", rarity: "rare",
    startMod: { smarts: 20 }, driftMod: { smarts: 0.3 } },
  { id: "gorgeous", label: "Gorgeous", emoji: "✨", desc: "Looks that age slowly and open doors.", rarity: "rare",
    startMod: { looks: 25 }, driftMod: { looks: 0.2 } },
  { id: "sickly", label: "Sickly", emoji: "🤧", desc: "Poor constitution. Health declines faster.", rarity: "common",
    startMod: { health: -30 }, driftMod: { health: -0.4 } },
  { id: "wealthy_family", label: "Rich Family", emoji: "💰", desc: "Born into money. Starts with $50,000.", rarity: "uncommon",
    startMod: {}, moneyBonus: 50000, driftMod: { happiness: 0.3 } },
  { id: "street_smart", label: "Street Smart", emoji: "🧢", desc: "Practical smarts. Crime pays better.", rarity: "uncommon",
    startMod: { smarts: 10, looks: -5 }, driftMod: {} },
  { id: "charming", label: "Charming", emoji: "😊", desc: "People like you. Relationships form easily.", rarity: "uncommon",
    startMod: { happiness: 15, looks: 10 }, driftMod: { happiness: 0.4 } },
  { id: "iron_will", label: "Iron Will", emoji: "💪", desc: "Unbreakable discipline. Health holds longer.", rarity: "uncommon",
    startMod: { health: 10 }, driftMod: { health: 0.3 } },
  { id: "cursed", label: "Cursed", emoji: "💀", desc: "Everything costs more. Random events punish harder.", rarity: "rare",
    startMod: { happiness: -20, health: -10 }, driftMod: { health: -0.6, happiness: -0.6 } },
];

// ─── Helpers ─────────────────────────────────────────────────────────────────

function clamp(val, min = 0, max = 100) {
  return Math.max(min, Math.min(max, val));
}

function moneyToWealth(money) {
  if (money <= 0) return 0;
  if (money >= 5_000_000) return 100;
  const v = Math.log10(money + 1) * 14;
  return clamp(Math.round(v));
}

function eventRequiresMet(req, ctx) {
  if (!req) return true;
  // Function form: requires: (ctx) => boolean
  if (typeof req === "function") {
    try { return !!req(ctx); } catch { return false; }
  }
  // Object form: requires: { kids: true } | { married: true } | { career: 3 }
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
  // Weighted random: events with weight > 1 appear more often
  const totalWeight = eligible.reduce((s, e) => s + (e.weight || 1), 0);
  let rand = Math.random() * totalWeight;
  for (const e of eligible) {
    rand -= (e.weight || 1);
    if (rand <= 0) return e;
  }
  return eligible[eligible.length - 1];
}

function getDeathCause(stats, age) {
  const pick = (arr) => arr[Math.floor(Math.random() * arr.length)];
  if (age < 10) return pick(["a terrible childhood illness", "a tragic accident", "an unforeseen accident"]);
  if (age < 20) return pick(["a tragic accident", "a reckless moment", "a sudden illness", "an unfortunate event"]);
  if (age < 35) {
    if (stats.health < 20) return pick(["a serious health crisis", "a sudden collapse", "an extreme illness"]);
    if (stats.happiness < 20) return pick(["a broken heart", "despair", "a loss of will"]);
    return pick(["unforeseen circumstances", "a sudden accident", "an unexpected health event"]);
  }
  if (age < 55) {
    if (stats.health < 25) return pick(["a chronic illness", "organ failure", "a serious medical event"]);
    if (stats.happiness < 20) return pick(["a broken spirit", "exhaustion of the soul", "a profound sadness"]);
    return pick(["a heart attack", "a sudden stroke", "a surprise medical event", "an unforeseen accident"]);
  }
  if (age < 75) {
    if (stats.health < 30) return pick(["cancer", "heart disease", "a progressive illness", "kidney failure"]);
    if (stats.happiness < 25) return pick(["faded away quietly", "lost the will to continue", "a slow decline"]);
    return pick(["a stroke", "heart failure", "pneumonia", "a peaceful passing", "in their sleep"]);
  }
  // Old age
  const graceful = [
    "peacefully in their sleep",
    "surrounded by loved ones",
    "after a full and remarkable life",
    "quietly, at home, with family nearby",
    "with a smile on their face",
    "in their favourite chair",
    "under the afternoon sun",
    "holding the hand of someone they loved",
    "having eaten an excellent last meal",
    "at peace with the world",
  ];
  if (stats.health > 60 && stats.happiness > 60) return pick(graceful);
  if (stats.health < 30) return pick(["organ failure", "a long illness finally won", "a gradual decline", "complications"]);
  return pick(graceful.concat(["old age, gracefully", "after a long and well-lived life"]));
}

function naturalLifeDrift(age, stats, money, career, traits = []) {
  const traitMods = traits.reduce((acc, tid) => {
    const t = CHARACTER_TRAITS.find(t => t.id === tid);
    if (t?.driftMod) Object.entries(t.driftMod).forEach(([k, v]) => { acc[k] = (acc[k] || 0) + v; });
    return acc;
  }, {});
  const applyMod = (base, key) => base + (traitMods[key] || 0);
  const yearlyIncome = career.salary || 0;
  // Minors are dependents: parents cover living costs. They get a small,
  // never-negative allowance instead of an adult cost-of-living bill.
  const isDependent = age < 18;
  const yearlyExpense = isDependent ? 0 : 8000 + age * 120;
  const moneyDelta = isDependent
    ? Math.round(Math.random() * 150)
    : yearlyIncome - yearlyExpense + (Math.random() - 0.5) * 1500;
  const healthDecline =
    age > 60
      ? -1.5 - Math.random() * 0.8
      : age > 40
        ? -0.8 - Math.random() * 0.6
        : -0.3 - Math.random() * 0.4;
  const moneyBonus = money > 200_000 ? 0.4 : money < 0 ? -0.5 : 0;
  const happinessDrift = moneyBonus + (Math.random() - 0.45) * 1.5;
  const smartsDrift =
    age < 35
      ? (Math.random() - 0.2) * 0.9
      : age > 70
        ? -Math.random() * 0.5
        : (Math.random() - 0.4) * 0.6;
  const looksDrift =
    age < 25
      ? (Math.random() - 0.3) * 0.8
      : age > 35
        ? -Math.random() * 0.7
        : (Math.random() - 0.5) * 0.5;
  return { health: applyMod(healthDecline, 'health'), happiness: applyMod(happinessDrift, 'happiness'), smarts: applyMod(smartsDrift, 'smarts'), looks: applyMod(looksDrift, 'looks'), money: moneyDelta };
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
    if (tier === 3 && age >= 42 && (education?.tier || 0) >= 4) return CAREER_LEVELS.EXEC;
    if (tier === 4 && age >= 55) return CAREER_LEVELS.LEGEND;
  }
  return currentCareer;
}

function maybeProgressEducation(age, currentEdu) {
  if (age >= 6 && currentEdu.tier < 1) return EDUCATION_LEVELS.ELEMENTARY;
  if (age >= 11 && currentEdu.tier < 2) return EDUCATION_LEVELS.MIDDLE;
  if (age >= 14 && currentEdu.tier < 3) return EDUCATION_LEVELS.HIGH;
  return currentEdu;
}

function maybeChangeRelationship(age, happiness, looks, relationship, partner) {
  if (age < 16) return { relationship, partner };
  const r = Math.random();
  const charm = (happiness + looks) / 200;
  if (relationship === RELATIONSHIP_STATUS.SINGLE) {
    if (r < 0.06 + charm * 0.08 && age >= 16) {
      return { relationship: RELATIONSHIP_STATUS.DATING, partner: { name: generatePersonName(), mood: 70, ageMet: age, since: age } };
    }
  } else if (relationship === RELATIONSHIP_STATUS.DATING) {
    if (r < 0.1) return { relationship: RELATIONSHIP_STATUS.MARRIED, partner: { ...(partner || { name: generatePersonName() }), since: age } };
    if (r < 0.04) return { relationship: RELATIONSHIP_STATUS.SINGLE, partner: null };
  } else if (relationship === RELATIONSHIP_STATUS.MARRIED) {
    if (r < 0.025 && (happiness < 40 || (partner?.mood || 60) < 30)) return { relationship: RELATIONSHIP_STATUS.DIVORCED, partner: null };
    if (r < 0.012 && age > 60) return { relationship: RELATIONSHIP_STATUS.WIDOWED, partner: null };
  } else if (relationship === RELATIONSHIP_STATUS.DIVORCED) {
    if (r < 0.05) return { relationship: RELATIONSHIP_STATUS.DATING, partner: { name: generatePersonName(), mood: 65, ageMet: age, since: age } };
  }
  return { relationship, partner };
}

function maybeMakeFriends(age, friends) {
  if (Math.random() < 0.06 && friends.length < 6) {
    return [...friends, { name: generatePersonName(), mood: 60 + Math.floor(Math.random() * 30), since: age }];
  }
  return friends;
}

function ageRelationshipsBy1(age, partner, parents, children, friends) {
  const driftMood = (m) => clamp(m + (Math.random() - 0.5) * 4 + (Math.random() < 0.05 ? -8 : 0));
  const newPartner = partner ? { ...partner, mood: driftMood(partner.mood ?? 70) } : partner;
  const newParents = parents.map((p) => {
    if (!p.alive) return p;
    const baseAge = (p.bornEarlier || 28) + age;
    const deathChance = baseAge > 90 ? 0.18 : baseAge > 75 ? 0.06 : baseAge > 60 ? 0.02 : 0.003;
    if (Math.random() < deathChance) return { ...p, alive: false };
    return { ...p, mood: driftMood(p.mood ?? 70) };
  });
  const newChildren = children.map((c) => ({ ...c, age: c.age + 1, mood: driftMood(c.mood ?? 70) }));
  const newFriends = friends.map((f) => ({ ...f, mood: driftMood(f.mood ?? 60) }));
  return { newPartner, newParents, newChildren, newFriends };
}

// ─── Persistence ─────────────────────────────────────────────────────────────

function persistState(state) {
  try {
    const slim = { ...state, pendingEvent: null, hydrated: true };
    localStorage.setItem(STORAGE_KEY, JSON.stringify(slim));
  } catch {}
}

function loadPersistedState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    return JSON.parse(raw);
  } catch {
    return null;
  }
}

const LEGACY_KEY = "@another_life:legacy_v1";

export function getStoredLegacy() {
  try { return JSON.parse(localStorage.getItem(LEGACY_KEY) || "null"); } catch { return null; }
}

function archiveLife(life) {
  try {
    const raw = localStorage.getItem(ARCHIVE_KEY);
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
      avgStat: Math.round((life.stats.health + life.stats.happiness + life.stats.smarts + life.stats.looks) / 4),
    };
    const next = [entry, ...arr].slice(0, 50);
    localStorage.setItem(ARCHIVE_KEY, JSON.stringify(next));

    // Legacy system: if you die with significant wealth, leave an inheritance
    const netWorth = life.money || 0;
    if (netWorth > 50000) {
      const inheritanceRate = netWorth >= 5_000_000 ? 0.15 : netWorth >= 1_000_000 ? 0.10 : netWorth >= 100000 ? 0.05 : 0.02;
      const inheritance = Math.min(Math.round(netWorth * inheritanceRate), 500000);
      const smarts = Math.min(life.stats?.smarts || 0, 80);
      const legacy = {
        fromName: life.name,
        fromFlag: life.flag,
        inheritance,
        smartsBonus: Math.floor(smarts * 0.1),
        timestamp: Date.now(),
      };
      localStorage.setItem(LEGACY_KEY, JSON.stringify(legacy));
    }

    return next;
  } catch {
    return [];
  }
}

export function loadArchive() {
  try {
    const raw = localStorage.getItem(ARCHIVE_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

export function clearArchive() {
  localStorage.removeItem(ARCHIVE_KEY);
}

// ─── Store ───────────────────────────────────────────────────────────────────

export const useGameStore = create((set, get) => ({
  ...DEFAULT_STATE,
  ...createCareerSlice(set, get),
  ...createRelationshipsSlice(set, get),
  ...createCrimeSlice(set, get),
  ...createActivitiesSlice(set, get),
  ...createAssetsSlice(set, get),
  ...createPoliticsSlice(set, get),
  ...createFameSlice(set, get),
  ...createRoyaltySlice(set, get),
  ...createSocialMediaSlice(set, get),
  ...createSpecialCareersSlice(set, get),
  ...createMarriageAdvancedSlice(set, get),
  ...createLawsuitsExpandedSlice(set, get),
  ...createHobbiesProSlice(set, get),
  ...createTimeMechanicsSlice(set, get),

  hydrate: async () => {
    const persisted = loadPersistedState();
    if (persisted && persisted.isAlive && persisted.name) {
      set({ ...DEFAULT_STATE, ...SLICE_DEFAULT_STATE, ...persisted, pendingEvent: null, hydrated: true });
    } else {
      const loaded = await get().loadFromCloud();
      if (!loaded) set({ hydrated: true });
    }
  },

  startNewGame: (selectedTraits = []) => {
    const char = generateCharacter();
    const motherName = generatePersonName({ countryName: char.country });
    const fatherName = generatePersonName({ countryName: char.country });
    const startingMoney = Math.floor(Math.random() * 500);

    // Apply legacy bonus from previous life
    const legacy = getStoredLegacy();
    const legacyMoney = (legacy && (Date.now() - legacy.timestamp) < 86400000 * 30) ? (legacy.inheritance || 0) : 0;
    const legacySmarts = (legacy && (Date.now() - legacy.timestamp) < 86400000 * 30) ? (legacy.smartsBonus || 0) : 0;

    // Apply trait stat bonuses
    const traitStatMod = selectedTraits.reduce((acc, tid) => {
      const t = CHARACTER_TRAITS.find(t => t.id === tid);
      if (t?.startMod) Object.entries(t.startMod).forEach(([k, v]) => { acc[k] = (acc[k] || 0) + v; });
      return acc;
    }, {});
    const traitMoneyBonus = selectedTraits.reduce((sum, tid) => {
      const t = CHARACTER_TRAITS.find(t => t.id === tid);
      return sum + (t?.moneyBonus || 0);
    }, 0);

    const clamped = (v, min = 0, max = 100) => Math.max(min, Math.min(max, v));
    const baseStats = {
      health: 100,
      happiness: 40 + Math.floor(Math.random() * 30),
      smarts: 40 + Math.floor(Math.random() * 30) + legacySmarts,
      looks: 40 + Math.floor(Math.random() * 40),
    };
    const startMoney = startingMoney + traitMoneyBonus + legacyMoney;

    const fresh = {
      ...DEFAULT_STATE,
      ...SLICE_DEFAULT_STATE,
      name: char.name,
      country: char.country,
      flag: char.flag,
      gender: char.gender,
      traits: selectedTraits,
      legacyInheritance: legacyMoney > 0 ? { amount: legacyMoney, fromName: legacy?.fromName, fromFlag: legacy?.fromFlag } : null,
      stats: {
        health: clamped(baseStats.health + (traitStatMod.health || 0)),
        happiness: clamped(baseStats.happiness + (traitStatMod.happiness || 0)),
        smarts: clamped(baseStats.smarts + (traitStatMod.smarts || 0)),
        looks: clamped(baseStats.looks + (traitStatMod.looks || 0)),
      },
      money: startMoney,
      wealth: moneyToWealth(startMoney),
      relationship: RELATIONSHIP_STATUS.SINGLE,
      career: CAREER_LEVELS.NONE,
      education: EDUCATION_LEVELS.NONE,
      parents: [
        { name: motherName, role: "Mother", alive: true, mood: 80, bornEarlier: 25 + Math.floor(Math.random() * 15) },
        { name: fatherName, role: "Father", alive: true, mood: 75, bornEarlier: 27 + Math.floor(Math.random() * 18) },
      ],
      hydrated: true,
    };
    set(fresh);
    persistState(get());
  },

  ageUp: () => {
    const state = get();
    const { age, stats, money, career, education, relationship, partner, parents, children, friends, usedEventIds, isAlive } = state;
    if (!isAlive) return;

    const newAge = age + 1;
    const drift = naturalLifeDrift(newAge, stats, money, career, state.traits || []);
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
    const relUpdate = maybeChangeRelationship(newAge, newStats.happiness, newStats.looks, relationship, partner);
    const aged = ageRelationshipsBy1(newAge, relUpdate.partner, parents, children, friends);
    let nextChildren = aged.newChildren;
    let nextFriends = maybeMakeFriends(newAge, aged.newFriends);
    let nextPartner = aged.newPartner;
    const nextParents = aged.newParents;

    let bornChild = null;
    if (relUpdate.relationship === RELATIONSHIP_STATUS.MARRIED && newAge >= 18 && newAge <= 50 && nextChildren.length < 5 && Math.random() < 0.06) {
      bornChild = { name: generatePersonName(), age: 0, mood: 80, ageBorn: newAge };
      nextChildren = [...nextChildren, bornChild];
    }

    const newMoments = [...state.lifeMoments];
    if (newCareer.tier > career.tier) {
      newMoments.push({ age: newAge, text: `Promoted to ${newCareer.label} ${newCareer.emoji}`, type: "career" });
    }
    if (newEducation.tier > education.tier) {
      newMoments.push({ age: newAge, text: `Started ${newEducation.label} ${newEducation.emoji}`, type: "education" });
    }
    if (relUpdate.relationship !== relationship) {
      newMoments.push({ age: newAge, text: `Status: ${relUpdate.relationship}${relUpdate.partner?.name ? ` with ${relUpdate.partner.name}` : ""}`, type: "relationship" });
    }
    if (bornChild) {
      newMoments.push({ age: newAge, text: `Welcomed a child: ${bornChild.name} 👶`, type: "family" });
    }
    parents.forEach((p, i) => {
      if (p.alive && !nextParents[i].alive) {
        newMoments.push({ age: newAge, text: `${p.role} ${p.name} passed away 🕊️`, type: "loss" });
      }
    });

    // Random world events (small chance each year)
    const WORLD_EVENTS = [
      { p: 0.04, text: "Economic recession hits. Savings eroded.", moneyMod: -3000, statMod: { happiness: -5 } },
      { p: 0.05, text: "Economic boom! Job market surges.", moneyMod: 5000, statMod: { happiness: 5 } },
      { p: 0.005, text: "Won a small lottery prize! 🎉", moneyMod: 10000, statMod: { happiness: 10 } },
      { p: 0.02, text: "Natural disaster affects your area.", moneyMod: -2000, statMod: { health: -8, happiness: -5 } },
      { p: 0.015, text: "Pandemic lockdown year. Isolation takes its toll.", moneyMod: -1500, statMod: { health: -5, happiness: -10 } },
      { p: 0.025, text: "Unexpected windfall arrived.", moneyMod: 8000, statMod: { happiness: 8 } },
      { p: 0.03, text: "Fell victim to petty crime.", moneyMod: -500, statMod: { happiness: -5, health: -2 } },
      { p: 0.04, text: "Unexpected medical expense.", moneyMod: -2500, statMod: { health: 5 } },
    ];
    let worldMoneyMod = 0;
    for (const we of WORLD_EVENTS) {
      if (Math.random() < we.p) {
        newStats.health = clamp(newStats.health + (we.statMod?.health || 0));
        newStats.happiness = clamp(newStats.happiness + (we.statMod?.happiness || 0));
        worldMoneyMod = we.moneyMod || 0;
        newMoments.push({ age: newAge, text: `🌍 ${we.text}`, type: "world" });
        break;
      }
    }

    // Death check
    if (newStats.health <= 0 || newAge >= 105) {
      const causeOfDeath = newStats.health <= 0 ? getDeathCause(newStats, newAge) : "old age, gracefully";
      const finalState = {
        age: newAge, stats: newStats, money: newMoney, wealth: newWealth, isAlive: false, causeOfDeath,
        lowestHealth: newLowestHealth, peakWealth: newPeakWealth, peakMoney: newPeakMoney,
        career: newCareer, education: newEducation, relationship: relUpdate.relationship,
        partner: relUpdate.partner, parents: nextParents, children: nextChildren, friends: nextFriends, lifeMoments: newMoments,
      };
      set(finalState);
      archiveLife(get());
      persistState(get());
      return { died: true };
    }

    // Event chance
    const eventChance = Math.min(0.55, 0.32 + newAge / 200);
    let pendingEvent = null;
    if (Math.random() < eventChance) {
      pendingEvent = pickRandomEvent(newAge, usedEventIds, {
        ...state, age: newAge, stats: newStats, money: newMoney, education: newEducation,
        career: newCareer, relationship: relUpdate.relationship, children: nextChildren,
      });
    }

    const finalMoney = Math.round(newMoney + worldMoneyMod);
    const finalWealth = moneyToWealth(finalMoney);
    set({
      age: newAge, stats: newStats, money: finalMoney, wealth: finalWealth, pendingEvent,
      lowestHealth: newLowestHealth, peakWealth: newPeakWealth, peakMoney: newPeakMoney,
      career: newCareer, education: newEducation, relationship: relUpdate.relationship,
      partner: relUpdate.partner, parents: nextParents, children: nextChildren, friends: nextFriends, lifeMoments: newMoments,
    });

    // ─── System annual ticks ───────────────────────────────────────────────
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
    try { tick.socialMediaAnnualTick && tick.socialMediaAnnualTick(); } catch (e) { console.warn("socialMediaAnnualTick", e); }
    try { tick.specialCareerAnnualTick && tick.specialCareerAnnualTick(); } catch (e) { console.warn("specialCareerAnnualTick", e); }
    try { tick.hobbiesProAnnualTick && tick.hobbiesProAnnualTick(); } catch (e) { console.warn("hobbiesProAnnualTick", e); }
    try { tick.timeMechanicsAnnualTick && tick.timeMechanicsAnnualTick(); } catch (e) { console.warn("timeMechanicsAnnualTick", e); }
    try { tick.marriageAnnualTick && tick.marriageAnnualTick(); } catch (e) { console.warn("marriageAnnualTick", e); }

    persistState(get());
    get().syncToCloud();

    return { died: false, hasEvent: !!pendingEvent };
  },

  resolveEvent: (choiceIndex) => {
    const state = get();
    const { pendingEvent, stats, money, usedEventIds, eventLog, choiceCount, lifeMoments } = state;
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

    const logEntry = { age: state.age, title: pendingEvent.title, emoji: pendingEvent.emoji, choice: choice.text, outcome: choice.outcome, effects };
    const newMoments = [...lifeMoments, { age: state.age, text: `${pendingEvent.emoji} ${pendingEvent.title}`, type: "event" }];
    const died = newStats.health <= 0;
    const causeOfDeath = died ? "complications from a life event" : "";

    set({
      stats: newStats, money: newMoney, wealth: newWealth, pendingEvent: null,
      usedEventIds: [...usedEventIds, pendingEvent.id], eventLog: [...eventLog, logEntry],
      choiceCount: choiceCount + 1, lowestHealth: newLowestHealth, peakWealth: newPeakWealth,
      peakMoney: newPeakMoney, isAlive: !died, causeOfDeath, lifeMoments: newMoments,
    });

    if (died) archiveLife(get());
    persistState(get());
    return { died };
  },

  clearEvent: () => set({ pendingEvent: null }),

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
        title = "Hit the gym"; emoji = "🏋️";
        newStats.health = clamp(newStats.health + rand(2, 6));
        newStats.looks = clamp(newStats.looks + rand(1, 3));
        newStats.happiness = clamp(newStats.happiness + rand(0, 2));
        newMoney -= 30;
        outcome = "You felt the burn. Endorphins for days.";
        break;
      case "library":
        if (state.age < 6) return { ok: false, reason: "Learn to read first." };
        title = "Studied at the library"; emoji = "📚";
        newStats.smarts = clamp(newStats.smarts + rand(2, 5));
        newStats.happiness = clamp(newStats.happiness - 1);
        outcome = "You learned something new today.";
        break;
      case "doctor":
        if (newMoney < 200) return { ok: false, reason: "Can't afford the doctor." };
        title = "Visited the doctor"; emoji = "🩺";
        newStats.health = clamp(newStats.health + rand(8, 14));
        newMoney -= 200;
        outcome = "Clean bill of health. Mostly.";
        break;
      case "spa":
        if (newMoney < 150) return { ok: false, reason: "Can't afford the spa." };
        title = "Spa day"; emoji = "💆";
        newStats.happiness = clamp(newStats.happiness + rand(4, 8));
        newStats.looks = clamp(newStats.looks + rand(2, 5));
        newMoney -= 150;
        outcome = "You feel reborn. Glowing.";
        break;
      case "party":
        if (state.age < 14) return { ok: false, reason: "Too young to party." };
        title = "Went out partying"; emoji = "🎉";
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
        title = "Meditated"; emoji = "🧘";
        newStats.happiness = clamp(newStats.happiness + rand(2, 5));
        newStats.smarts = clamp(newStats.smarts + rand(0, 2));
        outcome = "Inner peace. Briefly.";
        break;
      case "job_hunt":
        if (state.age < 16) return { ok: false, reason: "Too young to work." };
        title = "Job hunting"; emoji = "💼";
        if (state.career.tier === 0 && chance(0.55)) {
          set({ career: CAREER_LEVELS.ENTRY });
          outcome = "You landed an entry-level gig!";
        } else if (chance(0.2 + state.stats.smarts / 300)) {
          const tiers = [CAREER_LEVELS.NONE, CAREER_LEVELS.ENTRY, CAREER_LEVELS.MID, CAREER_LEVELS.SENIOR, CAREER_LEVELS.EXEC, CAREER_LEVELS.LEGEND];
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
        title = "Bought a car"; emoji = "🚗";
        newMoney -= 15000;
        possessions = [...possessions, { id: "car_" + Date.now(), emoji: "🚗", name: "Car", value: 15000, ageBought: state.age }];
        newStats.happiness = clamp(newStats.happiness + rand(4, 8));
        outcome = "Brand new ride. Smell of fresh leather.";
        break;
      case "buy_house":
        if (newMoney < 250000) return { ok: false, reason: "Need at least $250,000." };
        title = "Bought a house"; emoji = "🏠";
        newMoney -= 250000;
        possessions = [...possessions, { id: "house_" + Date.now(), emoji: "🏠", name: "House", value: 250000, ageBought: state.age }];
        newStats.happiness = clamp(newStats.happiness + rand(8, 14));
        outcome = "Keys in hand. The mortgage is real, but so is the joy.";
        break;
      case "buy_yacht":
        if (newMoney < 1500000) return { ok: false, reason: "Need at least $1,500,000." };
        title = "Bought a yacht"; emoji = "🛥️";
        newMoney -= 1500000;
        possessions = [...possessions, { id: "yacht_" + Date.now(), emoji: "🛥️", name: "Yacht", value: 1500000, ageBought: state.age }];
        newStats.happiness = clamp(newStats.happiness + rand(15, 25));
        outcome = "Christened her with champagne. Living the dream.";
        break;
      default:
        return { ok: false, reason: "Unknown activity." };
    }

    const newMoments = [...state.lifeMoments, { age: state.age, text: `${emoji} ${title}`, type: "activity" }];
    const logEntry = { age: state.age, title, emoji, choice: success ? "Did it" : "Tried it", outcome, effects: {} };
    const died = newStats.health <= 0;
    const causeOfDeath = died ? "an unfortunate activity" : state.causeOfDeath;

    set({
      stats: newStats, money: Math.round(newMoney), wealth: moneyToWealth(newMoney), possessions,
      lifeMoments: newMoments, eventLog: [...state.eventLog, logEntry], activityCount: state.activityCount + 1,
      lowestHealth: Math.min(state.lowestHealth, newStats.health), peakWealth: Math.max(state.peakWealth, moneyToWealth(newMoney)),
      peakMoney: Math.max(state.peakMoney, newMoney), isAlive: !died, causeOfDeath,
    });
    if (died) archiveLife(get());
    persistState(get());
    return { ok: true, outcome, title, emoji, died };
  },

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
      if (s.relationship !== RELATIONSHIP_STATUS.DATING) return { ok: false, reason: "Can only propose while dating." };
      if (partner.mood < 55) return { ok: false, reason: `${partner.name} isn't ready.` };
      set({
        relationship: RELATIONSHIP_STATUS.MARRIED,
        partner: { ...partner, since: s.age },
        stats: { ...stats, happiness: clamp(stats.happiness + 12) },
        money,
        lifeMoments: [...s.lifeMoments, { age: s.age, text: `Married ${partner.name} 💍`, type: "relationship" }],
      });
      persistState(get());
      return { ok: true, outcome: `${partner.name} said yes!`, emoji: "💍" };
    } else if (kind === "breakup") {
      set({
        relationship: s.relationship === RELATIONSHIP_STATUS.MARRIED ? RELATIONSHIP_STATUS.DIVORCED : RELATIONSHIP_STATUS.SINGLE,
        partner: null,
        stats: { ...stats, happiness: clamp(stats.happiness - 10) },
        lifeMoments: [...s.lifeMoments, { age: s.age, text: `Broke up with ${partner.name}`, type: "relationship" }],
      });
      persistState(get());
      return { ok: true, outcome: `It's over.`, emoji: "💔" };
    }

    set({ partner, stats, money, wealth: moneyToWealth(money) });
    persistState(get());
    return { ok: true, outcome, emoji };
  },

  syncToCloud: async () => {
    try {
      const id = getOrCreateDeviceId();
      const state = get();
      const gameState = { ...state, pendingEvent: null, hydrated: true };
      const res = await fetch(CLOUD_API, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id, gameState }),
      });
      return res.ok;
    } catch {
      return false;
    }
  },

  loadFromCloud: async () => {
    try {
      const id = getOrCreateDeviceId();
      const res = await fetch(`${CLOUD_API}?id=${id}`);
      if (!res.ok) return false;
      const data = await res.json();
      // The saves API returns the gameState object directly; older shapes
      // nested it under .gameState — accept either.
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

  applyStartingTraits: (traitIds = []) => {
    const state = get();
    const traitStatMod = traitIds.reduce((acc, tid) => {
      const t = CHARACTER_TRAITS.find(t => t.id === tid);
      if (t?.startMod) Object.entries(t.startMod).forEach(([k, v]) => { acc[k] = (acc[k] || 0) + v; });
      return acc;
    }, {});
    const traitMoneyBonus = traitIds.reduce((sum, tid) => {
      const t = CHARACTER_TRAITS.find(t => t.id === tid);
      return sum + (t?.moneyBonus || 0);
    }, 0);
    const clamped = (v) => Math.max(0, Math.min(100, v));
    const newStats = {
      health: clamped(state.stats.health + (traitStatMod.health || 0)),
      happiness: clamped(state.stats.happiness + (traitStatMod.happiness || 0)),
      smarts: clamped(state.stats.smarts + (traitStatMod.smarts || 0)),
      looks: clamped(state.stats.looks + (traitStatMod.looks || 0)),
    };
    const newMoney = state.money + traitMoneyBonus;
    set({ traits: traitIds, stats: newStats, money: newMoney, wealth: moneyToWealth(newMoney) });
    persistState(get());
  },

  resetLife: () => {
    set({ ...DEFAULT_STATE, ...SLICE_DEFAULT_STATE, hydrated: true });
    try { localStorage.removeItem(STORAGE_KEY); } catch {}
  },

  applyTransaction: (cost, statEffects = {}, logText = null) => {
    const { money, stats, isAlive, lifeMoments, age } = get();
    if (!isAlive) return { ok: false };
    if ((money || 0) < cost) return { ok: false, reason: "Not enough money." };
    const newMoney = Math.round(money - cost);
    const newStats = {
      health: clamp(stats.health + (statEffects.health || 0)),
      happiness: clamp(stats.happiness + (statEffects.happiness || 0)),
      smarts: clamp(stats.smarts + (statEffects.smarts || 0)),
      looks: clamp(stats.looks + (statEffects.looks || 0)),
    };
    const newMoments = logText ? [...lifeMoments, { age, text: logText, type: "activity" }] : lifeMoments;
    set({ money: newMoney, stats: newStats, wealth: moneyToWealth(newMoney), lifeMoments: newMoments });
    return { ok: true };
  },
}));
