export const ACHIEVEMENTS = [
  // ── Stats-based ──────────────────────────────────────────────────────
  {
    id: "centenarian",
    emoji: "🕯️",
    title: "Centenarian",
    desc: "Lived to 100 years old.",
    check: (gs) => gs.age >= 100,
  },
  {
    id: "perfect_health",
    emoji: "💪",
    title: "Iron Constitution",
    desc: "Died with Health above 80.",
    check: (gs) => gs.stats.health >= 80,
  },
  {
    id: "genius",
    emoji: "🧠",
    title: "Certified Genius",
    desc: "Reached max Smarts.",
    check: (gs) => gs.stats.smarts >= 95,
  },
  {
    id: "charisma",
    emoji: "✨",
    title: "Irresistibly Charming",
    desc: "Maintained Looks above 80 past age 60.",
    check: (gs) => gs.stats.looks >= 80 && gs.age >= 60,
  },
  {
    id: "happy_life",
    emoji: "😄",
    title: "Genuinely Happy",
    desc: "Died with Happiness above 90.",
    check: (gs) => gs.stats.happiness >= 90,
  },
  {
    id: "balanced",
    emoji: "⚖️",
    title: "Well Balanced",
    desc: "All stats above 60 at death.",
    check: (gs) =>
      gs.stats.health >= 60 &&
      gs.stats.happiness >= 60 &&
      gs.stats.smarts >= 60 &&
      gs.stats.looks >= 60,
  },

  // ── Age-based ────────────────────────────────────────────────────────
  {
    id: "young_gun",
    emoji: "💨",
    title: "Gone Too Soon",
    desc: "Died before age 30.",
    check: (gs) => gs.age < 30,
  },
  {
    id: "middle_age",
    emoji: "📆",
    title: "Middle of the Road",
    desc: "Died between ages 40 and 60.",
    check: (gs) => gs.age >= 40 && gs.age <= 60,
  },
  {
    id: "elder",
    emoji: "👴",
    title: "Elder Wisdom",
    desc: "Reached age 80.",
    check: (gs) => gs.age >= 80,
  },
  {
    id: "immortal",
    emoji: "🌟",
    title: "Practically Immortal",
    desc: "Reached age 90.",
    check: (gs) => gs.age >= 90,
  },

  // ── Choice-based ─────────────────────────────────────────────────────
  {
    id: "decisive",
    emoji: "⚡",
    title: "Decisive",
    desc: "Made 20+ life choices.",
    check: (gs) => gs.choiceCount >= 20,
  },
  {
    id: "reckless",
    emoji: "🎲",
    title: "Reckless Abandon",
    desc: "Health dropped below 20 at some point.",
    check: (gs) => gs.lowestHealth <= 20,
  },
  {
    id: "resilient",
    emoji: "🔥",
    title: "Resilient",
    desc: "Recovered health from below 30 to above 70.",
    check: (gs) => gs.lowestHealth < 30 && gs.stats.health > 70,
  },
  {
    id: "scholar",
    emoji: "📚",
    title: "Lifelong Scholar",
    desc: "Smarts above 80 by age 40.",
    check: (gs) => gs.stats.smarts >= 80 && gs.age >= 40,
  },

  // ── Narrative ────────────────────────────────────────────────────────
  {
    id: "explorer",
    emoji: "🌍",
    title: "World Explorer",
    desc: "Had many adventures (high happiness + age).",
    check: (gs) => gs.stats.happiness >= 70 && gs.age >= 50,
  },
  {
    id: "survivor",
    emoji: "🛡️",
    title: "Survivor",
    desc: "Faced extreme hardship and made it through.",
    check: (gs) => gs.stats.health < 30 && gs.age >= 40,
  },
  {
    id: "legacy",
    emoji: "🏛️",
    title: "A Life Well Lived",
    desc: "High stats across the board at end of life.",
    check: (gs) =>
      (gs.stats.health +
        gs.stats.happiness +
        gs.stats.smarts +
        gs.stats.looks) /
        4 >=
      75,
  },
  {
    id: "philosopher",
    emoji: "💭",
    title: "The Philosopher",
    desc: "Reached old age with high smarts and happiness.",
    check: (gs) =>
      gs.stats.smarts >= 70 && gs.stats.happiness >= 70 && gs.age >= 65,
  },
];

export function computeAchievements(gameState) {
  return ACHIEVEMENTS.filter((a) => {
    try {
      return a.check(gameState);
    } catch {
      return false;
    }
  });
}
