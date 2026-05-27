"use client";
import { useCallback, useEffect, useRef, useState } from "react";

// ── Data (inlined for web) ──────────────────────────────────────────────────

const COUNTRIES = [
  {
    name: "Japan",
    flag: "🇯🇵",
    names: ["Haruto", "Yui", "Sota", "Sakura", "Ren", "Aoi"],
  },
  {
    name: "Brazil",
    flag: "🇧🇷",
    names: ["Gabriel", "Sofia", "Matheus", "Isabella", "Pedro", "Laura"],
  },
  {
    name: "Nigeria",
    flag: "🇳🇬",
    names: ["Emeka", "Ngozi", "Adebayo", "Amaka", "Kofi", "Yetunde"],
  },
  {
    name: "France",
    flag: "🇫🇷",
    names: ["Gabriel", "Emma", "Léo", "Jade", "Raphaël", "Chloé"],
  },
  {
    name: "India",
    flag: "🇮🇳",
    names: ["Aarav", "Saanvi", "Vivaan", "Diya", "Arjun", "Ananya"],
  },
  {
    name: "USA",
    flag: "🇺🇸",
    names: ["Liam", "Olivia", "Noah", "Emma", "Oliver", "Ava"],
  },
  {
    name: "South Korea",
    flag: "🇰🇷",
    names: ["Min-jun", "Ji-woo", "Seo-jun", "Seo-yeon", "Do-yun", "Ha-eun"],
  },
  {
    name: "UK",
    flag: "🇬🇧",
    names: ["Oliver", "Olivia", "George", "Amelia", "Harry", "Isla"],
  },
  {
    name: "Mexico",
    flag: "🇲🇽",
    names: ["Santiago", "Valentina", "Mateo", "Sofía", "Diego", "Camila"],
  },
  {
    name: "Australia",
    flag: "🇦🇺",
    names: ["Oliver", "Charlotte", "William", "Olivia", "Jack", "Amelia"],
  },
];

