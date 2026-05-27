export const LIFE_EVENTS = [
  // ─── CHILDHOOD (0–12) ───────────────────────────────────────────────
  {
    id: "e1",
    minAge: 4,
    maxAge: 8,
    title: "First Day of School",
    emoji: "🎒",
    description:
      "You're standing outside your school clutching your new backpack. Your stomach is doing flips.",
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
      "A scruffy pup follows you home from school. Your parents are… not thrilled.",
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
        text: "Study all night before",
        effects: { smarts: +8, health: -3 },
        outcome: "You won! A tiny plastic trophy sits on your shelf.",
      },
      {
        text: "Wing it",
        effects: { smarts: -3, happiness: +2 },
        outcome: 'You spelled "necessary" with two c\'s. Close enough.',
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
        outcome: "A black eye, but also massive respect from your classmates.",
      },
      {
        text: "Tell a teacher",
        effects: { smarts: +3, happiness: +5 },
        outcome: "The bully got detention. Problem solved.",
      },
      {
        text: "Pay up and say nothing",
        effects: { happiness: -8, health: +2 },
        outcome: "Your lunch savings took a serious hit.",
      },
    ],
  },
  {
    id: "e5",
    minAge: 8,
    maxAge: 12,
    title: "Talent Show Opportunity",
    emoji: "🎤",
    description:
      "The school talent show is coming up. Your friends dare you to enter.",
    choices: [
      {
        text: "Perform a magic act",
        effects: { happiness: +8, smarts: +2 },
        outcome:
          "The rabbit trick went sideways, but the crowd loved it anyway.",
      },
      {
        text: "Do stand-up comedy",
        effects: { happiness: +12, looks: +3 },
        outcome: "Three of your jokes actually landed. You took a bow.",
      },
      {
        text: "Bail out last minute",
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
    minAge: 10,
    maxAge: 13,
    title: "Your Parents Are Fighting... A Lot",
    emoji: "🏠",
    description:
      "The house has been tense for months. You can feel something is wrong.",
    choices: [
      {
        text: "Talk to a school counsellor",
        effects: { happiness: +5, smarts: +3 },
        outcome: "Turns out talking helps. Who knew.",
      },
      {
        text: "Bury yourself in hobbies",
        effects: { smarts: +5, happiness: -3 },
        outcome:
          "You became very good at drawing. Pain has a way of doing that.",
      },
      {
        text: "Pretend everything is fine",
        effects: { happiness: -10, health: -5 },
        outcome: "The stress lingered longer than it needed to.",
      },
    ],
  },

  // ─── TEENAGE (13–19) ────────────────────────────────────────────────
  {
    id: "e8",
    minAge: 13,
    maxAge: 16,
    title: "First Crush",
    emoji: "💘",
    description:
      "There's this person in your maths class. Every time they look at you, your brain stops working.",
    choices: [
      {
        text: "Pass them a note",
        effects: { happiness: +10, looks: +5 },
        outcome: "They said yes. You floated home.",
      },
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
    id: "e9",
    minAge: 13,
    maxAge: 17,
    title: "House Party Invite",
    emoji: "🎉",
    description:
      "The most popular kid in school just invited you to their party. Your reputation is on the line.",
    choices: [
      {
        text: "Go and be yourself",
        effects: { happiness: +10, looks: +5 },
        outcome:
          "Surprisingly, people liked you. You danced badly and owned it.",
      },
      {
        text: "Try too hard to impress",
        effects: { happiness: -5, looks: -5 },
        outcome: "You spilled punch on yourself within 10 minutes. Classic.",
      },
      {
        text: "Skip it and game at home",
        effects: { smarts: +5, happiness: -8 },
        outcome: "You heard it was amazing. FOMO hit hard.",
      },
    ],
  },
  {
    id: "e10",
    minAge: 14,
    maxAge: 17,
    title: "Peer Pressure Moment",
    emoji: "🚬",
    description:
      "Your friends are doing something you know you probably shouldn't. They're daring you.",
    choices: [
      {
        text: "Say no, walk away",
        effects: { health: +8, happiness: -5 },
        outcome:
          "Your friends called you boring for a week. Worth it long-term.",
      },
      {
        text: "Give in to fit in",
        effects: { health: -10, happiness: +3 },
        outcome: "Short-term cool, long-term questionable decision.",
      },
    ],
  },
  {
    id: "e11",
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
    id: "e12",
    minAge: 15,
    maxAge: 18,
    title: "Big Exam Week",
    emoji: "📝",
    description:
      "Finals are here. The grades you get will affect your future options.",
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
        outcome: "You had fun leading up to it. The results… less fun.",
      },
    ],
  },
  {
    id: "e13",
    minAge: 15,
    maxAge: 19,
    title: "Start a Band",
    emoji: "🎸",
    description:
      "Your friend wants to start a band. You sort of know three chords.",
    choices: [
      {
        text: "Go for it",
        effects: { happiness: +15, smarts: +3 },
        outcome:
          "You played one gig in someone's garage. The neighbours filed a complaint. Still counts.",
      },
      {
        text: "Decline politely",
        effects: { smarts: +3 },
        outcome: "Probably for the best given your skill level.",
      },
    ],
  },
  {
    id: "e14",
    minAge: 16,
    maxAge: 19,
    title: "First Job",
    emoji: "💼",
    description: "You need money. A local business is hiring.",
    choices: [
      {
        text: "Take the job",
        effects: { happiness: +5, smarts: +8 },
        outcome:
          "You learned how to deal with difficult people and manage your time. Valuable stuff.",
      },
      {
        text: "Rely on your parents",
        effects: { happiness: +3, smarts: -5 },
        outcome: "Comfortable, but you missed out on some real-world grit.",
      },
    ],
  },
  {
    id: "e15",
    minAge: 17,
    maxAge: 19,
    title: "Gap Year Decision",
    emoji: "🌍",
    description:
      "School is nearly done. Your friends are going straight to university. You're not sure.",
    choices: [
      {
        text: "Take a gap year — travel",
        effects: { happiness: +15, smarts: +5, health: +3 },
        outcome:
          "You saw 11 countries on a shoestring budget. Changed you forever.",
      },
      {
        text: "Go straight to uni",
        effects: { smarts: +10 },
        outcome: "You got a head start. Focused and driven from day one.",
      },
    ],
  },

  // ─── YOUNG ADULT (20–35) ────────────────────────────────────────────
  {
    id: "e16",
    minAge: 18,
    maxAge: 24,
    title: "University Application",
    emoji: "🎓",
    description: "You got into your top choice. But the fees are steep.",
    choices: [
      {
        text: "Study hard, aim high",
        effects: { smarts: +15, happiness: -5 },
        outcome: "Graduated with honours. The debt though… significant.",
      },
      {
        text: "Coast through with minimum effort",
        effects: { smarts: +3, happiness: +8 },
        outcome: "You graduated. Technically.",
      },
      {
        text: "Skip uni, learn a trade",
        effects: { smarts: +8, happiness: +10, health: +5 },
        outcome:
          "You became skilled and debt-free. The social stigma faded quickly.",
      },
    ],
  },
  {
    id: "e17",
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
        outcome: "You built something real. It was messy and beautiful.",
      },
      {
        text: "Keep your guard up",
        effects: { happiness: +5, smarts: +5 },
        outcome: "You protected yourself, but maybe too well.",
      },
    ],
  },
  {
    id: "e18",
    minAge: 20,
    maxAge: 30,
    title: "Startup Idea",
    emoji: "🚀",
    description:
      "You've had an idea rattling around for months. Your friends think it could work.",
    choices: [
      {
        text: "Quit your job and go all in",
        effects: { happiness: +10, health: -8, smarts: +10 },
        outcome: "Three chaotic years later — you had something real.",
      },
      {
        text: "Build it on the side nights and weekends",
        effects: { smarts: +8, health: -5 },
        outcome: "Slow burn, but steady. You kept your safety net.",
      },
      {
        text: "File the idea away forever",
        effects: { happiness: -10 },
        outcome:
          'You still think about it sometimes. The "what if" kind of stings.',
      },
    ],
  },
  {
    id: "e19",
    minAge: 21,
    maxAge: 30,
    title: "A Friend Needs Help",
    emoji: "🤝",
    description:
      "Someone close to you is going through a dark patch. They reach out at 2am.",
    choices: [
      {
        text: "Show up for them fully",
        effects: { happiness: +8, health: -3 },
        outcome: "They never forgot it. Neither did you.",
      },
      {
        text: "Give advice from a distance",
        effects: { happiness: +3 },
        outcome:
          "You helped a little. Could've done more, but it still counted.",
      },
      {
        text: "Ghost the message",
        effects: { happiness: -10 },
        outcome: "You two drifted apart. That one sits heavy.",
      },
    ],
  },
  {
    id: "e20",
    minAge: 22,
    maxAge: 30,
    title: "Dream Job Offer",
    emoji: "💡",
    description:
      "An opportunity lands in your lap — exciting work, good money, new city.",
    choices: [
      {
        text: "Accept and relocate",
        effects: { smarts: +10, happiness: +10, health: -5 },
        outcome: "Scary as hell and absolutely the right call.",
      },
      {
        text: "Negotiate a remote deal",
        effects: { smarts: +8, happiness: +5 },
        outcome: "You got the role on your terms. Respect.",
      },
      {
        text: "Turn it down — stability matters",
        effects: { health: +5, happiness: -8 },
        outcome: "Safe choice. You second-guessed it for years.",
      },
    ],
  },
  {
    id: "e21",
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
        outcome: "The first month was rough. Everything after that was better.",
      },
      {
        text: "Try couples therapy",
        effects: { smarts: +5, happiness: +3 },
        outcome:
          "You learned a lot about yourself, even if the relationship didn't survive.",
      },
      {
        text: "Stay and hope it improves",
        effects: { happiness: -15, health: -10 },
        outcome: "It didn't. You lost some of yourself in that time.",
      },
    ],
  },
  {
    id: "e22",
    minAge: 24,
    maxAge: 35,
    title: "Investing for the Future",
    emoji: "📈",
    description:
      "You finally have a bit of money saved. A friend tells you about a crypto coin.",
    choices: [
      {
        text: "Put it all in the hot coin",
        effects: { happiness: -15, health: -5 },
        outcome: "It crashed spectacularly. Expensive lesson.",
      },
      {
        text: "Diversify and invest steadily",
        effects: { smarts: +8, happiness: +5 },
        outcome: "Boring, consistent, and actually worked.",
      },
      {
        text: "Spend it all on an experience",
        effects: { happiness: +20, health: +5 },
        outcome: "Zero regrets. Money is renewable. Memories aren't.",
      },
    ],
  },
  {
    id: "e23",
    minAge: 25,
    maxAge: 35,
    title: "Your Parent is Sick",
    emoji: "🏥",
    description:
      "The call comes out of nowhere. A parent has been diagnosed with something serious.",
    choices: [
      {
        text: "Move back home to help",
        effects: { happiness: +5, health: -5, smarts: -3 },
        outcome:
          "Hard and heavy, but you were there. That mattered enormously.",
      },
      {
        text: "Support from a distance and visit often",
        effects: { happiness: +3, health: +2 },
        outcome: "You found a balance. It wasn't perfect, but it worked.",
      },
      {
        text: "Bury yourself in work to cope",
        effects: { happiness: -10, smarts: +5 },
        outcome: "Avoidance isn't a strategy. The grief found you eventually.",
      },
    ],
  },

  // ─── ADULT (36–55) ──────────────────────────────────────────────────
  {
    id: "e24",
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
        outcome: "Starting over at your age felt reckless. Also brilliant.",
      },
      {
        text: "Find meaning in hobbies outside work",
        effects: { happiness: +10, health: +8 },
        outcome:
          "Work pays the bills. Photography fills the soul. Balance achieved.",
      },
      {
        text: "Push through and stay the course",
        effects: { smarts: +3, happiness: -8 },
        outcome: "Resilient, but the quiet dissatisfaction never fully left.",
      },
    ],
  },
  {
    id: "e25",
    minAge: 36,
    maxAge: 50,
    title: "Health Scare",
    emoji: "❤️‍🔥",
    description:
      "The doctor's office calls you back for more tests. A week of not knowing.",
    choices: [
      {
        text: "Face it head-on with lifestyle changes",
        effects: { health: +15, happiness: +5 },
        outcome: "All clear. And now you actually exercise consistently.",
      },
      {
        text: "Ignore the follow-up appointment",
        effects: { health: -15 },
        outcome: "Denial only delays the inevitable.",
      },
    ],
  },
  {
    id: "e26",
    minAge: 38,
    maxAge: 55,
    title: "Unexpected Inheritance",
    emoji: "🏠",
    description:
      "A distant relative leaves you something significant. What do you do?",
    choices: [
      {
        text: "Invest it wisely",
        effects: { happiness: +10, smarts: +5 },
        outcome: "Future you is very grateful.",
      },
      {
        text: "Donate most of it",
        effects: { happiness: +20 },
        outcome:
          "You helped a lot of people. Your reputation grew accordingly.",
      },
      {
        text: "Splurge on your dream",
        effects: { happiness: +25, health: -3 },
        outcome: "Bought the vintage car/boat/studio. Worth every penny.",
      },
    ],
  },
  {
    id: "e27",
    minAge: 40,
    maxAge: 55,
    title: "Falling Out with a Sibling",
    emoji: "👥",
    description:
      "Years of small tensions finally exploded at a family gathering.",
    choices: [
      {
        text: "Be the first to apologise",
        effects: { happiness: +8, smarts: +5 },
        outcome: "Your pride took a hit. Your relationship didn't. Good trade.",
      },
      {
        text: "Hold your ground",
        effects: { happiness: -10 },
        outcome: "Years of cold silence followed. Some damage sticks.",
      },
    ],
  },
  {
    id: "e28",
    minAge: 42,
    maxAge: 58,
    title: "Promotion — With Conditions",
    emoji: "🏆",
    description:
      "You're offered a VP role. But it means working 70-hour weeks.",
    choices: [
      {
        text: "Take it — grind mode",
        effects: { smarts: +12, health: -12, happiness: -5 },
        outcome: "Corner office. Impressive title. Constantly exhausted.",
      },
      {
        text: "Negotiate boundaries first",
        effects: { smarts: +8, happiness: +5 },
        outcome: "You got the role on better terms. Took some guts.",
      },
      {
        text: "Decline — protect your time",
        effects: { health: +10, happiness: +8 },
        outcome: "Your team thought you were crazy. You slept 8 hours a night.",
      },
    ],
  },
  {
    id: "e29",
    minAge: 45,
    maxAge: 58,
    title: "Your Kid Needs You More",
    emoji: "👧",
    description:
      "Your child is struggling at school. Teachers are flagging concerns.",
    choices: [
      {
        text: "Cut work hours and be present",
        effects: { happiness: +15, smarts: -3 },
        outcome: "You were there when it mattered. They never forgot that.",
      },
      {
        text: "Hire a tutor and monitor closely",
        effects: { smarts: +5, happiness: +5 },
        outcome: "Resources solved part of it. Your presence solved the rest.",
      },
      {
        text: "Trust the school to handle it",
        effects: { happiness: -10 },
        outcome: "It didn't resolve. A year was lost.",
      },
    ],
  },

  // ─── SENIOR (60+) ───────────────────────────────────────────────────
  {
    id: "e30",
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
        text: "Consult part-time, stay sharp",
        effects: { smarts: +8, happiness: +10 },
        outcome: "The best of both worlds. Respected and relaxed.",
      },
      {
        text: "Keep working — you're not done",
        effects: { smarts: +12, health: -8 },
        outcome: "You never really switched off. Productive right to the end.",
      },
    ],
  },
  {
    id: "e31",
    minAge: 62,
    maxAge: 80,
    title: "Grandchildren Arrive",
    emoji: "👶",
    description:
      "The next chapter begins. Tiny humans who look exactly like your kid.",
    choices: [
      {
        text: "Be the favourite grandparent",
        effects: { happiness: +25, health: +5 },
        outcome: "Sunday dinners, stories, the whole thing. Pure joy.",
      },
      {
        text: "Give space and support from afar",
        effects: { happiness: +10 },
        outcome: "There when needed, never in the way. Balanced perfectly.",
      },
    ],
  },
  {
    id: "e32",
    minAge: 65,
    maxAge: 85,
    title: "Health Becomes a Daily Conversation",
    emoji: "💊",
    description: "The body starts keeping score of all those years.",
    choices: [
      {
        text: "Commit to diet and daily walks",
        effects: { health: +15, happiness: +5 },
        outcome: "Your GP was genuinely impressed at your check-up.",
      },
      {
        text: "Depend on medication without changes",
        effects: { health: -8 },
        outcome: "You managed it, but the root cause remained.",
      },
    ],
  },
  {
    id: "e33",
    minAge: 68,
    maxAge: 88,
    title: "Writing Your Memoirs",
    emoji: "📖",
    description:
      "People keep telling you your stories are remarkable. Maybe they should be written down.",
    choices: [
      {
        text: "Write the book",
        effects: { smarts: +10, happiness: +15 },
        outcome:
          "You self-published 200 copies. Your family treasure each one.",
      },
      {
        text: "Record voice memos instead",
        effects: { happiness: +8 },
        outcome:
          "Hours of your voice, your laughter, your wisdom. Preserved forever.",
      },
      {
        text: "Those stories are just for you",
        effects: { smarts: +3 },
        outcome: "Some things are sacred. They stay with you.",
      },
    ],
  },
  {
    id: "e34",
    minAge: 70,
    maxAge: 90,
    title: "Old Friend Gets in Touch",
    emoji: "📞",
    description:
      "Someone from your past tracks you down. Decades of silence between you.",
    choices: [
      {
        text: "Meet up and reconnect",
        effects: { happiness: +20 },
        outcome: "Four hours flew by. Some connections just don't fade.",
      },
      {
        text: "Politely decline",
        effects: { happiness: -5 },
        outcome: "Too much had changed. Or maybe you were just tired.",
      },
    ],
  },
  {
    id: "e35",
    minAge: 75,
    maxAge: 95,
    title: "Reflecting on Your Life",
    emoji: "🌠",
    description:
      "You sit on the porch as the sun goes down. It all feels… closer somehow.",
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

  // ─── BONUS / WILD CARD ──────────────────────────────────────────────
  {
    id: "e36",
    minAge: 16,
    maxAge: 40,
    title: "Viral Moment",
    emoji: "📱",
    description:
      "Something you did or said got shared a million times online. Fame is a strange thing.",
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
    id: "e37",
    minAge: 20,
    maxAge: 50,
    title: "Unexpected Skill Discovered",
    emoji: "🎨",
    description:
      "You pick up something new and find you're surprisingly good at it.",
    choices: [
      {
        text: "Pursue it seriously",
        effects: { smarts: +10, happiness: +12 },
        outcome: "Years later, it became part of your identity.",
      },
      {
        text: "Keep it as a fun hobby",
        effects: { happiness: +8 },
        outcome: "It gave you something that was just yours. That's enough.",
      },
    ],
  },
  {
    id: "e38",
    minAge: 18,
    maxAge: 45,
    title: "Road Trip with Friends",
    emoji: "🚗",
    description:
      "Someone suggests a spontaneous road trip. You have no plan, just a tank of fuel.",
    choices: [
      {
        text: "Go — plan nothing",
        effects: { happiness: +18, health: +5 },
        outcome: "Three breakdowns, two sunburns, a thousand memories.",
      },
      {
        text: "Plan every stop meticulously",
        effects: { happiness: +10, smarts: +3 },
        outcome: "Smooth, organised, and somehow still magical.",
      },
    ],
  },
  {
    id: "e39",
    minAge: 25,
    maxAge: 60,
    title: "Mentorship Opportunity",
    emoji: "🌱",
    description: "Someone young and hungry asks if you'll mentor them.",
    choices: [
      {
        text: "Say yes and invest your time",
        effects: { happiness: +10, smarts: +5 },
        outcome: "Watching them succeed became one of your proudest moments.",
      },
      {
        text: "Say no — too busy",
        effects: { happiness: -5 },
        outcome: "You had the knowledge. You just didn't share it.",
      },
    ],
  },
  {
    id: "e40",
    minAge: 30,
    maxAge: 65,
    title: "Moving to a New City",
    emoji: "📦",
    description: "A fresh start in a place where nobody knows your name.",
    choices: [
      {
        text: "Throw yourself into it",
        effects: { happiness: +15, health: +5 },
        outcome: "A year later, it felt like home. You built something new.",
      },
      {
        text: "Stay cautious and isolated",
        effects: { happiness: -8, health: -5 },
        outcome:
          "The opportunity was there. You watched it from a safe distance.",
      },
    ],
  },
  {
    id: "e41",
    minAge: 15,
    maxAge: 30,
    title: "Late Night Deep Dive",
    emoji: "🌙",
    description:
      "You fall down a rabbit hole — philosophy, astronomy, history. You can't stop reading.",
    choices: [
      {
        text: "Follow the curiosity wherever it leads",
        effects: { smarts: +12, health: -3 },
        outcome: "Your worldview expanded overnight. Literally.",
      },
      {
        text: "Close the tabs and sleep",
        effects: { health: +5 },
        outcome: "Responsible. Also a little sad.",
      },
    ],
  },
  {
    id: "e42",
    minAge: 22,
    maxAge: 55,
    title: "You Get Laid Off",
    emoji: "📉",
    description:
      "Out of nowhere, your role is eliminated. You have two months' severance.",
    choices: [
      {
        text: "Use it to pivot and level up",
        effects: { smarts: +12, happiness: +5 },
        outcome:
          "What felt like disaster became the best thing that happened to you.",
      },
      {
        text: "Take your time to recover first",
        effects: { health: +10, happiness: +8 },
        outcome: "You recharged before rebuilding. Good call.",
      },
      {
        text: "Panic and take the first thing available",
        effects: { smarts: -5, happiness: -8 },
        outcome: "Landed somewhere worse out of fear. Took years to escape.",
      },
    ],
  },
  {
    id: "e43",
    minAge: 35,
    maxAge: 70,
    title: "Charity or Volunteering",
    emoji: "🙌",
    description: "You have some free time and a cause you care about deeply.",
    choices: [
      {
        text: "Volunteer weekly",
        effects: { happiness: +15, health: +5 },
        outcome: "Giving your time gave you something back you didn't expect.",
      },
      {
        text: "Donate money instead",
        effects: { happiness: +5 },
        outcome: "Every bit helps. You just prefer it at arm's length.",
      },
    ],
  },
  {
    id: "e44",
    minAge: 40,
    maxAge: 75,
    title: "Learning a New Language",
    emoji: "🗣️",
    description:
      "You download an app. Fifteen minutes a day. How hard can it be?",
    choices: [
      {
        text: "Stay consistent for years",
        effects: { smarts: +15, happiness: +8 },
        outcome: "You held an actual conversation abroad. Emotional moment.",
      },
      {
        text: "Quit after three weeks",
        effects: { smarts: -3 },
        outcome: "The streak counter hit zero. Duolingo owl is disappointed.",
      },
    ],
  },
  {
    id: "e45",
    minAge: 50,
    maxAge: 80,
    title: "Friend Passes Away Unexpectedly",
    emoji: "🕊️",
    description:
      "Someone who's been part of your life for decades is suddenly gone.",
    choices: [
      {
        text: "Let yourself grieve fully",
        effects: { happiness: -5, health: +5 },
        outcome: "You didn't carry it alone. You honoured them properly.",
      },
      {
        text: "Throw yourself into work to cope",
        effects: { health: -8, happiness: -10 },
        outcome: "The grief found the gaps eventually. It always does.",
      },
    ],
  },
  {
    id: "e46",
    minAge: 18,
    maxAge: 30,
    title: "Backpacking Solo",
    emoji: "🎒",
    description:
      "Six weeks, one bag, unknown territory. You've never done anything like this.",
    choices: [
      {
        text: "Embrace the discomfort",
        effects: { happiness: +20, smarts: +8, health: +5 },
        outcome: "You came back fundamentally different. In the best way.",
      },
      {
        text: "Cut it short and go home early",
        effects: { happiness: -5 },
        outcome: "Halfway was still further than most people get.",
      },
    ],
  },
  {
    id: "e47",
    minAge: 28,
    maxAge: 50,
    title: "Adopting a Pet",
    emoji: "🐱",
    description: "The shelter has a cat that won't stop looking at you.",
    choices: [
      {
        text: "Adopt them",
        effects: { happiness: +15, health: +8 },
        outcome: "Best $50 you ever spent. They owned you immediately.",
      },
      {
        text: "Walk away",
        effects: { happiness: -5 },
        outcome: "You thought about that cat for weeks.",
      },
    ],
  },
  {
    id: "e48",
    minAge: 20,
    maxAge: 45,
    title: "Public Speaking Gig",
    emoji: "🎙️",
    description:
      "You're invited to speak at an event. A hundred people will be watching.",
    choices: [
      {
        text: "Prepare and deliver",
        effects: { smarts: +10, looks: +8, happiness: +8 },
        outcome:
          "You killed it. Three people asked for your contact info after.",
      },
      {
        text: "Panic and cancel",
        effects: { happiness: -8, smarts: -3 },
        outcome: "The relief lasted ten minutes. The regret, much longer.",
      },
    ],
  },
  {
    id: "e49",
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
        outcome: "You lasted longer than most. Still helped a little.",
      },
    ],
  },
  {
    id: "e50",
    minAge: 55,
    maxAge: 90,
    title: "Legacy Question",
    emoji: "⭐",
    description:
      "A journalist asks: what do you hope people remember about you?",
    choices: [
      {
        text: '"The kindness. Always the kindness."',
        effects: { happiness: +20 },
        outcome: "Simple. True. They quoted it in the piece.",
      },
      {
        text: '"What I built."',
        effects: { smarts: +8 },
        outcome: "Proud, measured. You always led with the work.",
      },
      {
        text: '"I\'m still figuring that out."',
        effects: { happiness: +10, smarts: +5 },
        outcome: "The most honest answer. They loved you for it.",
      },
    ],
  },

  // ─── MIDLIFE (36–60) ────────────────────────────────────────────────
  {
    id: "em_1",
    minAge: 36,
    maxAge: 42,
    title: "The Sports Car Impulse",
    emoji: "🏎️",
    description:
      "You're at the dealership 'just looking.' The salesman smells blood.",
    choices: [
      {
        text: "Buy the convertible",
        effects: { happiness: +20, money: -85000 },
        outcome: "Wind in your thinning hair. No regrets. Okay, some regrets.",
      },
      {
        text: "Walk away like a responsible adult",
        effects: { happiness: -5, smarts: +5 },
        outcome: "You drove your sensible sedan home in complete silence.",
      },
      {
        text: "Compromise — lease a fun weekend car",
        effects: { happiness: +10, money: -15000 },
        outcome: "Best of both worlds. Your neighbour is visibly jealous.",
      },
    ],
  },
  {
    id: "em_2",
    minAge: 36,
    maxAge: 45,
    title: "Cholesterol Wake-Up Call",
    emoji: "🩺",
    description:
      "Your doctor shows you the numbers. Your face goes pale. 'We need to talk about your diet.'",
    choices: [
      {
        text: "Overhaul everything — gym, diet, sleep",
        effects: { health: +20, happiness: -5 },
        outcome: "Six months later your doctor literally high-fived you.",
      },
      {
        text: "Take the statins and change nothing else",
        effects: { health: +5, happiness: +3 },
        outcome: "Managed, not solved. The bacon continues.",
      },
    ],
  },
  {
    id: "em_3",
    minAge: 38,
    maxAge: 50,
    title: "Your Kid Leaves for College",
    emoji: "🎓",
    description:
      "The house is suddenly, impossibly quiet. Their room still smells like them.",
    requires: { kids: true },
    choices: [
      {
        text: "Ugly cry in their empty room",
        effects: { happiness: -10, health: +5 },
        outcome: "You needed that. The tears were eighteen years in the making.",
      },
      {
        text: "Immediately convert it to a home gym",
        effects: { happiness: +10, health: +8 },
        outcome: "Grief processing via deadlifts. Surprisingly effective.",
      },
      {
        text: "Call them every single day",
        effects: { happiness: +5, smarts: -3 },
        outcome: "They stopped answering by week three. You got the hint.",
      },
    ],
  },
  {
    id: "em_4",
    minAge: 37,
    maxAge: 48,
    title: "Affair Temptation",
    emoji: "🔥",
    description:
      "A coworker lingers after everyone leaves. The energy is unmistakable. You're married.",
    requires: { married: true },
    choices: [
      {
        text: "Shut it down immediately",
        effects: { happiness: -5, smarts: +10 },
        outcome: "Hard boundary, set cleanly. Your marriage never knew.",
      },
      {
        text: "Let it develop emotionally",
        effects: { happiness: +15, health: -10 },
        outcome: "The guilt ate you alive for months. Nothing is free.",
      },
      {
        text: "Tell your spouse what you're feeling",
        effects: { happiness: +8, smarts: +8 },
        outcome: "Brutal conversation. But it saved something important.",
      },
    ],
  },
  {
    id: "em_5",
    minAge: 40,
    maxAge: 55,
    title: "Divorce Papers",
    emoji: "📋",
    description:
      "It's been coming for years. One of you finally says it out loud.",
    requires: { married: true },
    choices: [
      {
        text: "Fight for the marriage — therapy, everything",
        effects: { happiness: +5, health: -8, money: -12000 },
        outcome: "You rebuilt it. Different than before, but real.",
      },
      {
        text: "Accept it gracefully",
        effects: { happiness: -15, smarts: +5, money: -200000 },
        outcome: "The paperwork was cold. The freedom came slowly, then all at once.",
      },
    ],
  },
  {
    id: "em_6",
    minAge: 36,
    maxAge: 50,
    title: "Back Pain That Won't Quit",
    emoji: "🦴",
    description:
      "You bent down to pick up a sock and your spine said 'absolutely not.'",
    choices: [
      {
        text: "Physical therapy, three times a week",
        effects: { health: +15, money: -8000, happiness: +5 },
        outcome: "Slow, boring, and it actually worked. Who knew stretching was medicine.",
      },
      {
        text: "Ignore it and pop ibuprofen",
        effects: { health: -10, happiness: -5 },
        outcome: "Your back developed a grudge. It won.",
      },
    ],
  },
  {
    id: "em_7",
    minAge: 42,
    maxAge: 55,
    title: "The Dream House",
    emoji: "🏡",
    description:
      "It's on the market. Four bedrooms, the yard you always wanted, way over budget.",
    choices: [
      {
        text: "Stretch and buy it",
        effects: { happiness: +25, money: -450000, health: -5 },
        outcome: "Tight for two years. Then it became the backdrop of your best memories.",
      },
      {
        text: "Be sensible — stay put",
        effects: { happiness: -8, smarts: +5 },
        outcome: "You drove past it for years. Someone else's kids played in that yard.",
      },
      {
        text: "Lowball offer, see what happens",
        effects: { happiness: +15, money: -380000 },
        outcome: "They accepted. You screamed in the car.",
      },
    ],
  },
  {
    id: "em_8",
    minAge: 38,
    maxAge: 52,
    title: "Parent Getting Sick",
    emoji: "🏥",
    description:
      "Mom calls. Dad's in the hospital. The roles are reversing and it's terrifying.",
    choices: [
      {
        text: "Move them in with you",
        effects: { happiness: +5, health: -10, money: -25000 },
        outcome: "Exhausting. Sacred. You'd do it again without hesitation.",
      },
      {
        text: "Hire professional care",
        effects: { happiness: +3, money: -60000 },
        outcome: "Good care, but the guilt of not being there lingered.",
      },
      {
        text: "Split duties with siblings",
        effects: { happiness: +8, smarts: +5 },
        outcome: "It took coordination but the family grew closer through it.",
      },
    ],
  },
  {
    id: "em_9",
    minAge: 40,
    maxAge: 55,
    title: "Class Reunion Invitation",
    emoji: "🎭",
    description:
      "Twenty-five years later. Do you really want to see who got fat and who got rich?",
    choices: [
      {
        text: "Go and own it",
        effects: { happiness: +12, looks: +5 },
        outcome: "Turns out everyone was nervous. You had the best time.",
      },
      {
        text: "Skip it — you've moved on",
        effects: { happiness: +3 },
        outcome: "You saw the photos online. Looked awkward. Good call.",
      },
    ],
  },
  {
    id: "em_10",
    minAge: 36,
    maxAge: 48,
    title: "Coaching Your Kid's Team",
    emoji: "⚽",
    description:
      "The league needs a coach. Every parent looks at the floor. You raise your hand.",
    requires: { kids: true },
    choices: [
      {
        text: "Go all in — clipboard, drills, the works",
        effects: { happiness: +15, health: +8 },
        outcome: "You lost every game but those kids adored you.",
      },
      {
        text: "Wing it week to week",
        effects: { happiness: +8, smarts: -3 },
        outcome: "Chaotic but fun. One kid called you 'Coach' at the grocery store.",
      },
    ],
  },
  {
    id: "em_11",
    minAge: 44,
    maxAge: 58,
    title: "Retirement Planning Panic",
    emoji: "📊",
    description:
      "You run the numbers. At this rate you'll retire at 97. Cool. Cool cool cool.",
    choices: [
      {
        text: "Max out contributions and cut expenses",
        effects: { happiness: -8, smarts: +10, money: -30000 },
        outcome: "Painful now. Future you sends a thank-you card.",
      },
      {
        text: "Hire a financial advisor",
        effects: { smarts: +8, money: -5000 },
        outcome: "Turns out you weren't as behind as you thought. Mostly.",
      },
      {
        text: "Decide that's a problem for future you",
        effects: { happiness: +5, smarts: -5 },
        outcome: "Future you is going to be so mad at present you.",
      },
    ],
  },
  {
    id: "em_12",
    minAge: 38,
    maxAge: 50,
    title: "The Bucket List Awakens",
    emoji: "✈️",
    description:
      "You write a list of things you'll do 'someday.' Someday is running out.",
    choices: [
      {
        text: "Book the trip immediately",
        effects: { happiness: +25, money: -15000, health: +5 },
        outcome: "Machu Picchu at sunrise. You cried. No shame.",
      },
      {
        text: "Start small — local adventures first",
        effects: { happiness: +12, health: +8 },
        outcome: "Turns out magic was 40 minutes away this whole time.",
      },
    ],
  },
  {
    id: "em_13",
    minAge: 40,
    maxAge: 55,
    title: "Second Career Calling",
    emoji: "🔄",
    description:
      "You've been good at your job for 15 years. You want to be great at something else.",
    requires: { career: 3 },
    choices: [
      {
        text: "Quit and retrain completely",
        effects: { happiness: +20, smarts: +10, money: -50000 },
        outcome: "Two years of being a beginner again. Humbling and alive.",
      },
      {
        text: "Transition slowly — night classes",
        effects: { smarts: +12, health: -5 },
        outcome: "Exhausting but you kept the safety net. Smart pivot.",
      },
      {
        text: "Decide it's too late",
        effects: { happiness: -15 },
        outcome: "It wasn't too late. You just told yourself it was.",
      },
    ],
  },
  {
    id: "em_14",
    minAge: 45,
    maxAge: 60,
    title: "Existential Dread at 3am",
    emoji: "🌑",
    description:
      "You're staring at the ceiling. What's the point of any of this? The void stares back.",
    choices: [
      {
        text: "Start therapy",
        effects: { happiness: +15, smarts: +8, money: -6000 },
        outcome: "Turns out the void has a lot to say when you actually listen.",
      },
      {
        text: "Journal through it alone",
        effects: { happiness: +8, smarts: +5 },
        outcome: "Page after page of raw honesty. It helped more than you expected.",
      },
      {
        text: "Buy something expensive to feel alive",
        effects: { happiness: +5, money: -20000 },
        outcome: "The dopamine lasted 72 hours. The credit card bill lasted longer.",
      },
    ],
  },
  {
    id: "em_15",
    minAge: 48,
    maxAge: 60,
    title: "Grandchild on the Way",
    emoji: "👶",
    description:
      "Your kid calls with news. You're going to be a grandparent. Time is a flat circle.",
    requires: { kids: true },
    choices: [
      {
        text: "Immediately start spoiling prep",
        effects: { happiness: +30, money: -8000 },
        outcome: "The nursery you built was nicer than your own bedroom.",
      },
      {
        text: "Play it cool, offer support",
        effects: { happiness: +15, smarts: +5 },
        outcome: "Calm on the outside. Screaming with joy on the inside.",
      },
    ],
  },
  {
    id: "em_16",
    minAge: 36,
    maxAge: 50,
    title: "Old Friend Resurfaces",
    emoji: "📱",
    description:
      "A name you haven't seen in 15 years pops up in your messages. 'Hey, long time.'",
    choices: [
      {
        text: "Meet up for drinks",
        effects: { happiness: +15 },
        outcome: "Three hours vanished. You picked up exactly where you left off.",
      },
      {
        text: "Keep it to texts",
        effects: { happiness: +5 },
        outcome: "Nice to know they're alive. That's enough.",
      },
      {
        text: "Leave them on read",
        effects: { happiness: -5 },
        outcome: "Some chapters close for a reason. Still felt cold though.",
      },
    ],
  },
  {
    id: "em_17",
    minAge: 38,
    maxAge: 52,
    title: "Lottery Ticket Surprise",
    emoji: "🎰",
    description:
      "You bought a scratch-off on a whim. The numbers are... wait. Wait.",
    choices: [
      {
        text: "It's $50,000 — invest it all",
        effects: { happiness: +15, smarts: +8, money: +50000 },
        outcome: "Boring and brilliant. Compound interest is your new best friend.",
      },
      {
        text: "It's $50,000 — blow it on something insane",
        effects: { happiness: +25, money: +50000 },
        outcome: "You chartered a boat for a week. Peak existence.",
      },
    ],
  },
  {
    id: "em_18",
    minAge: 40,
    maxAge: 55,
    title: "Investment Gone Wrong",
    emoji: "📉",
    description:
      "Your buddy's 'sure thing' real estate deal just collapsed. Your money was in it.",
    choices: [
      {
        text: "Accept the loss and move on",
        effects: { happiness: -10, smarts: +8, money: -75000 },
        outcome: "Expensive tuition in the school of 'never again.'",
      },
      {
        text: "Lawyer up and fight",
        effects: { happiness: -5, money: -95000 },
        outcome: "You recovered 30 cents on the dollar. The friendship didn't survive.",
      },
    ],
  },
  {
    id: "em_19",
    minAge: 36,
    maxAge: 48,
    title: "Neighbourhood Drama",
    emoji: "🏘️",
    description:
      "Your neighbour built a fence six inches onto your property. War has been declared.",
    choices: [
      {
        text: "Handle it like adults over coffee",
        effects: { happiness: +8, smarts: +5 },
        outcome: "Fence moved. Friendship formed. You share a lawnmower now.",
      },
      {
        text: "Go full HOA nuclear",
        effects: { happiness: -5, money: -3000 },
        outcome: "You won the battle. Lost any chance of a friendly wave.",
      },
      {
        text: "Build a bigger fence",
        effects: { happiness: +10, money: -5000 },
        outcome: "Petty? Yes. Satisfying? Immensely.",
      },
    ],
  },
  {
    id: "em_20",
    minAge: 38,
    maxAge: 55,
    title: "Road Trip with Your Spouse",
    emoji: "🛣️",
    description:
      "Two weeks, no kids, open highway. You haven't been alone together in years.",
    requires: { married: true },
    choices: [
      {
        text: "No plan, just drive",
        effects: { happiness: +20, health: +8 },
        outcome: "You remembered why you married them. Best two weeks in a decade.",
      },
      {
        text: "Plan every stop and restaurant",
        effects: { happiness: +12, smarts: +3 },
        outcome: "Efficient and romantic. You found a diner you'll never forget.",
      },
    ],
  },

  // ─── YOUNG ADULT EXPANSION (20–35) ─────────────────────────────────
  {
    id: "eya_1",
    minAge: 20,
    maxAge: 25,
    title: "The Interview From Hell",
    emoji: "😰",
    description:
      "You show up 15 minutes early, shirt ironed, portfolio ready. The interviewer asks you to 'sell me this pen.'",
    choices: [
      {
        text: "Nail the pitch with confidence",
        effects: { happiness: +15, smarts: +8 },
        outcome: "They offered you the job before you left the building.",
      },
      {
        text: "Freeze and ramble about pens",
        effects: { happiness: -10, smarts: -3 },
        outcome: "The rejection email came in 11 minutes. A new record.",
      },
      {
        text: "Make a joke about it",
        effects: { happiness: +5, looks: +3 },
        outcome: "They laughed. You got a callback. Charm works sometimes.",
      },
    ],
  },
  {
    id: "eya_2",
    minAge: 22,
    maxAge: 30,
    title: "Roommate From Another Dimension",
    emoji: "🏠",
    description:
      "Your new roommate leaves passive-aggressive sticky notes on everything. The fridge. The toilet. Your bedroom door.",
    choices: [
      {
        text: "Confront them directly",
        effects: { happiness: +8, health: +3 },
        outcome: "Turns out they had no idea they were being unhinged. Fixed.",
      },
      {
        text: "Out-passive-aggressive them",
        effects: { happiness: -5, smarts: +3 },
        outcome: "The sticky note war escalated. Nobody won.",
      },
    ],
  },
  {
    id: "eya_3",
    minAge: 21,
    maxAge: 28,
    title: "Student Loan Reality Check",
    emoji: "💸",
    description:
      "You open your student loan statement for the first time since graduating. The number has grown.",
    choices: [
      {
        text: "Set up aggressive repayment",
        effects: { happiness: -5, smarts: +10, money: -15000 },
        outcome: "Rice and beans for two years, but the balance dropped fast.",
      },
      {
        text: "Pay minimums and live your life",
        effects: { happiness: +8, money: -5000 },
        outcome: "Interest is a patient predator. It waited.",
      },
      {
        text: "Pretend the email never arrived",
        effects: { happiness: -15, money: -8000 },
        outcome: "Collections called six months later. At dinner. On a date.",
      },
    ],
  },
  {
    id: "eya_4",
    minAge: 22,
    maxAge: 30,
    title: "First Apartment Solo",
    emoji: "🔑",
    description:
      "The lease is signed. It's tiny, the radiator clanks at 3am, and the shower pressure is criminal. But it's yours.",
    choices: [
      {
        text: "Make it a home with thrift and DIY",
        effects: { happiness: +15, smarts: +5, money: -8000 },
        outcome: "Pinterest would be proud. You built a life in 400 sq ft.",
      },
      {
        text: "Leave it bare — who cares",
        effects: { happiness: -3, money: -5000 },
        outcome: "A mattress on the floor and a single fork. Minimalism, right?",
      },
    ],
  },
  {
    id: "eya_5",
    minAge: 23,
    maxAge: 32,
    title: "The Promotion Email",
    emoji: "📧",
    requires: (ctx) => ctx.career && ctx.career.tier >= 1,
    description:
      "Subject line: 'Quick chat tomorrow?' from your boss. Your stomach drops. But it's good news — they want to promote you.",
    choices: [
      {
        text: "Accept and step up",
        effects: { happiness: +15, smarts: +8, money: 12000 },
        outcome: "New title, new salary, new imposter syndrome. The trifecta.",
      },
      {
        text: "Negotiate for more money first",
        effects: { happiness: +10, smarts: +5, money: 18000 },
        outcome: "They respected the ask. You got an extra $6k. Always negotiate.",
      },
      {
        text: "Turn it down — not ready",
        effects: { happiness: -8, health: +5 },
        outcome: "They gave it to someone less qualified. That stung for months.",
      },
    ],
  },
  {
    id: "eya_6",
    minAge: 22,
    maxAge: 30,
    title: "Getting Fired on a Tuesday",
    emoji: "📦",
    description:
      "Your manager won't make eye contact. HR is on the call. 'We're going in a different direction.'",
    choices: [
      {
        text: "Leave with dignity",
        effects: { happiness: -10, smarts: +5, money: -20000 },
        outcome: "Head high, box in hand. You cried in the parking lot. That's okay.",
      },
      {
        text: "Burn bridges on the way out",
        effects: { happiness: +5, smarts: -8, money: -20000 },
        outcome: "The reply-all email felt great for 4 minutes. Then the regret hit.",
      },
    ],
  },
  {
    id: "eya_7",
    minAge: 24,
    maxAge: 33,
    title: "Best Friend's Wedding",
    emoji: "💒",
    description:
      "Your best friend is getting married. You're giving the speech. It's in three hours and you haven't written it.",
    choices: [
      {
        text: "Wing it from the heart",
        effects: { happiness: +20, looks: +5 },
        outcome: "People cried. The good kind. You nailed it.",
      },
      {
        text: "Read something generic off your phone",
        effects: { happiness: +3, smarts: -3 },
        outcome: "Polite applause. Your friend deserved better and you know it.",
      },
      {
        text: "Get too drunk before the speech",
        effects: { happiness: -10, health: -5 },
        outcome: "The video lives on three group chats. Permanently.",
      },
    ],
  },
  {
    id: "eya_8",
    minAge: 25,
    maxAge: 34,
    title: "Baby Announcement in the Group Chat",
    emoji: "👶",
    description:
      "Your friend drops an ultrasound photo in the group chat. Everyone's excited. You feel something complicated.",
    choices: [
      {
        text: "Be genuinely happy for them",
        effects: { happiness: +10 },
        outcome: "Adulthood hits different when your friends start reproducing.",
      },
      {
        text: "Spiral about your own life timeline",
        effects: { happiness: -12, smarts: +3 },
        outcome: "You spent three hours on a life-planning spreadsheet at 1am.",
      },
    ],
  },
  {
    id: "eya_9",
    minAge: 20,
    maxAge: 28,
    title: "The Startup Pitch",
    emoji: "💡",
    description:
      "You and your college buddy have an app idea. It's either genius or delusional. You can't tell which.",
    choices: [
      {
        text: "Build an MVP and pitch investors",
        effects: { happiness: +10, smarts: +12, health: -8, money: -15000 },
        outcome: "Six months of ramen. The app got 200 users. Then 2,000.",
      },
      {
        text: "Talk about it forever, build nothing",
        effects: { happiness: -8, smarts: +3 },
        outcome: "Two years later someone else launched the same thing.",
      },
      {
        text: "Let your buddy do it alone",
        effects: { happiness: -5 },
        outcome: "They succeeded without you. The LinkedIn notification hurt.",
      },
    ],
  },
  {
    id: "eya_10",
    minAge: 21,
    maxAge: 30,
    title: "Southeast Asia Solo Trip",
    emoji: "✈️",
    description:
      "One-way ticket. Hostel booked for the first night only. Your parents think you're insane.",
    choices: [
      {
        text: "Embrace chaos and go with the flow",
        effects: { happiness: +20, health: +5, smarts: +8, money: -8000 },
        outcome: "You ate things you can't identify, made lifelong friends, and found yourself.",
      },
      {
        text: "Stick to the tourist trail",
        effects: { happiness: +10, money: -12000 },
        outcome: "Safe, comfortable, Instagram-worthy. But you missed the real stuff.",
      },
    ],
  },
  {
    id: "eya_11",
    minAge: 23,
    maxAge: 30,
    title: "Quarter-Life Crisis",
    emoji: "🌀",
    description:
      "Everyone on LinkedIn is a 'founder' or 'head of' something. You're eating cereal for dinner wondering what you're doing with your life.",
    choices: [
      {
        text: "Delete social media and focus inward",
        effects: { happiness: +12, health: +8 },
        outcome: "Turns out comparison really is the thief of joy. Silence helped.",
      },
      {
        text: "Make a drastic life change",
        effects: { happiness: +8, smarts: +5, money: -10000 },
        outcome: "You quit, moved, and reinvented. Terrifying and necessary.",
      },
      {
        text: "Keep scrolling and spiralling",
        effects: { happiness: -15, health: -5 },
        outcome: "The algorithm fed you exactly what made you feel worse. By design.",
      },
    ],
  },
  {
    id: "eya_12",
    minAge: 20,
    maxAge: 30,
    title: "Gym Arc Begins",
    emoji: "🏋️",
    description:
      "You watch one motivational clip and suddenly you're buying protein powder and a gym membership at midnight.",
    choices: [
      {
        text: "Actually stick with it for 6 months",
        effects: { health: +20, happiness: +15, looks: +10 },
        outcome: "The glow-up was real. People started asking what changed.",
      },
      {
        text: "Go hard for 2 weeks then quit",
        effects: { health: +3, happiness: -5, money: -500 },
        outcome: "The membership auto-renewed for 8 months. You went twice.",
      },
    ],
  },
  {
    id: "eya_13",
    minAge: 20,
    maxAge: 30,
    title: "Dating App Disaster",
    emoji: "💘",
    description:
      "Your date shows up looking nothing like their photos. They're also 20 minutes late and immediately start talking about their ex.",
    choices: [
      {
        text: "Politely finish the date and leave",
        effects: { happiness: -5, smarts: +3 },
        outcome: "You texted your friends 'never again' for the 14th time.",
      },
      {
        text: "Fake an emergency and bail",
        effects: { happiness: +3, looks: -3 },
        outcome: "Your 'family emergency' excuse needs work. They saw you at the bar next door.",
      },
      {
        text: "Give them a real chance anyway",
        effects: { happiness: +12, smarts: +5 },
        outcome: "Plot twist: once they relaxed, they were actually great.",
      },
    ],
  },
  {
    id: "eya_14",
    minAge: 22,
    maxAge: 32,
    title: "Moving to a New City Alone",
    emoji: "🏙️",
    description:
      "New job, new city, zero friends within 500 miles. Your apartment echoes.",
    choices: [
      {
        text: "Join clubs, say yes to everything",
        effects: { happiness: +15, health: +5 },
        outcome: "By month three you had a crew. Effort pays off socially too.",
      },
      {
        text: "Rely on video calls with old friends",
        effects: { happiness: +3, health: -3 },
        outcome: "Comfortable but lonely. The time zones made it harder.",
      },
    ],
  },
  {
    id: "eya_15",
    minAge: 21,
    maxAge: 28,
    title: "Buying Your First Car",
    emoji: "🚗",
    description:
      "It's got 120k miles, a mysterious stain on the back seat, and the AC works 'sometimes.' But it's yours.",
    choices: [
      {
        text: "Buy it — freedom over luxury",
        effects: { happiness: +12, money: -8000 },
        outcome: "You named it. You loved it. It broke down beautifully on road trips.",
      },
      {
        text: "Finance something newer",
        effects: { happiness: +8, money: -25000 },
        outcome: "Reliable, shiny, and a monthly payment that haunted you.",
      },
      {
        text: "Keep taking the bus",
        effects: { happiness: -5, health: +3, money: 5000 },
        outcome: "Saved money. Lost time. The bus smelled like regret.",
      },
    ],
  },
  {
    id: "eya_16",
    minAge: 20,
    maxAge: 28,
    title: "Got Scammed Online",
    emoji: "🎣",
    description:
      "That 'investment opportunity' your internet friend told you about? Yeah. It was a scam. The money is gone.",
    choices: [
      {
        text: "Report it and learn the lesson",
        effects: { happiness: -10, smarts: +8, money: -5000 },
        outcome: "Expensive education. You never clicked a suspicious link again.",
      },
      {
        text: "Try to get revenge",
        effects: { happiness: -15, health: -5, money: -5000 },
        outcome: "You spent more energy chasing ghosts. They were long gone.",
      },
    ],
  },
  {
    id: "eya_17",
    minAge: 20,
    maxAge: 30,
    title: "Your Tweet Goes Viral",
    emoji: "🐦",
    description:
      "You posted a shower thought at 2am. You wake up to 47,000 retweets and your phone is on fire.",
    choices: [
      {
        text: "Ride the wave — start posting more",
        effects: { happiness: +15, looks: +8, money: 5000 },
        outcome: "Brand deals slid into your DMs. Accidental influencer arc.",
      },
      {
        text: "Delete it — the attention is terrifying",
        effects: { happiness: +5, health: +5 },
        outcome: "Smart. The internet forgets fast. You kept your peace.",
      },
    ],
  },
  {
    id: "eya_18",
    minAge: 21,
    maxAge: 30,
    title: "Side Hustle Takes Off",
    emoji: "🛠️",
    requires: (ctx) => ctx.career && ctx.career.tier >= 1,
    description:
      "That thing you started selling on Etsy/freelancing on weekends? It's now making more than your day job.",
    choices: [
      {
        text: "Quit your job and go full-time",
        effects: { happiness: +20, smarts: +10, health: -5, money: 30000 },
        outcome: "Scary leap. Landed perfectly. You're your own boss now.",
      },
      {
        text: "Keep both — sleep is overrated",
        effects: { happiness: +5, health: -12, money: 20000 },
        outcome: "The bags under your eyes had bags. But the bank account was healthy.",
      },
      {
        text: "Scale it back — too much pressure",
        effects: { happiness: -5, health: +5, money: 8000 },
        outcome: "You chose peace over profit. Respectable. Slightly haunting.",
      },
    ],
  },
  {
    id: "eya_19",
    minAge: 22,
    maxAge: 32,
    title: "Friendship Breakup",
    emoji: "💔",
    description:
      "Your closest friend since college just stopped responding. No fight. No explanation. Just silence.",
    choices: [
      {
        text: "Reach out one more time",
        effects: { happiness: +5, smarts: +3 },
        outcome: "They were going through something. The friendship survived, changed but intact.",
      },
      {
        text: "Let them go",
        effects: { happiness: -12, smarts: +5 },
        outcome: "Some people are chapters, not the whole book. Still hurts though.",
      },
    ],
  },
  {
    id: "eya_20",
    minAge: 23,
    maxAge: 33,
    title: "Family Guilt Trip",
    emoji: "☎️",
    description:
      "Your parents want you home for every holiday, every weekend, every event. You live 4 hours away and have a life.",
    choices: [
      {
        text: "Set boundaries kindly but firmly",
        effects: { happiness: +10, health: +5 },
        outcome: "They were hurt at first. Then they adjusted. Healthy distance works.",
      },
      {
        text: "Give in and drive home every time",
        effects: { happiness: -8, health: -5, money: -3000 },
        outcome: "You were exhausted and resentful. They didn't even notice.",
      },
      {
        text: "Blow up and say things you regret",
        effects: { happiness: -15, health: -3 },
        outcome: "The silence after was worse than the guilt trips ever were.",
      },
    ],
  },
  {
    id: "em_21",
    minAge: 42,
    maxAge: 55,
    title: "Therapy Breakthrough",
    emoji: "🧠",
    description:
      "Your therapist says something and the room goes silent. Everything clicks.",
    choices: [
      {
        text: "Sit with it and let it change you",
        effects: { happiness: +20, smarts: +10 },
        outcome: "You walked out different. Lighter. Twenty years of weight, gone.",
      },
      {
        text: "Deflect with humour like always",
        effects: { happiness: +3, smarts: -3 },
        outcome: "Your therapist sighed. You both knew you'd be back next week.",
      },
    ],
  },
  {
    id: "em_22",
    minAge: 36,
    maxAge: 45,
    title: "Career Peak Moment",
    emoji: "🏔️",
    description:
      "You just closed the biggest deal / shipped the biggest project / got the award. This is it.",
    requires: { career: 3 },
    choices: [
      {
        text: "Celebrate properly",
        effects: { happiness: +25, money: +30000 },
        outcome: "You earned this. The champagne tasted like vindication.",
      },
      {
        text: "Immediately set a bigger goal",
        effects: { smarts: +10, happiness: -5 },
        outcome: "Never satisfied. It's a superpower and a curse.",
      },
    ],
  },
  {
    id: "em_23",
    minAge: 40,
    maxAge: 55,
    title: "The Colonoscopy",
    emoji: "😬",
    description:
      "You turned 45 and your doctor said the word. You know the one.",
    choices: [
      {
        text: "Schedule it like a responsible adult",
        effects: { health: +10, happiness: -3 },
        outcome: "All clear. The prep was worse than the procedure. Way worse.",
      },
      {
        text: "Postpone it indefinitely",
        effects: { health: -8 },
        outcome: "Avoidance is not a health plan. Your colon has opinions.",
      },
    ],
  },
  {
    id: "em_24",
    minAge: 38,
    maxAge: 50,
    title: "Kid's College Fund Crisis",
    emoji: "💸",
    description:
      "Tuition is $60k a year. Times four years. Times... how many kids do you have again?",
    requires: { kids: true },
    choices: [
      {
        text: "Drain savings to cover it",
        effects: { happiness: +5, money: -240000 },
        outcome: "They graduated debt-free. You ate rice for three years.",
      },
      {
        text: "Split it — loans and savings",
        effects: { happiness: +3, money: -120000 },
        outcome: "Fair compromise. They learned the value of money too.",
      },
      {
        text: "Tell them to figure it out",
        effects: { happiness: -10, money: +0 },
        outcome: "They resented it for years. Then thanked you at 35.",
      },
    ],
  },
  {
    id: "em_25",
    minAge: 42,
    maxAge: 58,
    title: "The Motorcycle Phase",
    emoji: "🏍️",
    description:
      "You've been watching YouTube videos of cross-country rides. Your spouse is concerned.",
    choices: [
      {
        text: "Buy the bike, take the course",
        effects: { happiness: +20, health: -5, money: -18000 },
        outcome: "Weekend rides became your religion. The leather jacket suits you.",
      },
      {
        text: "Settle for a bicycle instead",
        effects: { happiness: +8, health: +12 },
        outcome: "Less cool, more alive. Your knees disagree but your heart is happy.",
      },
    ],
  },
  {
    id: "em_26",
    minAge: 45,
    maxAge: 58,
    title: "Empty Nest Reinvention",
    emoji: "🦋",
    description:
      "The kids are gone. The house echoes. Who are you without 'parent' as your main identity?",
    requires: { kids: true },
    choices: [
      {
        text: "Rediscover old passions",
        effects: { happiness: +18, smarts: +5 },
        outcome: "You picked up the guitar again. Your fingers remembered.",
      },
      {
        text: "Fill the void with projects",
        effects: { happiness: +8, smarts: +8 },
        outcome: "The garage renovation kept your hands busy. Your mind, less so.",
      },
      {
        text: "Spiral into purposelessness",
        effects: { happiness: -20, health: -8 },
        outcome: "Six months of grey. Then slowly, colour returned.",
      },
    ],
  },
  {
    id: "em_27",
    minAge: 36,
    maxAge: 50,
    title: "Your Boss is Younger Than You",
    emoji: "👔",
    description:
      "New manager starts Monday. They were born the year you graduated high school.",
    requires: { career: 2 },
    choices: [
      {
        text: "Be gracious and collaborative",
        effects: { happiness: +8, smarts: +5 },
        outcome: "They respected your experience. You respected their energy. Good duo.",
      },
      {
        text: "Quietly seethe",
        effects: { happiness: -12, health: -5 },
        outcome: "The bitterness showed. It always shows.",
      },
    ],
  },
  {
    id: "em_28",
    minAge: 40,
    maxAge: 55,
    title: "Caught Googling 'Am I Having a Midlife Crisis'",
    emoji: "🔍",
    description:
      "Your search history is a cry for help. 'Hair transplant cost.' 'Is 43 old.' 'Meaning of life Reddit.'",
    choices: [
      {
        text: "Laugh at yourself and lean in",
        effects: { happiness: +12, smarts: +5 },
        outcome: "Self-awareness is the first step. You're doing fine.",
      },
      {
        text: "Delete history and pretend it didn't happen",
        effects: { happiness: -5 },
        outcome: "The algorithm knows. It always knows.",
      },
    ],
  },
  {
    id: "em_29",
    minAge: 38,
    maxAge: 52,
    title: "Medical Bill Shock",
    emoji: "🧾",
    description:
      "A routine procedure. Insurance covered 'most' of it. The bill says $47,000.",
    choices: [
      {
        text: "Negotiate aggressively with the hospital",
        effects: { happiness: +5, smarts: +8, money: -12000 },
        outcome: "Got it down to $12k. Still absurd but you fought well.",
      },
      {
        text: "Set up a payment plan and move on",
        effects: { happiness: -8, money: -47000 },
        outcome: "Monthly payments for three years. The American dream.",
      },
    ],
  },
  {
    id: "em_30",
    minAge: 44,
    maxAge: 58,
    title: "Running Your First Marathon",
    emoji: "🏃",
    description:
      "You signed up six months ago as a joke. The race is Saturday. This is not a joke.",
    choices: [
      {
        text: "Cross that finish line no matter what",
        effects: { health: +15, happiness: +25 },
        outcome: "5 hours 42 minutes. Dead last in your age group. Absolutely triumphant.",
      },
      {
        text: "Drop to the half marathon",
        effects: { health: +10, happiness: +10 },
        outcome: "Smart. You finished strong and could walk the next day.",
      },
      {
        text: "DNS — Did Not Start",
        effects: { happiness: -15 },
        outcome: "The medal would've looked good on your wall. Oh well.",
      },
    ],
  },
  {
    id: "em_31",
    minAge: 36,
    maxAge: 48,
    title: "The Vasectomy Conversation",
    emoji: "✂️",
    description:
      "You and your partner agree: no more kids. Someone has to make the call. Literally.",
    requires: { married: true },
    choices: [
      {
        text: "Schedule it, get it done",
        effects: { happiness: +5, health: +3 },
        outcome: "Twenty minutes. Bag of frozen peas. Done forever.",
      },
      {
        text: "Chicken out three times first",
        effects: { happiness: +3, health: +3 },
        outcome: "Eventually did it. The anticipation was 100x worse than the thing.",
      },
    ],
  },
  {
    id: "em_32",
    minAge: 40,
    maxAge: 55,
    title: "Surprise Party You Didn't Want",
    emoji: "🎂",
    description:
      "You walk into a dark room. Lights flip on. Fifty people scream. You hate surprises.",
    choices: [
      {
        text: "Fake enthusiasm beautifully",
        effects: { happiness: +8, looks: +5 },
        outcome: "Oscar-worthy performance. You even teared up on cue.",
      },
      {
        text: "Be visibly annoyed",
        effects: { happiness: -5 },
        outcome: "Your spouse planned it for months. That car ride home was silent.",
      },
    ],
  },
  {
    id: "em_33",
    minAge: 42,
    maxAge: 58,
    title: "Starting a Podcast",
    emoji: "🎧",
    description:
      "Everyone has one. Why not you? You have opinions and a USB microphone.",
    choices: [
      {
        text: "Launch it and commit weekly",
        effects: { happiness: +12, smarts: +8 },
        outcome: "47 listeners. All of them your mum's friends. Still counts.",
      },
      {
        text: "Record three episodes and quit",
        effects: { happiness: +3, smarts: +3 },
        outcome: "They're still on your hard drive. Haunting you.",
      },
    ],
  },
  {
    id: "em_34",
    minAge: 38,
    maxAge: 52,
    title: "Your Kid's Wedding",
    emoji: "💒",
    description:
      "They're getting married. You're paying. The florist alone costs more than your first car.",
    requires: { kids: true },
    choices: [
      {
        text: "Spare no expense — it's their day",
        effects: { happiness: +20, money: -85000 },
        outcome: "The father-daughter dance broke you. Best money you ever spent.",
      },
      {
        text: "Set a firm budget and stick to it",
        effects: { happiness: +10, money: -35000 },
        outcome: "Beautiful wedding. Nobody noticed the cheaper flowers.",
      },
    ],
  },
  {
    id: "em_35",
    minAge: 44,
    maxAge: 58,
    title: "Caught Crying in the Car",
    emoji: "🚗",
    description:
      "A song comes on. Something breaks open. You're sobbing in a parking lot at 2pm on a Tuesday.",
    choices: [
      {
        text: "Let it all out",
        effects: { happiness: +10, health: +8 },
        outcome: "You needed that more than you knew. Drove home lighter.",
      },
      {
        text: "Stuff it down and go back to work",
        effects: { happiness: -8, health: -5 },
        outcome: "The feelings don't disappear. They just find other exits.",
      },
    ],
  },
  {
    id: "em_36",
    minAge: 40,
    maxAge: 55,
    title: "Renovating the Kitchen",
    emoji: "🔨",
    description:
      "The contractor said three weeks. It's been four months. You're cooking on a hot plate.",
    choices: [
      {
        text: "Stay patient — it'll be worth it",
        effects: { happiness: +12, money: -65000 },
        outcome: "The marble countertops were worth every cold sandwich.",
      },
      {
        text: "Fire the contractor mid-job",
        effects: { happiness: -10, money: -80000 },
        outcome: "New contractor. New timeline. New ulcer.",
      },
    ],
  },
  {
    id: "em_37",
    minAge: 36,
    maxAge: 50,
    title: "Sleep Apnea Diagnosis",
    emoji: "😴",
    description:
      "Your partner says you stop breathing at night. The sleep study confirms it.",
    choices: [
      {
        text: "Get the CPAP, use it religiously",
        effects: { health: +20, happiness: +10 },
        outcome: "First good sleep in years. You forgot what 'rested' felt like.",
      },
      {
        text: "Refuse to wear the mask",
        effects: { health: -12, happiness: -5 },
        outcome: "Your pride won. Your cardiovascular system lost.",
      },
    ],
  },
  {
    id: "em_38",
    minAge: 42,
    maxAge: 56,
    title: "Downsizing Debate",
    emoji: "📦",
    description:
      "The house is too big for two people. But every room holds a memory.",
    requires: { married: true },
    choices: [
      {
        text: "Sell and simplify",
        effects: { happiness: +10, money: +150000 },
        outcome: "Less space, less stuff, more freedom. Should've done it sooner.",
      },
      {
        text: "Stay — this is home",
        effects: { happiness: +5, money: -15000 },
        outcome: "The maintenance costs hurt but the memories are priceless.",
      },
    ],
  },
  {
    id: "em_39",
    minAge: 38,
    maxAge: 52,
    title: "Caught Your Teen Sneaking Out",
    emoji: "🌙",
    description:
      "3am. You hear the window. History is repeating itself and you're the parent now.",
    requires: { kids: true },
    choices: [
      {
        text: "Ground them into oblivion",
        effects: { happiness: -5, smarts: +3 },
        outcome: "They hated you for a month. Respected you for a lifetime.",
      },
      {
        text: "Have an honest conversation about trust",
        effects: { happiness: +10, smarts: +8 },
        outcome: "They opened up about things you never expected. Connection deepened.",
      },
      {
        text: "Pretend you didn't see it",
        effects: { happiness: -8 },
        outcome: "It escalated. You should've said something.",
      },
    ],
  },
  {
    id: "em_40",
    minAge: 45,
    maxAge: 60,
    title: "Volunteering Abroad",
    emoji: "🌍",
    description:
      "A two-week humanitarian trip. Building schools. No hot water. Real purpose.",
    choices: [
      {
        text: "Go — you need this",
        effects: { happiness: +25, health: +5, money: -8000 },
        outcome: "You came back unable to complain about anything for six months.",
      },
      {
        text: "Donate the equivalent money instead",
        effects: { happiness: +8, money: -8000 },
        outcome: "Helpful. But you missed the transformation that comes from being there.",
      },
    ],
  },
  {
    id: "em_41",
    minAge: 36,
    maxAge: 48,
    title: "The Gym Comeback",
    emoji: "💪",
    description:
      "You haven't lifted since your 20s. You walk into the gym. Everyone is 22 and jacked.",
    choices: [
      {
        text: "Swallow your pride and start light",
        effects: { health: +18, happiness: +10 },
        outcome: "Six months later you're in the best shape of your decade.",
      },
      {
        text: "Ego lift and hurt yourself immediately",
        effects: { health: -15, happiness: -8 },
        outcome: "Herniated disc, week one. Your chiropractor sends a thank-you card.",
      },
    ],
  },
  {
    id: "em_42",
    minAge: 40,
    maxAge: 55,
    title: "Writing a Novel",
    emoji: "📝",
    description:
      "You've always said you have a book in you. NaNoWriMo starts tomorrow.",
    choices: [
      {
        text: "Write every single day for a month",
        effects: { happiness: +15, smarts: +10, health: -5 },
        outcome: "50,000 words. Terrible first draft. But it EXISTS.",
      },
      {
        text: "Outline obsessively and never start",
        effects: { smarts: +3, happiness: -8 },
        outcome: "The world's most detailed outline for a book that doesn't exist.",
      },
    ],
  },
  {
    id: "em_43",
    minAge: 44,
    maxAge: 58,
    title: "High School Bully Apologises",
    emoji: "📧",
    description:
      "An email from someone who made your life hell 30 years ago. They're in recovery. Step 9.",
    choices: [
      {
        text: "Accept the apology gracefully",
        effects: { happiness: +15, smarts: +5 },
        outcome: "You didn't owe them forgiveness. You gave it anyway. For you.",
      },
      {
        text: "Tell them exactly how it affected you",
        effects: { happiness: +10, health: +5 },
        outcome: "They needed to hear it. You needed to say it. Both walked away lighter.",
      },
      {
        text: "Delete it without responding",
        effects: { happiness: +3 },
        outcome: "Their journey isn't yours. Fair enough.",
      },
    ],
  },
  {
    id: "em_44",
    minAge: 38,
    maxAge: 52,
    title: "Dog Dies",
    emoji: "🐕",
    description:
      "Fourteen years. Every morning walk. Every couch nap. Gone.",
    choices: [
      {
        text: "Grieve openly, honour them",
        effects: { happiness: -15, health: +5 },
        outcome: "You framed their collar. Cried for a week. They deserved every tear.",
      },
      {
        text: "Get another dog immediately",
        effects: { happiness: +5, health: +5 },
        outcome: "Not a replacement. A continuation. Love isn't finite.",
      },
    ],
  },
  {
    id: "em_45",
    minAge: 42,
    maxAge: 56,
    title: "Caught Dancing Alone",
    emoji: "💃",
    description:
      "Your kid walks in on you absolutely DESTROYING a song in the kitchen. Full choreography.",
    choices: [
      {
        text: "Keep going, pull them in",
        effects: { happiness: +15, health: +5 },
        outcome: "They'll tell this story at your funeral. With love.",
      },
      {
        text: "Die of embarrassment",
        effects: { happiness: +5 },
        outcome: "They posted it. 200k views. You're a meme now.",
      },
    ],
  },
  {
    id: "em_46",
    minAge: 45,
    maxAge: 60,
    title: "Learning Your Parents Were Right",
    emoji: "😤",
    description:
      "You catch yourself saying the exact thing your mother said to you. Word for word.",
    choices: [
      {
        text: "Call them and admit it",
        effects: { happiness: +12, smarts: +5 },
        outcome: "They laughed for five minutes straight. Then said 'told you so.'",
      },
      {
        text: "Take this knowledge to the grave",
        effects: { happiness: +5 },
        outcome: "Some truths are too dangerous to speak aloud.",
      },
    ],
  },
  {
    id: "em_47",
    minAge: 40,
    maxAge: 55,
    title: "Sabbatical Opportunity",
    emoji: "🏖️",
    description:
      "Your company offers three months paid leave. You've never taken more than two weeks.",
    requires: { career: 3 },
    choices: [
      {
        text: "Take it — disappear completely",
        effects: { happiness: +25, health: +15 },
        outcome: "You read 14 books, learned to surf, and forgot your password.",
      },
      {
        text: "Take it but keep checking email",
        effects: { happiness: +10, health: +5 },
        outcome: "Half-sabbatical. Still better than nothing.",
      },
      {
        text: "Decline — too much going on",
        effects: { happiness: -10, smarts: +5 },
        outcome: "The opportunity didn't come again. That one stings.",
      },
    ],
  },
  {
    id: "em_48",
    minAge: 50,
    maxAge: 60,
    title: "First Time Being Called 'Sir' Unironically",
    emoji: "👴",
    description:
      "A teenager at the store calls you sir. Not sarcastically. You look in the mirror differently now.",
    choices: [
      {
        text: "Embrace the distinguished era",
        effects: { happiness: +8, looks: +5 },
        outcome: "Grey temples, reading glasses, linen shirts. You're aging like wine.",
      },
      {
        text: "Panic-buy skincare products",
        effects: { happiness: +3, money: -2000 },
        outcome: "The retinol helps. The denial doesn't.",
      },
    ],
  },
  {
    id: "em_49",
    minAge: 44,
    maxAge: 58,
    title: "Reconnecting with Your Spouse",
    emoji: "💑",
    description:
      "Somewhere between kids and careers, you became roommates. Time to fix that.",
    requires: { married: true },
    choices: [
      {
        text: "Weekly date nights, no excuses",
        effects: { happiness: +20, health: +5 },
        outcome: "You fell in love with the same person twice. Rare and beautiful.",
      },
      {
        text: "Plan a second honeymoon",
        effects: { happiness: +25, money: -12000 },
        outcome: "Two weeks in Italy. You held hands like teenagers.",
      },
      {
        text: "Assume it'll fix itself",
        effects: { happiness: -15 },
        outcome: "It didn't. Things that aren't watered don't grow.",
      },
    ],
  },
  {
    id: "em_50",
    minAge: 50,
    maxAge: 60,
    title: "The Letter You Never Sent",
    emoji: "✉️",
    description:
      "You find a letter in your desk drawer. Written to someone years ago. Never mailed.",
    choices: [
      {
        text: "Send it now",
        effects: { happiness: +15, smarts: +5 },
        outcome: "They called you crying. Some words don't expire.",
      },
      {
        text: "Read it, then burn it",
        effects: { happiness: +8, health: +5 },
        outcome: "Closure doesn't always need a recipient.",
      },
      {
        text: "Put it back in the drawer",
        effects: { happiness: -5 },
        outcome: "Maybe next year. That's what you said last year.",
      },
    ],
  },
  {
    id: "eya_21",
    minAge: 24,
    maxAge: 35,
    title: "Inheritance Surprise",
    emoji: "💰",
    description:
      "A great-aunt you barely knew left you $40,000. You didn't even know she had money.",
    choices: [
      {
        text: "Pay off all your debt",
        effects: { happiness: +15, smarts: +10, money: 40000 },
        outcome: "The weight lifted instantly. You slept differently after that.",
      },
      {
        text: "Invest it and pretend it doesn't exist",
        effects: { happiness: +8, smarts: +8, money: 40000 },
        outcome: "Future you will be very grateful. Present you wants a boat.",
      },
      {
        text: "Blow it in six months",
        effects: { happiness: +20, health: -3, money: 40000 },
        outcome: "Best six months of your life. Then January hit different.",
      },
    ],
  },
  {
    id: "eya_22",
    minAge: 22,
    maxAge: 30,
    title: "Health Scare at 25",
    emoji: "🏥",
    description:
      "A routine checkup flags something. The doctor wants more tests. You spend a week googling symptoms at 3am.",
    choices: [
      {
        text: "Face it head-on, get every test",
        effects: { happiness: +8, health: +10, money: -3000 },
        outcome: "False alarm. But it rewired your relationship with your body.",
      },
      {
        text: "Avoid the follow-up for months",
        effects: { happiness: -12, health: -8 },
        outcome: "The anxiety of not knowing was worse than any diagnosis.",
      },
    ],
  },
  {
    id: "eya_23",
    minAge: 24,
    maxAge: 33,
    title: "Career Pivot Moment",
    emoji: "🔄",
    requires: (ctx) => ctx.career && ctx.career.tier >= 2,
    description:
      "You're good at your job. You also hate it. A completely different field keeps calling your name.",
    choices: [
      {
        text: "Quit and start from zero",
        effects: { happiness: +18, smarts: +10, money: -20000 },
        outcome: "Being a beginner again was humbling. Also the most alive you've felt in years.",
      },
      {
        text: "Transition slowly — nights and weekends",
        effects: { happiness: +8, health: -5, smarts: +8 },
        outcome: "Exhausting but smart. You kept the safety net while building the bridge.",
      },
      {
        text: "Stay put — golden handcuffs are real",
        effects: { happiness: -12, money: 15000 },
        outcome: "The salary was good. The Sunday dread was not.",
      },
    ],
  },
  {
    id: "eya_24",
    minAge: 25,
    maxAge: 35,
    title: "Your Wedding Day",
    emoji: "💍",
    description:
      "It's happening. The venue, the flowers, the terrifying number of people watching you cry.",
    choices: [
      {
        text: "Embrace every chaotic second",
        effects: { happiness: +25, health: +5, money: -30000 },
        outcome: "The DJ played the wrong song. Your uncle danced anyway. Perfect.",
      },
      {
        text: "Elope instead — just the two of you",
        effects: { happiness: +20, money: -5000 },
        outcome: "Courthouse, tacos after, zero regrets. Your mom will recover eventually.",
      },
    ],
  },
  {
    id: "eya_25",
    minAge: 20,
    maxAge: 28,
    title: "Side Hustle Failure",
    emoji: "📉",
    description:
      "Your dropshipping store / podcast / Substack made exactly $47 in three months. After $2,000 in expenses.",
    choices: [
      {
        text: "Shut it down and learn from it",
        effects: { happiness: -5, smarts: +10, money: -2000 },
        outcome: "Failure is data. You learned more in 3 months than a year of classes.",
      },
      {
        text: "Pivot the idea and try again",
        effects: { happiness: +5, smarts: +8, money: -3000 },
        outcome: "Version 2.0 actually worked. Persistence paid off.",
      },
      {
        text: "Swear off entrepreneurship forever",
        effects: { happiness: -8, money: -2000 },
        outcome: "You said 'never again' and meant it. For about six months.",
      },
    ],
  },
  {
    id: "eya_26",
    minAge: 21,
    maxAge: 29,
    title: "Roommate Moves Out Suddenly",
    emoji: "🚪",
    description:
      "Your roommate texts 'hey so I'm moving out in 2 weeks' while you're at work. Rent is due in 3.",
    choices: [
      {
        text: "Find a replacement fast — Craigslist roulette",
        effects: { happiness: -5, smarts: +3, money: -2000 },
        outcome: "The new person was fine. Not great. Fine. You'll take it.",
      },
      {
        text: "Cover it solo and eat the cost",
        effects: { happiness: -8, money: -12000 },
        outcome: "Ramen budget activated. Your savings account wept.",
      },
      {
        text: "Break the lease and move somewhere cheaper",
        effects: { happiness: +5, money: -5000 },
        outcome: "Fresh start, smaller place, bigger peace of mind.",
      },
    ],
  },
  {
    id: "eya_27",
    minAge: 22,
    maxAge: 30,
    title: "Imposter Syndrome Hits Hard",
    emoji: "🎭",
    requires: (ctx) => ctx.career && ctx.career.tier >= 1,
    description:
      "Everyone in the meeting seems to know what they're doing. You're nodding along while internally screaming.",
    choices: [
      {
        text: "Fake it till you make it",
        effects: { happiness: +5, smarts: +8 },
        outcome: "Turns out everyone else was faking it too. Welcome to adulthood.",
      },
      {
        text: "Admit you're lost and ask questions",
        effects: { happiness: +12, smarts: +10 },
        outcome: "Your manager said 'finally, someone honest.' Respect earned.",
      },
    ],
  },
  {
    id: "eya_28",
    minAge: 20,
    maxAge: 27,
    title: "The Unpaid Internship Offer",
    emoji: "🏢",
    description:
      "Dream company. Amazing opportunity. Zero dollars. Your rent doesn't pay itself.",
    choices: [
      {
        text: "Take it and work a night job too",
        effects: { happiness: -5, health: -8, smarts: +12, money: -8000 },
        outcome: "Four months of hell. Then they hired you full-time at $65k.",
      },
      {
        text: "Decline — your time has value",
        effects: { happiness: +5, smarts: +3 },
        outcome: "Principled stand. You found a paid role elsewhere. Took longer though.",
      },
    ],
  },
  {
    id: "eya_29",
    minAge: 23,
    maxAge: 32,
    title: "Crypto FOMO",
    emoji: "📊",
    description:
      "Your coworker just made $30k on a meme coin. He won't shut up about it. You have $5k in savings.",
    choices: [
      {
        text: "YOLO the savings in",
        effects: { happiness: -15, smarts: -5, money: -5000 },
        outcome: "It crashed 80% the next week. Your coworker conveniently stopped talking about it.",
      },
      {
        text: "Put $500 in for fun, keep the rest safe",
        effects: { happiness: +5, smarts: +5, money: -500 },
        outcome: "You lost the $500 but kept your sanity. Fair trade.",
      },
      {
        text: "Ignore it completely",
        effects: { happiness: +3, smarts: +8 },
        outcome: "FOMO faded. Your savings account didn't. Smart.",
      },
    ],
  },
  {
    id: "eya_30",
    minAge: 22,
    maxAge: 30,
    title: "The 'We Need to Talk' Text",
    emoji: "💬",
    description:
      "Your partner sends those four words at 2pm on a Wednesday. You have six hours of work left.",
    choices: [
      {
        text: "Call them immediately",
        effects: { happiness: +5, smarts: +3 },
        outcome: "They wanted to adopt a cat. You aged ten years in six hours for nothing.",
      },
      {
        text: "Spiral silently until you get home",
        effects: { happiness: -10, health: -5 },
        outcome: "The anxiety was worse than any actual conversation could have been.",
      },
    ],
  },
  {
    id: "eya_31",
    minAge: 24,
    maxAge: 33,
    title: "LinkedIn Recruiter Slides In",
    emoji: "💼",
    requires: (ctx) => ctx.career && ctx.career.tier >= 1,
    description:
      "A recruiter messages you about a role paying 40% more. Your current job is fine. Just... fine.",
    choices: [
      {
        text: "Take the interview, see what happens",
        effects: { happiness: +10, smarts: +5, money: 20000 },
        outcome: "You got the offer. Used it to negotiate. Either way, you won.",
      },
      {
        text: "Stay loyal to your current team",
        effects: { happiness: +3, smarts: -3 },
        outcome: "Noble. They laid off your team six months later anyway.",
      },
      {
        text: "Ghost the recruiter",
        effects: { happiness: -3 },
        outcome: "They messaged again next quarter. Recruiters are persistent.",
      },
    ],
  },
  {
    id: "eya_32",
    minAge: 21,
    maxAge: 28,
    title: "Music Festival Weekend",
    emoji: "🎶",
    description:
      "Three days, four stages, one tent, zero phone signal. Your body is not ready.",
    choices: [
      {
        text: "Go all out — every set, every night",
        effects: { happiness: +20, health: -8, money: -1500 },
        outcome: "You lost your voice, found your people, and slept for two days after.",
      },
      {
        text: "Pace yourself like a responsible adult",
        effects: { happiness: +12, health: +3, money: -1500 },
        outcome: "You actually remembered the headliner. Novel concept.",
      },
    ],
  },
  {
    id: "eya_33",
    minAge: 25,
    maxAge: 35,
    title: "Your Lease Is Up — Stay or Go?",
    emoji: "📋",
    description:
      "Rent is going up 15%. Your neighborhood got 'trendy.' Your landlord got greedy.",
    choices: [
      {
        text: "Move somewhere cheaper, further out",
        effects: { happiness: -3, health: +3, money: 8000 },
        outcome: "Longer commute, bigger space, actual savings. Trade-offs.",
      },
      {
        text: "Pay the increase — this is home",
        effects: { happiness: +5, money: -8000 },
        outcome: "Comfort has a price. You paid it. Willingly, if not happily.",
      },
      {
        text: "Get roommates again",
        effects: { happiness: -8, money: 5000 },
        outcome: "You're 28 and sharing a bathroom again. Character building.",
      },
    ],
  },
  {
    id: "eya_34",
    minAge: 22,
    maxAge: 30,
    title: "Toxic Boss Situation",
    emoji: "😤",
    requires: (ctx) => ctx.career && ctx.career.tier >= 1,
    description:
      "Your manager takes credit for your work, micromanages your lunch breaks, and CC's their boss on every email.",
    choices: [
      {
        text: "Document everything and go to HR",
        effects: { happiness: +8, smarts: +8 },
        outcome: "HR actually did something. Your manager got 'reassigned.' Justice.",
      },
      {
        text: "Quit without another job lined up",
        effects: { happiness: +15, health: +10, money: -15000 },
        outcome: "Reckless? Maybe. But your cortisol levels thanked you immediately.",
      },
      {
        text: "Endure it and job search quietly",
        effects: { happiness: -8, smarts: +5 },
        outcome: "Three months of misery, then a better offer. Patience paid.",
      },
    ],
  },
  {
    id: "eya_35",
    minAge: 20,
    maxAge: 28,
    title: "Grad School Crossroads",
    emoji: "🎓",
    description:
      "You got into a top program. It's $80k in debt but could change your trajectory. Or you could keep working.",
    choices: [
      {
        text: "Enroll — invest in yourself",
        effects: { happiness: +8, smarts: +15, money: -50000 },
        outcome: "Two brutal years. Then doors opened that didn't exist before.",
      },
      {
        text: "Skip it — experience over credentials",
        effects: { happiness: +5, smarts: +5, money: 20000 },
        outcome: "You climbed without the degree. Took longer but no debt.",
      },
    ],
  },
  {
    id: "eya_36",
    minAge: 24,
    maxAge: 34,
    title: "The Group Chat Implodes",
    emoji: "💣",
    description:
      "Someone said something. Someone screenshot it. Now your friend group is splitting into factions like a reality show.",
    choices: [
      {
        text: "Stay neutral — Switzerland mode",
        effects: { happiness: -3, smarts: +5 },
        outcome: "Both sides resented you for not picking. But you kept everyone.",
      },
      {
        text: "Pick a side",
        effects: { happiness: +5, smarts: -3 },
        outcome: "You lost half your friends. The half you kept got closer though.",
      },
      {
        text: "Call everyone out and mediate",
        effects: { happiness: +10, smarts: +8 },
        outcome: "Uncomfortable group FaceTime. But it worked. You're the glue now.",
      },
    ],
  },
  {
    id: "eya_37",
    minAge: 25,
    maxAge: 35,
    title: "Therapy Finally",
    emoji: "🧠",
    description:
      "You've been 'fine' for years. You're not fine. Someone suggests therapy and for once you actually book it.",
    choices: [
      {
        text: "Commit to weekly sessions",
        effects: { happiness: +15, health: +10, smarts: +5, money: -6000 },
        outcome: "Six months in, you realized how much you'd been carrying. Life-changing.",
      },
      {
        text: "Go once, decide you're cured",
        effects: { happiness: +3, money: -200 },
        outcome: "One session doesn't undo 25 years. But you told yourself it did.",
      },
    ],
  },
  {
    id: "eya_38",
    minAge: 22,
    maxAge: 30,
    title: "The Couch-Surfing Phase",
    emoji: "🛋️",
    description:
      "Between leases, between jobs, between lives. You're sleeping on your friend's couch and it's been three weeks.",
    choices: [
      {
        text: "Hustle hard to get back on your feet",
        effects: { happiness: +10, smarts: +8, health: -3 },
        outcome: "Six weeks later you had keys to your own place. Earned, not given.",
      },
      {
        text: "Let it stretch — they said it's fine",
        effects: { happiness: -10, health: -5 },
        outcome: "It was not fine. The friendship barely survived.",
      },
    ],
  },
  {
    id: "eya_39",
    minAge: 23,
    maxAge: 32,
    title: "Running Your First Marathon",
    emoji: "🏃",
    description:
      "You signed up drunk. The race is in 4 months. You currently can't run a mile without wheezing.",
    choices: [
      {
        text: "Train properly — follow a real plan",
        effects: { health: +18, happiness: +15, looks: +5 },
        outcome: "You crossed the finish line crying. 4:32:17. Framed the medal.",
      },
      {
        text: "Wing it on race day",
        effects: { health: -5, happiness: +5 },
        outcome: "You hit the wall at mile 16. DNF. But you tried, which is more than most.",
      },
      {
        text: "Quietly un-register and tell no one",
        effects: { happiness: -8, money: -200 },
        outcome: "The registration fee haunted you. So did the 'what if.'",
      },
    ],
  },
  {
    id: "eya_40",
    minAge: 26,
    maxAge: 35,
    title: "Saying No to a Friend's MLM",
    emoji: "🙅",
    description:
      "Your college friend invites you to 'coffee' but it's actually a pitch for essential oils / crypto / leggings. The friendship hangs in the balance.",
    choices: [
      {
        text: "Say no firmly but kindly",
        effects: { happiness: +5, smarts: +5 },
        outcome: "They were weird about it for a month. Then they quit the MLM too.",
      },
      {
        text: "Buy one thing to keep the peace",
        effects: { happiness: -5, money: -200 },
        outcome: "You now own lavender oil you'll never use. They asked again next month.",
      },
    ],
  },

  // ─── ELDER (61–100) ─────────────────────────────────────────────────
  {
    id: "ee_01",
    minAge: 61,
    maxAge: 67,
    title: "The Retirement Party",
    emoji: "🎉",
    description:
      "Forty years of work and they got you a sheet cake and a gift card. Speech time.",
    choices: [
      {
        text: "Give a heartfelt speech that makes everyone cry",
        effects: { happiness: +15 },
        outcome: "Even your worst enemy at work hugged you. Decades distilled into five minutes.",
      },
      {
        text: "Keep it short — you've got places to be",
        effects: { happiness: +10, health: +3 },
        outcome: "You were in your garden by 3pm. Freedom tastes like fresh air.",
      },
      {
        text: "Ugly cry before you even start talking",
        effects: { happiness: +8 },
        outcome: "Everyone joined in. The cake was soggy with tears. Beautiful.",
      },
    ],
  },
  {
    id: "ee_02",
    minAge: 62,
    maxAge: 70,
    title: "First Pension Check",
    emoji: "💰",
    description:
      "Money for doing absolutely nothing. You stare at the deposit notification like it's a miracle.",
    choices: [
      {
        text: "Treat yourself — you earned every penny",
        effects: { happiness: +12, money: +2500 },
        outcome: "Fancy dinner, nice bottle of wine. This is what decades of work bought.",
      },
      {
        text: "Save it all — old habits die hard",
        effects: { happiness: +5, smarts: +3, money: +2500 },
        outcome: "Your savings account doesn't know you're retired. Neither do you.",
      },
    ],
  },
  {
    id: "ee_03",
    minAge: 63,
    maxAge: 75,
    title: "Grandkid Asks You to Play Video Games",
    emoji: "🎮",
    description:
      "Your grandchild hands you a controller. There are seventeen buttons. You know zero of them.",
    choices: [
      {
        text: "Try your absolute best",
        effects: { happiness: +12, smarts: +5 },
        outcome: "You died 47 times. They laughed until they wheezed. Best afternoon ever.",
      },
      {
        text: "Suggest a board game instead",
        effects: { happiness: +8, smarts: +3 },
        outcome: "You destroyed them at Scrabble. Generational revenge.",
      },
    ],
  },
  {
    id: "ee_04",
    minAge: 64,
    maxAge: 72,
    title: "The Hip Starts Talking",
    emoji: "🦴",
    description:
      "Every morning your hip makes a sound like a rusty gate. The stairs have become your nemesis.",
    choices: [
      {
        text: "Get the hip replacement",
        effects: { health: +12, happiness: +8, money: -15000 },
        outcome: "Six weeks of recovery, then you were dancing at your granddaughter's recital.",
      },
      {
        text: "Physical therapy and stubbornness",
        effects: { health: +5, happiness: +3 },
        outcome: "You managed. Slowly. The stairs still won most days.",
      },
      {
        text: "Ignore it — pain is just weakness leaving the body",
        effects: { health: -10, happiness: -5 },
        outcome: "Your body disagreed with that philosophy. Strongly.",
      },
    ],
  },
  {
    id: "ee_05",
    minAge: 63,
    maxAge: 73,
    title: "Senior Discount Discovery",
    emoji: "🏷️",
    description:
      "The cashier asks if you want the senior discount. Without you asking. You're not sure how to feel.",
    choices: [
      {
        text: "Accept it proudly — savings are savings",
        effects: { happiness: +8, money: +500 },
        outcome: "15% off everything on Tuesdays. You restructured your entire week around it.",
      },
      {
        text: "Refuse indignantly — you're not THAT old",
        effects: { happiness: -3, looks: +3 },
        outcome: "You paid full price out of spite. Your wallet judged you.",
      },
    ],
  },
  {
    id: "ee_06",
    minAge: 65,
    maxAge: 78,
    title: "The Garden Obsession",
    emoji: "🌻",
    description:
      "You used to have hobbies. Now you have tomatoes. Forty-seven tomato plants. Your neighbours are concerned.",
    choices: [
      {
        text: "Lean into it — enter competitions",
        effects: { happiness: +15, health: +8 },
        outcome: "Your heirloom beefsteaks won third place at the county fair. You framed the ribbon.",
      },
      {
        text: "Give produce to the whole neighbourhood",
        effects: { happiness: +12, health: +5 },
        outcome: "You became the most popular person on the street. Zucchini diplomacy works.",
      },
    ],
  },
  {
    id: "ee_07",
    minAge: 65,
    maxAge: 80,
    title: "Bingo Night Becomes Your Social Life",
    emoji: "🎱",
    description:
      "Wednesday night bingo at the community centre. You have a lucky dauber and a reputation.",
    choices: [
      {
        text: "Go every single week — own your seat",
        effects: { happiness: +10, smarts: +3 },
        outcome: "You won $200 once. You spent $800 getting there. The math doesn't matter.",
      },
      {
        text: "Start a rival game at your house",
        effects: { happiness: +15 },
        outcome: "Your living room bingo night became legendary. BYOB — bring your own biscuits.",
      },
    ],
  },
  {
    id: "ee_08",
    minAge: 66,
    maxAge: 75,
    title: "Bucket List Cruise",
    emoji: "🚢",
    description:
      "You've always wanted to see the Mediterranean from a boat. The brochure is calling.",
    choices: [
      {
        text: "Book the luxury cabin — life's too short",
        effects: { happiness: +15, health: +5, money: -12000 },
        outcome: "Sunset over Santorini. You cried into your complimentary champagne.",
      },
      {
        text: "Go budget — inside cabin, all-you-can-eat",
        effects: { happiness: +12, money: -4000 },
        outcome: "No window, no problem. You gained 8 pounds and zero regrets.",
      },
      {
        text: "Decide it's too extravagant",
        effects: { happiness: -8 },
        outcome: "The brochure sat on your counter for two years. Then you recycled it. Sadly.",
      },
    ],
  },
  {
    id: "ee_09",
    minAge: 64,
    maxAge: 74,
    title: "Technology Defeats You",
    emoji: "📱",
    description:
      "Your phone updated overnight. Everything is in a different place. You can't find your photos.",
    choices: [
      {
        text: "Call your grandkid for help",
        effects: { happiness: +8, smarts: +5 },
        outcome: "They fixed it in 30 seconds. You felt ancient. They felt needed.",
      },
      {
        text: "Figure it out yourself — how hard can it be",
        effects: { happiness: -5, smarts: +8 },
        outcome: "Four hours later you accidentally video-called your dentist. But you learned.",
      },
      {
        text: "Declare war on technology entirely",
        effects: { happiness: +3, smarts: -5 },
        outcome: "You went back to a flip phone. Your grandkids think you're a legend.",
      },
    ],
  },
  {
    id: "ee_10",
    minAge: 67,
    maxAge: 80,
    title: "Old Flame Sends a Letter",
    emoji: "💌",
    description:
      "A handwritten letter from someone you loved fifty years ago. Your heart does something it hasn't done in decades.",
    choices: [
      {
        text: "Write back — what's the harm",
        effects: { happiness: +15 },
        outcome: "You exchanged letters for a year. Pen pals at 70. Sweeter than you'd admit.",
      },
      {
        text: "Meet for coffee",
        effects: { happiness: +12, health: +3 },
        outcome: "They still had that laugh. Some things time can't touch.",
      },
      {
        text: "Leave the past where it belongs",
        effects: { happiness: -3, smarts: +5 },
        outcome: "You read it twice, smiled, and put it in a drawer. Closure enough.",
      },
    ],
  },
  {
    id: "ee_11",
    minAge: 68,
    maxAge: 82,
    title: "Giving Unsolicited Advice",
    emoji: "🧓",
    description:
      "Your adult child is making a decision. You have opinions. Many, many opinions.",
    choices: [
      {
        text: "Share your wisdom whether they want it or not",
        effects: { happiness: +5, smarts: +3 },
        outcome: "They rolled their eyes. Then quietly did exactly what you said.",
      },
      {
        text: "Bite your tongue and let them learn",
        effects: { happiness: -3, smarts: +5 },
        outcome: "Hardest thing you've ever done. They figured it out. Eventually.",
      },
    ],
  },
  {
    id: "ee_12",
    minAge: 70,
    maxAge: 85,
    title: "The Nursing Home Conversation",
    emoji: "🏥",
    description:
      "Your kids sit you down with 'that look.' They're worried about you living alone.",
    choices: [
      {
        text: "Agree to look at options together",
        effects: { happiness: +5, health: +8 },
        outcome: "You found a place with a garden and a chess club. Not bad at all.",
      },
      {
        text: "Refuse — you're staying in YOUR house",
        effects: { happiness: +10, health: -5 },
        outcome: "Stubborn as ever. They installed grab bars when you weren't looking.",
      },
      {
        text: "Suggest they move in with YOU instead",
        effects: { happiness: +12 },
        outcome: "Power move. They didn't see that coming. Negotiations began.",
      },
    ],
  },
  {
    id: "ee_13",
    minAge: 65,
    maxAge: 78,
    title: "Writing Checks to Grandkids",
    emoji: "✉️",
    description:
      "Birthday cards with cash. Christmas envelopes. You've become the family ATM and you love it.",
    choices: [
      {
        text: "Spoil them rotten — that's your job",
        effects: { happiness: +15, money: -5000 },
        outcome: "Their faces when they open the card. Worth more than the money inside.",
      },
      {
        text: "Set up education funds instead",
        effects: { happiness: +8, smarts: +5, money: -8000 },
        outcome: "Less exciting now, life-changing later. You're playing the long game.",
      },
    ],
  },
  {
    id: "ee_14",
    minAge: 70,
    maxAge: 88,
    title: "Health Scare — The Big One",
    emoji: "❤️‍🩹",
    description:
      "Chest pain at 3am. The ambulance ride. The fluorescent lights. Your family rushing in.",
    choices: [
      {
        text: "Fight like hell — you're not done yet",
        effects: { health: -10, happiness: +10, money: -25000 },
        outcome: "Surgery, recovery, rehab. You walked out of that hospital on your own two feet.",
      },
      {
        text: "Accept whatever comes with grace",
        effects: { happiness: +5, health: -5 },
        outcome: "Peace in the uncertainty. Your family held your hand through all of it.",
      },
    ],
  },
  {
    id: "ee_15",
    minAge: 66,
    maxAge: 76,
    title: "Learning to Paint at 68",
    emoji: "🎨",
    description:
      "You signed up for a community art class on a whim. You haven't held a brush since primary school.",
    choices: [
      {
        text: "Embrace being terrible and keep going",
        effects: { happiness: +15, smarts: +8 },
        outcome: "Your fridge is covered in your own art now. Your grandkids are genuinely impressed.",
      },
      {
        text: "Quit after one class — too embarrassing",
        effects: { happiness: -5 },
        outcome: "The instructor said you had potential. You'll never know if she was right.",
      },
    ],
  },
  {
    id: "ee_16",
    minAge: 68,
    maxAge: 82,
    title: "Viral Grandparent Moment",
    emoji: "📱",
    description:
      "Your grandkid filmed you doing something. Dancing, telling a story, reacting to music. It has 2 million views.",
    choices: [
      {
        text: "Lean into the fame — make more videos",
        effects: { happiness: +15, looks: +5 },
        outcome: "You have 50,000 followers. Brand deals for denture cream. Living the dream.",
      },
      {
        text: "Be bewildered but charmed",
        effects: { happiness: +10 },
        outcome: "You don't understand TikTok but you understand love. That's enough.",
      },
    ],
  },
  {
    id: "ee_17",
    minAge: 72,
    maxAge: 90,
    title: "Making Peace with an Estranged Child",
    emoji: "🕊️",
    description:
      "Years of silence. A rift that hardened into routine. But time is running out and you both know it.",
    choices: [
      {
        text: "Make the first call — swallow your pride",
        effects: { happiness: +15, health: +5 },
        outcome: "They picked up on the second ring. Like they'd been waiting.",
      },
      {
        text: "Write a letter saying everything",
        effects: { happiness: +12, smarts: +5 },
        outcome: "Seven pages. Every word true. They showed up at your door a week later.",
      },
      {
        text: "Wait for them to come to you",
        effects: { happiness: -10, health: -5 },
        outcome: "Pride is a cold companion in an empty house.",
      },
    ],
  },
  {
    id: "ee_18",
    minAge: 65,
    maxAge: 78,
    title: "Surprise 70th Birthday Party",
    emoji: "🎂",
    description:
      "You walk into what you think is dinner with your daughter. Fifty people scream. Your heart nearly stops — in a good way.",
    choices: [
      {
        text: "Soak in every second of it",
        effects: { happiness: +15, health: +3 },
        outcome: "Everyone you love in one room. You didn't know you needed this so badly.",
      },
      {
        text: "Pretend to be surprised even though you knew",
        effects: { happiness: +10, smarts: +3 },
        outcome: "Your daughter planned it for months. You let her have the moment.",
      },
    ],
  },
  {
    id: "ee_19",
    minAge: 70,
    maxAge: 85,
    title: "Legacy Planning",
    emoji: "📜",
    description:
      "The lawyer asks who gets what. It's not about money — it's about meaning.",
    choices: [
      {
        text: "Divide everything equally and fairly",
        effects: { happiness: +8, smarts: +5 },
        outcome: "Clean, clear, no drama. Your family will thank you for this.",
      },
      {
        text: "Give meaningful items to specific people",
        effects: { happiness: +12 },
        outcome: "Your watch to your grandson. Your ring to your daughter. Each piece a story.",
      },
      {
        text: "Donate most of it to charity",
        effects: { happiness: +10, smarts: +3 },
        outcome: "Your name on a scholarship. Kids you'll never meet, changed forever.",
      },
    ],
  },
  {
    id: "ee_20",
    minAge: 67,
    maxAge: 80,
    title: "The Memoir Nobody Asked For",
    emoji: "📖",
    description:
      "You've started writing your life story. Chapter one is 47 pages long. It only covers Tuesday.",
    choices: [
      {
        text: "Keep writing — every detail matters",
        effects: { happiness: +12, smarts: +8 },
        outcome: "400 pages later, your family has a treasure. Unedited, raw, perfect.",
      },
      {
        text: "Record audio stories instead",
        effects: { happiness: +10 },
        outcome: "Your voice, your laughter, preserved forever. Your great-grandkids will hear you.",
      },
    ],
  },
  {
    id: "ee_21",
    minAge: 75,
    maxAge: 92,
    title: "Forgetting Where You Put Things",
    emoji: "🔑",
    description:
      "The keys were in the fridge. The remote was in the bathroom. Your glasses were on your head.",
    choices: [
      {
        text: "Laugh it off — everyone does this",
        effects: { happiness: +5, smarts: -3 },
        outcome: "Your grandkid made you a 'key hook' in woodshop. You lost the hook.",
      },
      {
        text: "Set up systems — labels, hooks, routines",
        effects: { happiness: +3, smarts: +5 },
        outcome: "Everything has a place now. You only lose things twice a week instead of daily.",
      },
      {
        text: "Worry it's something more serious",
        effects: { happiness: -8, health: -3 },
        outcome: "The doctor said it's normal aging. The relief was enormous.",
      },
    ],
  },
  {
    id: "ee_22",
    minAge: 68,
    maxAge: 80,
    title: "Teaching Your Grandkid to Cook",
    emoji: "👨‍🍳",
    description:
      "Your secret recipe. The one nobody else has. It's time to pass it down.",
    choices: [
      {
        text: "Teach them step by step, no shortcuts",
        effects: { happiness: +15, smarts: +3 },
        outcome: "They burned the first batch. Nailed the second. The tradition lives on.",
      },
      {
        text: "Write it down but keep one ingredient secret",
        effects: { happiness: +10, smarts: +5 },
        outcome: "They'll figure out the secret ingredient eventually. Or they won't. Either way, you win.",
      },
    ],
  },
  {
    id: "ee_23",
    minAge: 70,
    maxAge: 85,
    title: "The Daily Walk Becomes Sacred",
    emoji: "🚶",
    description:
      "Same route, same time, same bench halfway. The neighbours set their clocks by you.",
    choices: [
      {
        text: "Keep walking rain or shine",
        effects: { health: +10, happiness: +8 },
        outcome: "Your doctor says you have the cardiovascular system of someone 15 years younger.",
      },
      {
        text: "Find a walking buddy",
        effects: { happiness: +12, health: +8 },
        outcome: "Margaret from three doors down. You solved the world's problems daily by 8am.",
      },
    ],
  },
  {
    id: "ee_24",
    minAge: 72,
    maxAge: 88,
    title: "Great-Grandchild Arrives",
    emoji: "👶",
    description:
      "Four generations alive at once. You hold something impossibly small that has your eyes.",
    choices: [
      {
        text: "Hold them and whisper your hopes for their life",
        effects: { happiness: +15, health: +5 },
        outcome: "They grabbed your finger. The whole room went silent. Time stopped.",
      },
      {
        text: "Immediately start a college fund",
        effects: { happiness: +10, money: -5000 },
        outcome: "Planning for a future you might not see. The most selfless kind of love.",
      },
    ],
  },
  {
    id: "ee_25",
    minAge: 66,
    maxAge: 76,
    title: "Joining a Book Club",
    emoji: "📚",
    description:
      "Your neighbour invites you. It's mostly wine and gossip with a book as an excuse. Perfect.",
    choices: [
      {
        text: "Actually read the books and have opinions",
        effects: { happiness: +10, smarts: +8 },
        outcome: "You became the group's intellectual backbone. Also their designated wine-opener.",
      },
      {
        text: "Show up for the socialising, skim the books",
        effects: { happiness: +12 },
        outcome: "Nobody actually finishes the books. The friendship is the point.",
      },
    ],
  },
  {
    id: "ee_26",
    minAge: 74,
    maxAge: 90,
    title: "Falling — The Fear Sets In",
    emoji: "⚠️",
    description:
      "You tripped on the rug. Nothing broken, but the ground felt further away than it used to.",
    choices: [
      {
        text: "Get a medical alert device — be smart about it",
        effects: { health: +8, happiness: +3, money: -500 },
        outcome: "Peace of mind for you and your kids. Independence preserved.",
      },
      {
        text: "Start balance exercises immediately",
        effects: { health: +10, happiness: +5 },
        outcome: "Tai chi at the community centre. You're the most graceful 76-year-old in town.",
      },
      {
        text: "Tell nobody — you're fine",
        effects: { health: -8, happiness: -5 },
        outcome: "The second fall was worse. Should've said something.",
      },
    ],
  },
  {
    id: "ee_27",
    minAge: 68,
    maxAge: 80,
    title: "Road Trip with Your Old Friends",
    emoji: "🚐",
    description:
      "Three of you, a rental car, and a route you drove fifty years ago. Bathroom stops every 45 minutes.",
    choices: [
      {
        text: "Recreate the original trip exactly",
        effects: { happiness: +15, health: +3 },
        outcome: "The diner is gone but the laughter is the same. Some things don't age.",
      },
      {
        text: "Upgrade it — nice hotels this time",
        effects: { happiness: +12, money: -3000 },
        outcome: "You earned comfort. King beds and room service. No more sleeping in the car.",
      },
    ],
  },
  {
    id: "ee_28",
    minAge: 75,
    maxAge: 95,
    title: "The Afternoon Nap Becomes Non-Negotiable",
    emoji: "😴",
    description:
      "2pm hits and your eyelids weigh forty pounds. The couch calls. Resistance is futile.",
    choices: [
      {
        text: "Embrace the nap — schedule it proudly",
        effects: { health: +8, happiness: +10 },
        outcome: "Twenty minutes of bliss. You wake up ready to dominate the crossword.",
      },
      {
        text: "Fight it with coffee and willpower",
        effects: { health: -5, happiness: -3 },
        outcome: "You won the battle but lost the war. Fell asleep at dinner instead.",
      },
    ],
  },
  {
    id: "ee_29",
    minAge: 70,
    maxAge: 85,
    title: "Volunteering at the School",
    emoji: "📖",
    description:
      "The local primary school needs reading volunteers. Tiny humans, big books, your patience.",
    choices: [
      {
        text: "Sign up and go every week",
        effects: { happiness: +15, health: +5 },
        outcome: "A six-year-old told you you're their favourite person. You floated home.",
      },
      {
        text: "Donate books instead",
        effects: { happiness: +5, money: -500 },
        outcome: "Helpful, but you missed the magic of a kid sounding out their first big word.",
      },
    ],
  },
  {
    id: "ee_30",
    minAge: 72,
    maxAge: 88,
    title: "The Doctor Adds Another Pill",
    emoji: "💊",
    description:
      "Your pill organiser is full. Monday through Sunday, morning and night. You rattle when you walk.",
    choices: [
      {
        text: "Follow the regimen religiously",
        effects: { health: +8, happiness: -3, money: -3000 },
        outcome: "Your numbers are stable. The pharmacy knows you by name. First-name basis.",
      },
      {
        text: "Ask about reducing medications",
        effects: { health: +5, happiness: +5, smarts: +3 },
        outcome: "Your doctor cut two pills. Turns out one was redundant. Advocate for yourself.",
      },
    ],
  },

  // ─── CHILDHOOD EXPANSION (0–12) ────────────────────────────────────
  {
    id: "ec_01",
    minAge: 0,
    maxAge: 3,
    title: "First Steps",
    emoji: "👣",
    description: "You're wobbling across the living room. Everyone is watching.",
    choices: [
      { text: "Go for it", effects: { happiness: +8, health: +3 }, outcome: "Three steps! The crowd goes wild." },
      { text: "Sit back down", effects: { happiness: -2 }, outcome: "The carpet is comfy anyway." },
    ],
  },
  {
    id: "ec_02",
    minAge: 1,
    maxAge: 3,
    title: "First Word",
    emoji: "🗣️",
    description: "You open your mouth and something like a word comes out. Your parents freeze.",
    choices: [
      { text: "Say 'mama'", effects: { happiness: +10 }, outcome: "Mom cried. Dad pretended he wasn't jealous." },
      { text: "Say 'no'", effects: { happiness: +5, smarts: +3 }, outcome: "Accurate. You'll use this one a lot." },
      { text: "Say something nobody understands", effects: { happiness: +3 }, outcome: "They clapped anyway. Supportive crowd." },
    ],
  },
  {
    id: "ec_03",
    minAge: 2,
    maxAge: 4,
    title: "Epic Tantrum",
    emoji: "😭",
    description: "You wanted the red cup. They gave you the blue cup. This is war.",
    choices: [
      { text: "Full meltdown in the store", effects: { happiness: +5, health: -2 }, outcome: "You got the red cup. Power move." },
      { text: "Accept the blue cup", effects: { happiness: -3, smarts: +2 }, outcome: "It tasted the same. But it wasn't the same." },
    ],
  },
  {
    id: "ec_04",
    minAge: 2,
    maxAge: 5,
    title: "Imaginary Friend",
    emoji: "👻",
    description: "You've been talking to someone only you can see. Your parents are mildly concerned.",
    choices: [
      { text: "Introduce them to everyone", effects: { happiness: +8, smarts: +3 }, outcome: "Mr. Bubbles says hi. Nobody else sees him. Their loss." },
      { text: "Keep them secret", effects: { happiness: +5, smarts: +5 }, outcome: "Some friendships are private. Even invisible ones." },
    ],
  },
  {
    id: "ec_05",
    minAge: 3,
    maxAge: 6,
    title: "Playground Showdown",
    emoji: "🛝",
    description: "Another kid wants the swing. You were here first. Justice must be served.",
    choices: [
      { text: "Share and take turns", effects: { happiness: +5, smarts: +3 }, outcome: "You made a friend. Diplomacy works." },
      { text: "Refuse to move", effects: { happiness: +3, health: +2 }, outcome: "You swung for 45 minutes straight. Champion." },
      { text: "Push them (gently)", effects: { happiness: -5, health: +2 }, outcome: "Timeout. Worth it? Debatable." },
    ],
  },
  {
    id: "ec_06",
    minAge: 4,
    maxAge: 7,
    title: "Pet Goldfish",
    emoji: "🐟",
    description: "You won a goldfish at the fair. It's in a bag. You are now responsible for a life.",
    choices: [
      { text: "Name it and love it forever", effects: { happiness: +8 }, outcome: "Goldie lived three glorious weeks. You held a funeral." },
      { text: "Forget to feed it", effects: { happiness: -5 }, outcome: "RIP unnamed fish. Lesson learned." },
    ],
  },
  {
    id: "ec_07",
    minAge: 4,
    maxAge: 7,
    title: "Sibling Rivalry",
    emoji: "👫",
    description: "Your sibling got a bigger piece of cake. The injustice is unbearable.",
    choices: [
      { text: "Demand equality", effects: { happiness: +3, smarts: +2 }, outcome: "Mom cut yours bigger. Justice served." },
      { text: "Steal a bite of theirs", effects: { happiness: +5, health: -2 }, outcome: "Worth the screaming match that followed." },
      { text: "Let it go", effects: { happiness: -2, smarts: +5 }, outcome: "Maturity at age 5. Impressive and suspicious." },
    ],
  },
  {
    id: "ec_08",
    minAge: 5,
    maxAge: 8,
    title: "Tooth Fairy Visit",
    emoji: "🧚",
    description: "Your tooth fell out at dinner. There's blood on your corn. But also: money incoming.",
    choices: [
      { text: "Put it under the pillow", effects: { happiness: +8, money: +5 }, outcome: "Five bucks! The tooth economy is booming." },
      { text: "Try to stay awake and catch the fairy", effects: { happiness: +3, smarts: +3 }, outcome: "You fell asleep at 9:02pm. The money appeared anyway." },
    ],
  },
  {
    id: "ec_09",
    minAge: 5,
    maxAge: 8,
    title: "Birthday Party",
    emoji: "🎂",
    description: "It's YOUR day. Cake, presents, and everyone has to be nice to you.",
    choices: [
      { text: "Invite the whole class", effects: { happiness: +12, money: -20 }, outcome: "Chaos. Beautiful, sugary chaos." },
      { text: "Just your best friends", effects: { happiness: +10 }, outcome: "Small but perfect. You got exactly what you wanted." },
      { text: "Cry when someone else blows out your candles", effects: { happiness: -8 }, outcome: "THEY STOLE YOUR WISH. Unforgivable." },
    ],
  },
  {
    id: "ec_10",
    minAge: 5,
    maxAge: 9,
    title: "Learning to Ride a Bike",
    emoji: "🚲",
    description: "Training wheels are off. Dad is holding the seat. Or is he?",
    choices: [
      { text: "Pedal like your life depends on it", effects: { happiness: +12, health: +5 }, outcome: "You're flying! Wind in your face! Freedom!" },
      { text: "Immediately crash into a bush", effects: { happiness: -3, health: -3 }, outcome: "Band-aids and tears. But you got back on." },
    ],
  },
  {
    id: "ec_11",
    minAge: 5,
    maxAge: 9,
    title: "Show and Tell",
    emoji: "🏆",
    description: "You brought something to show the class. All eyes on you.",
    choices: [
      { text: "Show your cool rock collection", effects: { happiness: +8, smarts: +3 }, outcome: "Three kids wanted to trade. You're a rock mogul now." },
      { text: "Bring your pet hamster", effects: { happiness: +10, health: +2 }, outcome: "It escaped. Chaos ensued. Legendary show and tell." },
      { text: "Freeze and say nothing", effects: { happiness: -5 }, outcome: "You held up a sock. Nobody asked questions." },
    ],
  },
  {
    id: "ec_12",
    minAge: 5,
    maxAge: 10,
    title: "Getting Lost at the Mall",
    emoji: "🏬",
    description: "One second mom was there. Now she's not. The mall is infinite and terrifying.",
    choices: [
      { text: "Find a store employee", effects: { happiness: +5, smarts: +5 }, outcome: "They called your mom on the intercom. Embarrassing but effective." },
      { text: "Wander and explore", effects: { happiness: +3, smarts: +2 }, outcome: "You found the toy aisle. Mom found you 20 minutes later." },
      { text: "Stand still and cry", effects: { happiness: -5, health: +2 }, outcome: "A nice lady bought you a cookie. Mom appeared in 3 minutes." },
    ],
  },
  {
    id: "ec_13",
    minAge: 5,
    maxAge: 10,
    title: "Halloween Costume",
    emoji: "🎃",
    description: "It's October. The costume decision will define your entire year.",
    choices: [
      { text: "Homemade robot costume", effects: { happiness: +10, smarts: +5 }, outcome: "Cardboard boxes and tin foil. You won the costume contest." },
      { text: "Store-bought superhero", effects: { happiness: +8, money: -25 }, outcome: "You looked exactly like the package. Mission accomplished." },
      { text: "Wear last year's costume", effects: { happiness: -3 }, outcome: "It didn't fit anymore. You were a very tight dinosaur." },
    ],
  },
  {
    id: "ec_14",
    minAge: 6,
    maxAge: 10,
    title: "Snow Day",
    emoji: "❄️",
    description: "School is cancelled. The world is white. Today has no rules.",
    choices: [
      { text: "Build the ultimate snowman", effects: { happiness: +12, health: +3 }, outcome: "Six feet tall with a carrot nose. The neighborhood was impressed." },
      { text: "Epic snowball fight", effects: { happiness: +10, health: +5 }, outcome: "You took one to the face. Gave two back. Victory." },
      { text: "Stay inside with hot chocolate", effects: { happiness: +8, health: +2 }, outcome: "Warm, cozy, and zero frostbite. Smart kid." },
    ],
  },
  {
    id: "ec_15",
    minAge: 6,
    maxAge: 10,
    title: "Making a Best Friend",
    emoji: "🤝",
    description: "You and this kid like the same stuff. This might be the one.",
    choices: [
      { text: "Ask them to play at recess", effects: { happiness: +12, health: +3 }, outcome: "Inseparable from that day forward. Friendship unlocked." },
      { text: "Give them half your snack", effects: { happiness: +10, health: -2 }, outcome: "The universal peace offering. They shared theirs back." },
    ],
  },
  {
    id: "ec_16",
    minAge: 6,
    maxAge: 10,
    title: "Breaking Mom's Vase",
    emoji: "💥",
    description: "The ball went left. The vase went everywhere. Mom hasn't seen it yet.",
    choices: [
      { text: "Confess immediately", effects: { happiness: +3, smarts: +5 }, outcome: "Grounded for a day. But your honesty was noted." },
      { text: "Blame the cat", effects: { happiness: +5, smarts: -3 }, outcome: "The cat doesn't even go in that room. Mom knew." },
      { text: "Try to glue it back together", effects: { happiness: -2, smarts: +3 }, outcome: "It looked like modern art. Mom was not fooled." },
    ],
  },
  {
    id: "ec_17",
    minAge: 6,
    maxAge: 11,
    title: "Sports Day",
    emoji: "🏅",
    description: "The whole school is outside. Races, relays, and your parents are in the crowd.",
    choices: [
      { text: "Sprint like the wind", effects: { happiness: +10, health: +5 }, outcome: "Second place! A ribbon! You're basically an Olympian." },
      { text: "Trip at the start line", effects: { happiness: -5, health: -2 }, outcome: "Everyone saw. You finished anyway. That took guts." },
      { text: "Volunteer for the egg-and-spoon race", effects: { happiness: +8, smarts: +2 }, outcome: "Slow and steady. The egg survived. You're a legend." },
    ],
  },
  {
    id: "ec_18",
    minAge: 7,
    maxAge: 11,
    title: "First Sleepover",
    emoji: "🌙",
    description: "You're sleeping at someone else's house. Their family is... different.",
    choices: [
      { text: "Stay up all night talking", effects: { happiness: +12, health: -3 }, outcome: "You learned secrets. Bonds were forged at 2am." },
      { text: "Call mom to pick you up at midnight", effects: { happiness: -5, health: +3 }, outcome: "No shame. Their house smelled weird anyway." },
      { text: "Pretend to be asleep while everyone talks", effects: { happiness: +3, smarts: +3 }, outcome: "You heard EVERYTHING. Knowledge is power." },
    ],
  },
  {
    id: "ec_19",
    minAge: 7,
    maxAge: 11,
    title: "Lemonade Stand",
    emoji: "🍋",
    description: "You set up shop on the sidewalk. Cups, a sign, and big dreams.",
    choices: [
      { text: "Charge 50 cents and hustle", effects: { happiness: +10, money: +12, smarts: +3 }, outcome: "Made $12 in two hours. Capitalism works." },
      { text: "Give it away free", effects: { happiness: +8 }, outcome: "Everyone loved you. Zero profit. Maximum vibes." },
      { text: "Charge $5 a cup", effects: { happiness: -3, money: +5, smarts: +2 }, outcome: "One neighbor paid out of pity. Pricing lesson learned." },
    ],
  },
  {
    id: "ec_20",
    minAge: 7,
    maxAge: 12,
    title: "Embarrassing Moment at School",
    emoji: "😳",
    description: "You called the teacher 'mom.' Out loud. The whole class heard.",
    choices: [
      { text: "Laugh it off", effects: { happiness: +5, smarts: +3 }, outcome: "Everyone laughed WITH you. Crisis averted." },
      { text: "Wish for invisibility", effects: { happiness: -8 }, outcome: "You thought about this at 3am for the next decade." },
    ],
  },
  {
    id: "ee_31",
    minAge: 80,
    maxAge: 95,
    title: "Learning to Use a Tablet at 82",
    emoji: "📲",
    description:
      "Your grandkid got you an iPad for Christmas. You've been poking at it like it might bite.",
    choices: [
      {
        text: "Take a seniors' tech class",
        effects: { happiness: +10, smarts: +8 },
        outcome: "You can FaceTime now. You call your grandkids daily. They mostly answer.",
      },
      {
        text: "Use it exclusively for solitaire",
        effects: { happiness: +8, smarts: +3 },
        outcome: "3,000 games played. You're statistically elite at digital solitaire.",
      },
    ],
  },
  {
    id: "ee_32",
    minAge: 76,
    maxAge: 92,
    title: "The Neighbourhood Kids Adopt You",
    emoji: "🏘️",
    description:
      "The kids on your street wave every day. They bring you drawings. One calls you Grandpa even though you're not.",
    choices: [
      {
        text: "Keep candy and stories ready for them",
        effects: { happiness: +15, health: +3 },
        outcome: "You became the street's unofficial grandparent. The best unpaid job you've ever had.",
      },
      {
        text: "Wave but keep your distance",
        effects: { happiness: +5 },
        outcome: "Friendly but boundaried. They still wave. It still matters.",
      },
    ],
  },
  {
    id: "ee_33",
    minAge: 78,
    maxAge: 95,
    title: "Outliving Your Friends",
    emoji: "🕊️",
    description:
      "Another funeral. Another empty chair at the coffee shop. The world gets quieter.",
    choices: [
      {
        text: "Honour them by living fully",
        effects: { happiness: +5, health: +5 },
        outcome: "You carry their stories now. You tell them to anyone who'll listen.",
      },
      {
        text: "Make new friends — it's never too late",
        effects: { happiness: +12 },
        outcome: "The new neighbour is 68. To you, that's practically a teenager. Fresh energy.",
      },
      {
        text: "Withdraw into solitude",
        effects: { happiness: -12, health: -8 },
        outcome: "Grief needs company. Alone, it grows teeth.",
      },
    ],
  },
  {
    id: "ee_34",
    minAge: 69,
    maxAge: 80,
    title: "Cruise Ship Romance",
    emoji: "💕",
    description:
      "You're widowed, on a cruise, and someone at the captain's dinner keeps catching your eye.",
    choices: [
      {
        text: "Ask them to dance",
        effects: { happiness: +15, health: +3 },
        outcome: "You danced until midnight. Exchanged numbers. Called each other every Sunday after.",
      },
      {
        text: "Smile and look away — those days are over",
        effects: { happiness: -5 },
        outcome: "They are not over. You just told yourself they were.",
      },
    ],
  },
  {
    id: "ee_35",
    minAge: 75,
    maxAge: 90,
    title: "Giving Away Your Possessions",
    emoji: "🎁",
    description:
      "You start handing things to people while you're still here. Your daughter gets the china. Your son gets the tools.",
    choices: [
      {
        text: "Give with warm hands — see their joy now",
        effects: { happiness: +15, smarts: +5 },
        outcome: "Watching them receive it meant more than any will ever could.",
      },
      {
        text: "Keep everything — you're not dead yet",
        effects: { happiness: +5 },
        outcome: "Fair point. The china still looks nice in YOUR cabinet.",
      },
    ],
  },
  {
    id: "ee_36",
    minAge: 80,
    maxAge: 100,
    title: "The Century Approaches",
    emoji: "💯",
    description:
      "A reporter calls. They want to interview you about your life. 'What's your secret?' they ask.",
    choices: [
      {
        text: '"Whiskey and minding my own business"',
        effects: { happiness: +12, looks: +5 },
        outcome: "The quote went viral. You're a meme. At 90. Incredible.",
      },
      {
        text: '"Love. Just love."',
        effects: { happiness: +15 },
        outcome: "Simple and true. They printed it in the Sunday paper.",
      },
      {
        text: '"Spite. Pure spite."',
        effects: { happiness: +10, health: +3 },
        outcome: "Your family howled. The reporter wasn't sure if you were joking. You weren't.",
      },
    ],
  },
  {
    id: "ee_37",
    minAge: 70,
    maxAge: 85,
    title: "Downsizing Your Life",
    emoji: "📦",
    description:
      "Fifty years of stuff. Every drawer holds a memory. But the house is too big now.",
    choices: [
      {
        text: "Keep only what sparks joy — Marie Kondo style",
        effects: { happiness: +10, smarts: +5 },
        outcome: "Three boxes. That's all you really needed. The rest was just weight.",
      },
      {
        text: "Give everything a story before letting it go",
        effects: { happiness: +12 },
        outcome: "Each item went to someone who'd love it. Lighter with every box.",
      },
      {
        text: "Refuse to part with anything",
        effects: { happiness: -5, health: -3 },
        outcome: "The clutter stayed. So did the feeling of being stuck.",
      },
    ],
  },
  {
    id: "ee_38",
    minAge: 73,
    maxAge: 88,
    title: "Writing Letters to Your Grandkids",
    emoji: "✍️",
    description:
      "Not texts. Not emails. Real letters, in your handwriting, with stamps and everything.",
    choices: [
      {
        text: "Write one to each grandchild every month",
        effects: { happiness: +12, smarts: +5 },
        outcome: "They keep them in shoeboxes. One day those letters will be priceless.",
      },
      {
        text: "Write letters they'll open after you're gone",
        effects: { happiness: +10, smarts: +8 },
        outcome: "For their weddings, their first kids, their hard days. You'll be there in ink.",
      },
    ],
  },
  {
    id: "ee_39",
    minAge: 78,
    maxAge: 95,
    title: "The Last Dance",
    emoji: "💃",
    description:
      "A wedding. Your song comes on. Your knees say no. Your heart says absolutely yes.",
    choices: [
      {
        text: "Get up and dance like nobody's watching",
        effects: { happiness: +15, health: -3 },
        outcome: "The whole room cheered. Your grandkids filmed it. You were magnificent.",
      },
      {
        text: "Sway gently in your chair, eyes closed",
        effects: { happiness: +10, health: +3 },
        outcome: "The music moved through you. You were 25 again, just for a moment.",
      },
    ],
  },
  {
    id: "ee_40",
    minAge: 80,
    maxAge: 100,
    title: "Looking at Old Photos",
    emoji: "📷",
    description:
      "A box of photographs. You at 20, 40, 60. The people beside you, some gone now. A whole life in faded colour.",
    choices: [
      {
        text: "Share the stories behind each one",
        effects: { happiness: +15, smarts: +5 },
        outcome: "Your family gathered around. Hours passed. Every photo became a gift.",
      },
      {
        text: "Sit with them quietly, just you and the memories",
        effects: { happiness: +10, health: +3 },
        outcome: "Gratitude. That's what filled the room. Just quiet, earned gratitude.",
      },
    ],
  },

  // ─── TEEN EXPANSION (13–19) ─────────────────────────────────────────
  {
    id: "et_01",
    minAge: 13,
    maxAge: 15,
    title: "Butterflies in Bio Class",
    emoji: "🦋",
    description:
      "Your lab partner brushed your hand reaching for the microscope. Your brain has left the building.",
    choices: [
      {
        text: "Write their name in your notebook 47 times",
        effects: { happiness: +10, smarts: -3 },
        outcome: "Your friend found the notebook. You changed schools mentally.",
      },
      {
        text: "Ask them to study together",
        effects: { happiness: +15, looks: +5 },
        outcome: "They said yes. You learned zero biology but gained a whole crush.",
      },
    ],
  },
  {
    id: "et_02",
    minAge: 15,
    maxAge: 18,
    title: "Prom Proposal Pressure",
    emoji: "🌹",
    description:
      "Everyone's doing elaborate promposals. You have $12 and a Sharpie.",
    choices: [
      {
        text: "Go big — poster, balloons, the works",
        effects: { happiness: +15, money: -200 },
        outcome: "They said yes in front of the whole cafeteria. Peak high school.",
      },
      {
        text: "Just ask them normally like a human",
        effects: { happiness: +10, smarts: +5 },
        outcome: "They appreciated the honesty. No spectacle needed.",
      },
      {
        text: "Skip prom entirely",
        effects: { happiness: -5, money: +500 },
        outcome: "You watched Netflix in your pajamas. Honestly? Not bad.",
      },
    ],
  },
  {
    id: "et_03",
    minAge: 16,
    maxAge: 17,
    title: "Driver's License Test",
    emoji: "🚗",
    description:
      "Parallel parking. The cones are mocking you. The instructor has no emotion.",
    choices: [
      {
        text: "Nail it first try",
        effects: { happiness: +20, smarts: +5 },
        outcome: "You held that plastic card like it was the Holy Grail.",
      },
      {
        text: "Fail and have to retake it",
        effects: { happiness: -10, smarts: +3 },
        outcome: "Hit the cone. Your mom's face said everything. Round two next month.",
      },
    ],
  },
  {
    id: "et_04",
    minAge: 15,
    maxAge: 18,
    title: "First Part-Time Job",
    emoji: "🍔",
    description:
      "The fast food uniform is humbling. The manager is 19 and drunk with power.",
    choices: [
      {
        text: "Grind it out for the paycheck",
        effects: { happiness: -5, smarts: +8, money: +800 },
        outcome: "You learned customer service and how to fake a smile. Life skills.",
      },
      {
        text: "Quit after two weeks",
        effects: { happiness: +5, smarts: -3 },
        outcome: "Freedom tastes better than minimum wage. But your wallet disagrees.",
      },
      {
        text: "Become employee of the month somehow",
        effects: { happiness: +10, smarts: +5, money: +1200 },
        outcome: "Your photo on the wall. Your friends roasted you for months.",
      },
    ],
  },
  {
    id: "et_05",
    minAge: 16,
    maxAge: 18,
    title: "College Application Meltdown",
    emoji: "📝",
    description:
      "The essay prompt: 'Describe a challenge that shaped you.' You're 17. Your biggest challenge was the WiFi going out.",
    choices: [
      {
        text: "Write something genuine and vulnerable",
        effects: { happiness: +10, smarts: +10 },
        outcome: "The admissions officer cried. Probably. You got in.",
      },
      {
        text: "BS your way through it at midnight",
        effects: { happiness: -5, smarts: +3 },
        outcome: "It was mid. You got waitlisted. Pain.",
      },
      {
        text: "Pay your older sibling to 'edit' it",
        effects: { smarts: -5, happiness: +3 },
        outcome: "It sounded like a 30-year-old wrote it. Because one did.",
      },
    ],
  },
  {
    id: "et_06",
    minAge: 14,
    maxAge: 17,
    title: "House Party Gone Wrong",
    emoji: "🏠",
    description:
      "Someone's parents are out of town. 20 people turned into 200. The neighbors are calling.",
    choices: [
      {
        text: "Leave before it gets worse",
        effects: { happiness: +5, smarts: +8 },
        outcome: "Smart. Three people got grounded. You were not one of them.",
      },
      {
        text: "Stay and try to manage the chaos",
        effects: { happiness: +10, health: -5 },
        outcome: "You became the unofficial bouncer. Exhausting but legendary.",
      },
      {
        text: "It's YOUR house and your parents are coming home",
        effects: { happiness: -15, health: -5 },
        outcome: "The cleanup took 6 hours. Your parents still found the stain.",
      },
    ],
  },
  {
    id: "et_07",
    minAge: 13,
    maxAge: 17,
    title: "Going Viral on TikTok",
    emoji: "📱",
    description:
      "You posted a dumb video at 1am. You wake up to 2 million views and 400 DMs.",
    choices: [
      {
        text: "Ride the wave — post more content",
        effects: { happiness: +15, looks: +10 },
        outcome: "10K followers in a week. Your ego grew three sizes.",
      },
      {
        text: "Delete it — the comments are unhinged",
        effects: { happiness: -5, health: +5 },
        outcome: "The internet is terrifying. You chose peace.",
      },
    ],
  },
  {
    id: "et_08",
    minAge: 14,
    maxAge: 18,
    title: "Varsity Tryouts",
    emoji: "🏀",
    description:
      "Coach is watching. Your legs are shaking. The kid next to you is 6'2\" and looks 25.",
    choices: [
      {
        text: "Give 110% and make the team",
        effects: { happiness: +15, health: +10 },
        outcome: "Your name on the roster. You screamed in the parking lot.",
      },
      {
        text: "Get cut but handle it with grace",
        effects: { happiness: -8, smarts: +5 },
        outcome: "Hurt like hell. You hit the gym all summer for next year.",
      },
      {
        text: "Choke under pressure",
        effects: { happiness: -10, health: -3 },
        outcome: "Tripped over your own feet. The memory haunts you at 3am.",
      },
    ],
  },
  {
    id: "et_09",
    minAge: 14,
    maxAge: 18,
    title: "Battle of the Bands",
    emoji: "🎸",
    description:
      "Your garage band has one original song and three covers. The school talent show awaits.",
    choices: [
      {
        text: "Play the original — go for glory",
        effects: { happiness: +18, looks: +8 },
        outcome: "The crowd went insane. You peaked at 16 and that's okay.",
      },
      {
        text: "Stick to covers — play it safe",
        effects: { happiness: +8, smarts: +3 },
        outcome: "Solid set. Nobody threw anything. That's a win.",
      },
    ],
  },
  {
    id: "et_10",
    minAge: 14,
    maxAge: 17,
    title: "Sneaking Out at Midnight",
    emoji: "🌙",
    description:
      "Your friends are outside in a car with the headlights off. Your parents are asleep. Probably.",
    choices: [
      {
        text: "Climb out the window",
        effects: { happiness: +15, health: -3 },
        outcome: "Best night of your teenage life. The adrenaline was unmatched.",
      },
      {
        text: "Text back 'can't, parents are up'",
        effects: { happiness: -8, health: +5 },
        outcome: "FOMO hit different when the group chat blew up with photos.",
      },
      {
        text: "Get caught halfway out the window",
        effects: { happiness: -12, smarts: -3 },
        outcome: "Dad was standing right there. Grounded for a month.",
      },
    ],
  },
  {
    id: "et_11",
    minAge: 14,
    maxAge: 17,
    title: "First Heartbreak",
    emoji: "💔",
    description:
      "They texted 'we need to talk' and your stomach dropped through the floor.",
    choices: [
      {
        text: "Cry it out with your best friend",
        effects: { happiness: -5, health: +5 },
        outcome: "Ice cream, sad music, ugly crying. The holy trinity of healing.",
      },
      {
        text: "Post a cryptic story and go silent",
        effects: { happiness: -10, looks: +3 },
        outcome: "Everyone knew. The mysterious act fooled nobody.",
      },
      {
        text: "Immediately try to win them back",
        effects: { happiness: -15, smarts: -5 },
        outcome: "The double texts. The playlist. The desperation. Cringe archive unlocked.",
      },
    ],
  },
  {
    id: "et_12",
    minAge: 14,
    maxAge: 17,
    title: "Peer Pressure at the Party",
    emoji: "🍺",
    description:
      "Everyone's doing it. They're all looking at you. 'Come on, don't be boring.'",
    choices: [
      {
        text: "Hold your ground — 'nah I'm good'",
        effects: { happiness: +5, health: +10, smarts: +5 },
        outcome: "Respect from the people who matter. The rest forgot by Monday.",
      },
      {
        text: "Give in to fit in",
        effects: { happiness: +3, health: -10 },
        outcome: "You fit in for one night. The hangover lasted two days.",
      },
    ],
  },
  {
    id: "et_13",
    minAge: 16,
    maxAge: 17,
    title: "SAT Prep Nightmare",
    emoji: "📚",
    description:
      "The test is in two weeks. You've done zero prep. Your parents think you've been studying for months.",
    choices: [
      {
        text: "Cram like your life depends on it",
        effects: { smarts: +12, health: -8 },
        outcome: "1380. Not bad for two weeks of panic. Your parents never knew.",
      },
      {
        text: "Accept your fate and wing it",
        effects: { smarts: -5, happiness: +3 },
        outcome: "1150. Your mom's silence was louder than any lecture.",
      },
      {
        text: "Actually study properly this time",
        effects: { smarts: +15, health: -5, happiness: -3 },
        outcome: "1450. The discipline paid off. You surprised even yourself.",
      },
    ],
  },
  {
    id: "et_14",
    minAge: 17,
    maxAge: 18,
    title: "Graduation Day",
    emoji: "🎓",
    description:
      "Cap, gown, sweaty gym full of families. Four years compressed into one walk across a stage.",
    choices: [
      {
        text: "Soak in every second",
        effects: { happiness: +20, health: +5 },
        outcome: "You hugged people you'd never hug again. It hit different.",
      },
      {
        text: "Rush through it — ready for what's next",
        effects: { happiness: +5, smarts: +5 },
        outcome: "Eyes forward. The future was calling louder than nostalgia.",
      },
    ],
  },
  {
    id: "et_15",
    minAge: 15,
    maxAge: 18,
    title: "Summer Job From Hell",
    emoji: "☀️",
    description:
      "Lifeguard? Retail? Lawn care in 95°F heat? Whatever it is, it's building character against your will.",
    choices: [
      {
        text: "Survive it and stack cash",
        effects: { happiness: -3, health: -5, smarts: +5, money: +1500 },
        outcome: "$1,500 by August. You earned every cent in sweat.",
      },
      {
        text: "Quit mid-July for the beach",
        effects: { happiness: +10, health: +5 },
        outcome: "Best summer ever. September hit different with an empty wallet.",
      },
    ],
  },
  {
    id: "ec_21",
    minAge: 7,
    maxAge: 12,
    title: "Summer Camp",
    emoji: "🏕️",
    description: "Two weeks in the woods. No parents. Bugs everywhere. This is either amazing or terrible.",
    choices: [
      { text: "Make friends and embrace it", effects: { happiness: +12, health: +5 }, outcome: "Best two weeks of your life. You cried on the bus home." },
      { text: "Write 'please pick me up' letters daily", effects: { happiness: -5, smarts: +3 }, outcome: "Mom kept every letter. You survived anyway." },
      { text: "Become the camp prankster", effects: { happiness: +10, smarts: +2 }, outcome: "Shaving cream in shoes. Legend status achieved." },
    ],
  },
  {
    id: "ec_22",
    minAge: 6,
    maxAge: 10,
    title: "Caught Eating Candy Before Dinner",
    emoji: "🍬",
    description: "You thought you were sneaky. You were not. Chocolate is all over your face.",
    choices: [
      { text: "Deny everything", effects: { happiness: +3, smarts: -2 }, outcome: "The evidence was literally on your chin. Nice try." },
      { text: "Offer to share", effects: { happiness: +5, smarts: +3 }, outcome: "Bribery works. Mom took two pieces and said nothing." },
    ],
  },
  {
    id: "ec_23",
    minAge: 8,
    maxAge: 12,
    title: "Science Fair Project",
    emoji: "🔬",
    description: "The volcano is due tomorrow. You haven't started. The baking soda is somewhere.",
    choices: [
      { text: "Stay up late and build it", effects: { happiness: +8, smarts: +8 }, outcome: "It erupted perfectly. Third place ribbon. Worth the lost sleep." },
      { text: "Ask dad to 'help' (do it for you)", effects: { happiness: +5, smarts: -3 }, outcome: "Suspiciously professional for a 9-year-old. Teacher noticed." },
      { text: "Wing it with whatever's in the kitchen", effects: { happiness: +3, smarts: +5 }, outcome: "Vinegar and food coloring. Messy but memorable." },
    ],
  },
  {
    id: "ec_24",
    minAge: 6,
    maxAge: 11,
    title: "New Kid at School",
    emoji: "🆕",
    description: "Someone new just joined your class. They're standing alone at recess.",
    choices: [
      { text: "Go say hi", effects: { happiness: +10, smarts: +3 }, outcome: "They became your best friend for the next three years." },
      { text: "Watch from a distance", effects: { happiness: -3 }, outcome: "Someone else said hi first. You missed your chance." },
    ],
  },
  {
    id: "ec_25",
    minAge: 3,
    maxAge: 6,
    title: "Afraid of the Dark",
    emoji: "🌑",
    description: "Bedtime. The lights go off. Something is definitely under the bed.",
    choices: [
      { text: "Pull the covers over your head", effects: { happiness: +3, health: +2 }, outcome: "If you can't see it, it can't see you. Science." },
      { text: "Scream for mom and dad", effects: { happiness: +5 }, outcome: "They checked. Nothing there. You knew that. Mostly." },
      { text: "Grab a flashlight and investigate", effects: { happiness: +8, smarts: +5 }, outcome: "It was a sock. You're a hero." },
    ],
  },
  {
    id: "ec_26",
    minAge: 8,
    maxAge: 12,
    title: "Caught Passing Notes in Class",
    emoji: "📝",
    description: "The teacher intercepts your note. Please don't read it out loud. Please.",
    choices: [
      { text: "Accept your fate", effects: { happiness: -5, smarts: +2 }, outcome: "They read it. It said 'this class is boring.' Fair point." },
      { text: "Eat the note", effects: { happiness: +5, health: -2 }, outcome: "Desperate times. The class was impressed. Teacher was not." },
    ],
  },
  {
    id: "ec_27",
    minAge: 5,
    maxAge: 9,
    title: "First Time Swimming",
    emoji: "🏊",
    description: "The pool is huge. The deep end is terrifying. Your floaties are embarrassing.",
    choices: [
      { text: "Jump in with floaties", effects: { happiness: +8, health: +5 }, outcome: "Splashing around like a maniac. Pure joy." },
      { text: "Refuse to leave the shallow end", effects: { happiness: +3, health: +2 }, outcome: "Ankle-deep confidence. Baby steps." },
      { text: "Cannonball off the diving board", effects: { happiness: +12, health: +3 }, outcome: "MASSIVE splash. The lifeguard was not amused. Everyone else was." },
    ],
  },
  {
    id: "ec_28",
    minAge: 7,
    maxAge: 12,
    title: "Detention",
    emoji: "📎",
    description: "You're in trouble. Sitting in a room after school. The clock has never moved slower.",
    choices: [
      { text: "Sit quietly and reflect", effects: { happiness: -3, smarts: +5 }, outcome: "You learned patience. And that the clock is definitely broken." },
      { text: "Make friends with the other detention kids", effects: { happiness: +8 }, outcome: "The Breakfast Club but smaller. Bonds formed in boredom." },
    ],
  },
  {
    id: "ec_29",
    minAge: 4,
    maxAge: 8,
    title: "Blanket Fort",
    emoji: "🏰",
    description: "Every pillow and blanket in the house. This is architecture.",
    choices: [
      { text: "Build the ultimate fortress", effects: { happiness: +12, smarts: +3 }, outcome: "It had rooms. And a password. Engineering masterpiece." },
      { text: "Invite friends inside", effects: { happiness: +10 }, outcome: "Three kids in a blanket cave. Peak childhood." },
      { text: "Fall asleep inside it", effects: { happiness: +8, health: +3 }, outcome: "Mom found you at 10pm. Carried you to bed. Perfect." },
    ],
  },
  {
    id: "ec_30",
    minAge: 8,
    maxAge: 12,
    title: "Crush Note",
    emoji: "💌",
    description: "Someone passed you a note that says 'Do you like me? Circle yes or no.'",
    choices: [
      { text: "Circle yes", effects: { happiness: +10 }, outcome: "You held hands at recess once. Basically married." },
      { text: "Circle no", effects: { happiness: -3, smarts: +2 }, outcome: "Awkward eye contact for the rest of the year." },
      { text: "Draw a third option: 'maybe'", effects: { happiness: +5, smarts: +5 }, outcome: "Power move. They were confused. You were mysterious." },
    ],
  },
  {
    id: "ec_31",
    minAge: 6,
    maxAge: 10,
    title: "Loose Tooth Drama",
    emoji: "🦷",
    description: "It's hanging by a thread. Everyone wants to pull it. You're terrified.",
    choices: [
      { text: "Yank it out yourself", effects: { happiness: +8, health: +2, money: +3 }, outcome: "One tug. Done. You felt invincible." },
      { text: "Let dad tie it to a doorknob", effects: { happiness: +5, health: -2, money: +3 }, outcome: "Dramatic but effective. Great story for school." },
      { text: "Wait for it to fall out naturally", effects: { happiness: +3, money: +3 }, outcome: "It fell out in your sandwich. Surprise!" },
    ],
  },
  {
    id: "ec_32",
    minAge: 5,
    maxAge: 9,
    title: "Mud Puddle Temptation",
    emoji: "💧",
    description: "It rained. There's a massive puddle. You're wearing clean clothes.",
    choices: [
      { text: "JUMP IN", effects: { happiness: +12, health: +2 }, outcome: "Soaked head to toe. Worth every second of mom's face." },
      { text: "Walk around it carefully", effects: { happiness: -2, smarts: +3 }, outcome: "Responsible. Boring. Your shoes stayed dry though." },
    ],
  },
  {
    id: "ec_33",
    minAge: 8,
    maxAge: 12,
    title: "Picked Last for Teams",
    emoji: "😔",
    description: "Two captains picking. Names called one by one. Yours isn't coming up.",
    choices: [
      { text: "Play your heart out anyway", effects: { happiness: +8, health: +5 }, outcome: "You scored the winning point. Revenge is sweet." },
      { text: "Pretend you don't care", effects: { happiness: -5, smarts: +3 }, outcome: "You cared. But you got through it." },
    ],
  },
  {
    id: "ec_34",
    minAge: 4,
    maxAge: 8,
    title: "Grocery Store Meltdown",
    emoji: "🛒",
    description: "You want the cereal with the toy inside. Mom said no. The floor looks inviting.",
    choices: [
      { text: "Lie on the floor dramatically", effects: { happiness: +3, health: -2 }, outcome: "Oscar-worthy performance. Mom was unmoved. Other parents judged." },
      { text: "Negotiate like a tiny lawyer", effects: { happiness: +5, smarts: +5 }, outcome: "'If I'm good all week can I have it?' Deal struck." },
      { text: "Accept defeat gracefully", effects: { happiness: -3, smarts: +3 }, outcome: "You got the boring cereal. Character was built." },
    ],
  },
  {
    id: "ec_35",
    minAge: 7,
    maxAge: 12,
    title: "Library Card",
    emoji: "📚",
    description: "You got your own library card. Unlimited books. This is power.",
    choices: [
      { text: "Check out the maximum allowed", effects: { happiness: +10, smarts: +8 }, outcome: "Twelve books. Read them all in a week. Returned for more." },
      { text: "Only get books with pictures", effects: { happiness: +8, smarts: +3 }, outcome: "Comics count as reading. Don't let anyone tell you otherwise." },
    ],
  },
  {
    id: "ec_36",
    minAge: 6,
    maxAge: 11,
    title: "Treehouse Dreams",
    emoji: "🌳",
    description: "There's a perfect tree in the backyard. You have a hammer and zero skills.",
    choices: [
      { text: "Build it with dad", effects: { happiness: +12, health: +3, smarts: +3 }, outcome: "It leaned slightly left. It was perfect." },
      { text: "Nail two boards up and call it done", effects: { happiness: +5, smarts: +2 }, outcome: "It was more of a tree-shelf. Still counts." },
      { text: "Just climb the tree instead", effects: { happiness: +8, health: +5 }, outcome: "Who needs walls? The view was free." },
    ],
  },
  {
    id: "ec_37",
    minAge: 5,
    maxAge: 9,
    title: "Caught a Bug",
    emoji: "🐛",
    description: "There's a caterpillar on the sidewalk. It's yours now. You've decided.",
    choices: [
      { text: "Keep it in a jar", effects: { happiness: +8, smarts: +5 }, outcome: "It turned into a butterfly. You witnessed a miracle." },
      { text: "Show it to everyone at school", effects: { happiness: +10 }, outcome: "You were the coolest kid for exactly one lunch period." },
      { text: "Let it go", effects: { happiness: +3, smarts: +3 }, outcome: "Freedom. You watched it crawl away. Bittersweet." },
    ],
  },
  {
    id: "ec_38",
    minAge: 8,
    maxAge: 12,
    title: "Video Game Marathon",
    emoji: "🎮",
    description: "Saturday morning. No plans. The controller is warm. The screen is calling.",
    choices: [
      { text: "Play until your eyes blur", effects: { happiness: +10, health: -3 }, outcome: "Eight hours vanished. You beat the final boss. Worth it." },
      { text: "Invite a friend for co-op", effects: { happiness: +12, health: -2 }, outcome: "Split-screen chaos. Friendships tested and strengthened." },
      { text: "Mom says go outside", effects: { happiness: -3, health: +5 }, outcome: "You went. It was fine. The game waited." },
    ],
  },
  {
    id: "ec_39",
    minAge: 6,
    maxAge: 10,
    title: "School Picture Day",
    emoji: "📸",
    description: "Your hair is weird. Your shirt has a stain. The photographer says 'smile!'",
    choices: [
      { text: "Give your best smile", effects: { happiness: +5, looks: +3 }, outcome: "Actually came out great. Mom ordered the big package." },
      { text: "Make a silly face", effects: { happiness: +8 }, outcome: "Immortalized forever in the yearbook. No regrets." },
      { text: "Blink at the exact wrong moment", effects: { happiness: -3 }, outcome: "You looked possessed. It hung on grandma's fridge for years." },
    ],
  },
  {
    id: "ec_40",
    minAge: 7,
    maxAge: 12,
    title: "Bike Jump Gone Wrong",
    emoji: "🚴",
    description: "You built a ramp out of plywood. Your friends are watching. This is your moment.",
    choices: [
      { text: "Full speed ahead", effects: { happiness: +12, health: -5 }, outcome: "Three feet of air! Then three feet of crash. Legendary." },
      { text: "Chicken out at the last second", effects: { happiness: -5 }, outcome: "Your friends never let you forget it." },
      { text: "Walk the bike over it first to test", effects: { happiness: +3, smarts: +5 }, outcome: "Smart. The ramp collapsed. You would've died." },
    ],
  },
  {
    id: "et_16",
    minAge: 16,
    maxAge: 19,
    title: "Road Trip With No Plan",
    emoji: "🛣️",
    description:
      "Someone's older sibling has a car. You have a tank of gas and zero adult supervision.",
    choices: [
      {
        text: "Drive until the gas runs out",
        effects: { happiness: +18, health: +3 },
        outcome: "Got lost three times. Found the best diner in the state. Core memory.",
      },
      {
        text: "Plan every stop like a control freak",
        effects: { happiness: +8, smarts: +5 },
        outcome: "Efficient. Fun. But your friends called you 'mom' the whole trip.",
      },
      {
        text: "Car breaks down in the middle of nowhere",
        effects: { happiness: +5, smarts: +8 },
        outcome: "AAA, a stranger's couch, and a story you'll tell forever.",
      },
    ],
  },
  {
    id: "et_17",
    minAge: 13,
    maxAge: 16,
    title: "Embarrassing Viral Moment",
    emoji: "😳",
    description:
      "Someone filmed your most embarrassing moment and it's spreading through every group chat in school.",
    choices: [
      {
        text: "Own it and laugh at yourself",
        effects: { happiness: +10, looks: +8 },
        outcome: "You became the legend who didn't care. Respect multiplied.",
      },
      {
        text: "Beg them to delete it",
        effects: { happiness: -10, smarts: -3 },
        outcome: "The Streisand effect is real. It spread faster.",
      },
    ],
  },
  {
    id: "et_18",
    minAge: 14,
    maxAge: 17,
    title: "Detention for Something Stupid",
    emoji: "🪑",
    description:
      "You got caught doing something dumb. Now you're sitting in silence for two hours with the school's worst.",
    choices: [
      {
        text: "Serve it quietly and move on",
        effects: { happiness: -3, smarts: +3 },
        outcome: "Boring. But you met someone cool in there. Silver lining.",
      },
      {
        text: "Make it a whole personality",
        effects: { happiness: +5, looks: +5, smarts: -5 },
        outcome: "You leaned into the rebel thing. Teachers loved that. (They didn't.)",
      },
    ],
  },
  {
    id: "et_19",
    minAge: 14,
    maxAge: 18,
    title: "School Play Audition",
    emoji: "🎭",
    description:
      "You've never acted before but your friend dared you to audition. The drama kids are judging.",
    choices: [
      {
        text: "Go all out — commit to the monologue",
        effects: { happiness: +15, looks: +8 },
        outcome: "You got the lead. Nobody was more surprised than you.",
      },
      {
        text: "Mumble through it and pray",
        effects: { happiness: -5, smarts: +3 },
        outcome: "Ensemble. Back row. But hey, you're in the show.",
      },
      {
        text: "Freeze on stage and walk off",
        effects: { happiness: -10, health: -3 },
        outcome: "The silence was deafening. You joined tech crew instead.",
      },
    ],
  },
  {
    id: "et_20",
    minAge: 16,
    maxAge: 18,
    title: "First Car Situation",
    emoji: "🚙",
    description:
      "It's a 2004 Honda Civic with a dent and a check engine light that's been on since Obama. But it MOVES.",
    choices: [
      {
        text: "Love it unconditionally — name it",
        effects: { happiness: +15, money: -800 },
        outcome: "You named it Gerald. Gerald got you through senior year.",
      },
      {
        text: "Complain it's not good enough",
        effects: { happiness: -8, smarts: -5 },
        outcome: "Your parents reminded you they walked. Point taken.",
      },
    ],
  },
  {
    id: "et_21",
    minAge: 15,
    maxAge: 18,
    title: "Fake ID Temptation",
    emoji: "🪪",
    description:
      "Your friend knows a guy who knows a guy. $80 and a bad photo could change your weekends forever.",
    choices: [
      {
        text: "Get one — live dangerously",
        effects: { happiness: +10, health: -5, money: -100 },
        outcome: "It worked exactly twice before a bouncer laughed in your face.",
      },
      {
        text: "Pass — not worth the risk",
        effects: { happiness: -3, smarts: +8 },
        outcome: "Your friend got caught. You watched from a safe, legal distance.",
      },
    ],
  },
  {
    id: "et_22",
    minAge: 16,
    maxAge: 19,
    title: "The Tattoo Impulse",
    emoji: "🖋️",
    description:
      "You're 17 with a fake ID and a Pinterest board full of tattoo ideas. The parlor is right there.",
    choices: [
      {
        text: "Get something meaningful",
        effects: { happiness: +12, looks: +5, money: -150 },
        outcome: "A small one on your wrist. You still love it at 30. Rare W.",
      },
      {
        text: "Get something stupid on a dare",
        effects: { happiness: +5, looks: -3, money: -100 },
        outcome: "A tiny frog on your ankle. You tell people it's 'ironic.'",
      },
      {
        text: "Chicken out in the chair",
        effects: { happiness: -5, smarts: +5 },
        outcome: "The artist sighed. Your friends never let you forget it.",
      },
    ],
  },
  {
    id: "et_23",
    minAge: 14,
    maxAge: 18,
    title: "Moving to a New School",
    emoji: "📦",
    description:
      "New city. New school. You know literally nobody. The cafeteria is a warzone of cliques.",
    choices: [
      {
        text: "Walk up to a table and introduce yourself",
        effects: { happiness: +12, looks: +5 },
        outcome: "Terrifying. But they made room. You had friends by Friday.",
      },
      {
        text: "Eat lunch alone until someone notices you",
        effects: { happiness: -10, smarts: +5 },
        outcome: "Three weeks of silence. Then someone sat down. Changed everything.",
      },
      {
        text: "Become the mysterious new kid",
        effects: { happiness: +5, looks: +8 },
        outcome: "The mystique worked. People were curious. You played it perfectly.",
      },
    ],
  },
  {
    id: "et_24",
    minAge: 13,
    maxAge: 17,
    title: "Best Friend Betrayal",
    emoji: "🗡️",
    description:
      "Your best friend told your secret to the entire grade. You found out through a screenshot.",
    choices: [
      {
        text: "Confront them face to face",
        effects: { happiness: +5, smarts: +8 },
        outcome: "They cried. You cried. The friendship survived, barely.",
      },
      {
        text: "Cut them off completely",
        effects: { happiness: -8, health: +3 },
        outcome: "Cold. Necessary. You found better people eventually.",
      },
      {
        text: "Pretend you don't care",
        effects: { happiness: -12, health: -5 },
        outcome: "You cared. Everyone knew you cared. The mask fooled nobody.",
      },
    ],
  },
  {
    id: "et_25",
    minAge: 14,
    maxAge: 18,
    title: "Identity Crisis at 3am",
    emoji: "🪞",
    description:
      "Who even are you? You've been performing a version of yourself for so long you forgot the original.",
    choices: [
      {
        text: "Start journaling — figure it out on paper",
        effects: { happiness: +8, smarts: +10 },
        outcome: "Messy pages of honesty. You found yourself between the lines.",
      },
      {
        text: "Reinvent yourself completely next semester",
        effects: { happiness: +12, looks: +8 },
        outcome: "New hair, new music, new vibe. Some of it stuck. That's enough.",
      },
      {
        text: "Keep performing — it's easier",
        effects: { happiness: -10, smarts: -3 },
        outcome: "The mask got heavier every year. Eventually it cracked.",
      },
    ],
  },
  {
    id: "et_26",
    minAge: 13,
    maxAge: 16,
    title: "Social Media Comparison Spiral",
    emoji: "📲",
    description:
      "Everyone's life looks perfect online. Yours looks like a mess. The algorithm knows exactly what hurts.",
    choices: [
      {
        text: "Delete the apps for a month",
        effects: { happiness: +15, health: +8 },
        outcome: "The first week was withdrawal. After that? Clarity you didn't know existed.",
      },
      {
        text: "Post your own highlight reel",
        effects: { happiness: +3, looks: +5 },
        outcome: "The likes felt good for 20 minutes. Then the emptiness returned.",
      },
    ],
  },
  {
    id: "et_27",
    minAge: 15,
    maxAge: 18,
    title: "Championship Game",
    emoji: "🏆",
    description:
      "Final game of the season. Packed bleachers. Your parents are filming. Everything rides on this.",
    choices: [
      {
        text: "Play the game of your life",
        effects: { happiness: +20, health: +8, looks: +5 },
        outcome: "You scored the winning point. The team carried you off. Peak existence.",
      },
      {
        text: "Choke in the final minutes",
        effects: { happiness: -12, health: -3 },
        outcome: "The miss replayed in your head for months. Character-building, they said.",
      },
    ],
  },
  {
    id: "et_28",
    minAge: 14,
    maxAge: 17,
    title: "Band Practice in the Garage",
    emoji: "🥁",
    description:
      "You can barely play your instrument. Your drummer is worse. But the ENERGY is there.",
    choices: [
      {
        text: "Keep practicing — get actually good",
        effects: { happiness: +12, smarts: +8 },
        outcome: "Six months later you played a real gig. 30 people showed up. Legendary.",
      },
      {
        text: "Focus on the vibe, not the skill",
        effects: { happiness: +15, looks: +5 },
        outcome: "You were terrible and magnetic. The crowd didn't care about wrong notes.",
      },
    ],
  },
  {
    id: "et_29",
    minAge: 14,
    maxAge: 17,
    title: "Caught Sneaking Out — Again",
    emoji: "🚨",
    description:
      "Your parents installed a Ring camera. You didn't know. The footage is damning.",
    choices: [
      {
        text: "Come clean about everything",
        effects: { happiness: +5, smarts: +8 },
        outcome: "Brutal honesty earned you back some trust. Slowly.",
      },
      {
        text: "Deny everything despite video evidence",
        effects: { happiness: -10, smarts: -8 },
        outcome: "They played the footage at dinner. Your face was priceless. Theirs was not.",
      },
    ],
  },
  {
    id: "et_30",
    minAge: 15,
    maxAge: 18,
    title: "The Group Project From Hell",
    emoji: "📋",
    description:
      "Four people. One does all the work. That one is you. The presentation is tomorrow.",
    choices: [
      {
        text: "Do it all yourself and resent everyone",
        effects: { happiness: -8, smarts: +10 },
        outcome: "A+ on the project. F on your faith in humanity.",
      },
      {
        text: "Call them out to the teacher",
        effects: { happiness: +5, smarts: +5 },
        outcome: "Snitch? Maybe. But they got zeros and you got justice.",
      },
      {
        text: "Let it crash and burn together",
        effects: { happiness: -5, smarts: -5 },
        outcome: "Everyone got a C. Solidarity in mediocrity.",
      },
    ],
  },
  {
    id: "ec_41",
    minAge: 5,
    maxAge: 9,
    title: "Ice Cream Truck",
    emoji: "🍦",
    description: "You hear the music. It's coming. You have exactly 30 seconds to find money.",
    choices: [
      { text: "Sprint inside and beg for cash", effects: { happiness: +10, money: -3 }, outcome: "Rocket pop secured. Summer perfection." },
      { text: "Watch it drive away", effects: { happiness: -8 }, outcome: "The music faded. So did your joy. Until tomorrow." },
    ],
  },
  {
    id: "ec_42",
    minAge: 6,
    maxAge: 11,
    title: "Class Pet Duty",
    emoji: "🐹",
    description: "It's your week to take the class hamster home. This is the greatest responsibility of your life.",
    choices: [
      { text: "Guard it with your life", effects: { happiness: +10, smarts: +3 }, outcome: "Returned safely Monday. You're a hero." },
      { text: "Let it run around your room", effects: { happiness: +8, health: -2 }, outcome: "It hid under the dresser for six hours. Stressful but fine." },
    ],
  },
  {
    id: "ec_43",
    minAge: 8,
    maxAge: 12,
    title: "Dare Gone Wrong",
    emoji: "🫣",
    description: "Truth or dare. You picked dare. You immediately regret this decision.",
    choices: [
      { text: "Do the dare", effects: { happiness: +8, health: -3 }, outcome: "You licked the flagpole. Respect earned. Taste buds lost." },
      { text: "Switch to truth", effects: { happiness: -3, smarts: +2 }, outcome: "They asked who you liked. Somehow worse." },
    ],
  },
  {
    id: "ec_44",
    minAge: 4,
    maxAge: 8,
    title: "Drawing for Mom",
    emoji: "🖍️",
    description: "You made a masterpiece. It's your family. Everyone has stick arms and giant heads.",
    choices: [
      { text: "Present it proudly", effects: { happiness: +10 }, outcome: "It went on the fridge. Gallery status." },
      { text: "Add a rainbow and glitter", effects: { happiness: +12, smarts: +2 }, outcome: "Excessive? Never. Mom framed it." },
    ],
  },
  {
    id: "ec_45",
    minAge: 9,
    maxAge: 12,
    title: "First Phone",
    emoji: "📱",
    description: "Your parents finally caved. It's not the newest model but WHO CARES.",
    choices: [
      { text: "Download every game immediately", effects: { happiness: +12, smarts: -2 }, outcome: "Storage full in one day. Worth it." },
      { text: "Text your friends non-stop", effects: { happiness: +10 }, outcome: "47 messages before dinner. A new era begins." },
      { text: "Lose it within a week", effects: { happiness: -10, money: -50 }, outcome: "It was in the couch. But those three days were dark." },
    ],
  },
  {
    id: "ec_46",
    minAge: 6,
    maxAge: 10,
    title: "Cooking Disaster",
    emoji: "👨‍🍳",
    description: "You tried to make breakfast for your parents. The kitchen looks like a crime scene.",
    choices: [
      { text: "Serve the burnt toast proudly", effects: { happiness: +10, smarts: +2 }, outcome: "They ate every bite. Said it was delicious. Liars. Sweet liars." },
      { text: "Hide the evidence", effects: { happiness: -3, smarts: +3 }, outcome: "The smoke alarm told on you." },
    ],
  },
  {
    id: "ec_47",
    minAge: 7,
    maxAge: 12,
    title: "Spelling Test",
    emoji: "✏️",
    description: "Ten words. You studied five. The teacher is handing out papers.",
    choices: [
      { text: "Sound it out and guess", effects: { happiness: +5, smarts: +5 }, outcome: "7 out of 10. Not bad for a gambler." },
      { text: "Peek at your neighbor's paper", effects: { happiness: +3, smarts: -3 }, outcome: "They spelled it wrong too. Solidarity in failure." },
      { text: "Write really messy so it could be anything", effects: { happiness: +5, smarts: +2 }, outcome: "Teacher gave you the benefit of the doubt. Genius." },
    ],
  },
  {
    id: "ec_48",
    minAge: 5,
    maxAge: 9,
    title: "Thunderstorm",
    emoji: "⛈️",
    description: "Lightning. Thunder. The power goes out. It's very dark and very loud.",
    choices: [
      { text: "Hide under the blankets", effects: { happiness: +3, health: +2 }, outcome: "Blankets are soundproof. Everyone knows this." },
      { text: "Watch from the window", effects: { happiness: +8, smarts: +3 }, outcome: "Nature's fireworks. Actually pretty cool once you stopped shaking." },
      { text: "Run to your parents' bed", effects: { happiness: +5 }, outcome: "Safety achieved. You slept sideways and kicked dad all night." },
    ],
  },
  {
    id: "ec_49",
    minAge: 8,
    maxAge: 12,
    title: "Yard Sale Entrepreneur",
    emoji: "🏷️",
    description: "You're selling your old toys. Each one has a memory. Each one has a price tag.",
    choices: [
      { text: "Sell everything for maximum profit", effects: { happiness: +5, money: +25, smarts: +5 }, outcome: "$25 richer. Slightly emptier inside." },
      { text: "Price everything at $1", effects: { happiness: +8, money: +10 }, outcome: "Sold out in an hour. The people loved a bargain." },
      { text: "Buy back your own stuff at the last minute", effects: { happiness: +3, money: -5 }, outcome: "You couldn't let Mr. Bear go. He stays." },
    ],
  },
  {
    id: "ec_50",
    minAge: 6,
    maxAge: 11,
    title: "Field Trip",
    emoji: "🚌",
    description: "The bus is here. You packed three snacks and zero pencils. Adventure awaits.",
    choices: [
      { text: "Sit with your best friend", effects: { happiness: +10, health: +2 }, outcome: "Back of the bus. Songs were sung. Rules were bent." },
      { text: "Sit alone and look out the window", effects: { happiness: +5, smarts: +3 }, outcome: "Peaceful. You saw a cow. Highlight of the trip." },
    ],
  },
  {
    id: "ec_51",
    minAge: 3,
    maxAge: 6,
    title: "Refusing to Eat Vegetables",
    emoji: "🥦",
    description: "Broccoli. On your plate. Staring at you. You will not surrender.",
    choices: [
      { text: "Hide it in your napkin", effects: { happiness: +5, smarts: +3 }, outcome: "Stealth mode activated. Mom found it in the laundry." },
      { text: "Eat it for dessert privileges", effects: { happiness: +3, health: +5 }, outcome: "The ice cream was worth the suffering." },
      { text: "Sit at the table for two hours", effects: { happiness: -5, health: -2 }, outcome: "A battle of wills. Nobody won. The broccoli got cold." },
    ],
  },
  {
    id: "ec_52",
    minAge: 7,
    maxAge: 12,
    title: "Talent Show Signup",
    emoji: "🎤",
    description: "The school talent show is next week. You have a talent. Probably. Maybe.",
    choices: [
      { text: "Sing your favorite song", effects: { happiness: +10, looks: +3 }, outcome: "Off-key but passionate. The crowd clapped. Mom cried." },
      { text: "Do a magic trick", effects: { happiness: +8, smarts: +5 }, outcome: "The card was supposed to disappear. It didn't. Still got applause." },
      { text: "Watch from the audience", effects: { happiness: -3 }, outcome: "Safe. But you wondered what if." },
    ],
  },
  {
    id: "ec_53",
    minAge: 5,
    maxAge: 10,
    title: "New Baby Sibling",
    emoji: "👶",
    description: "There's a new tiny human in the house. Everyone is obsessed with it. What about YOU?",
    choices: [
      { text: "Be the best big sibling ever", effects: { happiness: +10, smarts: +3 }, outcome: "You helped with everything. They'll worship you someday." },
      { text: "Demand equal attention", effects: { happiness: +5 }, outcome: "Mom gave you special 'big kid' time. Crisis managed." },
      { text: "Ignore the baby entirely", effects: { happiness: -5 }, outcome: "Didn't last. They smiled at you. You melted." },
    ],
  },
  {
    id: "ec_54",
    minAge: 8,
    maxAge: 12,
    title: "Caught in a Lie",
    emoji: "🤥",
    description: "You said you did your homework. You did not do your homework. Teacher is checking.",
    choices: [
      { text: "Come clean before they find out", effects: { happiness: +3, smarts: +5 }, outcome: "Honesty points earned. Still had to do it at recess." },
      { text: "Double down on the lie", effects: { happiness: -8, smarts: -3 }, outcome: "The lie got bigger. Then it collapsed. Spectacular failure." },
    ],
  },
  {
    id: "ec_55",
    minAge: 6,
    maxAge: 11,
    title: "Rainy Day Boredom",
    emoji: "🌧️",
    description: "Can't go outside. Every toy is boring. You've been alive for 8 years and there's nothing left to do.",
    choices: [
      { text: "Build something out of cardboard", effects: { happiness: +10, smarts: +5 }, outcome: "A spaceship. A castle. A robot suit. Imagination wins." },
      { text: "Annoy your sibling until someone cries", effects: { happiness: +3, health: -2 }, outcome: "Entertainment achieved. Timeout also achieved." },
      { text: "Read a book", effects: { happiness: +8, smarts: +8 }, outcome: "You discovered a whole world. Forgot it was raining." },
    ],
  },
  {
    id: "ec_56",
    minAge: 9,
    maxAge: 12,
    title: "Allowance Negotiation",
    emoji: "💰",
    description: "You want a raise. Your current allowance is insulting. Time to make your case.",
    choices: [
      { text: "Present a PowerPoint to your parents", effects: { happiness: +8, smarts: +8, money: +5 }, outcome: "They were so impressed they doubled it. $10 a week. Rich." },
      { text: "Go on chore strike", effects: { happiness: -3, money: -2 }, outcome: "They called your bluff. You caved in two days." },
      { text: "Offer to do extra chores", effects: { happiness: +5, health: +3, money: +3 }, outcome: "Hard work pays. Literally. $3 extra per week." },
    ],
  },
  {
    id: "ec_57",
    minAge: 5,
    maxAge: 9,
    title: "Lost Your Favorite Toy",
    emoji: "🧸",
    description: "It's gone. You've looked everywhere. The world is ending.",
    choices: [
      { text: "Tear the house apart looking", effects: { happiness: +8, health: +2 }, outcome: "Found it under the couch cushion. Reunion tears." },
      { text: "Accept the loss bravely", effects: { happiness: -8, smarts: +3 }, outcome: "You grew up a little that day. It still hurt." },
      { text: "Blame your sibling", effects: { happiness: +3, smarts: -2 }, outcome: "They didn't take it. But the accusation stood for years." },
    ],
  },
  {
    id: "ec_58",
    minAge: 7,
    maxAge: 12,
    title: "Recess Invention",
    emoji: "🎯",
    description: "You invented a new game at recess. It has complicated rules only you understand.",
    choices: [
      { text: "Teach everyone and be the referee", effects: { happiness: +12, smarts: +5 }, outcome: "The whole grade played YOUR game. Power." },
      { text: "Change the rules when you're losing", effects: { happiness: +5, smarts: -3 }, outcome: "Everyone quit. Dictators fall eventually." },
    ],
  },
  {
    id: "ec_59",
    minAge: 4,
    maxAge: 8,
    title: "First Haircut Disaster",
    emoji: "✂️",
    description: "You tried to cut your own hair. With safety scissors. It shows.",
    choices: [
      { text: "Rock the look with confidence", effects: { happiness: +5, looks: -3 }, outcome: "It grew back. Eventually. The photos live forever." },
      { text: "Wear a hat for a month", effects: { happiness: +3 }, outcome: "The hat became your identity. Hat kid." },
      { text: "Cry until mom fixes it", effects: { happiness: -3, looks: +2 }, outcome: "Emergency salon trip. The stylist tried not to laugh." },
    ],
  },
  {
    id: "ec_60",
    minAge: 10,
    maxAge: 12,
    title: "Last Day of Elementary School",
    emoji: "🎒",
    description: "It's over. No more recess. No more cubbies. Middle school is next. You're terrified.",
    choices: [
      { text: "Sign everyone's yearbook", effects: { happiness: +12, smarts: +3 }, outcome: "HAGS. BFF. Never change. The classics." },
      { text: "Promise to stay friends forever", effects: { happiness: +10 }, outcome: "Some of you did. Most of you didn't. That's okay." },
      { text: "Already thinking about what's next", effects: { happiness: +5, smarts: +5 }, outcome: "Eyes forward. A new chapter. You were ready." },
    ],
  },
  {
    id: "et_31",
    minAge: 13,
    maxAge: 16,
    title: "Crush Likes Your Post",
    emoji: "❤️",
    description:
      "They liked your photo from 3 weeks ago. At 11pm. That means something. Right? RIGHT?",
    choices: [
      {
        text: "DM them immediately",
        effects: { happiness: +12, looks: +5 },
        outcome: "They responded with a full sentence. You ascended.",
      },
      {
        text: "Overthink it for 4 hours and do nothing",
        effects: { happiness: -5, smarts: +3 },
        outcome: "By morning the moment had passed. Classic you.",
      },
    ],
  },
  {
    id: "et_32",
    minAge: 15,
    maxAge: 18,
    title: "Prom Night Disaster",
    emoji: "👗",
    description:
      "Your outfit is perfect. Your date is late. Your corsage is wilting. This is not going to plan.",
    choices: [
      {
        text: "Go alone and own the dance floor",
        effects: { happiness: +15, looks: +10 },
        outcome: "You danced like nobody was watching. Everyone was watching. They loved it.",
      },
      {
        text: "Wait for your date and miss the first hour",
        effects: { happiness: -8, looks: -3 },
        outcome: "They showed up smelling like cologne and excuses. Meh night.",
      },
      {
        text: "Skip it and have a better night elsewhere",
        effects: { happiness: +10, smarts: +5 },
        outcome: "Diner with your real friends. Cheaper, funnier, zero drama.",
      },
    ],
  },
  {
    id: "et_33",
    minAge: 16,
    maxAge: 19,
    title: "Summer Fling",
    emoji: "🌊",
    description:
      "You met someone at the beach / camp / vacation. Two weeks of magic. Then reality.",
    choices: [
      {
        text: "Try long distance",
        effects: { happiness: -5, smarts: +5 },
        outcome: "It lasted three weeks over text. The spark needs oxygen.",
      },
      {
        text: "Let it be a perfect memory",
        effects: { happiness: +12, smarts: +8 },
        outcome: "Some things are better as a chapter, not a book. You smiled all September.",
      },
    ],
  },
  {
    id: "et_34",
    minAge: 14,
    maxAge: 17,
    title: "Your Parents Find Your Search History",
    emoji: "💀",
    description:
      "The conversation starts with 'We need to talk about what you've been looking at online.' Your soul leaves your body.",
    choices: [
      {
        text: "Die of embarrassment but survive the talk",
        effects: { happiness: -10, smarts: +5 },
        outcome: "The most uncomfortable 20 minutes of your life. You learned about incognito mode.",
      },
      {
        text: "Deny everything with zero credibility",
        effects: { happiness: -8, smarts: -3 },
        outcome: "They had screenshots. SCREENSHOTS. There was no escape.",
      },
    ],
  },
  {
    id: "et_35",
    minAge: 15,
    maxAge: 18,
    title: "Getting Your Heart Broken Publicly",
    emoji: "📢",
    description:
      "They broke up with you in the hallway. People heard. Someone definitely recorded it.",
    choices: [
      {
        text: "Walk away with dignity intact",
        effects: { happiness: -5, looks: +8, smarts: +5 },
        outcome: "Head high, tears later. You handled it better than anyone expected.",
      },
      {
        text: "Cause a scene",
        effects: { happiness: -12, looks: -5 },
        outcome: "The video circulated for a week. You transferred lunch periods.",
      },
    ],
  },
  {
    id: "et_36",
    minAge: 13,
    maxAge: 17,
    title: "Cyberbullying Hits Different",
    emoji: "🖥️",
    description:
      "Anonymous accounts. Cruel comments. A group chat you weren't supposed to see. The internet is merciless.",
    choices: [
      {
        text: "Tell an adult you trust",
        effects: { happiness: +8, health: +5, smarts: +5 },
        outcome: "It got handled. Slowly, but it stopped. You weren't weak for asking.",
      },
      {
        text: "Fight back online",
        effects: { happiness: -5, health: -5 },
        outcome: "It escalated. The internet never forgets and rarely forgives.",
      },
      {
        text: "Go offline completely for a while",
        effects: { happiness: +10, health: +8 },
        outcome: "The silence was healing. You came back stronger and more selective.",
      },
    ],
  },
  {
    id: "et_37",
    minAge: 16,
    maxAge: 19,
    title: "College Rejection Letter",
    emoji: "✉️",
    description:
      "The thin envelope. 'We regret to inform you...' Your dream school said no.",
    choices: [
      {
        text: "Grieve it and move forward",
        effects: { happiness: -5, smarts: +8 },
        outcome: "Your backup school turned out to be where you were meant to be all along.",
      },
      {
        text: "Appeal the decision",
        effects: { happiness: +5, smarts: +10 },
        outcome: "Long shot. But you wrote the best letter of your life. They reconsidered.",
      },
      {
        text: "Let it define you for months",
        effects: { happiness: -15, health: -5 },
        outcome: "One rejection isn't a verdict on your worth. Took a while to learn that.",
      },
    ],
  },
  {
    id: "et_38",
    minAge: 14,
    maxAge: 18,
    title: "The Talent Show Solo",
    emoji: "🎤",
    description:
      "You signed up to sing. Alone. In front of 500 people. The backing track starts. Your mouth is dry.",
    choices: [
      {
        text: "Nail it — voice of an angel",
        effects: { happiness: +20, looks: +10 },
        outcome: "Standing ovation. You didn't know you had that in you. Neither did they.",
      },
      {
        text: "Voice cracks on the high note",
        effects: { happiness: -8, smarts: +3 },
        outcome: "The crack echoed. But you finished the song. That took more guts than perfection.",
      },
    ],
  },
  {
    id: "et_39",
    minAge: 15,
    maxAge: 18,
    title: "Senior Prank Gone Too Far",
    emoji: "🎪",
    description:
      "The plan was harmless. Plastic wrap on the toilets. But someone escalated and now the principal is involved.",
    choices: [
      {
        text: "Take responsibility for your part only",
        effects: { happiness: +3, smarts: +8 },
        outcome: "Detention, not suspension. You played it smart.",
      },
      {
        text: "Snitch to save yourself",
        effects: { happiness: -5, smarts: +3 },
        outcome: "You walked free. Your social life did not.",
      },
      {
        text: "Stay silent — ride or die",
        effects: { happiness: +5, smarts: -3 },
        outcome: "Everyone got the same punishment. Solidarity earned you respect.",
      },
    ],
  },
  {
    id: "et_40",
    minAge: 13,
    maxAge: 16,
    title: "First School Dance",
    emoji: "💃",
    description:
      "The gym is dark. The DJ is playing songs from 2019. Everyone's standing against the wall.",
    choices: [
      {
        text: "Be the first one on the dance floor",
        effects: { happiness: +15, looks: +8 },
        outcome: "Everyone followed you within two songs. You started the party.",
      },
      {
        text: "Stand against the wall the entire time",
        effects: { happiness: -8, health: +3 },
        outcome: "You watched. You judged. You went home at 9pm.",
      },
      {
        text: "Ask your crush to dance",
        effects: { happiness: +18, looks: +5 },
        outcome: "They said yes. One slow song. Your hands were sweating. Perfect.",
      },
    ],
  },
  {
    id: "et_41",
    minAge: 14,
    maxAge: 17,
    title: "Caught Cheating on a Test",
    emoji: "👀",
    description:
      "The teacher saw your phone. Or the cheat sheet. Or the wandering eyes. Busted.",
    choices: [
      {
        text: "Accept the zero with grace",
        effects: { happiness: -8, smarts: +5 },
        outcome: "Lesson learned. You never cheated again. The hard way works.",
      },
      {
        text: "Deny everything aggressively",
        effects: { happiness: -12, smarts: -5 },
        outcome: "They had evidence. Your denial made it worse. Double punishment.",
      },
    ],
  },
  {
    id: "et_42",
    minAge: 15,
    maxAge: 18,
    title: "Your Friend Group Splits",
    emoji: "💣",
    description:
      "Someone dated someone's ex. Lines are being drawn. You're being asked to pick a side.",
    choices: [
      {
        text: "Stay neutral — refuse to choose",
        effects: { happiness: -3, smarts: +8 },
        outcome: "Both sides were annoyed. But you kept everyone. Long game.",
      },
      {
        text: "Pick the side you believe in",
        effects: { happiness: +5, looks: +3 },
        outcome: "Lost some friends. The ones you kept were real.",
      },
      {
        text: "Start a whole new friend group",
        effects: { happiness: +10, smarts: +5 },
        outcome: "Fresh start. No drama. The best decision you made that year.",
      },
    ],
  },
  {
    id: "et_43",
    minAge: 16,
    maxAge: 19,
    title: "Gap Year vs. College Debate",
    emoji: "🌍",
    description:
      "Everyone's going straight to college. You want to travel. Your parents think you'll 'lose momentum.'",
    choices: [
      {
        text: "Take the gap year — trust yourself",
        effects: { happiness: +18, smarts: +8 },
        outcome: "You saw the world. Came back knowing exactly what you wanted to study.",
      },
      {
        text: "Go to college to keep the peace",
        effects: { happiness: -5, smarts: +5 },
        outcome: "You went. It was fine. But 'fine' isn't the same as 'right.'",
      },
    ],
  },
  {
    id: "et_44",
    minAge: 14,
    maxAge: 17,
    title: "The Cafeteria Incident",
    emoji: "🍕",
    description:
      "You tripped. The tray went flying. Pizza landed on the popular kid. The whole room went silent.",
    choices: [
      {
        text: "Laugh it off like a legend",
        effects: { happiness: +10, looks: +8 },
        outcome: "You bowed. They clapped. Somehow you came out on top.",
      },
      {
        text: "Apologize profusely and flee",
        effects: { happiness: -8, smarts: +3 },
        outcome: "They were cool about it. You were not cool about it. For weeks.",
      },
    ],
  },
  {
    id: "et_45",
    minAge: 15,
    maxAge: 18,
    title: "Secret Relationship",
    emoji: "🤫",
    description:
      "You're dating someone your parents would NOT approve of. The sneaking is exhausting but thrilling.",
    choices: [
      {
        text: "Come clean to your parents",
        effects: { happiness: +8, smarts: +8 },
        outcome: "They were upset. Then they met the person. Then they got over it.",
      },
      {
        text: "Keep it secret until it implodes",
        effects: { happiness: -10, health: -5 },
        outcome: "They found out anyway. The lying made it ten times worse.",
      },
      {
        text: "End it — not worth the stress",
        effects: { happiness: -8, health: +5 },
        outcome: "The right call for the wrong reasons. You wondered 'what if' for years.",
      },
    ],
  },
  {
    id: "et_46",
    minAge: 14,
    maxAge: 18,
    title: "The Glow-Up Summer",
    emoji: "✨",
    description:
      "You came back from summer break looking different. People are noticing. The hallway feels different.",
    choices: [
      {
        text: "Own it — confidence unlocked",
        effects: { happiness: +15, looks: +10 },
        outcome: "You walked different. Talked different. The energy shifted permanently.",
      },
      {
        text: "Get weird about the attention",
        effects: { happiness: -5, looks: +5 },
        outcome: "You weren't used to being seen. It took a semester to adjust.",
      },
    ],
  },
  {
    id: "et_47",
    minAge: 15,
    maxAge: 18,
    title: "Scholarship Application Grind",
    emoji: "💰",
    description:
      "You need money for college. There are 47 scholarship applications open. Each wants a different essay.",
    choices: [
      {
        text: "Apply to all of them — shotgun approach",
        effects: { happiness: -5, smarts: +12, money: +2000 },
        outcome: "You won three. $2,000 total. Every essay was worth it.",
      },
      {
        text: "Focus on the big one and nail it",
        effects: { happiness: +10, smarts: +8, money: +1500 },
        outcome: "Full ride? No. But $1,500 and a confidence boost? Yes.",
      },
    ],
  },
  {
    id: "et_48",
    minAge: 13,
    maxAge: 16,
    title: "Sleepover Gone Wrong",
    emoji: "🛏️",
    description:
      "Someone suggested truth or dare at 2am. Now secrets are out and someone's crying in the bathroom.",
    choices: [
      {
        text: "Be the one who checks on the crying person",
        effects: { happiness: +8, smarts: +5 },
        outcome: "You sat with them until they were okay. Real friend energy.",
      },
      {
        text: "Pretend to be asleep",
        effects: { happiness: -5, smarts: -3 },
        outcome: "You heard everything. Did nothing. That guilt lingered.",
      },
      {
        text: "Shut the game down — 'this is getting weird'",
        effects: { happiness: +5, smarts: +8 },
        outcome: "Everyone was relieved someone said it. You saved the night.",
      },
    ],
  },
  {
    id: "et_49",
    minAge: 16,
    maxAge: 19,
    title: "First Concert Without Parents",
    emoji: "🎵",
    description:
      "General admission. No adults. Your favorite artist is 20 feet away. The bass is in your chest.",
    choices: [
      {
        text: "Push to the front — full send",
        effects: { happiness: +20, health: -3 },
        outcome: "Bruised ribs, lost voice, best night of your life. No contest.",
      },
      {
        text: "Stay in the back where it's safe",
        effects: { happiness: +10, health: +3 },
        outcome: "You could actually hear the music. Novel concept at a concert.",
      },
    ],
  },
  {
    id: "et_50",
    minAge: 14,
    maxAge: 17,
    title: "Teacher Becomes Your Mentor",
    emoji: "📖",
    description:
      "One teacher actually sees you. Stays after class. Writes you a recommendation without being asked.",
    choices: [
      {
        text: "Let them in — accept the guidance",
        effects: { happiness: +12, smarts: +10 },
        outcome: "They changed your trajectory. You still email them years later.",
      },
      {
        text: "Keep your walls up — trust issues",
        effects: { happiness: -5, smarts: +3 },
        outcome: "They tried. You weren't ready. You think about it sometimes.",
      },
    ],
  },
  {
    id: "et_51",
    minAge: 15,
    maxAge: 18,
    title: "The Parking Lot Fender Bender",
    emoji: "🚗",
    description:
      "You just got your license last month. You just backed into a parked car. Nobody saw. Maybe.",
    choices: [
      {
        text: "Leave a note with your number",
        effects: { happiness: +5, smarts: +10, money: -500 },
        outcome: "They called. You paid. Your parents were proud of your honesty at least.",
      },
      {
        text: "Drive away and pray",
        effects: { happiness: -10, smarts: -5 },
        outcome: "The security camera saw. Your insurance premium saw. Your parents saw.",
      },
    ],
  },
  {
    id: "et_52",
    minAge: 14,
    maxAge: 17,
    title: "Caught Skipping Class",
    emoji: "🏃",
    description:
      "You and your friends ditched 4th period for Chipotle. The attendance office has questions.",
    choices: [
      {
        text: "Own it — take the detention",
        effects: { happiness: +3, smarts: +3 },
        outcome: "Worth it. That burrito was transcendent.",
      },
      {
        text: "Forge a parent note",
        effects: { happiness: +5, smarts: -5 },
        outcome: "It worked. Until your mom got the automated absence call at dinner.",
      },
      {
        text: "Blame it on a 'doctor's appointment'",
        effects: { happiness: -3, smarts: +3 },
        outcome: "They asked for a note. You did not have a note. Busted.",
      },
    ],
  },
  {
    id: "et_53",
    minAge: 13,
    maxAge: 17,
    title: "The Overnight Personality Change",
    emoji: "🎭",
    description:
      "You discovered a new subculture online. Now you want to dress different, talk different, BE different.",
    choices: [
      {
        text: "Go all in — new aesthetic, new you",
        effects: { happiness: +12, looks: +5 },
        outcome: "Some of it stuck. Some of it was a phase. Both are fine.",
      },
      {
        text: "Ease into it — test the waters",
        effects: { happiness: +8, smarts: +5 },
        outcome: "Subtle changes. Nobody roasted you. Smooth transition.",
      },
    ],
  },
  {
    id: "et_54",
    minAge: 15,
    maxAge: 18,
    title: "Your Sibling Snitches on You",
    emoji: "🐀",
    description:
      "Your younger sibling told your parents EVERYTHING. The party. The grade. The 'sleepover' that wasn't.",
    choices: [
      {
        text: "Accept your fate — they have leverage now",
        effects: { happiness: -8, smarts: +5 },
        outcome: "Grounded. But you learned to bribe your sibling going forward.",
      },
      {
        text: "Retaliate with THEIR secrets",
        effects: { happiness: +5, smarts: -5 },
        outcome: "Mutually assured destruction. Both grounded. Nobody won.",
      },
      {
        text: "Negotiate a truce",
        effects: { happiness: +8, smarts: +8 },
        outcome: "You agreed to cover for each other. The alliance held. Mostly.",
      },
    ],
  },
  {
    id: "et_55",
    minAge: 16,
    maxAge: 19,
    title: "The College Visit That Changes Everything",
    emoji: "🏛️",
    description:
      "You step on campus and something clicks. This is where you're supposed to be. You can feel it.",
    choices: [
      {
        text: "Apply early decision — all in",
        effects: { happiness: +15, smarts: +8 },
        outcome: "You got in. That gut feeling was right. Trust it more often.",
      },
      {
        text: "Keep your options open — don't commit yet",
        effects: { happiness: +3, smarts: +5 },
        outcome: "Smart. But you ended up there anyway. The heart knows.",
      },
    ],
  },
  {
    id: "et_56",
    minAge: 14,
    maxAge: 18,
    title: "Social Media Detox Dare",
    emoji: "📵",
    description:
      "Your friend bets you $50 you can't go a full week without any social media. Your thumb is already twitching.",
    choices: [
      {
        text: "Survive the full week",
        effects: { happiness: +12, health: +8, money: +100 },
        outcome: "Day 3 was hell. Day 7 was freedom. You won the bet and some clarity.",
      },
      {
        text: "Crack on day 2",
        effects: { happiness: -5, money: -100 },
        outcome: "You checked 'just for a second.' An hour later you owed $50.",
      },
    ],
  },
  {
    id: "et_57",
    minAge: 15,
    maxAge: 18,
    title: "The Breakup Playlist",
    emoji: "🎧",
    description:
      "You made a 47-song playlist called 'whatever.' You've listened to it 14 times today. You're fine.",
    choices: [
      {
        text: "Wallow for exactly one week, then move on",
        effects: { happiness: +5, health: +5 },
        outcome: "The playlist served its purpose. You archived it. Growth.",
      },
      {
        text: "Send it to your ex at 1am",
        effects: { happiness: -12, smarts: -5 },
        outcome: "They left you on read. The playlist was fire though.",
      },
    ],
  },
  {
    id: "et_58",
    minAge: 14,
    maxAge: 17,
    title: "Standing Up to a Bully",
    emoji: "✊",
    description:
      "They've been targeting your friend for weeks. Today you step between them. Your voice is shaking.",
    choices: [
      {
        text: "Stand your ground — don't back down",
        effects: { happiness: +15, health: -3, looks: +5 },
        outcome: "They backed off. Your friend never forgot what you did.",
      },
      {
        text: "Get a teacher involved",
        effects: { happiness: +8, smarts: +8 },
        outcome: "Less dramatic. More effective. The bully got consequences.",
      },
    ],
  },
  {
    id: "et_59",
    minAge: 16,
    maxAge: 19,
    title: "Last Day of High School",
    emoji: "🏫",
    description:
      "You're signing yearbooks. Hugging people you barely talked to. Everything feels like an ending.",
    choices: [
      {
        text: "Tell people what they meant to you",
        effects: { happiness: +18, smarts: +5 },
        outcome: "You said things you'd been holding for four years. No regrets.",
      },
      {
        text: "Slip out quietly — no goodbyes",
        effects: { happiness: -5, smarts: +3 },
        outcome: "Clean exit. But you wished you'd said more. You always do.",
      },
      {
        text: "Throw the biggest after-party",
        effects: { happiness: +15, money: -300 },
        outcome: "One last legendary night. The photos live in everyone's camera roll forever.",
      },
    ],
  },
  {
    id: "et_60",
    minAge: 17,
    maxAge: 19,
    title: "Leaving Home for the First Time",
    emoji: "🧳",
    description:
      "The car is packed. Your mom is crying. Your room is empty. This is actually happening.",
    choices: [
      {
        text: "Drive away without looking back",
        effects: { happiness: +10, smarts: +5 },
        outcome: "Eyes forward. The future was louder than the rearview mirror.",
      },
      {
        text: "Ugly cry in the driveway for 20 minutes",
        effects: { happiness: +8, health: +5 },
        outcome: "You needed that. Your mom needed that. Then you drove into your life.",
      },
      {
        text: "Almost turn around three times",
        effects: { happiness: +5, smarts: +3 },
        outcome: "You didn't turn around. But knowing you could have made it easier.",
      },
    ],
  },
];