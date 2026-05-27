/**
 * @file relationships.js
 * @description Relationships system for Another Life — family generation, dating, marriage,
 * children, pets, NPC interactions, annual tick with decay/death/aging, and dark actions.
 * Exports a Zustand slice factory `createRelationshipsSlice(set, get)` plus named data constants.
 * Returns { ok, outcome, emoji, died } from action functions.
 *
 * @module systems/relationships
 */

import { COUNTRIES, GENDERS } from "../data/names";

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

function uuid() {
  return Date.now().toString(36) + Math.random().toString(36).slice(2, 10);
}

function nameFromCountry(countryName, gender) {
  const country = COUNTRIES.find((c) => c.name === countryName) || pick(COUNTRIES);
  const g = gender || pick(GENDERS);
  return { firstName: pick(country.names[g]), gender: g };
}

function lastNameFromCountry(countryName) {
  const country = COUNTRIES.find((c) => c.name === countryName) || pick(COUNTRIES);
  return pick(country.names[pick(GENDERS)]);
}

// ─── Data Tables ─────────────────────────────────────────────────────────────

export const PERSONALITY_TYPES = {
  agreeable: { label: "Agreeable", decayMod: 0.7, giftSensitivity: 1.4, conflictTendency: 0.3 },
  stubborn: { label: "Stubborn", decayMod: 1.2, giftSensitivity: 0.6, conflictTendency: 0.7 },
  jealous: { label: "Jealous", decayMod: 1.4, giftSensitivity: 1.0, conflictTendency: 0.8 },
  chill: { label: "Chill", decayMod: 0.5, giftSensitivity: 1.0, conflictTendency: 0.2 },
  needy: { label: "Needy", decayMod: 1.6, giftSensitivity: 1.4, conflictTendency: 0.5 },
  independent: { label: "Independent", decayMod: 0.8, giftSensitivity: 0.6, conflictTendency: 0.3 },
  volatile: { label: "Volatile", decayMod: 1.3, giftSensitivity: 1.0, conflictTendency: 0.9 },
  loyal: { label: "Loyal", decayMod: 0.4, giftSensitivity: 1.0, conflictTendency: 0.2 },
};

export const RELATIONSHIP_TYPES = [
  "parent", "sibling", "grandparent", "uncle", "aunt", "cousin",
  "friend", "partner", "spouse", "child", "pet", "coworker", "enemy",
];

export const INTERACTION_EFFECTS = {
  compliment: { delta: [3, 8], happiness: 1, cost: 0, minAge: 4, failChance: 0.10 },
  insult: { delta: [-18, -8], happiness: -2, cost: 0, minAge: 6, failChance: 0.15 },
  conversation: { delta: [2, 6], happiness: 1, cost: 0, minAge: 4, failChance: 0.05 },
  spendTime: { delta: [4, 10], happiness: 2, cost: 0, minAge: 4, failChance: 0.05 },
  gift: { delta: [6, 14], happiness: 2, cost: [50, 500], minAge: 6, failChance: 0.03 },
  argue: { delta: [-15, -5], happiness: -3, cost: 0, minAge: 8, failChance: 0.20 },
  fight: { delta: [-30, -15], happiness: -5, cost: 0, minAge: 12, failChance: 0.30 },
  makeup: { delta: [5, 12], happiness: 1, cost: 0, minAge: 6, failChance: 0.25 },
  propose: { delta: [0, 0], happiness: 0, cost: 0, minAge: 18, failChance: 0 },
  breakup: { delta: [-20, -10], happiness: -10, cost: 0, minAge: 14, failChance: 0 },
  divorce: { delta: [-40, -20], happiness: -15, cost: 0, minAge: 18, failChance: 0 },
  cheat: { delta: [-80, -40], happiness: -5, cost: 0, minAge: 16, failChance: 0.4 },
  suspectCheat: { delta: [-20, -10], happiness: -5, cost: 0, minAge: 16, failChance: 0 },
  attendFuneral: { delta: [2, 5], happiness: -5, cost: 0, minAge: 4, failChance: 0 },
  askForMoney: { delta: [-5, -2], happiness: 0, cost: 0, minAge: 14, failChance: 0.4 },
  lendMoney: { delta: [5, 12], happiness: -1, cost: [100, 2000], minAge: 16, failChance: 0.1 },
  drugThem: { delta: [-80, -40], happiness: 0, cost: 200, minAge: 18, failChance: 0.5 },
  kidnap: { delta: [-100, -100], happiness: -10, cost: 0, minAge: 18, failChance: 0.6 },
  murder: { delta: [-100, -100], happiness: -20, cost: 0, minAge: 14, failChance: 0.6 },
  sueForCustody: { delta: [-40, -20], happiness: -5, cost: 5000, minAge: 18, failChance: 0.5 },
  sayFirstWord: { delta: [5, 10], happiness: 8, cost: 0, minAge: 0, failChance: 0.3 },
  pottyTrain: { delta: [3, 6], happiness: 3, cost: 0, minAge: 0, failChance: 0.4 },
  discipline: { delta: [-10, -5], happiness: -2, cost: 0, minAge: 0, failChance: 0.2 },
  pet: { delta: [3, 7], happiness: 2, cost: 0, minAge: 0, failChance: 0.05 },
  train: { delta: [2, 5], happiness: 1, cost: 0, minAge: 0, failChance: 0.3 },
  takeToVet: { delta: [2, 4], happiness: 0, cost: 200, minAge: 0, failChance: 0.05 },
  bury: { delta: [0, 0], happiness: -10, cost: 0, minAge: 0, failChance: 0 },
};

const DECAY_BY_TYPE = {
  parent: [1, 3], sibling: [2, 4], grandparent: [1, 2], uncle: [2, 4], aunt: [2, 4],
  cousin: [2, 4], friend: [3, 5], partner: [3, 6], spouse: [1, 3], child: [1, 2],
  coworker: [2, 4], enemy: [0, 0],
};