const EVENTS = [
  {
    id: "e1",
    minAge: 4,
    maxAge: 8,
    title: "First Day of School",
    emoji: "🎒",
    description:
      "You're standing outside school clutching your new backpack. Your stomach is doing flips.",
    choices: [
      {
        text: "Walk in confidently",
        effects: { happiness: +5, smarts: +3 },
        outcome: "You made three friends by lunch. Legend.",
      },
      {
        text: "Cry and cling to mum",
        effects: { happiness: -5, health: +2 },
        outcome:
          'The teacher gave you a gold star for being "brave eventually."',
      },
    ],
  },
  {
    id: "e2",
    minAge: 5,
    maxAge: 10,
    title: "Found a Stray Dog",
    emoji: "🐶",
    description:
      "A scruffy pup follows you home. Your parents are… not thrilled.",
    choices: [
      {
        text: "Beg to keep it",
        effects: { happiness: +10, health: +5 },
        outcome: "You named him Biscuit. Best decision of your life.",
      },
      {
        text: "Leave it outside",
        effects: { happiness: -8 },
        outcome: "You still think about that dog sometimes.",
      },
    ],
  },
  {
    id: "e3",
    minAge: 6,
    maxAge: 11,
    title: "School Spelling Bee",
    emoji: "🐝",
    description: "You've made it to the finals. The whole school is watching.",
    choices: [
      {
        text: "Study all night",
        effects: { smarts: +8, health: -3 },
        outcome: "You won! A tiny plastic trophy sits on your shelf.",
      },
      {
        text: "Wing it",
        effects: { smarts: -3, happiness: +2 },
        outcome: "You spelled 'necessary' with two c's. Close enough.",
      },
    ],
  },
  {
    id: "e4",
    minAge: 7,
    maxAge: 12,
    title: "Schoolyard Bully",
    emoji: "😤",
    description: "A bigger kid has been stealing your lunch money all week.",
    choices: [
      {
        text: "Stand up to them",
        effects: { happiness: +10, health: -5 },
        outcome: "A black eye, but massive respect from classmates.",
      },
      {
        text: "Tell a teacher",
        effects: { smarts: +3, happiness: +5 },
        outcome: "The bully got detention. Problem solved.",
      },
      {
        text: "Pay up and say nothing",
        effects: { happiness: -8 },
        outcome: "Your lunch savings took a serious hit.",
      },
    ],
  },
  {
    id: "e5",
    minAge: 8,
    maxAge: 12,
    title: "Talent Show",
    emoji: "🎤",
    description:
      "The school talent show is coming up. Your friends dare you to enter.",
    choices: [
      {
        text: "Do stand-up comedy",
        effects: { happiness: +12, looks: +3 },
        outcome: "Three of your jokes actually landed. You took a bow.",
      },
      {
        text: "Bail last minute",
        effects: { happiness: -5 },
        outcome: "You watched from the back row, regretting everything.",
      },
    ],
  },
  {
    id: "e6",
    minAge: 9,
    maxAge: 12,
    title: "Summer Camp",
    emoji: "⛺",
    description:
      "Your parents signed you up for two weeks at wilderness camp. No Wi-Fi.",
    choices: [
      {
        text: "Embrace the outdoors",
        effects: { health: +10, happiness: +8 },
        outcome: "You can now start a fire with two sticks. Impressive.",
      },
      {
        text: "Hide in the cabin and read",
        effects: { smarts: +7, health: -3 },
        outcome:
          "You finished four books and got a killer vitamin D deficiency.",
      },
    ],
  },
  {
    id: "e7",
    minAge: 13,
    maxAge: 16,
    title: "First Crush",
    emoji: "💘",
    description:
      "There's someone in your class. Every time they look at you, your brain stops working.",
    choices: [
      {
        text: "Confess face to face",
        effects: { happiness: +15, health: -5 },
        outcome: "Heart pounding, palms sweating — but they smiled. Worth it.",
      },
      {
        text: "Say absolutely nothing",
        effects: { happiness: -5, smarts: +2 },
        outcome: "You watched them start dating someone else two weeks later.",
      },
    ],
  },
  {
    id: "e8",
    minAge: 13,
    maxAge: 17,
    title: "House Party",
    emoji: "🎉",
    description:
      "The most popular kid in school just invited you to their party.",
    choices: [
      {
        text: "Go and be yourself",
        effects: { happiness: +10, looks: +5 },
        outcome: "You danced badly and owned it. People liked you.",
      },
      {
        text: "Skip it and game at home",
        effects: { smarts: +5, happiness: -8 },
        outcome: "You heard it was amazing. FOMO hit hard.",
      },
    ],
  },
  {
    id: "e9",
    minAge: 14,
    maxAge: 17,
    title: "Peer Pressure",
    emoji: "🚬",
    description:
      "Your friends are doing something you know you probably shouldn't.",
    choices: [
      {
        text: "Say no, walk away",
        effects: { health: +8, happiness: -5 },
        outcome: "Your friends called you boring for a week. Worth it.",
      },
      {
        text: "Give in to fit in",
        effects: { health: -10, happiness: +3 },
        outcome: "Short-term cool, long-term questionable.",
      },
    ],
  },
  {
    id: "e10",
    minAge: 14,
    maxAge: 18,
    title: "Sports Tryouts",
    emoji: "⚽",
    description:
      "Tryouts for the school team are tomorrow. You've been practising for weeks.",
    choices: [
      {
        text: "Give it everything",
        effects: { health: +10, happiness: +8 },
        outcome: "You made the squad! Your name on that list felt unreal.",
      },
      {
        text: "Phone it in",
        effects: { health: +3, happiness: -5 },
        outcome: "You got cut. The coach was not subtle about it.",
      },
    ],
  },
  {
    id: "e11",
    minAge: 15,
    maxAge: 19,
    title: "Big Exam Week",
    emoji: "📝",
    description: "Finals are here. The grades you get will affect your future.",
    choices: [
      {
        text: "Study smart, sleep enough",
        effects: { smarts: +10, health: +3 },
        outcome: "You aced it. Your brain actually fired correctly.",
      },
      {
        text: "Pull an all-nighter",
        effects: { smarts: +5, health: -8 },
        outcome: "You passed, but your hands were shaking from caffeine.",
      },
      {
        text: "Barely study at all",
        effects: { smarts: -10, happiness: +5 },
        outcome: "You had fun. The results… less fun.",
      },
    ],
  },
  {
    id: "e12",
    minAge: 16,
    maxAge: 19,
    title: "First Job",
    emoji: "💼",
    description: "You need money. A local business is hiring.",
    choices: [
      {
        text: "Take the job",
        effects: { happiness: +5, smarts: +8 },
        outcome: "You learned to deal with difficult people. Valuable.",
      },
      {
        text: "Rely on your parents",
        effects: { happiness: +3, smarts: -5 },
        outcome: "Comfortable, but you missed real-world grit.",
      },
    ],
  },
  {
    id: "e13",
    minAge: 17,
    maxAge: 19,
    title: "Gap Year Decision",
    emoji: "🌍",
    description:
      "School's nearly done. Your friends are going straight to university. You're not sure.",
    choices: [
      {
        text: "Take a gap year — travel",
        effects: { happiness: +15, smarts: +5, health: +3 },
        outcome: "You saw 11 countries on a shoestring budget. Life-changing.",
      },
      {
        text: "Go straight to uni",
        effects: { smarts: +10 },
        outcome: "You got a head start. Focused from day one.",
      },
    ],
  },
  {
    id: "e14",
    minAge: 18,
    maxAge: 24,
    title: "University",
    emoji: "🎓",
    description: "You got into your top choice. But the fees are steep.",
    choices: [
      {
        text: "Study hard, aim high",
        effects: { smarts: +15, happiness: -5 },
        outcome: "Graduated with honours. The debt though…",
      },
      {
        text: "Skip uni, learn a trade",
        effects: { smarts: +8, happiness: +10, health: +5 },
        outcome: "Skilled and debt-free. The stigma faded quickly.",
      },
    ],
  },
  {
    id: "e15",
    minAge: 19,
    maxAge: 26,
    title: "Falling in Love",
    emoji: "❤️",
    description:
      "You meet someone who makes everything feel sharper, brighter, more alive.",
    choices: [
      {
        text: "Dive in completely",
        effects: { happiness: +20, health: +5 },
        outcome: "You built something real. Messy and beautiful.",
      },
      {
        text: "Keep your guard up",
        effects: { happiness: +5, smarts: +5 },
        outcome: "You protected yourself, but maybe too well.",
      },
    ],
  },
  {
    id: "e16",
    minAge: 20,
    maxAge: 30,
    title: "Startup Idea",
    emoji: "🚀",
    description:
      "You've had an idea rattling around for months. Your friends think it could work.",
    choices: [
      {
        text: "Quit and go all in",
        effects: { happiness: +10, health: -8, smarts: +10 },
        outcome: "Three chaotic years later — you had something real.",
      },
      {
        text: "File the idea away",
        effects: { happiness: -10 },
        outcome: "You still think about it. The 'what if' kind of stings.",
      },
    ],
  },
  {
    id: "e17",
    minAge: 22,
    maxAge: 30,
    title: "Dream Job Offer",
    emoji: "💡",
    description:
      "An exciting opportunity lands in your lap — good money, new city.",
    choices: [
      {
        text: "Accept and relocate",
        effects: { smarts: +10, happiness: +10, health: -5 },
        outcome: "Scary as hell and absolutely the right call.",
      },
      {
        text: "Turn it down — stability matters",
        effects: { health: +5, happiness: -8 },
        outcome: "You second-guessed it for years.",
      },
    ],
  },
  {
    id: "e18",
    minAge: 23,
    maxAge: 32,
    title: "Toxic Relationship",
    emoji: "💔",
    description:
      "Something is off. Every conversation ends in an argument. You feel depleted.",
    choices: [
      {
        text: "End it",
        effects: { happiness: +12, health: +8 },
        outcome: "The first month was rough. Everything after was better.",
      },
      {
        text: "Stay and hope it improves",
        effects: { happiness: -15, health: -10 },
        outcome: "It didn't. You lost some of yourself in that time.",
      },
    ],
  },
  {
    id: "e19",
    minAge: 24,
    maxAge: 35,
    title: "Investment Decision",
    emoji: "📈",
    description:
      "You have a bit saved. A friend tells you about a crypto coin.",
    choices: [
      {
        text: "Put it all in",
        effects: { happiness: -15, health: -5 },
        outcome: "It crashed spectacularly. Expensive lesson.",
      },
      {
        text: "Diversify and invest steadily",
        effects: { smarts: +8, happiness: +5 },
        outcome: "Boring, consistent, actually worked.",
      },
    ],
  },
  {
    id: "e20",
    minAge: 25,
    maxAge: 35,
    title: "Parent is Sick",
    emoji: "🏥",
    description: "The call comes out of nowhere. A parent has been diagnosed.",
    choices: [
      {
        text: "Move back to help",
        effects: { happiness: +5, health: -5, smarts: -3 },
        outcome: "Hard and heavy, but you were there. That mattered.",
      },
      {
        text: "Throw yourself into work to cope",
        effects: { happiness: -10, smarts: +5 },
        outcome: "The grief found the gaps eventually.",
      },
    ],
  },
  {
    id: "e21",
    minAge: 35,
    maxAge: 50,
    title: "Midlife Crossroads",
    emoji: "🔀",
    description:
      "You wake up one Tuesday and think: is this actually what I want?",
    choices: [
      {
        text: "Pivot careers entirely",
        effects: { happiness: +15, smarts: +5, health: -5 },
        outcome: "Starting over felt reckless. Also brilliant.",
      },
      {
        text: "Push through and stay the course",
        effects: { smarts: +3, happiness: -8 },
        outcome: "Resilient, but the quiet dissatisfaction remained.",
      },
    ],
  },
  {
    id: "e22",
    minAge: 36,
    maxAge: 50,
    title: "Health Scare",
    emoji: "❤️‍🔥",
    description:
      "The doctor's office calls for more tests. A week of not knowing.",
    choices: [
      {
        text: "Face it with lifestyle changes",
        effects: { health: +15, happiness: +5 },
        outcome: "All clear. Now you actually exercise consistently.",
      },
      {
        text: "Ignore the follow-up",
        effects: { health: -15 },
        outcome: "Denial only delays the inevitable.",
      },
    ],
  },
  {
    id: "e23",
    minAge: 38,
    maxAge: 55,
    title: "Unexpected Inheritance",
    emoji: "🏠",
    description: "A distant relative leaves you something significant.",
    choices: [
      {
        text: "Invest it wisely",
        effects: { happiness: +10, smarts: +5 },
        outcome: "Future you is very grateful.",
      },
      {
        text: "Donate most of it",
        effects: { happiness: +20 },
        outcome: "You helped many people. Your reputation grew.",
      },
      {
        text: "Splurge on your dream",
        effects: { happiness: +25, health: -3 },
        outcome: "Bought the vintage car. Worth every penny.",
      },
    ],
  },
  {
    id: "e24",
    minAge: 42,
    maxAge: 58,
    title: "Promotion — With Conditions",
    emoji: "🏆",
    description: "You're offered a VP role. But it means 70-hour weeks.",
    choices: [
      {
        text: "Take it — grind mode",
        effects: { smarts: +12, health: -12, happiness: -5 },
        outcome: "Corner office. Impressive title. Constantly exhausted.",
      },
      {
        text: "Decline — protect your time",
        effects: { health: +10, happiness: +8 },
        outcome: "Your team thought you were crazy. You slept 8 hours a night.",
      },
    ],
  },
  {
    id: "e25",
    minAge: 60,
    maxAge: 75,
    title: "Retirement Decision",
    emoji: "🌅",
    description:
      "You've hit the number. You could walk away from work forever.",
    choices: [
      {
        text: "Retire fully — you earned it",
        effects: { happiness: +20, health: +10 },
        outcome: "Morning coffee, no alarm. You forgot how nice silence was.",
      },
      {
        text: "Keep working — not done yet",
        effects: { smarts: +12, health: -8 },
        outcome: "You never really switched off. Productive to the end.",
      },
    ],
  },
  {
    id: "e26",
    minAge: 62,
    maxAge: 80,
    title: "Grandchildren Arrive",
    emoji: "👶",
    description: "Tiny humans who look exactly like your kid.",
    choices: [
      {
        text: "Be the favourite grandparent",
        effects: { happiness: +25, health: +5 },
        outcome: "Sunday dinners, stories, the whole thing. Pure joy.",
      },
      {
        text: "Give space and support from afar",
        effects: { happiness: +10 },
        outcome: "There when needed, never in the way.",
      },
    ],
  },
  {
    id: "e27",
    minAge: 68,
    maxAge: 88,
    title: "Writing Your Memoirs",
    emoji: "📖",
    description: "People keep telling you your stories are remarkable.",
    choices: [
      {
        text: "Write the book",
        effects: { smarts: +10, happiness: +15 },
        outcome:
          "You self-published 200 copies. Your family treasures each one.",
      },
      {
        text: "Record voice memos instead",
        effects: { happiness: +8 },
        outcome: "Hours of your voice, your laughter. Preserved forever.",
      },
    ],
  },
  {
    id: "e28",
    minAge: 75,
    maxAge: 95,
    title: "Reflecting on Your Life",
    emoji: "🌠",
    description: "You sit as the sun goes down. It all feels… closer somehow.",
    choices: [
      {
        text: "Embrace every moment of what was",
        effects: { happiness: +20, health: +5 },
        outcome: "Peace. Real, earned peace.",
      },
      {
        text: "Wrestle with the regrets",
        effects: { happiness: -10 },
        outcome: "You carried some things too long.",
      },
    ],
  },
  {
    id: "e29",
    minAge: 18,
    maxAge: 40,
    title: "Viral Moment",
    emoji: "📱",
    description: "Something you did got shared a million times online.",
    choices: [
      {
        text: "Lean into it",
        effects: { happiness: +15, looks: +10 },
        outcome:
          "Your follower count ballooned. Fifteen minutes turned into thirty.",
      },
      {
        text: "Try to stay private",
        effects: { happiness: +5, health: +5 },
        outcome: "Smart. Fame without privacy isn't really a gift.",
      },
    ],
  },
  {
    id: "e30",
    minAge: 22,
    maxAge: 55,
    title: "You Get Laid Off",
    emoji: "📉",
    description: "Out of nowhere, your role is eliminated.",
    choices: [
      {
        text: "Use it to pivot and level up",
        effects: { smarts: +12, happiness: +5 },
        outcome: "What felt like disaster became the best thing that happened.",
      },
      {
        text: "Panic and take the first thing available",
        effects: { smarts: -5, happiness: -8 },
        outcome: "Landed somewhere worse out of fear. Took years to escape.",
      },
    ],
  },
  {
    id: "e31",
    minAge: 30,
    maxAge: 60,
    title: "Meditation Retreat",
    emoji: "🧘",
    description:
      "A week of silence, nature, and turning your phone off. Voluntarily.",
    choices: [
      {
        text: "Commit to the full week",
        effects: { health: +15, happiness: +12, smarts: +5 },
        outcome: "You came back with a clarity you hadn't felt in years.",
      },
      {
        text: "Leave on day three",
        effects: { health: +5 },
        outcome: "You lasted longer than most. Still helped.",
      },
    ],
  },
  {
    id: "e32",
    minAge: 50,
    maxAge: 80,
    title: "Old Friend Gets in Touch",
    emoji: "📞",
    description: "Someone from your past tracks you down. Decades of silence.",
    choices: [
      {
        text: "Meet up and reconnect",
        effects: { happiness: +20 },
        outcome: "Four hours flew by. Some connections don't fade.",
      },
      {
        text: "Politely decline",
        effects: { happiness: -5 },
        outcome: "Too much had changed.",
      },
    ],
  },
];

