/**
 * @file activities.js
 * @description Activities system for Another Life — mind/body, nightlife, vacations,
 * plastic surgery, hobbies, substances, gambling, driving, and addiction mechanics.
 * Exports a Zustand slice factory `createActivitiesSlice(set, get)` plus named data constants.
 * Matches the doActivity() return signature: { ok, outcome, title, emoji, died }
 *
 * @module systems/activities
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

export const MIND_BODY_ACTIVITIES = [
  { id: "gym", label: "Gym", emoji: "🏋️", minAge: 12, cost: 20 },
  { id: "library", label: "Library", emoji: "📚", minAge: 6, cost: 0 },
  { id: "meditation", label: "Meditation", emoji: "🧘", minAge: 12, cost: 0 },
  { id: "martial_arts", label: "Martial Arts", emoji: "🥋", minAge: 8, cost: 50 },
  { id: "walk", label: "Walk", emoji: "🚶", minAge: 8, cost: 0 },
  { id: "doctor", label: "Doctor", emoji: "🩺", minAge: 4, cost: 350 },
  { id: "dentist", label: "Dentist", emoji: "🦷", minAge: 6, cost: 225 },
  { id: "therapist", label: "Therapist", emoji: "🛋️", minAge: 18, cost: 175 },
];

export const NIGHTLIFE = [
  { id: "nightclub", label: "Nightclub", emoji: "🪩", minAge: 18, cost: 125 },
  { id: "bar", label: "Bar", emoji: "🍺", minAge: 18, cost: 65 },
  { id: "cinema", label: "Cinema", emoji: "🎬", minAge: 6, cost: 20 },
];

export const VACATIONS = [
  { city: "Paris", emoji: "🇫🇷", costPerDay: 350, tier: "luxury", events: ["romance", "pickpocketed", "amazing_experience"] },
  { city: "Tokyo", emoji: "🇯🇵", costPerDay: 300, tier: "luxury", events: ["amazing_experience", "lost_luggage", "food_poisoning"] },
  { city: "Cancun", emoji: "🇲🇽", costPerDay: 200, tier: "standard", events: ["romance", "food_poisoning", "arrested"] },
  { city: "Bali", emoji: "🇮🇩", costPerDay: 150, tier: "budget", events: ["romance", "amazing_experience", "food_poisoning"] },
  { city: "London", emoji: "🇬🇧", costPerDay: 320, tier: "luxury", events: ["pickpocketed", "amazing_experience", "lost_luggage"] },
  { city: "Rome", emoji: "🇮🇹", costPerDay: 280, tier: "standard", events: ["romance", "pickpocketed", "amazing_experience"] },
  { city: "Dubai", emoji: "🇦🇪", costPerDay: 450, tier: "luxury", events: ["amazing_experience", "arrested", "lost_luggage"] },
  { city: "Sydney", emoji: "🇦🇺", costPerDay: 300, tier: "standard", events: ["amazing_experience", "romance", "food_poisoning"] },
  { city: "Rio", emoji: "🇧🇷", costPerDay: 180, tier: "budget", events: ["romance", "pickpocketed", "arrested"] },
  { city: "Bangkok", emoji: "🇹🇭", costPerDay: 120, tier: "budget", events: ["food_poisoning", "amazing_experience", "pickpocketed"] },
  { city: "Barcelona", emoji: "🇪🇸", costPerDay: 260, tier: "standard", events: ["romance", "pickpocketed", "amazing_experience"] },
  { city: "Amsterdam", emoji: "🇳🇱", costPerDay: 280, tier: "standard", events: ["amazing_experience", "romance", "lost_luggage"] },
  { city: "Reykjavik", emoji: "🇮🇸", costPerDay: 380, tier: "luxury", events: ["amazing_experience", "lost_luggage"] },
  { city: "Havana", emoji: "🇨🇺", costPerDay: 100, tier: "budget", events: ["romance", "amazing_experience", "arrested"] },
  { city: "Marrakesh", emoji: "🇲🇦", costPerDay: 130, tier: "budget", events: ["pickpocketed", "food_poisoning", "amazing_experience"] },
  { city: "Santorini", emoji: "🇬🇷", costPerDay: 320, tier: "luxury", events: ["romance", "amazing_experience"] },
  { city: "Cape Town", emoji: "🇿🇦", costPerDay: 200, tier: "standard", events: ["amazing_experience", "pickpocketed", "romance"] },
  { city: "Maldives", emoji: "🇲🇻", costPerDay: 500, tier: "luxury", events: ["romance", "amazing_experience"] },
];

export const PLASTIC_SURGERY = [
  { id: "botox", label: "Botox", cost: 3500, looksGain: [5, 12], botchRate: 0.08, botchLooks: [-20, -10], botchHealth: 0, deathRate: 0 },
  { id: "brazilian_butt_lift", label: "Brazilian Butt Lift", cost: 10000, looksGain: [8, 15], botchRate: 0.12, botchLooks: [-25, -15], botchHealth: -10, deathRate: 0.005 },
  { id: "breast_augmentation", label: "Breast Augmentation", cost: 8000, looksGain: [5, 12], botchRate: 0.10, botchLooks: [-20, -10], botchHealth: 0, deathRate: 0 },
  { id: "facelift", label: "Facelift", cost: 12500, looksGain: [10, 18], botchRate: 0.15, botchLooks: [-30, -20], botchHealth: -15, deathRate: 0.005 },
  { id: "liposuction", label: "Liposuction", cost: 6500, looksGain: [6, 12], botchRate: 0.10, botchLooks: [-20, -12], botchHealth: -8, deathRate: 0.002 },
  { id: "tummy_tuck", label: "Tummy Tuck", cost: 9000, looksGain: [5, 10], botchRate: 0.10, botchLooks: [-18, -10], botchHealth: -8, deathRate: 0.002 },
  { id: "rhinoplasty", label: "Rhinoplasty", cost: 8000, looksGain: [8, 15], botchRate: 0.12, botchLooks: [-25, -15], botchHealth: 0, deathRate: 0 },
  { id: "hair_transplant", label: "Hair Transplant", cost: 7000, looksGain: [4, 10], botchRate: 0.08, botchLooks: [-15, -8], botchHealth: 0, deathRate: 0 },
  { id: "chin_implant", label: "Chin Implant", cost: 5500, looksGain: [5, 11], botchRate: 0.09, botchLooks: [-18, -10], botchHealth: -5, deathRate: 0 },
];

export const HOBBIES = [
  { id: "chess", label: "Chess", emoji: "♟️", cost: 0, statKey: "smarts", gain: [2, 4], happinessGain: [1, 2] },
  { id: "painting", label: "Painting", emoji: "🎨", cost: 30, statKey: "smarts", gain: [1, 2], happinessGain: [3, 5] },
  { id: "music_lessons", label: "Music Lessons", emoji: "🎵", cost: 50, statKey: "smarts", gain: [1, 2], happinessGain: [2, 4] },
  { id: "sports_league", label: "Sports League", emoji: "⚽", cost: 100, statKey: "health", gain: [3, 6], happinessGain: [2, 4] },
  { id: "cooking", label: "Cooking", emoji: "👨‍🍳", cost: 40, statKey: "smarts", gain: [1, 3], happinessGain: [3, 5] },
  { id: "gardening", label: "Gardening", emoji: "🌱", cost: 0, statKey: "happiness", gain: [4, 8], happinessGain: [0, 0] },
  { id: "writing", label: "Writing", emoji: "✍️", cost: 0, statKey: "smarts", gain: [2, 4], happinessGain: [1, 3] },
  { id: "photography", label: "Photography", emoji: "📷", cost: 60, statKey: "smarts", gain: [1, 2], happinessGain: [3, 5] },
];

const SUBSTANCES = {
  cigarettes: { cost: 10, happiness: [1, 3], healthDmg: [2, 4], addictionRate: 0.15, overdoseRate: 0, minAge: 14 },
  alcohol: { cost: 40, happiness: [3, 6], healthDmg: [1, 3], addictionRate: 0.08, overdoseRate: 0.005, minAge: 18 },
  marijuana: { cost: 30, happiness: [4, 8], healthDmg: [0, 1], addictionRate: 0.06, overdoseRate: 0, minAge: 18 },
  hard_drugs: { cost: 300, happiness: [8, 15], healthDmg: [5, 10], addictionRate: 0.25, overdoseRate: 0.05, minAge: 18 },
};

const LOTTERY_TIERS = [
  { match: 6, chance: 0.0001, payout: 10000000 },
  { match: 5, chance: 0.001, payout: 500000 },
  { match: 4, chance: 0.01, payout: 10000 },
  { match: 3, chance: 0.05, payout: 500 },
  { match: 2, chance: 0.15, payout: 20 },
];

const VACATION_EVENTS = {
  romance: { emoji: "💕", text: "Had a romantic encounter abroad", happiness: 10, money: 0 },
  pickpocketed: { emoji: "🤏", text: "Got pickpocketed", happiness: -8, money: -800 },
  amazing_experience: { emoji: "✨", text: "Had an unforgettable experience", happiness: 12, money: 0 },
  food_poisoning: { emoji: "🤢", text: "Got food poisoning", happiness: -5, health: -10, money: -200 },
  lost_luggage: { emoji: "🧳", text: "Lost luggage at the airport", happiness: -6, money: -1500 },
  arrested: { emoji: "🚔", text: "Got arrested abroad", happiness: -15, money: -5000 },
};

// ─── Slice Factory ───────────────────────────────────────────────────────────

export function createActivitiesSlice(set, get) {
  return {
    // ─── Activities State ──────────────────────────────────────────────────
    addictions: {},
    drivingLicense: false,
    hobbies: [],
    vacationHistory: [],
    substancesUsed: {},
    lotteryTicketsThisYear: 0,
    lastTherapy: null,

    // ─── Actions ───────────────────────────────────────────────────────────

    doMindBodyActivity: (id) => {
      const state = get();
      if (!state.isAlive) return { ok: false, outcome: "Not alive.", title: "Dead", emoji: "💀" };

      const activity = MIND_BODY_ACTIVITIES.find((a) => a.id === id);
      if (!activity) return { ok: false, outcome: "Unknown activity.", title: "Error", emoji: "❓" };
      if (state.age < activity.minAge) return { ok: false, outcome: `Must be at least ${activity.minAge}.`, title: activity.label, emoji: activity.emoji };
      if (state.money < activity.cost) return { ok: false, outcome: `Can't afford $${activity.cost}.`, title: activity.label, emoji: activity.emoji };

      const stats = { ...state.stats };
      let money = state.money - activity.cost;
      let outcome = "";
      let died = false;

      switch (id) {
        case "gym":
          stats.health = clamp(stats.health + rand(3, 8));
          stats.looks = clamp(stats.looks + rand(1, 4));
          if (chance(0.05)) {
            stats.health = clamp(stats.health - rand(3, 8));
            outcome = "You got ringworm at the gym. Gross.";
          } else {
            outcome = "Great workout. You feel stronger.";
          }
          break;
        case "library":
          stats.smarts = clamp(stats.smarts + rand(2, 6));
          outcome = "You spent hours reading. Knowledge gained.";
          break;
        case "meditation":
          stats.happiness = clamp(stats.happiness + rand(2, 5));
          stats.health = clamp(stats.health + rand(1, 2));
          outcome = "You found inner peace. Briefly.";
          break;
        case "martial_arts":
          stats.health = clamp(stats.health + rand(2, 4));
          stats.smarts = clamp(stats.smarts + 1);
          outcome = "You trained hard. Discipline sharpened.";
          break;
        case "walk":
          stats.health = clamp(stats.health + rand(1, 4));
          if (state.age > 70 && chance(0.02)) {
            stats.health = clamp(stats.health - rand(20, 40));
            died = stats.health <= 0;
            outcome = died ? "You had a heart attack on your walk." : "You felt chest pains on your walk. Scary.";
          } else {
            outcome = "A pleasant walk. Fresh air does wonders.";
          }
          break;
        case "doctor":
          stats.health = clamp(stats.health + rand(8, 20));
          outcome = "The doctor gave you a clean bill of health.";
          break;
        case "dentist":
          stats.health = clamp(stats.health + rand(2, 5));
          stats.looks = clamp(stats.looks + rand(1, 3));
          outcome = "Teeth cleaned and polished. Smile brighter.";
          break;
        case "therapist":
          stats.happiness = clamp(stats.happiness + rand(5, 12));
          set({ lastTherapy: state.age });
          outcome = "You talked through your issues. Weight lifted.";
          break;
      }

      const causeOfDeath = died ? "a heart attack during a walk" : state.causeOfDeath;

      set({
        stats,
        money: Math.round(money),
        isAlive: !died,
        causeOfDeath: died ? causeOfDeath : state.causeOfDeath,
      });

      return { ok: true, outcome, title: activity.label, emoji: activity.emoji, died };
    },

    doNightlife: (id) => {
      const state = get();
      if (!state.isAlive) return { ok: false, outcome: "Not alive.", title: "Dead", emoji: "💀" };

      const activity = NIGHTLIFE.find((a) => a.id === id);
      if (!activity) return { ok: false, outcome: "Unknown nightlife.", title: "Error", emoji: "❓" };
      if (state.age < activity.minAge) return { ok: false, outcome: `Must be at least ${activity.minAge}.`, title: activity.label, emoji: activity.emoji };
      if (state.money < activity.cost) return { ok: false, outcome: `Can't afford $${activity.cost}.`, title: activity.label, emoji: activity.emoji };

      const stats = { ...state.stats };
      let money = state.money - activity.cost;
      let outcome = "";

      switch (id) {
        case "nightclub":
          if (state.stats.looks < 30 || state.age > 55) {
            stats.happiness = clamp(stats.happiness - 5);
            outcome = "You were rejected at the door. Humiliating.";
            money += activity.cost;
          } else if (chance(0.03)) {
            stats.health = clamp(stats.health - rand(5, 15));
            stats.happiness = clamp(stats.happiness - 3);
            outcome = "You got into a fight at the club. Ouch.";
          } else {
            stats.happiness = clamp(stats.happiness + rand(5, 12));
            outcome = "Amazing night out. Danced until dawn.";
          }
          break;
        case "bar":
          stats.happiness = clamp(stats.happiness + rand(3, 8));
          stats.health = clamp(stats.health - rand(1, 3));
          if (chance(0.05)) {
            const addictions = { ...state.addictions };
            addictions.alcohol = clamp((addictions.alcohol || 0) + rand(5, 15));
            set({ addictions });
            outcome = "Fun night, but you're craving another drink already.";
          } else {
            outcome = "Good times at the bar. Cheers.";
          }
          break;
        case "cinema":
          stats.happiness = clamp(stats.happiness + rand(3, 6));
          outcome = "Great movie. Popcorn was perfect.";
          break;
      }

      set({ stats, money: Math.round(money) });
      return { ok: true, outcome, title: activity.label, emoji: activity.emoji };
    },

    takeVacation: (city, days) => {
      const state = get();
      if (!state.isAlive) return { ok: false, outcome: "Not alive.", title: "Dead", emoji: "💀" };
      if (state.age < 18) return { ok: false, outcome: "Must be 18 to travel alone.", title: "Vacation", emoji: "✈️" };

      const dest = VACATIONS.find((v) => v.city === city);
      if (!dest) return { ok: false, outcome: "Unknown destination.", title: "Vacation", emoji: "✈️" };

      const totalCost = dest.costPerDay * (days || 3);
      if (state.money < totalCost) return { ok: false, outcome: `Can't afford $${totalCost} for ${city}.`, title: "Vacation", emoji: "✈️" };

      const stats = { ...state.stats };
      let money = state.money - totalCost;
      let outcome = `You spent ${days || 3} days in ${city} ${dest.emoji}. `;

      const eventChance = dest.tier === "luxury" ? 0.5 : dest.tier === "standard" ? 0.4 : 0.3;
      if (chance(eventChance) && dest.events.length > 0) {
        const eventKey = pick(dest.events);
        const evt = VACATION_EVENTS[eventKey];
        if (evt) {
          stats.happiness = clamp(stats.happiness + (evt.happiness || 0));
          if (evt.health) stats.health = clamp(stats.health + evt.health);
          money += (evt.money || 0);
          outcome += `${evt.emoji} ${evt.text}.`;
        }
      } else {
        stats.happiness = clamp(stats.happiness + rand(8, 18));
        outcome += "An unforgettable trip.";
      }

      const vacationHistory = [...state.vacationHistory, { city, age: state.age, days: days || 3 }];
      set({ stats, money: Math.round(money), vacationHistory });
      return { ok: true, outcome, title: `Vacation: ${city}`, emoji: dest.emoji };
    },

    getPlasticSurgery: (procedureId) => {
      const state = get();
      if (!state.isAlive) return { ok: false, outcome: "Not alive.", title: "Dead", emoji: "💀" };
      if (state.age < 18) return { ok: false, outcome: "Must be 18 for surgery.", title: "Plastic Surgery", emoji: "💉" };

      const proc = PLASTIC_SURGERY.find((p) => p.id === procedureId);
      if (!proc) return { ok: false, outcome: "Unknown procedure.", title: "Plastic Surgery", emoji: "💉" };
      if (state.money < proc.cost) return { ok: false, outcome: `Can't afford $${proc.cost}.`, title: proc.label, emoji: "💉" };

      const stats = { ...state.stats };
      let money = state.money - proc.cost;
      let outcome = "";
      let died = false;

      if (proc.deathRate > 0 && chance(proc.deathRate)) {
        died = true;
        outcome = `You died from complications during ${proc.label}. Fatal.`;
      } else if (chance(proc.botchRate)) {
        stats.looks = clamp(stats.looks + rand(proc.botchLooks[0], proc.botchLooks[1]));
        if (proc.botchHealth) stats.health = clamp(stats.health + proc.botchHealth);
        outcome = `The ${proc.label} was botched! You look worse than before.`;
      } else {
        stats.looks = clamp(stats.looks + rand(proc.looksGain[0], proc.looksGain[1]));
        outcome = `The ${proc.label} went perfectly. You look amazing.`;
      }

      set({
        stats,
        money: Math.round(money),
        isAlive: !died,
        causeOfDeath: died ? "complications from plastic surgery" : state.causeOfDeath,
      });

      return { ok: true, outcome, title: proc.label, emoji: "💉", died };
    },

    pickHobby: (id) => {
      const state = get();
      if (!state.isAlive) return { ok: false, outcome: "Not alive.", title: "Dead", emoji: "💀" };

      const hobby = HOBBIES.find((h) => h.id === id);
      if (!hobby) return { ok: false, outcome: "Unknown hobby.", title: "Hobby", emoji: "🎯" };
      if (state.money < hobby.cost) return { ok: false, outcome: `Can't afford $${hobby.cost}.`, title: hobby.label, emoji: hobby.emoji };
      if (state.hobbies.some((h) => h.id === id)) return { ok: false, outcome: "You already do this hobby.", title: hobby.label, emoji: hobby.emoji };

      const stats = { ...state.stats };
      const statGain = rand(hobby.gain[0], hobby.gain[1]);
      const happGain = rand(hobby.happinessGain[0], hobby.happinessGain[1]);

      if (hobby.statKey === "happiness") {
        stats.happiness = clamp(stats.happiness + statGain + happGain);
      } else {
        stats[hobby.statKey] = clamp(stats[hobby.statKey] + statGain);
        stats.happiness = clamp(stats.happiness + happGain);
      }

      const hobbies = [...state.hobbies, { id: hobby.id, label: hobby.label, startedAge: state.age }];
      set({ stats, money: Math.round(state.money - hobby.cost), hobbies });
      return { ok: true, outcome: `You picked up ${hobby.label}. Feels great to have a new hobby.`, title: hobby.label, emoji: hobby.emoji };
    },

    takeSubstance: (type) => {
      const state = get();
      if (!state.isAlive) return { ok: false, outcome: "Not alive.", title: "Dead", emoji: "💀" };

      const sub = SUBSTANCES[type];
      if (!sub) return { ok: false, outcome: "Unknown substance.", title: "Substances", emoji: "💊" };
      if (state.age < sub.minAge) return { ok: false, outcome: `Must be at least ${sub.minAge}.`, title: "Substances", emoji: "💊" };
      if (state.money < sub.cost) return { ok: false, outcome: `Can't afford $${sub.cost}.`, title: "Substances", emoji: "💊" };

      const stats = { ...state.stats };
      let money = state.money - sub.cost;
      let outcome = "";
      let died = false;

      stats.happiness = clamp(stats.happiness + rand(sub.happiness[0], sub.happiness[1]));
      stats.health = clamp(stats.health - rand(sub.healthDmg[0], sub.healthDmg[1]));

      const addictions = { ...state.addictions };
      const currentIntensity = addictions[type] || 0;

      if (chance(sub.addictionRate)) {
        addictions[type] = clamp(currentIntensity + rand(5, 20));
        outcome = `You used ${type.replace("_", " ")}. You're craving more already.`;
      } else {
        outcome = `You used ${type.replace("_", " ")}. Felt good in the moment.`;
      }

      if (sub.overdoseRate > 0 && currentIntensity > 50 && chance(sub.overdoseRate + currentIntensity / 500)) {
        stats.health = clamp(stats.health - rand(30, 80));
        if (stats.health <= 0 || chance(0.15)) {
          died = true;
          outcome = `You overdosed on ${type.replace("_", " ")}. Fatal.`;
        } else {
          outcome = `You overdosed on ${type.replace("_", " ")}. Barely survived.`;
        }
      }

      const substancesUsed = { ...state.substancesUsed };
      substancesUsed[type] = (substancesUsed[type] || 0) + 1;

      set({
        stats,
        money: Math.round(money),
        addictions,
        substancesUsed,
        isAlive: !died,
        causeOfDeath: died ? "a drug overdose" : state.causeOfDeath,
      });

      const emojiMap = { cigarettes: "🚬", alcohol: "🍺", marijuana: "🌿", hard_drugs: "💉" };
      return { ok: true, outcome, title: type.replace("_", " "), emoji: emojiMap[type] || "💊", died };
    },

    buyLotteryTicket: (amount) => {
      const state = get();
      if (!state.isAlive) return { ok: false, outcome: "Not alive.", title: "Dead", emoji: "💀" };
      if (state.age < 18) return { ok: false, outcome: "Must be 18 to gamble.", title: "Lottery", emoji: "🎰" };

      const ticketCost = (amount || 1) * 5;
      if (state.money < ticketCost) return { ok: false, outcome: `Can't afford $${ticketCost}.`, title: "Lottery", emoji: "🎟️" };

      let money = state.money - ticketCost;
      let outcome = "";
      let winnings = 0;

      const tickets = amount || 1;
      for (let t = 0; t < tickets; t++) {
        const roll = Math.random();
        let cumulative = 0;
        for (const tier of LOTTERY_TIERS) {
          cumulative += tier.chance;
          if (roll < cumulative) {
            winnings = Math.max(winnings, tier.payout);
            break;
          }
        }
      }

      if (winnings > 0) {
        money += winnings;
        outcome = `You won $${winnings.toLocaleString()} on the lottery!`;
      } else {
        outcome = `No luck. ${tickets} ticket${tickets > 1 ? "s" : ""} wasted.`;
      }

      set({ money: Math.round(money), lotteryTicketsThisYear: state.lotteryTicketsThisYear + tickets });
      return { ok: true, outcome, title: "Lottery", emoji: winnings > 0 ? "🤑" : "🎟️" };
    },

    getDriversLicense: () => {
      const state = get();
      if (!state.isAlive) return { ok: false, outcome: "Not alive.", title: "Dead", emoji: "💀" };
      if (state.age < 16) return { ok: false, outcome: "Must be at least 16.", title: "Driver's License", emoji: "🚗" };
      if (state.drivingLicense) return { ok: false, outcome: "You already have a license.", title: "Driver's License", emoji: "🚗" };

      const failRate = clamp(0.5 - state.stats.smarts / 200, 0.05, 0.6);
      if (chance(failRate)) {
        return { ok: true, outcome: "You failed the driving test. Try again next year.", title: "Driver's License", emoji: "❌" };
      }

      set({ drivingLicense: true, money: Math.round(state.money - 75) });
      return { ok: true, outcome: "You passed! Driver's license acquired.", title: "Driver's License", emoji: "🚗" };
    },

    activitiesAnnualTick: () => {
      const state = get();
      if (!state.isAlive) return;

      const stats = { ...state.stats };
      const addictions = { ...state.addictions };
      let outcome = null;

      // Addiction health damage
      for (const [substance, intensity] of Object.entries(addictions)) {
        if (intensity <= 0) continue;
        const dmg = Math.ceil(intensity / 20);
        stats.health = clamp(stats.health - dmg);
        stats.happiness = clamp(stats.happiness - Math.ceil(intensity / 30));

        // Withdrawal events at high intensity
        if (intensity > 60 && chance(0.2)) {
          stats.happiness = clamp(stats.happiness - rand(5, 10));
          stats.health = clamp(stats.health - rand(2, 5));
        }

        // Natural slight decay if not using
        const used = state.substancesUsed[substance] || 0;
        if (used === 0) {
          addictions[substance] = clamp(intensity - rand(1, 5));
        }
      }

      // Hobby skill stacking — each active hobby grants small annual stat boost
      for (const hobby of state.hobbies) {
        const data = HOBBIES.find((h) => h.id === hobby.id);
        if (data) {
          if (data.statKey === "happiness") {
            stats.happiness = clamp(stats.happiness + rand(1, 2));
          } else {
            stats[data.statKey] = clamp(stats[data.statKey] + rand(0, 1));
          }
        }
      }

      // Reset annual counters
      set({
        stats,
        addictions,
        lotteryTicketsThisYear: 0,
        substancesUsed: {},
      });
    },
  };
}