const DATING_SOURCES = {
  school: { minAge: 14, looksW: 0.3, smartsW: 0.3 },
  work: { minAge: 18, looksW: 0.2, smartsW: 0.4 },
  app: { minAge: 18, looksW: 0.6, smartsW: 0.1 },
  bar: { minAge: 18, looksW: 0.5, smartsW: 0.1 },
  gym: { minAge: 16, looksW: 0.7, smartsW: 0.0 },
  friendIntro: { minAge: 14, looksW: 0.3, smartsW: 0.2 },
  random: { minAge: 16, looksW: 0.4, smartsW: 0.2 },
};

const RING_TIERS = {
  none: { cost: 0, bonus: 0, fakeChance: 0 },
  cheap: { cost: 500, bonus: 5, fakeChance: 0.05 },
  mid: { cost: 2000, bonus: 10, fakeChance: 0.02 },
  expensive: { cost: 8000, bonus: 18, fakeChance: 0 },
  luxury: { cost: 25000, bonus: 25, fakeChance: 0 },
  fake: { cost: 50, bonus: -15, fakeChance: 0.3 },
};

const WEDDING_BUDGETS = {
  courthouse: { cost: 200, happinessBoost: 5, relBoost: 5 },
  simple: { cost: 2000, happinessBoost: 10, relBoost: 10 },
  standard: { cost: 10000, happinessBoost: 15, relBoost: 15 },
  lavish: { cost: 50000, happinessBoost: 25, relBoost: 20 },
};

const PET_SPECIES = {
  dog: { costRange: [200, 3000], lifespan: [8, 15], happinessBoost: 5, canWalk: true, canBathe: true },
  cat: { costRange: [100, 2000], lifespan: [12, 20], happinessBoost: 4, canWalk: false, canBathe: true },
  bird: { costRange: [50, 800], lifespan: [5, 50], happinessBoost: 3, canWalk: false, canBathe: false },
  hamster: { costRange: [15, 50], lifespan: [2, 3], happinessBoost: 2, canWalk: false, canBathe: false },
  snake: { costRange: [50, 500], lifespan: [10, 25], happinessBoost: 2, canWalk: false, canBathe: false },
  fish: { costRange: [10, 100], lifespan: [1, 5], happinessBoost: 1, canWalk: false, canBathe: false },
  exotic: { costRange: [2000, 80000], lifespan: [10, 40], happinessBoost: 6, canWalk: false, canBathe: false },
};

const MURDER_METHODS = {
  poison: { successRate: 0.4, caughtRate: 0.3, cost: 500 },
  push: { successRate: 0.35, caughtRate: 0.4, cost: 0 },
  weapon: { successRate: 0.55, caughtRate: 0.5, cost: 200 },
  hitman: { successRate: 0.7, caughtRate: 0.2, cost: 25000 },
};

const MORTALITY_BY_AGE = (age) => {
  if (age < 30) return 0.002;
  if (age < 50) return 0.005;
  if (age < 60) return 0.015;
  if (age < 70) return 0.04;
  if (age < 80) return 0.08;
  if (age < 90) return 0.18;
  return 0.35;
};

// ─── Person & Pet Factories ──────────────────────────────────────────────────

function makePerson(overrides, countryName) {
  const g = overrides.gender || pick(GENDERS);
  const { firstName } = nameFromCountry(countryName, g);
  const lastName = overrides.lastName || lastNameFromCountry(countryName);
  return {
    id: uuid(),
    firstName: overrides.firstName || firstName,
    lastName,
    age: overrides.age || 30,
    gender: g,
    relationship: overrides.relationship || "friend",
    relationshipBar: overrides.relationshipBar != null ? overrides.relationshipBar : 50,
    personality: overrides.personality || pick(Object.keys(PERSONALITY_TYPES)),
    alive: overrides.alive != null ? overrides.alive : true,
    traits: overrides.traits || [],
    deathYear: overrides.deathYear || null,
    occupation: overrides.occupation || null,
    smarts: overrides.smarts != null ? overrides.smarts : rand(20, 80),
    looks: overrides.looks != null ? overrides.looks : rand(20, 80),
    status: overrides.status || null,
    since: overrides.since || null,
    metAt: overrides.metAt || null,
    prenup: overrides.prenup || null,
    pregnant: overrides.pregnant || false,
    pregnancyMonths: overrides.pregnancyMonths || 0,
  };
}

function makePet(species, countryName) {
  const spec = PET_SPECIES[species];
  const cost = rand(spec.costRange[0], spec.costRange[1]);
  const maxAge = rand(spec.lifespan[0], spec.lifespan[1]);
  const { firstName } = nameFromCountry(countryName, pick(GENDERS));
  return {
    id: uuid(),
    firstName,
    lastName: "",
    age: 0,
    gender: pick(["male", "female"]),
    relationship: "pet",
    relationshipBar: rand(50, 70),
    personality: pick(Object.keys(PERSONALITY_TYPES)),
    alive: true,
    traits: [],
    deathYear: null,
    occupation: null,
    smarts: rand(5, 40),
    looks: rand(30, 90),
    species,
    maxAge,
    cost,
    health: 100,
    happiness: 60,
  };
}

// ─── Family Generation ───────────────────────────────────────────────────────