const ACHIEVEMENTS = [
  {
    id: "centenarian",
    emoji: "🕯️",
    title: "Centenarian",
    desc: "Lived to 100",
    check: (gs) => gs.age >= 100,
  },
  {
    id: "iron",
    emoji: "💪",
    title: "Iron Constitution",
    desc: "Died with Health 80+",
    check: (gs) => gs.stats.health >= 80,
  },
  {
    id: "genius",
    emoji: "🧠",
    title: "Certified Genius",
    desc: "Smarts reached 95+",
    check: (gs) => gs.stats.smarts >= 95,
  },
  {
    id: "happy",
    emoji: "😄",
    title: "Genuinely Happy",
    desc: "Died with Happiness 90+",
    check: (gs) => gs.stats.happiness >= 90,
  },
  {
    id: "balanced",
    emoji: "⚖️",
    title: "Well Balanced",
    desc: "All stats above 60 at death",
    check: (gs) =>
      gs.stats.health >= 60 &&
      gs.stats.happiness >= 60 &&
      gs.stats.smarts >= 60 &&
      gs.stats.looks >= 60,
  },
  {
    id: "young",
    emoji: "💨",
    title: "Gone Too Soon",
    desc: "Died before 30",
    check: (gs) => gs.age < 30,
  },
  {
    id: "elder",
    emoji: "👴",
    title: "Elder Wisdom",
    desc: "Reached age 80",
    check: (gs) => gs.age >= 80,
  },
  {
    id: "decisive",
    emoji: "⚡",
    title: "Decisive",
    desc: "Made 15+ choices",
    check: (gs) => gs.choiceCount >= 15,
  },
  {
    id: "resilient",
    emoji: "🔥",
    title: "Resilient",
    desc: "Bounced back from low health",
    check: (gs) => gs.lowestHealth < 30 && gs.stats.health > 70,
  },
  {
    id: "legacy",
    emoji: "🏛️",
    title: "A Life Well Lived",
    desc: "Average stat 75+ at death",
    check: (gs) =>
      (gs.stats.health +
        gs.stats.happiness +
        gs.stats.smarts +
        gs.stats.looks) /
        4 >=
      75,
  },
  {
    id: "explorer",
    emoji: "🌍",
    title: "World Explorer",
    desc: "High happiness, lived 50+ years",
    check: (gs) => gs.stats.happiness >= 70 && gs.age >= 50,
  },
  {
    id: "philosopher",
    emoji: "💭",
    title: "The Philosopher",
    desc: "Wise and happy past 65",
    check: (gs) =>
      gs.stats.smarts >= 70 && gs.stats.happiness >= 70 && gs.age >= 65,
  },
];