function generateFamily(countryName, playerGender, familyLastName) {
  const people = [];
  const motherAge = rand(20, 35);
  const fatherAge = rand(22, 40);

  const mother = makePerson({
    gender: "female",
    age: motherAge,
    relationship: "parent",
    relationshipBar: rand(60, 90),
    lastName: familyLastName,
    traits: [pick(["caring", "strict", "funny", "distant", "warm"])],
  }, countryName);

  const father = makePerson({
    gender: "male",
    age: fatherAge,
    relationship: "parent",
    relationshipBar: rand(60, 90),
    lastName: familyLastName,
    traits: [pick(["hardworking", "strict", "funny", "absent", "supportive"])],
  }, countryName);

  people.push(mother, father);

  const siblingCount = rand(0, 3);
  for (let i = 0; i < siblingCount; i++) {
    const sibAge = rand(0, 5);
    const sibGender = pick(GENDERS);
    people.push(makePerson({
      gender: sibGender,
      age: sibAge,
      relationship: "sibling",
      relationshipBar: rand(40, 70),
      lastName: familyLastName,
      traits: [pick(["annoying", "protective", "funny", "quiet", "competitive"])],
    }, countryName));
  }

  const gpNames = ["grandmother", "grandfather"];
  for (let side = 0; side < 2; side++) {
    for (let g = 0; g < 2; g++) {
      const gpAge = rand(45, 65) + (side === 0 ? motherAge : fatherAge);
      const aliveChance = gpAge < 70 ? 0.9 : gpAge < 80 ? 0.65 : 0.35;
      const alive = chance(aliveChance);
      people.push(makePerson({
        gender: g === 0 ? "female" : "male",
        age: gpAge,
        relationship: "grandparent",
        relationshipBar: alive ? rand(50, 80) : 0,
        alive,
        lastName: familyLastName,
        deathYear: alive ? null : -1,
        traits: [pick(["wise", "generous", "grumpy", "sweet", "forgetful"])],
      }, countryName));
    }
  }

  const uncleCount = rand(0, 4);
  for (let i = 0; i < uncleCount; i++) {
    const uncleGender = pick(GENDERS);
    const uncleAge = (i < 2 ? motherAge : fatherAge) + rand(-5, 5);
    people.push(makePerson({
      gender: uncleGender,
      age: Math.max(18, uncleAge),
      relationship: uncleGender === "male" ? "uncle" : "aunt",
      relationshipBar: rand(30, 60),
      lastName: familyLastName,
      traits: [pick(["funny", "rich", "weird", "cool", "distant"])],
    }, countryName));
  }

  return people;
}

// ─── Slice Factory ───────────────────────────────────────────────────────────

export function createRelationshipsSlice(set, get) {
  return {
    // ─── State ─────────────────────────────────────────────────────────────────
    relationships: [],
    pets: [],
    pregnancies: [],
    marriedTo: null,
    datingId: null,
    engagedId: null,
    exes: [],
    anniversaryYear: null,
    prenupSigned: false,

    // ─── Family Init ───────────────────────────────────────────────────────────
    initFamily: (countryName, playerGender, familyLastName) => {
      const family = generateFamily(countryName, playerGender, familyLastName);
      set({ relationships: family, pets: [], pregnancies: [], marriedTo: null, datingId: null, engagedId: null, exes: [], anniversaryYear: null, prenupSigned: false });
      return family;
    },

    // ─── Find Person Helper ────────────────────────────────────────────────────
    _findPerson: (personId) => {
      return get().relationships.find((p) => p.id === personId) || null;
    },

    _updatePerson: (personId, updates) => {
      set({
        relationships: get().relationships.map((p) =>
          p.id === personId ? { ...p, ...updates } : p
        ),
      });
    },

    // ─── Universal Interactions ────────────────────────────────────────────────
    interactPerson: (personId, action) => {
      const state = get();
      const person = state.relationships.find((p) => p.id === personId);
      if (!person) return { ok: false, outcome: "Person not found.", emoji: "❌" };
      if (!person.alive) return { ok: false, outcome: `${person.firstName} is deceased.`, emoji: "🕊️" };

      const effect = INTERACTION_EFFECTS[action];
      if (!effect) return { ok: false, outcome: "Unknown action.", emoji: "❌" };

      const playerAge = state.age || 0;
      if (playerAge < effect.minAge) return { ok: false, outcome: "Too young for this.", emoji: "🚫" };

      const cost = Array.isArray(effect.cost) ? rand(effect.cost[0], effect.cost[1]) : effect.cost;
      if (cost > 0 && (state.money || 0) < cost) return { ok: false, outcome: "Can't afford it.", emoji: "💸" };

      const personality = PERSONALITY_TYPES[person.personality] || PERSONALITY_TYPES.chill;
      const failed = chance(effect.failChance);

      let delta;
      if (failed) {
        delta = effect.delta[0] < 0 ? rand(effect.delta[0] * 2, effect.delta[0]) : rand(-5, -1);
      } else {
        delta = rand(effect.delta[0], effect.delta[1]);
      }

      if (delta > 0) delta = Math.round(delta * personality.giftSensitivity);
      if (delta < 0 && (action === "argue" || action === "fight")) delta = Math.round(delta * personality.conflictTendency * 2);

      const newBar = clamp(person.relationshipBar + delta);
      const newRelationships = state.relationships.map((p) =>
        p.id === personId ? { ...p, relationshipBar: newBar } : p
      );

      const happinessDelta = failed ? -Math.abs(effect.happiness) : effect.happiness;
      const newStats = state.stats ? { ...state.stats, happiness: clamp((state.stats.happiness || 50) + happinessDelta) } : undefined;
      const newMoney = cost > 0 ? Math.round((state.money || 0) - cost) : state.money;

      const updates = { relationships: newRelationships };
      if (newStats) updates.stats = newStats;
      if (cost > 0) updates.money = newMoney;
      set(updates);

      let outcome;
      if (failed) {
        const failTexts = {
          compliment: `${person.firstName} didn't appreciate that.`,
          insult: `${person.firstName} hit you back!`,
          conversation: `Awkward silence with ${person.firstName}.`,
          spendTime: `${person.firstName} seemed distracted.`,
          gift: `${person.firstName} didn't like the gift.`,
          argue: `The argument escalated into a fight!`,
          fight: `You got injured fighting ${person.firstName}!`,
          makeup: `${person.firstName} rejected your apology.`,
          sayFirstWord: `They just babbled incoherently.`,
          pottyTrain: `Accident on the carpet.`,
          discipline: `${person.firstName} threw a tantrum.`,
          train: `${person.firstName} ignored the command.`,
        };
        outcome = failTexts[action] || `It didn't go well with ${person.firstName}.`;
      } else {
        const successTexts = {
          compliment: `${person.firstName} smiled warmly.`,
          insult: `${person.firstName} looked hurt.`,
          conversation: `Had a great chat with ${person.firstName}.`,
          spendTime: `Quality time with ${person.firstName}.`,
          gift: `${person.firstName} loved the gift!`,
          argue: `Heated argument with ${person.firstName}.`,
          fight: `Got into a fight with ${person.firstName}.`,
          makeup: `Made up with ${person.firstName}.`,
          sayFirstWord: `They said their first word!`,
          pottyTrain: `Potty training success!`,
          discipline: `${person.firstName} learned their lesson.`,
          pet: `${person.firstName} enjoyed the attention.`,
          train: `${person.firstName} learned a new trick!`,
          takeToVet: `${person.firstName} got a clean bill of health.`,
          bury: `You said goodbye to ${person.firstName}.`,
          attendFuneral: `You paid your respects.`,
          askForMoney: `${person.firstName} gave you some money.`,
          lendMoney: `You lent money to ${person.firstName}.`,
          suspectCheat: `You confronted ${person.firstName} about cheating.`,
        };
        outcome = successTexts[action] || `Interacted with ${person.firstName}.`;
      }

      const emoji = failed ? "😬" : (delta > 0 ? "💚" : "💔");
      return { ok: true, outcome, emoji, died: false };
    },

    // ─── Dark Actions ──────────────────────────────────────────────────────────
    drugPerson: (personId) => {
      const state = get();
      const person = state.relationships.find((p) => p.id === personId);
      if (!person || !person.alive) return { ok: false, outcome: "Invalid target.", emoji: "❌" };
      if ((state.age || 0) < 18) return { ok: false, outcome: "Too young.", emoji: "🚫" };
      if ((state.money || 0) < 200) return { ok: false, outcome: "Can't afford drugs.", emoji: "💸" };

      const caught = chance(0.5);
      const newMoney = (state.money || 0) - 200;
      const newBar = clamp(person.relationshipBar - rand(40, 80));
      const newRelationships = state.relationships.map((p) =>
        p.id === personId ? { ...p, relationshipBar: newBar } : p
      );

      if (caught) {
        set({ relationships: newRelationships, money: newMoney });
        return { ok: true, outcome: `You got caught drugging ${person.firstName}! Arrested.`, emoji: "🚔", died: false };
      }
      const stolen = rand(100, 2000);
      set({ relationships: newRelationships, money: newMoney + stolen });
      return { ok: true, outcome: `You drugged ${person.firstName} and stole $${stolen}.`, emoji: "💊", died: false };
    },

    kidnap: (personId) => {
      const state = get();
      const person = state.relationships.find((p) => p.id === personId);
      if (!person || !person.alive) return { ok: false, outcome: "Invalid target.", emoji: "❌" };
      if ((state.age || 0) < 18) return { ok: false, outcome: "Too young.", emoji: "🚫" };

      const failed = chance(0.6);
      if (failed) {
        set({ relationships: state.relationships.map((p) => p.id === personId ? { ...p, relationshipBar: 0 } : p) });
        return { ok: true, outcome: `Kidnapping ${person.firstName} failed! You were arrested.`, emoji: "🚔", died: false };
      }
      const ransom = rand(5000, 50000);
      set({
        relationships: state.relationships.map((p) => p.id === personId ? { ...p, relationshipBar: 0 } : p),
        money: (state.money || 0) + ransom,
      });
      return { ok: true, outcome: `You kidnapped ${person.firstName} and collected $${ransom} ransom.`, emoji: "🔒", died: false };
    },

    murder: (personId, method) => {
      const state = get();
      const person = state.relationships.find((p) => p.id === personId);
      if (!person || !person.alive) return { ok: false, outcome: "Invalid target.", emoji: "❌" };
      if ((state.age || 0) < 14) return { ok: false, outcome: "Too young.", emoji: "🚫" };

      const m = MURDER_METHODS[method] || MURDER_METHODS.weapon;
      if ((state.money || 0) < m.cost) return { ok: false, outcome: "Can't afford it.", emoji: "💸" };

      const success = chance(m.successRate);
      const caught = chance(m.caughtRate);
      const newMoney = (state.money || 0) - m.cost;

      if (success) {
        const newRelationships = state.relationships.map((p) =>
          p.id === personId ? { ...p, alive: false, relationshipBar: 0, deathYear: state.age } : p
        );
        const newStats = { ...state.stats, happiness: clamp((state.stats.happiness || 50) - 20) };
        set({ relationships: newRelationships, money: newMoney, stats: newStats });
        if (caught) {
          return { ok: true, outcome: `You killed ${person.firstName} but were caught. Prison.`, emoji: "⚰️", died: false };
        }
        return { ok: true, outcome: `${person.firstName} is dead. No one suspects you.`, emoji: "⚰️", died: false };
      }
      set({
        relationships: state.relationships.map((p) => p.id === personId ? { ...p, relationshipBar: 0 } : p),
        money: newMoney,
      });
      if (caught) {
        return { ok: true, outcome: `Murder attempt on ${person.firstName} failed. You were arrested.`, emoji: "🚔", died: false };
      }
      return { ok: true, outcome: `Murder attempt on ${person.firstName} failed. They know.`, emoji: "😨", died: false };
    },

    sueForCustody: (childId) => {
      const state = get();
      const child = state.relationships.find((p) => p.id === childId && p.relationship === "child");
      if (!child) return { ok: false, outcome: "Not your child.", emoji: "❌" };
      if ((state.age || 0) < 18) return { ok: false, outcome: "Too young.", emoji: "🚫" };
      if ((state.money || 0) < 5000) return { ok: false, outcome: "Can't afford legal fees.", emoji: "💸" };

      const cost = rand(5000, 10000);
      const won = chance(0.4 + ((state.stats?.smarts || 50) / 200));
      set({ money: (state.money || 0) - cost });

      if (won) {
        return { ok: true, outcome: `You won full custody of ${child.firstName}!`, emoji: "⚖️", died: false };
      }
      return { ok: true, outcome: `You lost the custody battle for ${child.firstName}. Paid $${cost}.`, emoji: "⚖️", died: false };
    },

    // ─── Dating System ───────────────────────────────────────────────────────────
    meetPerson: (source) => {
      const state = get();
      const src = DATING_SOURCES[source];
      if (!src) return { ok: false, outcome: "Unknown source.", emoji: "❌" };
      if ((state.age || 0) < src.minAge) return { ok: false, outcome: "Too young for this.", emoji: "🚫" };
      if (state.datingId || state.marriedTo) return { ok: false, outcome: "Already in a relationship.", emoji: "💔" };

      const countryName = state.country || "USA";
      const partnerGender = state.gender === "male" ? "female" : "male";
      const looksBase = Math.round((state.stats?.looks || 50) * src.looksW + rand(20, 60) * (1 - src.looksW));
      const smartsBase = Math.round((state.stats?.smarts || 50) * src.smartsW + rand(20, 60) * (1 - src.smartsW));

      const partner = makePerson({
        gender: partnerGender,
        age: (state.age || 20) + rand(-5, 5),
        relationship: "partner",
        relationshipBar: rand(50, 70),
        looks: clamp(looksBase + rand(-10, 10)),
        smarts: clamp(smartsBase + rand(-10, 10)),
        status: "dating",
        since: state.age,
        metAt: source,
      }, countryName);

      set({
        relationships: [...state.relationships, partner],
        datingId: partner.id,
      });
      return { ok: true, outcome: `You met ${partner.firstName} via ${source}! You're now dating.`, emoji: "💕", died: false };
    },

    goOnDate: (personId) => {
      const state = get();
      const person = state.relationships.find((p) => p.id === personId);
      if (!person || person.status !== "dating") return { ok: false, outcome: "Not dating this person.", emoji: "❌" };

      const cost = rand(20, 200);
      if ((state.money || 0) < cost) return { ok: false, outcome: "Can't afford a date.", emoji: "💸" };

      const events = [
        { text: "Amazing date! Sparks flew.", delta: rand(6, 10), happiness: 4 },
        { text: "Nice evening together.", delta: rand(3, 6), happiness: 2 },
        { text: "Awkward silence most of the night.", delta: rand(-2, 2), happiness: -1 },
        { text: "Ran into an ex. Uncomfortable.", delta: rand(-4, 0), happiness: -3 },
        { text: "Got mugged on the way home.", delta: rand(-2, 2), happiness: -5 },
      ];
      const event = pick(events);
      const newBar = clamp(person.relationshipBar + event.delta);

      set({
        relationships: state.relationships.map((p) => p.id === personId ? { ...p, relationshipBar: newBar } : p),
        money: (state.money || 0) - cost,
        stats: state.stats ? { ...state.stats, happiness: clamp(state.stats.happiness + event.happiness) } : undefined,
      });
      return { ok: true, outcome: event.text, emoji: "🍷", died: false };
    },

    askToBePartner: (personId) => {
      const state = get();
      const person = state.relationships.find((p) => p.id === personId);
      if (!person) return { ok: false, outcome: "Person not found.", emoji: "❌" };
      if (state.datingId) return { ok: false, outcome: "Already dating someone.", emoji: "💔" };

      const acceptChance = 0.3 + (person.relationshipBar / 200);
      if (!chance(acceptChance)) {
        set({ relationships: state.relationships.map((p) => p.id === personId ? { ...p, relationshipBar: clamp(p.relationshipBar - 5) } : p) });
        return { ok: true, outcome: `${person.firstName} said no.`, emoji: "💔", died: false };
      }

      set({
        relationships: state.relationships.map((p) => p.id === personId ? { ...p, relationship: "partner", status: "dating", since: state.age } : p),
        datingId: personId,
      });
      return { ok: true, outcome: `${person.firstName} said yes! You're dating!`, emoji: "💑", died: false };
    },

    getEngaged: (personId, ringTier) => {
      const state = get();
      const person = state.relationships.find((p) => p.id === personId);
      if (!person || person.status !== "dating") return { ok: false, outcome: "Not dating this person.", emoji: "❌" };
      if (person.relationshipBar < 50) return { ok: false, outcome: "Relationship too weak to propose.", emoji: "💔" };

      const ring = RING_TIERS[ringTier] || RING_TIERS.mid;
      if ((state.money || 0) < ring.cost) return { ok: false, outcome: "Can't afford the ring.", emoji: "💸" };

      let bonus = ring.bonus;
      if (ringTier === "fake" && chance(ring.fakeChance + (person.smarts * 0.005))) {
        bonus = -15;
        set({
          relationships: state.relationships.map((p) => p.id === personId ? { ...p, relationshipBar: clamp(p.relationshipBar - 15) } : p),
          money: (state.money || 0) - ring.cost,
        });
        return { ok: true, outcome: `${person.firstName} spotted the fake ring! Furious.`, emoji: "💍❌", died: false };
      }

      const acceptChance = 0.4 + ((person.relationshipBar - 50) * 0.012) + (bonus / 100);
      const newMoney = (state.money || 0) - ring.cost;

      if (!chance(acceptChance)) {
        set({
          relationships: state.relationships.map((p) => p.id === personId ? { ...p, relationshipBar: clamp(p.relationshipBar - 10) } : p),
          money: newMoney,
        });
        return { ok: true, outcome: `${person.firstName} said no to the proposal.`, emoji: "💔", died: false };
      }

      set({
        relationships: state.relationships.map((p) => p.id === personId ? { ...p, status: "engaged" } : p),
        engagedId: personId,
        datingId: null,
        money: newMoney,
      });
      return { ok: true, outcome: `${person.firstName} said YES! You're engaged!`, emoji: "💍", died: false };
    },

    // ─── Marriage ────────────────────────────────────────────────────────────────
    planWedding: (personId, budget) => {
      const state = get();
      const person = state.relationships.find((p) => p.id === personId);
      if (!person || person.status !== "engaged") return { ok: false, outcome: "Not engaged to this person.", emoji: "❌" };

      const wedding = WEDDING_BUDGETS[budget] || WEDDING_BUDGETS.standard;
      if ((state.money || 0) < wedding.cost) return { ok: false, outcome: "Can't afford the wedding.", emoji: "💸" };

      set({
        relationships: state.relationships.map((p) => p.id === personId ? { ...p, status: "married", relationship: "spouse", relationshipBar: clamp(p.relationshipBar + wedding.relBoost) } : p),
        marriedTo: personId,
        engagedId: null,
        money: (state.money || 0) - wedding.cost,
        stats: state.stats ? { ...state.stats, happiness: clamp(state.stats.happiness + wedding.happinessBoost) } : undefined,
        anniversaryYear: state.age,
      });
      return { ok: true, outcome: `Married ${person.firstName}! Beautiful ${budget} wedding.`, emoji: "💒", died: false };
    },

    signPrenup: (personId, accept) => {
      const state = get();
      const person = state.relationships.find((p) => p.id === personId);
      if (!person) return { ok: false, outcome: "Person not found.", emoji: "❌" };

      if (!accept) {
        set({
          relationships: state.relationships.map((p) => p.id === personId ? { ...p, relationshipBar: clamp(p.relationshipBar - 10) } : p),
          prenupSigned: false,
        });
        return { ok: true, outcome: `Refused the prenup. ${person.firstName} is upset.`, emoji: "📝", died: false };
      }
      set({ prenupSigned: true });
      return { ok: true, outcome: `Prenup signed with ${person.firstName}.`, emoji: "📝", died: false };
    },

    divorce: (personId) => {
      const state = get();
      const person = state.relationships.find((p) => p.id === personId);
      if (!person || person.status !== "married") return { ok: false, outcome: "Not married to this person.", emoji: "❌" };

      const moneyLoss = state.prenupSigned ? Math.round((state.money || 0) * (rand(0, 10) / 100)) : Math.round((state.money || 0) * (rand(30, 50) / 100));
      const newBar = clamp(person.relationshipBar - rand(20, 40));

      set({
        relationships: state.relationships.map((p) => p.id === personId ? { ...p, status: "divorced", relationship: "partner", relationshipBar: newBar } : p),
        marriedTo: null,
        prenupSigned: false,
        anniversaryYear: null,
        money: (state.money || 0) - moneyLoss,
        exes: [...state.exes, personId],
        stats: state.stats ? { ...state.stats, happiness: clamp(state.stats.happiness - 15) } : undefined,
      });
      return { ok: true, outcome: `Divorced ${person.firstName}. Lost $${moneyLoss}.`, emoji: "💔", died: false };
    },

    breakup: (personId) => {
      const state = get();
      const person = state.relationships.find((p) => p.id === personId);
      if (!person || (person.status !== "dating" && person.status !== "engaged")) return { ok: false, outcome: "Not in a relationship with this person.", emoji: "❌" };

      set({
        relationships: state.relationships.map((p) => p.id === personId ? { ...p, status: "ex", relationship: "friend", relationshipBar: clamp(p.relationshipBar - rand(10, 20)) } : p),
        datingId: state.datingId === personId ? null : state.datingId,
        engagedId: state.engagedId === personId ? null : state.engagedId,
        exes: [...state.exes, personId],
        stats: state.stats ? { ...state.stats, happiness: clamp(state.stats.happiness - rand(5, 15)) } : undefined,
      });
      return { ok: true, outcome: `Broke up with ${person.firstName}.`, emoji: "💔", died: false };
    },

    cheat: (partnerId, targetId) => {
      const state = get();
      const partner = state.relationships.find((p) => p.id === partnerId);
      const target = state.relationships.find((p) => p.id === targetId);
      if (!partner || !target) return { ok: false, outcome: "Invalid people.", emoji: "❌" };

      const discovered = chance(0.35);
      if (discovered) {
        const newBar = clamp(partner.relationshipBar - rand(40, 80));
        const autoBreak = newBar < 15;
        set({
          relationships: state.relationships.map((p) => {
            if (p.id === partnerId) return { ...p, relationshipBar: newBar, status: autoBreak ? "ex" : p.status };
            return p;
          }),
          datingId: autoBreak && state.datingId === partnerId ? null : state.datingId,
          marriedTo: autoBreak && state.marriedTo === partnerId ? null : state.marriedTo,
          exes: autoBreak ? [...state.exes, partnerId] : state.exes,
        });
        return { ok: true, outcome: `${partner.firstName} found out you cheated!${autoBreak ? " It's over." : ""}`, emoji: "🔥", died: false };
      }
      return { ok: true, outcome: `You cheated with ${target.firstName}. No one knows... yet.`, emoji: "🤫", died: false };
    },

    suspectCheat: (personId) => {
      const state = get();
      const person = state.relationships.find((p) => p.id === personId);
      if (!person) return { ok: false, outcome: "Person not found.", emoji: "❌" };

      const guilty = chance(0.3);
      const newBar = clamp(person.relationshipBar - rand(10, 20));
      set({ relationships: state.relationships.map((p) => p.id === personId ? { ...p, relationshipBar: newBar } : p) });

      if (guilty) return { ok: true, outcome: `${person.firstName} admitted to cheating!`, emoji: "😡", died: false };
      return { ok: true, outcome: `${person.firstName} denies everything. Tension remains.`, emoji: "😤", died: false };
    },

    attendFuneral: (personId) => {
      const state = get();
      const person = state.relationships.find((p) => p.id === personId);
      if (!person || person.alive) return { ok: false, outcome: "This person is still alive.", emoji: "❌" };

      set({ stats: state.stats ? { ...state.stats, happiness: clamp(state.stats.happiness - 5) } : undefined });
      return { ok: true, outcome: `You attended ${person.firstName}'s funeral.`, emoji: "🕊️", died: false };
    },

    askForMoney: (personId) => {
      const state = get();
      const person = state.relationships.find((p) => p.id === personId);
      if (!person || !person.alive) return { ok: false, outcome: "Can't ask them.", emoji: "❌" };

      if (chance(0.4)) return { ok: true, outcome: `${person.firstName} said no.`, emoji: "🙅", died: false };

      const amount = rand(50, 500) + Math.round(person.relationshipBar * 5);
      const newBar = clamp(person.relationshipBar - rand(2, 5));
      set({
        relationships: state.relationships.map((p) => p.id === personId ? { ...p, relationshipBar: newBar } : p),
        money: (state.money || 0) + amount,
      });
      return { ok: true, outcome: `${person.firstName} gave you $${amount}.`, emoji: "💰", died: false };
    },

    lendMoney: (personId, amount) => {
      const state = get();
      const person = state.relationships.find((p) => p.id === personId);
      if (!person || !person.alive) return { ok: false, outcome: "Can't lend to them.", emoji: "❌" };
      const lendAmount = amount || rand(100, 2000);
      if ((state.money || 0) < lendAmount) return { ok: false, outcome: "Can't afford to lend.", emoji: "💸" };

      const repay = chance(0.6);
      const newBar = clamp(person.relationshipBar + rand(5, 12));
      set({
        relationships: state.relationships.map((p) => p.id === personId ? { ...p, relationshipBar: newBar } : p),
        money: (state.money || 0) - lendAmount,
      });
      if (repay) return { ok: true, outcome: `Lent $${lendAmount} to ${person.firstName}. They'll pay you back.`, emoji: "🤝", died: false };
      return { ok: true, outcome: `Lent $${lendAmount} to ${person.firstName}. Probably won't see it again.`, emoji: "🤷", died: false };
    },

    // ─── Kids ────────────────────────────────────────────────────────────────────
    tryForBaby: (partnerId) => {
      const state = get();
      const partner = state.relationships.find((p) => p.id === partnerId);
      if (!partner || (partner.status !== "married" && partner.status !== "dating")) return { ok: false, outcome: "Need a partner.", emoji: "❌" };

      const playerAge = state.age || 0;
      const isFemale = state.gender === "female";
      if (isFemale && (playerAge < 16 || playerAge > 50)) return { ok: false, outcome: "Not in fertile age range.", emoji: "🚫" };
      if (!isFemale && (playerAge < 16 || playerAge > 70)) return { ok: false, outcome: "Not in fertile age range.", emoji: "🚫" };
      if (state.gender === partner.gender) return { ok: false, outcome: "Can't conceive naturally with same-sex partner.", emoji: "🚫" };

      const existing = state.pregnancies || [];
      if (existing.length > 0) return { ok: false, outcome: "Already expecting!", emoji: "🤰" };

      const ageModifier = isFemale ? (playerAge > 35 ? -0.1 : 0) : 0;
      const conceived = chance(0.25 + ageModifier);

      if (!conceived) return { ok: true, outcome: "No luck this time.", emoji: "🍼", died: false };

      set({ pregnancies: [{ partnerId, monthsRemaining: 9, started: playerAge }] });
      return { ok: true, outcome: "Pregnant! Baby due next year.", emoji: "🤰", died: false };
    },

    adoptChild: () => {
      const state = get();
      if ((state.age || 0) < 18) return { ok: false, outcome: "Must be 18+ to adopt.", emoji: "🚫" };

      const cost = rand(5000, 20000);
      if ((state.money || 0) < cost) return { ok: false, outcome: `Adoption costs $${cost}. Can't afford it.`, emoji: "💸" };

      if (chance(0.2)) {
        set({ money: (state.money || 0) - Math.round(cost * 0.3) });
        return { ok: true, outcome: "Adoption application denied.", emoji: "📋❌", died: false };
      }

      const childAge = rand(0, 10);
      const childGender = pick(GENDERS);
      const countryName = state.country || "USA";
      const child = makePerson({
        gender: childGender,
        age: childAge,
        relationship: "child",
        relationshipBar: rand(40, 60),
        lastName: state.name || "Smith",
        traits: [pick(["curious", "shy", "energetic", "quiet", "playful"])],
      }, countryName);

      set({
        relationships: [...state.relationships, child],
        money: (state.money || 0) - cost,
      });
      return { ok: true, outcome: `Adopted ${child.firstName}, age ${childAge}! Cost $${cost}.`, emoji: "👶", died: false };
    },

    nameChild: (childId, newName) => {
      const state = get();
      set({
        relationships: state.relationships.map((p) => p.id === childId ? { ...p, firstName: newName } : p),
      });
      return { ok: true, outcome: `Named the child ${newName}.`, emoji: "📝", died: false };
    },

    // ─── Pets ────────────────────────────────────────────────────────────────────
    getPet: (species) => {
      const state = get();
      const spec = PET_SPECIES[species];
      if (!spec) return { ok: false, outcome: "Unknown species.", emoji: "❌" };

      const playerAge = state.age || 0;
      if (playerAge < 6) return { ok: false, outcome: "Too young for a pet.", emoji: "🚫" };
      if (playerAge < 15 && !state.relationships.some((p) => p.relationship === "parent" && p.alive)) {
        return { ok: false, outcome: "Need parents' permission.", emoji: "🚫" };
      }

      const cost = rand(spec.costRange[0], spec.costRange[1]);
      if ((state.money || 0) < cost) return { ok: false, outcome: `A ${species} costs $${cost}. Can't afford it.`, emoji: "💸" };

      const countryName = state.country || "USA";
      const pet = makePet(species, countryName);
      pet.cost = cost;

      set({
        pets: [...(state.pets || []), pet],
        money: (state.money || 0) - cost,
        stats: state.stats ? { ...state.stats, happiness: clamp(state.stats.happiness + spec.happinessBoost) } : undefined,
      });
      return { ok: true, outcome: `Got a ${species} named ${pet.firstName}! Cost $${cost}.`, emoji: "🐾", died: false };
    },

    interactPet: (petId, action) => {
      const state = get();
      const pet = (state.pets || []).find((p) => p.id === petId);
      if (!pet) return { ok: false, outcome: "Pet not found.", emoji: "❌" };
      if (!pet.alive) return { ok: false, outcome: `${pet.firstName} has passed away.`, emoji: "🕊️" };

      const spec = PET_SPECIES[pet.species] || PET_SPECIES.dog;
      let outcome = "";
      let emoji = "🐾";
      let newPet = { ...pet };
      let moneyCost = 0;

      switch (action) {
        case "pet":
          newPet.relationshipBar = clamp(newPet.relationshipBar + rand(3, 7));
          newPet.happiness = clamp((newPet.happiness || 60) + 4);
          outcome = `Petted ${pet.firstName}. They loved it!`;
          emoji = "🥰";
          break;
        case "train":
          if (chance(0.3)) {
            outcome = `${pet.firstName} ignored the training.`;
            newPet.relationshipBar = clamp(newPet.relationshipBar - 2);
          } else {
            newPet.relationshipBar = clamp(newPet.relationshipBar + rand(2, 5));
            newPet.smarts = clamp(newPet.smarts + rand(2, 5));
            outcome = `${pet.firstName} learned something new!`;
          }
          emoji = "🎓";
          break;
        case "takeToVet":
          moneyCost = rand(100, 500);
          if ((state.money || 0) < moneyCost) return { ok: false, outcome: "Can't afford the vet.", emoji: "💸" };
          newPet.health = clamp((newPet.health || 50) + rand(10, 30));
          newPet.relationshipBar = clamp(newPet.relationshipBar + rand(2, 4));
          outcome = `Took ${pet.firstName} to the vet. Health improved! Cost $${moneyCost}.`;
          emoji = "🏥";
          break;
        case "walk":
          if (!spec.canWalk) return { ok: false, outcome: `Can't walk a ${pet.species}.`, emoji: "🚫" };
          newPet.relationshipBar = clamp(newPet.relationshipBar + rand(3, 6));
          newPet.happiness = clamp((newPet.happiness || 60) + 5);
          newPet.health = clamp((newPet.health || 70) + 2);
          outcome = `Walked ${pet.firstName}. Great exercise!`;
          emoji = "🦮";
          break;
        case "bathe":
          if (!spec.canBathe) return { ok: false, outcome: `Can't bathe a ${pet.species}.`, emoji: "🚫" };
          newPet.relationshipBar = clamp(newPet.relationshipBar + 2);
          newPet.health = clamp((newPet.health || 70) + 2);
          outcome = `Bathed ${pet.firstName}. Fresh and clean!`;
          emoji = "🛁";
          break;
        case "bury":
          newPet.alive = false;
          outcome = `You buried ${pet.firstName}. Rest in peace.`;
          emoji = "🪦";
          break;
        default:
          return { ok: false, outcome: "Unknown pet action.", emoji: "❌" };
      }

      const newPets = (state.pets || []).map((p) => p.id === petId ? newPet : p);
      const updates = { pets: newPets };
      if (moneyCost > 0) updates.money = (state.money || 0) - moneyCost;
      if (action === "bury" && state.stats) updates.stats = { ...state.stats, happiness: clamp(state.stats.happiness - 10) };
      set(updates);
      return { ok: true, outcome, emoji, died: false };
    },

    // ─── Annual Tick ─────────────────────────────────────────────────────────────
    tickRelationships: () => {
      const state = get();
      let relationships = [...state.relationships];
      let pets = [...(state.pets || [])];
      let pregnancies = [...(state.pregnancies || [])];
      let newChildren = [];
      let deaths = [];
      let partnerLeft = false;

      // Age all NPCs, decay bars, roll death
      relationships = relationships.map((person) => {
        if (!person.alive) return person;

        let p = { ...person };
        p.age = (p.age || 0) + 1;

        // Relationship decay
        const decayRange = DECAY_BY_TYPE[p.relationship] || [2, 4];
        const personality = PERSONALITY_TYPES[p.personality] || PERSONALITY_TYPES.chill;
        const decay = rand(decayRange[0], decayRange[1]) * personality.decayMod;
        p.relationshipBar = clamp(p.relationshipBar - Math.round(decay));

        // Death roll
        const deathChance = MORTALITY_BY_AGE(p.age);
        if (chance(deathChance)) {
          p.alive = false;
          p.deathYear = state.age || 0;
          deaths.push(p);
        }

        // Partner leaves if bar < 20
        if ((p.status === "dating" || p.status === "married" || p.status === "engaged") && p.relationshipBar < 20 && p.alive) {
          if (chance(0.5)) {
            p.status = "ex";
            p.relationship = "friend";
            partnerLeft = true;
          }
        }

        return p;
      });

      // Age pets, roll pet death
      pets = pets.map((pet) => {
        if (!pet.alive) return pet;
        let p = { ...pet };
        p.age = (p.age || 0) + 1;
        p.health = clamp((p.health || 70) - rand(1, 5));
        p.relationshipBar = clamp(p.relationshipBar - rand(1, 3));

        if (p.age >= (p.maxAge || 10) || p.health <= 0) {
          p.alive = false;
          p.deathYear = state.age || 0;
          deaths.push(p);
        }
        return p;
      });

      // Progress pregnancies
      const readyBirths = [];
      pregnancies = pregnancies.filter((preg) => {
        preg.monthsRemaining -= 12;
        if (preg.monthsRemaining <= 0) {
          readyBirths.push(preg);
          return false;
        }
        return true;
      });

      // Birth children
      for (const birth of readyBirths) {
        const childGender = pick(GENDERS);
        const countryName = state.country || "USA";
        const child = makePerson({
          gender: childGender,
          age: 0,
          relationship: "child",
          relationshipBar: rand(60, 80),
          lastName: state.name || "Smith",
          traits: [pick(["curious", "fussy", "calm", "energetic", "sleepy"])],
        }, countryName);
        newChildren.push(child);
        relationships.push(child);
      }

      // Anniversary check
      let anniversaryEvent = null;
      if (state.anniversaryYear && state.marriedTo) {
        const yearsMarried = (state.age || 0) - state.anniversaryYear;
        if (yearsMarried > 0 && yearsMarried % 1 === 0) {
          const spouse = relationships.find((p) => p.id === state.marriedTo);
          if (spouse && spouse.alive) {
            anniversaryEvent = `Happy ${yearsMarried}-year anniversary with ${spouse.firstName}!`;
            relationships = relationships.map((p) => p.id === state.marriedTo ? { ...p, relationshipBar: clamp(p.relationshipBar + rand(2, 5)) } : p);
          }
        }
      }

      // Handle partner leaving
      let datingId = state.datingId;
      let engagedId = state.engagedId;
      let marriedTo = state.marriedTo;
      if (partnerLeft) {
        const leftPartner = relationships.find((p) => p.status === "ex" && (p.id === datingId || p.id === engagedId || p.id === marriedTo));
        if (leftPartner) {
          if (datingId === leftPartner.id) datingId = null;
          if (engagedId === leftPartner.id) engagedId = null;
          if (marriedTo === leftPartner.id) marriedTo = null;
        }
      }

      // Handle spouse death
      for (const dead of deaths) {
        if (dead.id === marriedTo) marriedTo = null;
        if (dead.id === datingId) datingId = null;
        if (dead.id === engagedId) engagedId = null;
      }

      set({
        relationships,
        pets,
        pregnancies,
        datingId,
        engagedId,
        marriedTo,
      });

      return {
        ok: true,
        deaths: deaths.map((d) => `${d.firstName} passed away.`),
        births: newChildren.map((c) => `${c.firstName} was born!`),
        partnerLeft,
        anniversaryEvent,
        emoji: "📅",
        died: false,
      };
    },
  };
}