function clamp(v) {
  return Math.max(0, Math.min(100, v));
}

function pickEvent(age, usedIds) {
  const eligible = EVENTS.filter(
    (e) => age >= e.minAge && age <= e.maxAge && !usedIds.includes(e.id),
  );
  if (!eligible.length) return null;
  return eligible[Math.floor(Math.random() * eligible.length)];
}

function generateChar() {
  const c = COUNTRIES[Math.floor(Math.random() * COUNTRIES.length)];
  const name = c.names[Math.floor(Math.random() * c.names.length)];
  return { name, country: c.name, flag: c.flag };
}

function computeAchievements(gs) {
  return ACHIEVEMENTS.filter((a) => {
    try {
      return a.check(gs);
    } catch {
      return false;
    }
  });
}

// ── Components ─────────────────────────────────────────────────────────────

const NP = "#8B5CF6"; // neon purple
const NC = "#06B6D4"; // neon cyan
const NK = "#EC4899"; // neon pink
const NG = "#10B981"; // neon green

function StatBar({ label, emoji, color, value }) {
  return (
    <div style={{ marginBottom: 12 }}>
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          marginBottom: 4,
        }}
      >
        <span style={{ color: "#9CA3AF", fontSize: 13, fontWeight: 500 }}>
          {emoji} {label}
        </span>
        <span style={{ color: "#F9FAFB", fontSize: 13, fontWeight: 700 }}>
          {Math.round(value)}
        </span>
      </div>
      <div
        style={{
          height: 7,
          backgroundColor: "#1F2937",
          borderRadius: 4,
          overflow: "hidden",
        }}
      >
        <div
          style={{
            height: "100%",
            width: `${value}%`,
            borderRadius: 4,
            background:
              value <= 20 ? "#EF4444" : value <= 40 ? "#F59E0B" : color,
            boxShadow: `0 0 8px ${color}`,
            transition: "width 0.6s ease, background 0.4s",
          }}
        />
      </div>
    </div>
  );
}

function Pill({ label, positive }) {
  const statEmojis = {
    health: "❤️",
    happiness: "😄",
    smarts: "🧠",
    looks: "✨",
  };
  return (
    <span
      style={{
        display: "inline-flex",
        alignItems: "center",
        gap: 4,
        background: positive ? "rgba(16,185,129,0.12)" : "rgba(239,68,68,0.12)",
        border: `1px solid ${positive ? "rgba(16,185,129,0.4)" : "rgba(239,68,68,0.4)"}`,
        borderRadius: 99,
        padding: "3px 10px",
        fontSize: 12,
        color: positive ? NG : "#EF4444",
        fontWeight: 700,
      }}
    >
      {statEmojis[label[0]] || "⚡"} {label}
    </span>
  );
}

// ── Main Game ────────────────────────────────────────────────────────────────

const PHASES = {
  BIRTH: "BIRTH",
  LIFE: "LIFE",
  EVENT: "EVENT",
  DEATH: "DEATH",
  RECAP: "RECAP",
};

const INITIAL_STATE = {
  phase: PHASES.BIRTH,
  name: "",
  country: "",
  flag: "",
  age: 0,
  stats: { health: 100, happiness: 50, smarts: 50, looks: 60 },
  eventLog: [],
  usedEventIds: [],
  choiceCount: 0,
  lowestHealth: 100,
  causeOfDeath: "",
  pendingEvent: null,
};

export default function AnotherLife() {
  const [gs, setGs] = useState(INITIAL_STATE);
  const [bornPhase, setBornPhase] = useState("idle"); // idle | born | ready
  const [flashBg, setFlashBg] = useState(false);
  const [confettiKey, setConfettiKey] = useState(0);
  const [selectedChoice, setSelectedChoice] = useState(null);
  const [eventPhase, setEventPhase] = useState("question"); // question | outcome
  const [achievements, setAchievements] = useState([]);

  const handleBorn = () => {
    const char = generateChar();
    const newGs = {
      ...INITIAL_STATE,
      phase: PHASES.BIRTH,
      name: char.name,
      country: char.country,
      flag: char.flag,
      stats: {
        health: 100,
        happiness: 40 + Math.floor(Math.random() * 30),
        smarts: 40 + Math.floor(Math.random() * 30),
        looks: 40 + Math.floor(Math.random() * 40),
      },
    };
    setGs(newGs);
    setBornPhase("born");
    setFlashBg(true);
    setTimeout(() => setFlashBg(false), 400);
    setTimeout(() => setBornPhase("ready"), 1200);
  };

  const handleBegin = () => {
    setGs((prev) => ({ ...prev, phase: PHASES.LIFE }));
  };

  const getDeathCause = (stats, age) => {
    if (age < 20) return "a tragic accident";
    if (stats.health <= 0) return "deteriorating health";
    const causes = [
      "peacefully in their sleep",
      "surrounded by loved ones",
      "after a full and remarkable life",
      "quietly, at home",
    ];
    return causes[Math.floor(Math.random() * causes.length)];
  };

  const handleAgeUp = () => {
    setGs((prev) => {
      const newAge = prev.age + 1;
      const drift = {
        health: -Math.random() * 1.2,
        happiness: (Math.random() - 0.45) * 1.5,
        smarts: (Math.random() - 0.3) * 0.8,
        looks: newAge > 40 ? -Math.random() * 0.8 : (Math.random() - 0.4) * 0.6,
      };
      const newStats = {
        health: clamp(prev.stats.health + drift.health),
        happiness: clamp(prev.stats.happiness + drift.happiness),
        smarts: clamp(prev.stats.smarts + drift.smarts),
        looks: clamp(prev.stats.looks + drift.looks),
      };
      const lowestHealth = Math.min(prev.lowestHealth, newStats.health);

      if (newStats.health <= 0 || newAge >= 105) {
        const causeOfDeath =
          newStats.health <= 0
            ? getDeathCause(newStats, newAge)
            : "old age, gracefully";
        const finalGs = {
          ...prev,
          age: newAge,
          stats: newStats,
          causeOfDeath,
          lowestHealth,
          phase: PHASES.DEATH,
        };
        setAchievements(computeAchievements(finalGs));
        return finalGs;
      }

      const pendingEvent =
        Math.random() < 0.35 ? pickEvent(newAge, prev.usedEventIds) : null;

      return {
        ...prev,
        age: newAge,
        stats: newStats,
        lowestHealth,
        pendingEvent,
        phase: pendingEvent ? PHASES.EVENT : PHASES.LIFE,
      };
    });
    setConfettiKey((k) => k + 1);
    setEventPhase("question");
    setSelectedChoice(null);
  };

  const handleChoice = (index) => {
    const { pendingEvent, stats, eventLog, usedEventIds, choiceCount, age } =
      gs;
    if (!pendingEvent) return;
    const choice = pendingEvent.choices[index];
    const effects = choice.effects || {};
    const newStats = {
      health: clamp(stats.health + (effects.health || 0)),
      happiness: clamp(stats.happiness + (effects.happiness || 0)),
      smarts: clamp(stats.smarts + (effects.smarts || 0)),
      looks: clamp(stats.looks + (effects.looks || 0)),
    };
    const lowestHealth = Math.min(gs.lowestHealth, newStats.health);
    const logEntry = {
      age,
      title: pendingEvent.title,
      emoji: pendingEvent.emoji,
      choice: choice.text,
      outcome: choice.outcome,
      effects,
    };

    setSelectedChoice(index);
    setEventPhase("outcome");

    const died = newStats.health <= 0;
    const nextGs = {
      ...gs,
      stats: newStats,
      lowestHealth,
      pendingEvent: null,
      usedEventIds: [...usedEventIds, pendingEvent.id],
      eventLog: [...eventLog, logEntry],
      choiceCount: choiceCount + 1,
      phase: died ? PHASES.DEATH : PHASES.EVENT,
      causeOfDeath: died ? "complications from a life event" : gs.causeOfDeath,
    };
    if (died) setAchievements(computeAchievements(nextGs));

    setGs(nextGs);
  };

  const handleContinueFromEvent = () => {
    if (gs.phase === PHASES.DEATH) {
      setGs((prev) => ({ ...prev, phase: PHASES.DEATH }));
    } else {
      setGs((prev) => ({ ...prev, phase: PHASES.LIFE, pendingEvent: null }));
      setEventPhase("question");
      setSelectedChoice(null);
    }
  };

  const handleViewRecap = () => {
    setAchievements(computeAchievements(gs));
    setGs((prev) => ({ ...prev, phase: PHASES.RECAP }));
  };

  const handlePlayAgain = () => {
    setBornPhase("idle");
    setSelectedChoice(null);
    setEventPhase("question");
    setAchievements([]);
    setGs(INITIAL_STATE);
  };

  const getStageLabel = (a) => {
    if (a < 13) return "Childhood 🧸";
    if (a < 20) return "Teenager 🎒";
    if (a < 30) return "Young Adult 🔥";
    if (a < 50) return "Adult 💼";
    if (a < 65) return "Middle Age ⚡";
    if (a < 80) return "Elder 🌿";
    return "Legend 🌟";
  };

  const avgStat = Math.round(
    (gs.stats.health + gs.stats.happiness + gs.stats.smarts + gs.stats.looks) /
      4,
  );
  const verdict =
    avgStat >= 80
      ? { label: "Legendary Life", color: NC, emoji: "🌟" }
      : avgStat >= 65
        ? { label: "Great Life", color: NG, emoji: "⭐" }
        : avgStat >= 50
          ? { label: "Decent Life", color: NP, emoji: "✨" }
          : avgStat >= 35
            ? { label: "Rough Life", color: "#F59E0B", emoji: "⚡" }
            : { label: "Brutal Life", color: "#EF4444", emoji: "💀" };

  const containerStyle = {
    minHeight: "100vh",
    background: flashBg ? "#2D0A4E" : "#0A0A0F",
    transition: "background 0.3s",
    fontFamily: '"Inter", -apple-system, sans-serif',
    color: "#F9FAFB",
    display: "flex",
    justifyContent: "center",
    alignItems: "flex-start",
    padding: "24px 16px",
  };

  const card = {
    background: "#111827",
    border: "1px solid rgba(139,92,246,0.25)",
    borderRadius: 16,
    padding: 24,
    marginBottom: 16,
  };

  const btn = (bg, glow) => ({
    background: bg,
    border: "none",
    borderRadius: 50,
    padding: "16px 48px",
    color: "#fff",
    fontSize: 16,
    fontWeight: 700,
    cursor: "pointer",
    boxShadow: `0 0 28px ${glow || bg}`,
    transition: "opacity 0.15s, box-shadow 0.15s",
  });

  // ── BIRTH PHASE ─────────────────────────────────────────────────────
  if (gs.phase === PHASES.BIRTH) {
    return (
      <div style={containerStyle}>
        <style>{`
          @keyframes twinkle { 0%,100% { opacity:0; transform:scale(0.5); } 50% { opacity:0.8; transform:scale(1.2); } }
          @keyframes float-up { 0% { transform:translateY(0) scale(0.2); opacity:0; } 50% { opacity:1; } 100% { transform:translateY(-120px) scale(1); opacity:0; } }
          @keyframes pulse-glow { 0%,100% { box-shadow:0 0 30px #8B5CF688; } 50% { box-shadow:0 0 60px #8B5CF6cc; } }
          @keyframes slam-in { 0% { transform:scale(0.3); opacity:0; } 70% { transform:scale(1.08); } 100% { transform:scale(1); opacity:1; } }
          @keyframes fade-up { from { opacity:0; transform:translateY(20px); } to { opacity:1; transform:translateY(0); } }
          @keyframes confetti { 0% { transform:translateY(0) scale(1); opacity:1; } 100% { transform:translateY(-100px) scale(0); opacity:0; } }
          .btn-hover:hover { opacity:0.85 !important; }
          .choice-card:hover { border-color:rgba(139,92,246,0.6) !important; background:#1A2535 !important; }
        `}</style>

        {/* Stars */}
        {Array.from({ length: 30 }).map((_, i) => (
          <div
            key={i}
            style={{
              position: "fixed",
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              width: 3,
              height: 3,
              borderRadius: 2,
              background: [NP, NC, NK, "#fff"][Math.floor(Math.random() * 4)],
              animation: `twinkle ${1.5 + Math.random() * 2}s ${Math.random() * 2}s infinite`,
              pointerEvents: "none",
            }}
          />
        ))}

        <div style={{ width: "100%", maxWidth: 480, textAlign: "center" }}>
          {/* Title */}
          <div
            style={{ animation: "fade-up 0.8s ease both", marginBottom: 48 }}
          >
            <div
              style={{
                color: NP,
                fontSize: 12,
                fontWeight: 600,
                letterSpacing: 5,
                textTransform: "uppercase",
                marginBottom: 8,
              }}
            >
              Another Life
            </div>
            <div
              style={{
                fontSize: 36,
                fontWeight: 900,
                letterSpacing: -1,
                marginBottom: 8,
              }}
            >
              Who will you be?
            </div>
            <div style={{ color: "#6B7280", fontSize: 15 }}>
              One random life. Every choice matters.
            </div>
          </div>

          {/* Baby / Character */}
          {bornPhase === "idle" ? (
            <div style={{ marginBottom: 48 }}>
              <div
                style={{
                  width: 160,
                  height: 160,
                  borderRadius: 80,
                  background: "#111827",
                  border: `2px dashed rgba(139,92,246,0.4)`,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  margin: "0 auto",
                  fontSize: 64,
                  marginBottom: 32,
                }}
              >
                ?
              </div>
              <button
                className="btn-hover"
                onClick={handleBorn}
                style={btn(NP)}
              >
                ✨ Be Born
              </button>
            </div>
          ) : (
            <div
              style={{ animation: "fade-up 0.4s ease both", marginBottom: 32 }}
            >
              <div
                style={{
                  width: 160,
                  height: 160,
                  borderRadius: 80,
                  background: "#111827",
                  border: `2px solid ${NP}`,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  margin: "0 auto",
                  fontSize: 72,
                  marginBottom: 28,
                  animation:
                    "slam-in 0.5s ease both, pulse-glow 2s 0.5s infinite",
                }}
              >
                🍼
              </div>
              {bornPhase === "ready" && (
                <div style={{ animation: "fade-up 0.6s 0.2s ease both" }}>
                  <div
                    style={{
                      color: "#6B7280",
                      fontSize: 12,
                      letterSpacing: 3,
                      textTransform: "uppercase",
                      marginBottom: 8,
                    }}
                  >
                    Born as
                  </div>
                  <div
                    style={{ fontSize: 32, fontWeight: 900, marginBottom: 4 }}
                  >
                    {gs.name}
                  </div>
                  <div
                    style={{
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      gap: 8,
                      marginBottom: 32,
                    }}
                  >
                    <span style={{ fontSize: 20 }}>{gs.flag}</span>
                    <span style={{ color: NC, fontSize: 16, fontWeight: 600 }}>
                      {gs.country}
                    </span>
                  </div>
                  <div
                    style={{
                      display: "flex",
                      flexDirection: "column",
                      alignItems: "center",
                      gap: 12,
                    }}
                  >
                    <button
                      className="btn-hover"
                      onClick={handleBegin}
                      style={btn(NC)}
                    >
                      <span style={{ color: "#0A0A0F" }}>Begin Life →</span>
                    </button>
                    <button
                      onClick={handleBorn}
                      style={{
                        background: "none",
                        border: "none",
                        color: "#6B7280",
                        fontSize: 13,
                        cursor: "pointer",
                      }}
                    >
                      Reroll character
                    </button>
                  </div>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    );
  }

  // ── LIFE PHASE ──────────────────────────────────────────────────────
  if (gs.phase === PHASES.LIFE) {
    return (
      <div style={containerStyle}>
        <style>{`
          @keyframes twinkle { 0%,100% { opacity:0; } 50% { opacity:0.6; } }
          @keyframes age-pop { 0% { transform:scale(1); } 50% { transform:scale(1.2); } 100% { transform:scale(1); } }
          @keyframes confetti { 0% { transform:translateY(0); opacity:1; } 100% { transform:translateY(-100px); opacity:0; } }
          @keyframes btn-pulse { 0%,100% { box-shadow:0 0 20px #8B5CF688; } 50% { box-shadow:0 0 50px #8B5CF6cc; } }
          .btn-hover:hover { opacity:0.85 !important; }
        `}</style>

        <div style={{ width: "100%", maxWidth: 500 }}>
          {/* Header */}
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              marginBottom: 24,
            }}
          >
            <div>
              <div
                style={{
                  color: NP,
                  fontSize: 11,
                  fontWeight: 600,
                  letterSpacing: 4,
                  textTransform: "uppercase",
                }}
              >
                Another Life
              </div>
              <div style={{ fontSize: 20, fontWeight: 800, marginTop: 2 }}>
                {gs.name} {gs.flag}
              </div>
            </div>
            <div
              style={{
                background: "#111827",
                border: "1px solid rgba(139,92,246,0.25)",
                borderRadius: 20,
                padding: "6px 14px",
                fontSize: 12,
                color: "#9CA3AF",
              }}
            >
              {getStageLabel(gs.age)}
            </div>
          </div>

          {/* Age */}
          <div
            style={{
              textAlign: "center",
              padding: "20px 0",
              position: "relative",
            }}
          >
            <div
              style={{
                color: "#4B5563",
                fontSize: 12,
                letterSpacing: 3,
                textTransform: "uppercase",
                marginBottom: 4,
              }}
            >
              Age
            </div>
            <div
              key={gs.age}
              style={{
                fontSize: 96,
                fontWeight: 900,
                lineHeight: 1,
                textShadow: `0 0 30px ${NP}`,
                animation: "age-pop 0.3s ease",
              }}
            >
              {gs.age}
            </div>
            <div style={{ color: "#6B7280", fontSize: 14, marginTop: 4 }}>
              {gs.country}
            </div>

            {/* Confetti burst */}
            {Array.from({ length: 10 }).map((_, i) => (
              <div
                key={`${confettiKey}-${i}`}
                style={{
                  position: "absolute",
                  left: `${30 + Math.random() * 40}%`,
                  top: "60%",
                  width: 8,
                  height: 8,
                  borderRadius: "50%",
                  background: [NP, NC, NK, NG, "#FBBF24"][i % 5],
                  animation: `confetti 0.7s ${Math.random() * 0.2}s ease-out both`,
                  pointerEvents: "none",
                }}
              />
            ))}
          </div>

          {/* Stats */}
          <div style={{ ...card, marginBottom: 16 }}>
            <div style={{ fontWeight: 700, marginBottom: 14, fontSize: 14 }}>
              Life Stats
            </div>
            <StatBar
              label="Health"
              emoji="❤️"
              color={NK}
              value={gs.stats.health}
            />
            <StatBar
              label="Happiness"
              emoji="😄"
              color={NC}
              value={gs.stats.happiness}
            />
            <StatBar
              label="Smarts"
              emoji="🧠"
              color={NP}
              value={gs.stats.smarts}
            />
            <StatBar
              label="Looks"
              emoji="✨"
              color={NG}
              value={gs.stats.looks}
            />
          </div>

          {/* Age Up Button */}
          <div style={{ textAlign: "center", margin: "24px 0" }}>
            <button
              className="btn-hover"
              onClick={handleAgeUp}
              style={{
                ...btn(NP),
                animation: "btn-pulse 2s infinite",
                display: "inline-flex",
                flexDirection: "column",
                alignItems: "center",
                gap: 4,
              }}
            >
              <span
                style={{
                  fontSize: 11,
                  letterSpacing: 4,
                  fontWeight: 600,
                  opacity: 0.8,
                }}
              >
                AGE UP
              </span>
              <span style={{ fontSize: 26, fontWeight: 900 }}>⚡ +1 Year</span>
            </button>
          </div>

          {/* Event log */}
          {gs.eventLog.length > 0 && (
            <div style={card}>
              <div style={{ fontWeight: 700, marginBottom: 12, fontSize: 14 }}>
                Your Story So Far
              </div>
              {[...gs.eventLog]
                .reverse()
                .slice(0, 5)
                .map((entry, i) => (
                  <div
                    key={i}
                    style={{
                      marginBottom: 10,
                      paddingBottom: 10,
                      borderBottom: i < 4 ? "1px solid #1F2937" : "none",
                    }}
                  >
                    <div
                      style={{
                        display: "flex",
                        alignItems: "center",
                        gap: 8,
                        marginBottom: 3,
                      }}
                    >
                      <span>{entry.emoji}</span>
                      <span style={{ fontWeight: 700, fontSize: 13, flex: 1 }}>
                        {entry.title}
                      </span>
                      <span
                        style={{
                          background: "#1F2937",
                          borderRadius: 10,
                          padding: "2px 8px",
                          fontSize: 11,
                          color: "#6B7280",
                        }}
                      >
                        Age {entry.age}
                      </span>
                    </div>
                    <div
                      style={{
                        color: "#9CA3AF",
                        fontSize: 12,
                        paddingLeft: 24,
                      }}
                    >
                      <span style={{ color: "#374151" }}>— </span>
                      {entry.choice}
                    </div>
                  </div>
                ))}
            </div>
          )}
        </div>
      </div>
    );
  }

  // ── EVENT PHASE ─────────────────────────────────────────────────────
  if (gs.phase === PHASES.EVENT) {
    const ev = gs.pendingEvent;
    const choiceColors = [NP, NC, NK, NG];

    return (
      <div style={containerStyle}>
        <style>{`
          @keyframes slide-up { from { opacity:0; transform:translateY(30px); } to { opacity:1; transform:translateY(0); } }
          @keyframes outcome-in { from { opacity:0; transform:scale(0.92); } to { opacity:1; transform:scale(1); } }
          .btn-hover:hover { opacity:0.85 !important; }
          .choice-card { transition: border-color 0.15s, background 0.15s, box-shadow 0.15s; }
          .choice-card:hover { border-color:rgba(139,92,246,0.6) !important; background:#1A2535 !important; box-shadow:0 0 20px rgba(139,92,246,0.2) !important; }
        `}</style>

        <div
          style={{
            width: "100%",
            maxWidth: 520,
            animation: "slide-up 0.4s ease both",
          }}
        >
          {/* Header */}
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 12,
              marginBottom: 20,
            }}
          >
            <span style={{ fontSize: 28 }}>{ev?.emoji}</span>
            <div>
              <div
                style={{
                  color: "#6B7280",
                  fontSize: 11,
                  fontWeight: 600,
                  letterSpacing: 3,
                  textTransform: "uppercase",
                }}
              >
                Age {gs.age} · Life Event
              </div>
              <div style={{ fontSize: 20, fontWeight: 800, marginTop: 2 }}>
                {ev?.title}
              </div>
            </div>
          </div>

          {/* Description card */}
          <div
            style={{
              ...card,
              borderColor: "rgba(139,92,246,0.4)",
              boxShadow: "0 0 30px rgba(139,92,246,0.12)",
            }}
          >
            <div style={{ color: "#D1D5DB", fontSize: 15, lineHeight: 1.65 }}>
              {ev?.description}
            </div>
          </div>

          {/* Choices or Outcome */}
          {eventPhase === "question" ? (
            <div>
              <div
                style={{
                  color: "#6B7280",
                  fontSize: 12,
                  fontWeight: 600,
                  letterSpacing: 2,
                  textTransform: "uppercase",
                  marginBottom: 14,
                }}
              >
                What do you do?
              </div>
              {ev?.choices.map((c, i) => (
                <div
                  key={i}
                  className="choice-card"
                  onClick={() => handleChoice(i)}
                  style={{
                    background: "#111827",
                    border: "1px solid rgba(139,92,246,0.25)",
                    borderRadius: 14,
                    padding: 18,
                    marginBottom: 12,
                    cursor: "pointer",
                    display: "flex",
                    alignItems: "flex-start",
                    gap: 14,
                  }}
                >
                  <div
                    style={{
                      width: 32,
                      height: 32,
                      borderRadius: 16,
                      flexShrink: 0,
                      background: `${choiceColors[i % 4]}22`,
                      border: `1px solid ${choiceColors[i % 4]}66`,
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      color: choiceColors[i % 4],
                      fontWeight: 800,
                      fontSize: 13,
                    }}
                  >
                    {String.fromCharCode(65 + i)}
                  </div>
                  <div style={{ flex: 1 }}>
                    <div
                      style={{ fontWeight: 600, fontSize: 15, marginBottom: 8 }}
                    >
                      {c.text}
                    </div>
                    <div style={{ display: "flex", flexWrap: "wrap", gap: 6 }}>
                      {Object.entries(c.effects || {}).map(([k, v]) => (
                        <Pill
                          key={k}
                          label={`${k} ${v > 0 ? "+" : ""}${v}`}
                          positive={v > 0}
                        />
                      ))}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div style={{ animation: "outcome-in 0.4s ease both" }}>
              {(() => {
                const choice = ev?.choices[selectedChoice];
                const died = gs.phase === PHASES.DEATH;
                return (
                  <>
                    <div
                      style={{
                        background: died
                          ? "rgba(239,68,68,0.08)"
                          : "rgba(16,185,129,0.08)",
                        border: `1px solid ${died ? "rgba(239,68,68,0.3)" : "rgba(16,185,129,0.3)"}`,
                        borderRadius: 16,
                        padding: 20,
                        marginBottom: 16,
                      }}
                    >
                      <div
                        style={{
                          color: "#9CA3AF",
                          fontSize: 12,
                          fontWeight: 600,
                          letterSpacing: 2,
                          textTransform: "uppercase",
                          marginBottom: 8,
                        }}
                      >
                        {died ? "💀 Fatal Outcome" : "📖 What Happened"}
                      </div>
                      <div
                        style={{
                          fontSize: 15,
                          lineHeight: 1.65,
                          marginBottom: 14,
                        }}
                      >
                        {choice?.outcome}
                      </div>
                      <div
                        style={{ display: "flex", flexWrap: "wrap", gap: 8 }}
                      >
                        {Object.entries(choice?.effects || {}).map(([k, v]) => (
                          <Pill
                            key={k}
                            label={`${k} ${v > 0 ? "+" : ""}${v}`}
                            positive={v > 0}
                          />
                        ))}
                      </div>
                    </div>
                    <button
                      className="btn-hover"
                      onClick={died ? handleViewRecap : handleContinueFromEvent}
                      style={{
                        ...btn(died ? "#EF4444" : NP),
                        width: "100%",
                        justifyContent: "center",
                      }}
                    >
                      {died ? "💀 View Life Recap" : "Continue Life →"}
                    </button>
                  </>
                );
              })()}
            </div>
          )}
        </div>
      </div>
    );
  }

  // ── DEATH PHASE ─────────────────────────────────────────────────────
  if (gs.phase === PHASES.DEATH) {
    const lifeRating =
      avgStat >= 80
        ? "⭐⭐⭐⭐⭐ Legendary"
        : avgStat >= 65
          ? "⭐⭐⭐⭐ Great Life"
          : avgStat >= 50
            ? "⭐⭐⭐ Decent Life"
            : avgStat >= 35
              ? "⭐⭐ Rough Life"
              : "⭐ Brutal Life";

    return (
      <div
        style={{ ...containerStyle, alignItems: "center", minHeight: "100vh" }}
      >
        <style>{`
          @keyframes tombstone-slam { 0% { transform:translateY(-200px) scale(1.2); opacity:0; } 80% { transform:translateY(8px) scale(1.0); opacity:1; } 100% { transform:translateY(0) scale(1); } }
          @keyframes quake { 0%,100%{transform:translateX(0)} 20%{transform:translateX(-8px)} 40%{transform:translateX(8px)} 60%{transform:translateX(-5px)} 80%{transform:translateX(5px)} }
          @keyframes fade-up { from { opacity:0; transform:translateY(20px); } to { opacity:1; transform:translateY(0); } }
          .btn-hover:hover { opacity:0.85 !important; }
        `}</style>

        <div
          style={{
            textAlign: "center",
            padding: "40px 20px",
            width: "100%",
            maxWidth: 440,
          }}
        >
          <div
            style={{
              fontSize: 120,
              animation:
                "tombstone-slam 0.8s 0.5s ease both, quake 0.4s 1.3s ease",
              marginBottom: 32,
              display: "block",
            }}
          >
            🪦
          </div>
          <div style={{ animation: "fade-up 0.8s 1.5s ease both" }}>
            <div
              style={{
                color: "#6B7280",
                fontSize: 12,
                letterSpacing: 4,
                textTransform: "uppercase",
                marginBottom: 8,
              }}
            >
              Rest in Peace
            </div>
            <div style={{ fontSize: 36, fontWeight: 900, marginBottom: 4 }}>
              {gs.name}
            </div>
            <div
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                gap: 8,
                marginBottom: 12,
              }}
            >
              <span style={{ fontSize: 20 }}>{gs.flag}</span>
              <span style={{ color: "#9CA3AF", fontSize: 16 }}>
                {gs.country}
              </span>
            </div>
            <div
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: 12,
                marginBottom: 16,
                background: "#111827",
                border: "1px solid rgba(139,92,246,0.25)",
                borderRadius: 30,
                padding: "10px 24px",
              }}
            >
              <span style={{ fontWeight: 600 }}>Lived {gs.age} years</span>
              <span
                style={{
                  width: 1,
                  height: 16,
                  background: "#374151",
                  display: "inline-block",
                }}
              />
              <span style={{ fontWeight: 600 }}>{lifeRating}</span>
            </div>
            <div style={{ color: "#6B7280", fontSize: 14, marginBottom: 32 }}>
              Departed {gs.causeOfDeath}.
            </div>
            <button
              className="btn-hover"
              onClick={handleViewRecap}
              style={btn(NP)}
            >
              🏆 View Life Recap
            </button>
          </div>
        </div>
      </div>
    );
  }

  // ── RECAP PHASE ─────────────────────────────────────────────────────
  if (gs.phase === PHASES.RECAP) {
    return (
      <div style={containerStyle}>
        <style>{`
          @keyframes fade-up { from { opacity:0; transform:translateY(20px); } to { opacity:1; transform:translateY(0); } }
          @keyframes badge-drop { from { opacity:0; transform:translateY(-40px) scale(0.7); } 80% { transform:translateY(4px) scale(1.05); } to { opacity:1; transform:translateY(0) scale(1); } }
          .btn-hover:hover { opacity:0.85 !important; }
        `}</style>

        <div
          style={{
            width: "100%",
            maxWidth: 560,
            animation: "fade-up 0.5s ease both",
          }}
        >
          {/* Header */}
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              marginBottom: 24,
            }}
          >
            <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
              <span style={{ fontSize: 28 }}>🏆</span>
              <div>
                <div
                  style={{
                    color: "#6B7280",
                    fontSize: 11,
                    fontWeight: 600,
                    letterSpacing: 3,
                    textTransform: "uppercase",
                  }}
                >
                  Life Recap
                </div>
                <div style={{ fontSize: 22, fontWeight: 800 }}>
                  {gs.name} {gs.flag}
                </div>
              </div>
            </div>
            <div
              style={{
                background: `${verdict.color}22`,
                border: `1px solid ${verdict.color}66`,
                borderRadius: 20,
                padding: "6px 14px",
                fontSize: 12,
                color: verdict.color,
                fontWeight: 700,
              }}
            >
              {verdict.emoji} {verdict.label}
            </div>
          </div>

          {/* Final stats */}
          <div style={card}>
            <div style={{ fontWeight: 700, marginBottom: 14 }}>
              Life Stats at Death
            </div>
            <StatBar
              label="Health"
              emoji="❤️"
              color={NK}
              value={gs.stats.health}
            />
            <StatBar
              label="Happiness"
              emoji="😄"
              color={NC}
              value={gs.stats.happiness}
            />
            <StatBar
              label="Smarts"
              emoji="🧠"
              color={NP}
              value={gs.stats.smarts}
            />
            <StatBar
              label="Looks"
              emoji="✨"
              color={NG}
              value={gs.stats.looks}
            />
          </div>

          {/* Summary grid */}
          <div
            style={{
              ...card,
              display: "grid",
              gridTemplateColumns: "1fr 1fr",
              gap: 12,
            }}
          >
            {[
              { label: "Age at Death", value: `${gs.age} years`, color: NP },
              {
                label: "Country",
                value: `${gs.flag} ${gs.country}`,
                color: NC,
              },
              {
                label: "Events Lived",
                value: `${gs.eventLog.length}`,
                color: NK,
              },
              { label: "Choices Made", value: `${gs.choiceCount}`, color: NG },
              {
                label: "Cause of Death",
                value: gs.causeOfDeath,
                color: "#F59E0B",
              },
              {
                label: "Overall Score",
                value: `${avgStat}/100`,
                color: verdict.color,
              },
            ].map((item) => (
              <div
                key={item.label}
                style={{
                  background: "#0F172A",
                  border: "1px solid #1E293B",
                  borderRadius: 12,
                  padding: 14,
                }}
              >
                <div
                  style={{ color: "#6B7280", fontSize: 11, marginBottom: 4 }}
                >
                  {item.label}
                </div>
                <div
                  style={{ color: item.color, fontSize: 13, fontWeight: 700 }}
                >
                  {item.value}
                </div>
              </div>
            ))}
          </div>

          {/* Achievements */}
          {achievements.length > 0 && (
            <div style={{ marginBottom: 16 }}>
              <div style={{ fontWeight: 700, marginBottom: 14, fontSize: 14 }}>
                🏆 Achievements{" "}
                <span style={{ color: "#6B7280", fontWeight: 500 }}>
                  ({achievements.length})
                </span>
              </div>
              <div style={{ display: "flex", flexWrap: "wrap", gap: 12 }}>
                {achievements.map((a, i) => (
                  <div
                    key={a.id}
                    style={{
                      background: "#111827",
                      border: "1px solid rgba(139,92,246,0.4)",
                      borderRadius: 14,
                      padding: "14px 18px",
                      width: "calc(50% - 6px)",
                      textAlign: "center",
                      animation: `badge-drop 0.5s ${i * 0.15}s ease both`,
                      boxShadow: "0 0 12px rgba(139,92,246,0.25)",
                    }}
                  >
                    <div style={{ fontSize: 32, marginBottom: 6 }}>
                      {a.emoji}
                    </div>
                    <div
                      style={{ fontWeight: 700, fontSize: 13, marginBottom: 4 }}
                    >
                      {a.title}
                    </div>
                    <div
                      style={{
                        color: "#6B7280",
                        fontSize: 11,
                        lineHeight: 1.4,
                      }}
                    >
                      {a.desc}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Event log */}
          {gs.eventLog.length > 0 && (
            <div style={card}>
              <div style={{ fontWeight: 700, marginBottom: 14, fontSize: 14 }}>
                Full Life Story
              </div>
              {gs.eventLog.map((entry, i) => (
                <div
                  key={i}
                  style={{
                    marginBottom: 12,
                    paddingBottom: 12,
                    borderBottom:
                      i < gs.eventLog.length - 1 ? "1px solid #1F2937" : "none",
                  }}
                >
                  <div
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: 8,
                      marginBottom: 4,
                    }}
                  >
                    <span>{entry.emoji}</span>
                    <span style={{ fontWeight: 700, fontSize: 13, flex: 1 }}>
                      {entry.title}
                    </span>
                    <span
                      style={{
                        background: "#1F2937",
                        borderRadius: 10,
                        padding: "2px 8px",
                        fontSize: 11,
                        color: "#6B7280",
                      }}
                    >
                      Age {entry.age}
                    </span>
                  </div>
                  <div
                    style={{ color: "#9CA3AF", fontSize: 12, paddingLeft: 24 }}
                  >
                    <span style={{ color: "#374151" }}>— </span>
                    {entry.choice}
                  </div>
                  <div
                    style={{
                      color: "#6B7280",
                      fontSize: 12,
                      paddingLeft: 24,
                      marginTop: 2,
                      fontStyle: "italic",
                    }}
                  >
                    {entry.outcome}
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* Play again */}
          <div style={{ textAlign: "center", paddingBottom: 32 }}>
            <button
              className="btn-hover"
              onClick={handlePlayAgain}
              style={{ ...btn(NP), width: "100%", marginBottom: 8 }}
            >
              🔁 Start Another Life
            </button>
            <div style={{ color: "#374151", fontSize: 12, marginTop: 8 }}>
              A new soul. A new story. Every time.
            </div>
          </div>
        </div>
      </div>
    );
  }

  return null;
}
