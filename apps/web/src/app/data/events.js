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

  // ─── EXPANSION PACK: +225 events (childhood→elder, modern, dilemmas, wildcards) ───
  {
    id: "nb_ch_01",
    minAge: 5,
    maxAge: 8,
    title: "The Show-and-Tell Incident",
    emoji: "🐸",
    description: "You have brought your pet frog to show-and-tell. He is currently missing.",
    choices: [
      {
        text: "Calmly inform the teacher",
        effects: { happiness: -5, smarts: +5 },
        outcome: "The teacher appreciates your honesty and only cries a little.",
      },
      {
        text: "Pretend everything is fine",
        effects: { health: -5, happiness: -10 },
        outcome: "Gerald turns up inside Tommy Perkins's lunchbox three hours later — nobody is eating the tuna.",
      },
      {
        text: "Heroically search every desk",
        effects: { happiness: +10, smarts: -5 },
        outcome: "You find Gerald under the reading rug, a minor legend, and utterly fail your spelling test.",
      },
    ],
  },
  {
    id: "nb_ch_02",
    minAge: 6,
    maxAge: 10,
    title: "Recess Royalty",
    emoji: "👑",
    description: "Emma has declared herself queen of the playground and is levying a toll of one Oreo per crossing of the blacktop.",
    choices: [
      {
        text: "Pay the toll",
        effects: { happiness: -5, money: -1 },
        outcome: "You cross in peace, but your dignity costs approximately one Oreo a day for six weeks.",
      },
      {
        text: "Organize a rebellion",
        effects: { happiness: +15, smarts: +10 },
        outcome: "Your coalition of second-graders deposes Emma by Thursday; you briefly hold the monkey bars.",
      },
      {
        text: "Offer to be royal advisor",
        effects: { happiness: +5, smarts: +5 },
        outcome: "You whisper policy into Emma's ear until recess ends, which is genuinely more fun than kickball.",
      },
      {
        text: "Go around through the mud",
        effects: { health: +5, happiness: -5 },
        outcome: "You avoid the toll but arrive to class smelling like the bottom of a pond.",
      },
    ],
  },
  {
    id: "nb_ch_03",
    minAge: 4,
    maxAge: 7,
    title: "The Birthday Cake Negotiations",
    emoji: "🎂",
    description: "It is your birthday party and someone has already eaten the corner piece with the frosting rose before you could get to it.",
    choices: [
      {
        text: "Cry loudly",
        effects: { happiness: -10, looks: -5 },
        outcome: "Mom produces a second rose from a secret frosting reserve; you have learned that tears are currency.",
      },
      {
        text: "Accept it graciously",
        effects: { happiness: -5, smarts: +5 },
        outcome: "Grandma notices your maturity and slips you an extra five dollars, which is better than a frosting rose anyway.",
      },
      {
        text: "Claim the entire cake as sovereign territory",
        effects: { happiness: +10, looks: -10 },
        outcome: "The photos from this party will be shown at future Thanksgiving dinners for decades.",
      },
    ],
  },
  {
    id: "nb_ch_04",
    minAge: 7,
    maxAge: 11,
    title: "The Book Report Gamble",
    emoji: "📚",
    description: "Your book report is due tomorrow and you have read approximately the back cover and a promising chapter heading.",
    choices: [
      {
        text: "Read through the night",
        effects: { health: -10, happiness: -5, smarts: +10 },
        outcome: "You finish the book at 2 a.m., understand nothing, and write a surprisingly coherent report on pure adrenaline.",
      },
      {
        text: "Watch the movie adaptation",
        effects: { happiness: +5, smarts: -5 },
        outcome: "The film changes the ending entirely; your report is confidently, beautifully wrong.",
      },
      {
        text: "Ask your older sibling to help",
        effects: { happiness: +5, smarts: +5, money: -2 },
        outcome: "They charge you two dollars and write a report so good the teacher suspects something.",
      },
    ],
  },
  {
    id: "nb_ch_05",
    minAge: 3,
    maxAge: 6,
    title: "Imaginary Friend Politics",
    emoji: "👻",
    description: "Your imaginary friend Cornelius has been accused by your parents of eating the last of the peanut butter.",
    choices: [
      {
        text: "Defend Cornelius vigorously",
        effects: { happiness: +10, smarts: -5 },
        outcome: "Cornelius is acquitted but placed on thin ice, which seems unjust for someone who doesn't exist.",
      },
      {
        text: "Blame Cornelius to save yourself",
        effects: { happiness: -5, smarts: +5 },
        outcome: "It works. You feel slightly guilty for one afternoon, then forget completely.",
      },
      {
        text: "Confess it was you all along",
        effects: { happiness: -5, smarts: +10 },
        outcome: "Your parents look simultaneously proud and annoyed, a face you will see many more times in life.",
      },
    ],
  },
  {
    id: "nb_ch_06",
    minAge: 6,
    maxAge: 9,
    title: "The Loose Tooth Economy",
    emoji: "🦷",
    description: "Your tooth is hanging by a thread and your classmates are offering various horrifying extraction services.",
    choices: [
      {
        text: "Let Jake pull it with a string",
        effects: { health: -5, happiness: +5, money: +5 },
        outcome: "It works immediately and spectacularly; you are a hero at lunch and the tooth fairy delivers.",
      },
      {
        text: "Wiggle it yourself obsessively",
        effects: { health: +5, happiness: -5 },
        outcome: "Three days later it falls out into your applesauce, which is somehow worse.",
      },
      {
        text: "Ask the teacher",
        effects: { happiness: -5, smarts: +5 },
        outcome: "She calls your mother, who arrives with a tissue and a level of enthusiasm you find disturbing.",
      },
    ],
  },
  {
    id: "nb_ch_07",
    minAge: 8,
    maxAge: 12,
    title: "The Science Fair Arms Race",
    emoji: "🔬",
    description: "The science fair is in two weeks and Marcus has already announced his project involves a working volcano the size of a golden retriever.",
    choices: [
      {
        text: "Build a bigger volcano",
        effects: { happiness: +10, smarts: +5, money: -5 },
        outcome: "Yours erupts magnificently onto the principal's blazer; you place second, which feels like first.",
      },
      {
        text: "Pivot to a thoughtful plant-growth study",
        effects: { happiness: -5, smarts: +15 },
        outcome: "The judge, a botanist, awards you first place and you feel the hollow triumph of winning on technicality.",
      },
      {
        text: "Do nothing and present a poster",
        effects: { happiness: +5, smarts: -10 },
        outcome: "Your poster features a hand-drawn cell and the phrase 'Cells are important.' You receive a participation ribbon.",
      },
    ],
  },
  {
    id: "nb_ch_08",
    minAge: 5,
    maxAge: 9,
    title: "Dog Day Afternoon",
    emoji: "🐕",
    description: "The family dog has eaten your homework, your left shoe, and is currently eyeing your backpack with professional interest.",
    choices: [
      {
        text: "Use the dog as your excuse",
        effects: { happiness: +5, smarts: -5 },
        outcome: "Your teacher has heard this before — but the chewed-up worksheet you produce is genuinely convincing.",
      },
      {
        text: "Redo the homework at midnight",
        effects: { health: -10, smarts: +10 },
        outcome: "You submit perfect work on time and spend all of third period asleep on your desk.",
      },
      {
        text: "Hide the dog in the yard and say nothing",
        effects: { health: +5, happiness: -5 },
        outcome: "The dog escapes, eats the neighbor's garden, and somehow this becomes your problem too.",
      },
    ],
  },
  {
    id: "nb_ch_09",
    minAge: 4,
    maxAge: 8,
    title: "Bedtime Monster Negotiations",
    emoji: "👾",
    description: "There is definitely something under your bed and it has been there since Tuesday.",
    choices: [
      {
        text: "Negotiate with it diplomatically",
        effects: { happiness: +10, smarts: +5 },
        outcome: "You establish a non-aggression pact and sleep surprisingly well; the monster respects boundaries.",
      },
      {
        text: "Run screaming to your parents' room",
        effects: { health: +5, happiness: -5 },
        outcome: "Dad checks under the bed, finds a forgotten juice box, and tucks you back in with minimal eye contact.",
      },
      {
        text: "Build a flashlight perimeter",
        effects: { happiness: +5, smarts: +10 },
        outcome: "You learn basic defensive strategy and drain every battery in the house by morning.",
      },
      {
        text: "Dare it to show itself",
        effects: { health: -100, happiness: -50 },
        outcome: "It does. Turns out it was a very large raccoon. This is the last entry in your diary.",
      },
    ],
  },
  {
    id: "nb_ch_10",
    minAge: 7,
    maxAge: 11,
    title: "Chore Chart Insurgency",
    emoji: "🧹",
    description: "Mom has introduced a chore chart with a color-coded reward system and your assigned task is 'general tidying,' which covers an alarming amount of ground.",
    choices: [
      {
        text: "Do all chores with suspicious enthusiasm",
        effects: { happiness: +5, smarts: +5, money: +8 },
        outcome: "You earn your allowance, a confused look from your mother, and a temporary upgrade to 'responsible one.'",
      },
      {
        text: "Do the minimum and hide the rest",
        effects: { happiness: +5, money: +3 },
        outcome: "Mom finds the pile behind your door three days later; your allowance suffers a brief recession.",
      },
      {
        text: "Sub-contract to your sibling for half pay",
        effects: { happiness: +10, smarts: +10, money: +3 },
        outcome: "Your sibling does a worse job; you pocket half and learn the essence of middle management.",
      },
    ],
  },
  {
    id: "nb_ch_11",
    minAge: 5,
    maxAge: 10,
    title: "The Cafeteria Trade Market",
    emoji: "🥪",
    description: "Your lunch contains celery sticks and a sandwich on the wrong bread, but Tyler across the table has Gushers and a Lunchable.",
    choices: [
      {
        text: "Propose a straight trade",
        effects: { health: -5, happiness: +10 },
        outcome: "Tyler accepts; you eat forty-seven grams of sugar and briefly feel like a Wall Street trader.",
      },
      {
        text: "Eat your own lunch sadly",
        effects: { health: +5, happiness: -10 },
        outcome: "You are nutritionally superior and completely miserable about it.",
      },
      {
        text: "Barter strategically across multiple tables",
        effects: { happiness: +15, smarts: +10 },
        outcome: "Through three lateral trades you acquire a Rice Krispies Treat, which was the goal all along.",
      },
    ],
  },
  {
    id: "nb_ch_12",
    minAge: 6,
    maxAge: 12,
    title: "Sibling Courtroom Drama",
    emoji: "⚖️",
    description: "Your sibling has broken something that you may or may not have also touched, and your parents are now conducting an investigation.",
    choices: [
      {
        text: "Maintain your innocence completely",
        effects: { happiness: -5, smarts: +5 },
        outcome: "The truth never emerges; you live in a cold détente with your sibling for approximately two weeks.",
      },
      {
        text: "Confess partial involvement",
        effects: { happiness: +5, smarts: +10 },
        outcome: "Your honesty earns you a lighter sentence; sibling gets the full consequence and does not speak to you at dinner.",
      },
      {
        text: "Pin it entirely on the sibling",
        effects: { health: -5, happiness: +10 },
        outcome: "It works in the short term, but your sibling has a very long memory and you have left your room vulnerable.",
      },
    ],
  },
  {
    id: "nb_ch_13",
    minAge: 8,
    maxAge: 12,
    title: "The Talent Show Commitment",
    emoji: "🎤",
    description: "You have signed up for the school talent show. The performance is in four days and you have not yet identified your talent.",
    choices: [
      {
        text: "Perform a magic trick",
        effects: { happiness: +5, looks: +5 },
        outcome: "You pull the wrong end of the rope and the trick fails magnificently; the crowd loves you anyway.",
      },
      {
        text: "Lip sync to your favorite song",
        effects: { happiness: +10, looks: +5 },
        outcome: "You absolutely commit to the performance; the PTA is unsure how to react to your level of intensity.",
      },
      {
        text: "Drop out and fake sick",
        effects: { health: -5, happiness: -10 },
        outcome: "You dodge the show but must listen to everyone else's stories for weeks; this is its own punishment.",
      },
      {
        text: "Teach yourself a recorder song overnight",
        effects: { health: -10, happiness: -5, smarts: +5 },
        outcome: "Hot Cross Buns at 11 p.m. is not technically forbidden, but the neighbors will remember.",
      },
    ],
  },
  {
    id: "nb_ch_14",
    minAge: 3,
    maxAge: 6,
    title: "First Day Feelings",
    emoji: "🎒",
    description: "It is your first day of school and the classroom smells like crayons, mild anxiety, and someone's pb&j that already leaked.",
    choices: [
      {
        text: "Introduce yourself to everyone immediately",
        effects: { happiness: +10, smarts: +5 },
        outcome: "By snack time you have three friends, two enemies, and a firm grasp on classroom politics.",
      },
      {
        text: "Stay near the teacher at all times",
        effects: { happiness: -5, smarts: +5 },
        outcome: "Safe, uneventful, and slightly lonely — you learn your colors and the names of no one.",
      },
      {
        text: "Cry until someone familiar appears",
        effects: { health: +5, happiness: -10 },
        outcome: "The aide gives you a graham cracker. This works better than expected and you file this strategy away.",
      },
    ],
  },
  {
    id: "nb_ch_15",
    minAge: 9,
    maxAge: 12,
    title: "The Note-Passing Incident",
    emoji: "📝",
    description: "You are passing a note to your best friend when Mr. Delacroix intercepts it with the practiced ease of a man who has seen everything.",
    choices: [
      {
        text: "Beg him not to read it aloud",
        effects: { happiness: -10, looks: -5 },
        outcome: "He reads it aloud. The note concerned who smells like cheese. Everyone now knows.",
      },
      {
        text: "Pretend it isn't yours",
        effects: { happiness: -5, smarts: -5 },
        outcome: "Your handwriting has a signature star where the 'i' should be. It is clearly yours.",
      },
      {
        text: "Own it with complete confidence",
        effects: { happiness: +5, looks: +10 },
        outcome: "Inexplicably, the entire class respects you more for not flinching; Mr. Delacroix is briefly confused.",
      },
    ],
  },
  {
    id: "nb_ch_16",
    minAge: 4,
    maxAge: 8,
    title: "Bath Time Negotiations",
    emoji: "🛁",
    description: "Your parents have determined that you need a bath. You have determined otherwise. There is a standoff.",
    choices: [
      {
        text: "Comply and end the conflict",
        effects: { health: +5, happiness: -5 },
        outcome: "You are clean, defeated, and eligible for the good shampoo.",
      },
      {
        text: "Flee and hide under the bed",
        effects: { health: -5, happiness: +5 },
        outcome: "You are found seventeen minutes later and are no cleaner for the effort.",
      },
      {
        text: "Negotiate for extra bubbles and toys",
        effects: { happiness: +10, smarts: +5 },
        outcome: "You come out ahead on bath accessories, which is the best possible outcome here.",
      },
    ],
  },
  {
    id: "nb_ch_17",
    minAge: 6,
    maxAge: 10,
    title: "The Treehouse Summit",
    emoji: "🌳",
    description: "The neighborhood kids have built a clubhouse and there is already a dispute about who is president, what the rules are, and whether Derek can even join.",
    choices: [
      {
        text: "Run for president",
        effects: { happiness: +15, smarts: +5 },
        outcome: "You win by two votes and immediately face a constitutional crisis involving snack distribution.",
      },
      {
        text: "Write the rulebook",
        effects: { happiness: +5, smarts: +15 },
        outcome: "Your rules are technically binding and everyone hates at least two of them, which is how laws work.",
      },
      {
        text: "Advocate for Derek",
        effects: { happiness: +10, smarts: +5 },
        outcome: "Derek is admitted on probation; he immediately breaks the no-shoes rule and you look like a fool.",
      },
      {
        text: "Start a rival club",
        effects: { happiness: +10, smarts: +10 },
        outcome: "Your club has better snacks and worse infrastructure; three members defect within a week.",
      },
    ],
  },
  {
    id: "nb_ch_18",
    minAge: 5,
    maxAge: 9,
    title: "Pet Fish Mortality",
    emoji: "🐠",
    description: "Bubbles the goldfish is floating at the top of the tank in a way that suggests he has retired from swimming permanently.",
    choices: [
      {
        text: "Tell your parents immediately",
        effects: { happiness: -5, smarts: +5 },
        outcome: "Dad flushes Bubbles with quiet ceremony; you receive a small, grief-flavored ice cream.",
      },
      {
        text: "Pretend Bubbles is sleeping",
        effects: { happiness: -10, smarts: -5 },
        outcome: "This works for approximately four hours before the smell makes it untenable.",
      },
      {
        text: "Hold a full funeral service",
        effects: { happiness: +5, smarts: +5 },
        outcome: "You give a moving eulogy. Mom cries. Bubbles would have wanted this — probably.",
      },
      {
        text: "Immediately ask for a replacement",
        effects: { happiness: +10, looks: -5 },
        outcome: "Mom looks at you for a very long time before agreeing. You name the new fish Bubbles II without irony.",
      },
    ],
  },
  {
    id: "nb_ch_19",
    minAge: 7,
    maxAge: 12,
    title: "The Spelling Bee Semifinals",
    emoji: "🐝",
    description: "You are at the microphone, the auditorium is silent, and the word is 'necessary' — a word you have never truly trusted.",
    choices: [
      {
        text: "Spell it confidently, wrong",
        effects: { happiness: -10, looks: -5 },
        outcome: "You miss on the second 's' and discover that an auditorium can be simultaneously quiet and devastating.",
      },
      {
        text: "Ask for it in a sentence",
        effects: { happiness: -5, smarts: +5 },
        outcome: "The sentence reveals nothing useful, but you buy yourself fifteen seconds of dignity.",
      },
      {
        text: "Spell it correctly",
        effects: { happiness: +15, smarts: +15 },
        outcome: "You advance to the finals on a word that has felled greater spellers; the mnemonic your dad taught you works.",
      },
    ],
  },
  {
    id: "nb_ch_20",
    minAge: 4,
    maxAge: 7,
    title: "Crayon Diplomacy",
    emoji: "🖍️",
    description: "There is only one red crayon and two children who need it desperately. You are one of them.",
    choices: [
      {
        text: "Grab it first",
        effects: { happiness: +5, looks: -10 },
        outcome: "You have the crayon; you do not have anyone who will sit next to you at craft time.",
      },
      {
        text: "Offer to share and take turns",
        effects: { happiness: +10, smarts: +5 },
        outcome: "The teacher notices and praises you loudly; this is either wonderful or humiliating depending on your mood.",
      },
      {
        text: "Use orange and call it artistic",
        effects: { happiness: +5, smarts: +10 },
        outcome: "Your orange sunset is called 'experimental' by the teacher, which turns out to be a compliment.",
      },
    ],
  },
  {
    id: "nb_ch_21",
    minAge: 8,
    maxAge: 12,
    title: "The Forbidden Dare",
    emoji: "⚡",
    description: "At Sara's birthday party, someone has proposed a dare involving the backyard fence, an inflatable pool, and what can only be described as ambition.",
    choices: [
      {
        text: "Take the dare",
        effects: { health: -100, happiness: -50 },
        outcome: "The fence is taller than it looked and the pool is smaller; your birthday party era ends here.",
      },
      {
        text: "Decline and accept the mild social cost",
        effects: { happiness: -5, smarts: +10 },
        outcome: "Three people call you a coward; you go home with your skeleton intact, which was the right call.",
      },
      {
        text: "Counter-propose a safer dare",
        effects: { happiness: +10, smarts: +10 },
        outcome: "Your dare — eating two spoonfuls of hot sauce — becomes the actual dare everyone does and you are briefly legendary.",
      },
    ],
  },
  {
    id: "nb_ch_22",
    minAge: 5,
    maxAge: 10,
    title: "Report Card Reckoning",
    emoji: "📋",
    description: "Report card day. You have had better semesters. The card is in your backpack and your parents are home early.",
    choices: [
      {
        text: "Present it immediately and honestly",
        effects: { happiness: -10, smarts: +10 },
        outcome: "The conversation is long and features a whiteboard. It is everything you feared and you somehow feel better after.",
      },
      {
        text: "Lose it in the backpack for a few days",
        effects: { happiness: +5, smarts: -10 },
        outcome: "It surfaces naturally at the worst moment — while Dad is looking for a pen — and the delay makes it worse.",
      },
      {
        text: "Negotiate the conversation over a good dinner",
        effects: { happiness: +5, smarts: +5 },
        outcome: "You time the reveal during dessert; their moods are genuinely better and the outcome is more lenient.",
      },
    ],
  },
  {
    id: "nb_te_01",
    minAge: 13,
    maxAge: 15,
    title: "The Lunch Table Dilemma",
    emoji: "🍱",
    description: "You stand in the cafeteria holding a tray of mystery meat and reconstituted mashed potatoes. The jocks, the theater kids, and the chess club all have open seats — each table a social contract you can't unread.",
    choices: [
      {
        text: "Sit with the jocks",
        effects: { happiness: +5, smarts: -5 },
        outcome: "You laugh at jokes you don't understand and spend the next three weeks pretending to care about stats.",
      },
      {
        text: "Join the theater kids",
        effects: { happiness: +10, smarts: +5 },
        outcome: "They immediately cast you in a one-act play you've never heard of — you've made friends and enemies simultaneously.",
      },
      {
        text: "Sit with the chess club",
        effects: { happiness: -5, smarts: +10 },
        outcome: "You learn the Sicilian Defense in twenty minutes and nothing about being cool.",
      },
      {
        text: "Eat alone outside",
        effects: { happiness: -8, smarts: +3 },
        outcome: "You finish your book, your lunch, and your illusions about high school all at once.",
      },
    ],
  },
  {
    id: "nb_te_02",
    minAge: 13,
    maxAge: 17,
    title: "The Viral Moment",
    emoji: "📱",
    description: "Someone filmed you doing something embarrassing in the hallway — tripping, laughing with food in your mouth, or possibly both — and posted it to social media. It has 400 views and climbing.",
    choices: [
      {
        text: "Lean into it and make a follow-up video",
        effects: { happiness: +8, looks: +3 },
        outcome: "The second video gets twice the views and you discover that self-deprecation is basically a personality.",
      },
      {
        text: "Demand they delete it",
        effects: { happiness: -5, smarts: +3 },
        outcome: "They delete it, screencap it, and post the screencap — you have learned about the internet the hard way.",
      },
      {
        text: "Ignore it entirely",
        effects: { happiness: -3 },
        outcome: "The clip fades in four days and you spend those four days pretending it doesn't exist with extraordinary dedication.",
      },
    ],
  },
  {
    id: "nb_te_03",
    minAge: 14,
    maxAge: 17,
    title: "Sports Tryouts",
    emoji: "🏃",
    description: "Coach Dembowski is holding tryouts for the varsity team, and your gym teacher — bless her heart — told you that you had 'potential,' which is the nicest lie adults tell.",
    choices: [
      {
        text: "Train hard and actually try out",
        effects: { health: +8, happiness: +5, smarts: -3 },
        outcome: "You make the JV squad, which is like winning a silver medal in an event only you entered.",
      },
      {
        text: "Show up unprepared and wing it",
        effects: { health: +3, happiness: -8 },
        outcome: "You do not make the team. Coach Dembowski wishes you well in your other pursuits.",
      },
      {
        text: "Skip tryouts and tell people you 'chose not to'",
        effects: { happiness: +3, smarts: -3 },
        outcome: "No one believes you, but no one can prove you wrong, which is a kind of victory.",
      },
    ],
  },
  {
    id: "nb_te_04",
    minAge: 13,
    maxAge: 15,
    title: "The First Crush",
    emoji: "💘",
    description: "Alex from third period has been occupying roughly 80% of your brainspace for six weeks now. You have written their name in a notebook, reconsidered it, and written it again in different handwriting.",
    choices: [
      {
        text: "Pass them a note",
        effects: { happiness: +10, looks: +3 },
        outcome: "They write back a smiley face and you spend the rest of the day analyzing its sincerity.",
      },
      {
        text: "Ask a friend to ask a friend",
        effects: { happiness: +5, smarts: -5 },
        outcome: "The message passes through four people and arrives as something unrecognizable — Alex thinks you want to trade lunches.",
      },
      {
        text: "Tell them directly how you feel",
        effects: { happiness: +12, looks: +5 },
        outcome: "They say they like you too, and your heart temporarily exits your body.",
      },
      {
        text: "Say nothing and move on",
        effects: { happiness: -5, smarts: +5 },
        outcome: "You develop a very mature understanding of yearning and a collection of sad playlists.",
      },
    ],
  },
  {
    id: "nb_te_05",
    minAge: 16,
    maxAge: 17,
    title: "Learning to Drive",
    emoji: "🚗",
    description: "Your parent sits in the passenger seat gripping the door handle with the intensity of someone who has made peace with mortality. The parking lot is empty. The car is running. The stakes feel enormous.",
    choices: [
      {
        text: "Drive cautiously and follow every instruction",
        effects: { happiness: +3, smarts: +5 },
        outcome: "You successfully complete a three-point turn and your parent exhales for the first time in forty minutes.",
      },
      {
        text: "Accelerate a little too enthusiastically",
        effects: { health: -10, happiness: -10, money: -200 },
        outcome: "You clip a shopping cart corral, dent the bumper, and earn a month of passenger-seat silence.",
      },
      {
        text: "Refuse to go above 5 mph",
        effects: { happiness: -5, smarts: +3 },
        outcome: "Technically flawless. Your parent suggests you might want to 'practice with more confidence' next time.",
      },
    ],
  },
  {
    id: "nb_te_06",
    minAge: 15,
    maxAge: 17,
    title: "The Part-Time Job",
    emoji: "🍟",
    description: "You've been hired at a local fast food restaurant, where you will wear a paper hat, smell of fryer oil, and learn more about humanity than any AP class can teach.",
    choices: [
      {
        text: "Work hard and impress the manager",
        effects: { happiness: +5, smarts: +3, money: +120 },
        outcome: "You're promoted to 'shift lead,' which comes with a laminated card and zero extra pay.",
      },
      {
        text: "Slack off and eat free fries",
        effects: { health: -5, happiness: +8, money: +80 },
        outcome: "You get paid, stay fed, and receive a formal warning about your 'attitude toward condiments.'",
      },
      {
        text: "Quit after one shift",
        effects: { happiness: +10, money: -20 },
        outcome: "The freedom is intoxicating until you realize you still owe your friend bus fare.",
      },
    ],
  },
  {
    id: "nb_te_07",
    minAge: 16,
    maxAge: 17,
    title: "Prom Night",
    emoji: "🎭",
    description: "It's prom season, and the hallways have become a theater of corsages, rejection, and elaborate promposal posters that will live forever in the school's Instagram archive.",
    choices: [
      {
        text: "Ask your crush with a grand gesture",
        effects: { happiness: +13, looks: +5, money: -50 },
        outcome: "They say yes. You spend thirty dollars on balloons. Worth every cent.",
      },
      {
        text: "Go with a friend group",
        effects: { happiness: +10, money: -80 },
        outcome: "No drama, excellent photos, and you actually dance instead of standing near the punch bowl looking meaningful.",
      },
      {
        text: "Skip prom entirely",
        effects: { happiness: +5, smarts: +5 },
        outcome: "You stay home, watch a film, and construct a very convincing narrative about not caring that you are slightly proud of.",
      },
      {
        text: "Organize an afterparty",
        effects: { health: -5, happiness: +8, money: -30 },
        outcome: "Legendary. Also, someone spilled something on your parents' carpet — the secret dies with you.",
      },
    ],
  },
  {
    id: "nb_te_08",
    minAge: 13,
    maxAge: 16,
    title: "Peer Pressure at the Party",
    emoji: "🎉",
    description: "You're at a house party that's slightly larger than you were told it would be. Someone is offering you something you're not supposed to have, and five people are watching your face for your answer.",
    choices: [
      {
        text: "Decline and own it",
        effects: { health: +5, happiness: +3, smarts: +5 },
        outcome: "Exactly two people respect you for it. That turns out to be enough.",
      },
      {
        text: "Accept to fit in",
        effects: { health: -10, happiness: +5 },
        outcome: "You spend the rest of the night wondering if this is fun or if you just have to say it is.",
      },
      {
        text: "Pretend to take it and discard it",
        effects: { happiness: +3, smarts: +5 },
        outcome: "Oscar-worthy performance. You have deceived everyone and harmed no one — a rare achievement.",
      },
    ],
  },
  {
    id: "nb_te_09",
    minAge: 13,
    maxAge: 17,
    title: "The Identity Crisis",
    emoji: "🪞",
    description: "Over summer break you discovered a new aesthetic, a new musical genre, and possibly a new version of yourself. September is your runway.",
    choices: [
      {
        text: "Commit fully to the new look",
        effects: { happiness: +10, looks: +8, money: -60 },
        outcome: "Half the school is confused, half is intrigued — this is the best ratio you've ever had.",
      },
      {
        text: "Test the waters with one new element",
        effects: { happiness: +5, looks: +3 },
        outcome: "A single new jacket. Plausibly deniable. You are evolving at a responsible pace.",
      },
      {
        text: "Revert to your old look out of nerves",
        effects: { happiness: -8, smarts: +3 },
        outcome: "Safe, invisible, and vaguely haunted — you spend October quietly reconsidering.",
      },
    ],
  },
  {
    id: "nb_te_10",
    minAge: 14,
    maxAge: 17,
    title: "The Group Chat Drama",
    emoji: "💬",
    description: "Someone screenshotted a private message you sent, added a comment that strips all context from it, and dropped it into the school group chat at 10:47 PM on a Tuesday.",
    choices: [
      {
        text: "Address it publicly and explain yourself",
        effects: { happiness: -5, smarts: +5 },
        outcome: "A reasonable clarification that approximately nobody reads because the next drama has already started.",
      },
      {
        text: "Mute the chat and wait it out",
        effects: { happiness: -3, smarts: +5 },
        outcome: "By Friday it's ancient history. Group chats have the memory of a goldfish on a sugar high.",
      },
      {
        text: "Screenshot something embarrassing about them back",
        effects: { happiness: +5, smarts: -8 },
        outcome: "Mutually assured social destruction. You are both fine and neither of you will admit it.",
      },
    ],
  },
  {
    id: "nb_te_11",
    minAge: 15,
    maxAge: 17,
    title: "The Rebellion Phase",
    emoji: "🖤",
    description: "You've decided that the rules in this house are deeply arbitrary and have begun staging a quiet domestic insurgency involving curfews, chores, and the volume of your music.",
    choices: [
      {
        text: "Sneak out at night",
        effects: { health: -5, happiness: +10 },
        outcome: "The freedom is genuine and the guilt is enormous. You're home by midnight and say nothing.",
      },
      {
        text: "Have a real conversation with your parents",
        effects: { happiness: +8, smarts: +8 },
        outcome: "They actually listen, extend your curfew by an hour, and ruin your rebellion entirely.",
      },
      {
        text: "Dye your hair an alarming color",
        effects: { happiness: +8, looks: +5, money: -25 },
        outcome: "Your parents don't love it. Your reflection absolutely does.",
      },
      {
        text: "Write a very long journal entry about freedom",
        effects: { happiness: +3, smarts: +5 },
        outcome: "Nothing changes except your understanding of yourself, which is, privately, quite a lot.",
      },
    ],
  },
  {
    id: "nb_te_12",
    minAge: 13,
    maxAge: 16,
    title: "The Science Fair",
    emoji: "🔬",
    description: "The district science fair is next week and you have a three-day extension, a half-formed hypothesis, and a partner who has contributed exactly one sticky note to this project.",
    choices: [
      {
        text: "Do the whole project yourself",
        effects: { happiness: -8, smarts: +10 },
        outcome: "You win second place. Your partner poses for the photo. You develop a refined sense of injustice.",
      },
      {
        text: "Force your partner to do their half",
        effects: { happiness: +5, smarts: +5 },
        outcome: "The negotiation is tense. The project is adequate. The partnership is a ruin.",
      },
      {
        text: "Just do the minimum to pass",
        effects: { happiness: +5, smarts: -3 },
        outcome: "A C+. The board is slightly crooked. The hypothesis is technically falsifiable.",
      },
    ],
  },
  {
    id: "nb_te_13",
    minAge: 14,
    maxAge: 17,
    title: "The Social Media Rabbit Hole",
    emoji: "📲",
    description: "It is 2 AM. You have been on your phone for three hours. You started looking at memes and somehow ended up watching a documentary about competitive dog grooming.",
    choices: [
      {
        text: "Put the phone down and sleep",
        effects: { health: +8, smarts: +3 },
        outcome: "Eight hours of sleep. You wake up and immediately pick up your phone, but still — progress.",
      },
      {
        text: "Keep going until 4 AM",
        effects: { health: -10, happiness: +3 },
        outcome: "You learn an enormous amount about competitive dog grooming and retain none of it by Thursday.",
      },
      {
        text: "Set up a screen time limit in your settings",
        effects: { health: +5, smarts: +5 },
        outcome: "You disable the limit seventeen minutes after enabling it, but the gesture was sincere.",
      },
    ],
  },
  {
    id: "nb_te_14",
    minAge: 15,
    maxAge: 17,
    title: "The Driving Test",
    emoji: "🪪",
    description: "The DMV is everything you imagined: fluorescent lighting, a tester named Gary who has made peace with indifference, and a parallel parking cone that seems personally invested in your failure.",
    choices: [
      {
        text: "Ace it on the first try",
        effects: { happiness: +15, smarts: +5 },
        outcome: "Gary circles 'Pass' without eye contact and you float out of the DMV a changed person.",
      },
      {
        text: "Fail and reschedule",
        effects: { happiness: -10, smarts: +5 },
        outcome: "The cone won this round. You practice daily for three weeks with a grim new purpose.",
      },
      {
        text: "Bribe Gary with a gas station muffin",
        effects: { happiness: -5, smarts: -10, money: -4 },
        outcome: "Gary reports you to his supervisor. You fail. The muffin was blueberry. None of this was worth it.",
      },
    ],
  },
  {
    id: "nb_te_15",
    minAge: 13,
    maxAge: 16,
    title: "The Talent Show",
    emoji: "🎤",
    description: "The school talent show signup sheet is on the wall and someone — you suspect your gym teacher — has written your name on it in pencil. It's erasable, technically.",
    choices: [
      {
        text: "Perform anyway and embrace the chaos",
        effects: { happiness: +12, looks: +5 },
        outcome: "You are not the best act. You are, somehow, the most memorable one.",
      },
      {
        text: "Erase your name quietly",
        effects: { happiness: +3, smarts: -3 },
        outcome: "Freedom. Also, mild regret every time you see the show mentioned in the school newsletter.",
      },
      {
        text: "Recruit friends and do a group act",
        effects: { happiness: +10, smarts: +3 },
        outcome: "Five people, three rehearsals, one unforgettable lip-sync. The principal does not look amused.",
      },
    ],
  },
  {
    id: "nb_te_16",
    minAge: 13,
    maxAge: 17,
    title: "The Parental Interrogation",
    emoji: "🪑",
    description: "Your parent sits you down at the kitchen table with the expression of someone who has been reading parenting blogs. They want to 'talk about your future.'",
    choices: [
      {
        text: "Engage sincerely",
        effects: { happiness: +8, smarts: +5 },
        outcome: "A surprisingly good conversation. You learn your parent was also lost at fifteen. Annoying but humanizing.",
      },
      {
        text: "Give vague, optimistic answers",
        effects: { happiness: +3, smarts: -3 },
        outcome: "They seem satisfied. You have committed to nothing. The future remains equally unclear.",
      },
      {
        text: "Get defensive and storm off",
        effects: { happiness: -8, smarts: -5 },
        outcome: "You feel victorious in your room for about four minutes, then just sort of guilty.",
      },
    ],
  },
  {
    id: "nb_te_17",
    minAge: 14,
    maxAge: 17,
    title: "The Cheating Temptation",
    emoji: "📋",
    description: "Finals are tomorrow. The kid next to you is waving their answer sheet like a flag of mercy. You have studied approximately one of the twelve chapters.",
    choices: [
      {
        text: "Look at their answers",
        effects: { happiness: +3, smarts: -8 },
        outcome: "You pass. The knowledge evaporates immediately. The guilt stays for a semester.",
      },
      {
        text: "Look away and guess",
        effects: { happiness: +5, smarts: +5 },
        outcome: "A C-minus, entirely your own, which feels weirdly better than you expected.",
      },
      {
        text: "Report the offer to the teacher",
        effects: { happiness: -8, smarts: +8 },
        outcome: "You are briefly the least popular person in the row. Your GPA is grateful.",
      },
    ],
  },
  {
    id: "nb_te_18",
    minAge: 14,
    maxAge: 16,
    title: "The First Heartbreak",
    emoji: "💔",
    description: "They broke up with you over text, which arrived at 3:17 PM on a Wednesday. You were in biology. You have not looked at a frog the same way since.",
    choices: [
      {
        text: "Eat ice cream and cry with a friend",
        effects: { health: -3, happiness: +8 },
        outcome: "Deeply therapeutic. You finish two pints and one episode of a show you were saving. Some wounds heal faster.",
      },
      {
        text: "Write them a long emotional message",
        effects: { happiness: -10, smarts: -5 },
        outcome: "You send it. They respond 'ok.' You begin composing a second message, which a friend physically removes from your hands.",
      },
      {
        text: "Throw yourself into a new hobby",
        effects: { happiness: +5, smarts: +8 },
        outcome: "You learn to paint, run a 5K, or reorganize your bedroom entirely. Healing is productive, apparently.",
      },
    ],
  },
  {
    id: "nb_te_19",
    minAge: 15,
    maxAge: 17,
    title: "The Dangerous Dare",
    emoji: "⚠️",
    description: "Someone at a party suggests climbing onto the roof of an abandoned building 'just to see.' The group is watching. The building looks structurally questionable at best.",
    choices: [
      {
        text: "Climb it to impress everyone",
        effects: { health: -100, happiness: +5 },
        outcome: "The roof does not hold. You were right that it was structurally questionable.",
      },
      {
        text: "Refuse and stand firm",
        effects: { health: +5, happiness: +3, smarts: +8 },
        outcome: "Two people call you boring. You are boring and alive, which is an excellent combination.",
      },
      {
        text: "Suggest a safer alternative to look cool",
        effects: { happiness: +8, smarts: +5 },
        outcome: "You redirect the group to the parking garage next door. Same vibes, fewer structural concerns.",
      },
    ],
  },
  {
    id: "nb_te_20",
    minAge: 13,
    maxAge: 15,
    title: "The Awkward School Dance",
    emoji: "🪩",
    description: "The gym has been transformed into something resembling a nightclub by someone who has never been to a nightclub. A disco ball throws light across faces too young to know what to do with it.",
    choices: [
      {
        text: "Ask someone to dance",
        effects: { happiness: +12, looks: +5 },
        outcome: "They say yes. Neither of you know what to do with your hands. It is the best seven minutes of the year.",
      },
      {
        text: "Stick to the wall and observe",
        effects: { happiness: -5, smarts: +5 },
        outcome: "You develop keen social observation skills and a narrative about 'not being a dancer' that will follow you for years.",
      },
      {
        text: "Leave early and eat at a diner",
        effects: { happiness: +10, money: -12 },
        outcome: "The pancakes are perfect. Three other kids had the same idea. A different kind of social bonding occurs.",
      },
      {
        text: "Dance wildly regardless of anyone",
        effects: { happiness: +13, looks: -5 },
        outcome: "Deeply committed. Absolutely uncoordinated. Everyone remembers you, mostly fondly.",
      },
    ],
  },
  {
    id: "nb_te_21",
    minAge: 15,
    maxAge: 17,
    title: "Side Hustle Startup",
    emoji: "💸",
    description: "You've had an idea: resell thrift store finds online. Your garage is your warehouse. Your phone is your storefront. The hustle is real and faintly embarrassing.",
    choices: [
      {
        text: "Invest time and scale it properly",
        effects: { happiness: +8, smarts: +8, money: +200 },
        outcome: "You net two hundred dollars in a month and spend half of it immediately on more inventory.",
      },
      {
        text: "Sell a few things casually",
        effects: { happiness: +5, money: +60 },
        outcome: "Sixty dollars, two weeks of waiting for buyers, and a permanent suspicion of shipping estimates.",
      },
      {
        text: "Give up after the first confusing tax form",
        effects: { smarts: +5, money: -10 },
        outcome: "You learn what a 1099 is at sixteen. Most people don't find out until they're crying at TurboTax.",
      },
    ],
  },
  {
    id: "nb_te_22",
    minAge: 13,
    maxAge: 17,
    title: "The Clique Betrayal",
    emoji: "🐍",
    description: "Your friend group has fractured over something that started as a meme and escalated into a referendum on loyalty. You are being asked to pick a side by people who will be strangers to you in ten years.",
    choices: [
      {
        text: "Stay loyal to your original friends",
        effects: { happiness: +5, smarts: +3 },
        outcome: "You keep your people. The drama resolves in two weeks. You were on the right side of history.",
      },
      {
        text: "Switch alliances for social gain",
        effects: { happiness: +8, smarts: -8 },
        outcome: "The new group accepts you warmly. Your old friends do not forget. You are now fluent in regret.",
      },
      {
        text: "Refuse to pick a side",
        effects: { happiness: -5, smarts: +8 },
        outcome: "Both groups are briefly annoyed at you, then ignore you, then it all blows over. Neutrality is underrated.",
      },
    ],
  },
  {
    id: "nb_ya_01",
    minAge: 18,
    maxAge: 22,
    title: "The Dorm Room Assignment",
    emoji: "🛏️",
    description: "You open the housing portal to find your roommate assignment: Chad Berkowitz, who lists his hobbies as 'grinding' and 'vibes.' His profile photo is a flexing mirror selfie.",
    choices: [
      {
        text: "Embrace the chaos",
        effects: { health: -5, happiness: +8 },
        outcome: "Chad turns out to be aggressively friendly and now you have protein powder in your cereal and the best arms of your life.",
      },
      {
        text: "Request a room transfer",
        effects: { happiness: +5, smarts: +3 },
        outcome: "Your new roommate is a quiet biochem major who keeps the room at 62°F and speaks exclusively in grant proposal language.",
      },
      {
        text: "Pre-emptively establish dominance",
        effects: { health: +5, happiness: -8 },
        outcome: "You rearrange the furniture before he arrives; Chad respects it, but now he calls you 'Alpha' unironically for four years.",
      },
    ],
  },
  {
    id: "nb_ya_02",
    minAge: 18,
    maxAge: 21,
    title: "The First Keg Party",
    emoji: "🍺",
    description: "Someone's older brother rented a house and the word 'rager' was used in the group chat without any irony whatsoever.",
    choices: [
      {
        text: "Drink freely and talk to strangers",
        effects: { health: -10, happiness: +12, smarts: -5 },
        outcome: "You made seven new friends, none of whose names you can fully recall, and woke up with someone's phone number written on your arm in Sharpie.",
      },
      {
        text: "Nurse one drink and people-watch",
        effects: { happiness: +5, smarts: +8 },
        outcome: "You observed enough human behavior to write a short story; your professor calls it 'devastatingly perceptive.'",
      },
      {
        text: "Shotgun a beer to impress someone",
        effects: { health: -15, happiness: +6, looks: -3 },
        outcome: "You impressed exactly nobody and spent forty minutes in a stranger's bathroom, but you did find a twenty on the floor.",
      },
      {
        text: "Leave early, get tacos",
        effects: { health: +5, happiness: +10, money: -8 },
        outcome: "The best decision of your college career; you're asleep by midnight and the tacos are transcendent.",
      },
    ],
  },
  {
    id: "nb_ya_03",
    minAge: 18,
    maxAge: 24,
    title: "The Dreaded Group Project",
    emoji: "📋",
    description: "Your professor assigns a group project worth 40% of your grade. Your group consists of you, someone who says 'I'm more of an ideas person,' and a third person who hasn't attended class since October.",
    choices: [
      {
        text: "Do the entire thing yourself",
        effects: { health: -5, happiness: -12, smarts: +10 },
        outcome: "You get an A, a stress twitch, and a deep, abiding contempt for collaboration that will follow you into the workforce.",
      },
      {
        text: "Divide tasks firmly and follow up",
        effects: { happiness: +5, smarts: +7 },
        outcome: "The ideas person contributes a font choice; the ghost submits a single slide at 11:58 PM; you still somehow get a B+.",
      },
      {
        text: "Email the professor about the situation",
        effects: { happiness: -5, smarts: +5 },
        outcome: "The professor replies 'group work mirrors the real world' and you feel, for the first time, genuinely menaced by academia.",
      },
    ],
  },
  {
    id: "nb_ya_04",
    minAge: 19,
    maxAge: 26,
    title: "The Dating App Match",
    emoji: "📱",
    description: "You match with someone whose profile lists Dostoevsky AND hot yoga, a combination you find either thrilling or deeply suspicious.",
    choices: [
      {
        text: "Craft a witty opening message",
        effects: { happiness: +8, smarts: +3 },
        outcome: "They respond with an equally witty message and you spend three weeks exchanging increasingly elaborate texts before meeting and finding you have nothing to say in person.",
      },
      {
        text: "Send a simple 'hey'",
        effects: { happiness: -3 },
        outcome: "They unmatch immediately, which honestly seems fair.",
      },
      {
        text: "Ask them out directly",
        effects: { happiness: +10, looks: +5 },
        outcome: "They respect the confidence; the date is genuinely good, and you learn what 'hot yoga' does to a person's discipline and also their calves.",
      },
    ],
  },
  {
    id: "nb_ya_05",
    minAge: 21,
    maxAge: 27,
    title: "The First Real Apartment",
    emoji: "🔑",
    description: "You sign a lease on a 480-square-foot apartment with a 'vintage' kitchen (the stove predates the internet) and a landlord who communicates exclusively through passive-aggressive Post-it notes.",
    choices: [
      {
        text: "Decorate it aggressively",
        effects: { happiness: +12, money: -200 },
        outcome: "Three IKEA trips and a string-light situation later, the place looks like a Spotify Wrapped ad and you couldn't be prouder.",
      },
      {
        text: "Keep it sparse and 'minimal'",
        effects: { happiness: +3, money: +50 },
        outcome: "You tell people you're minimalist; the truth is you own one pan and a beanbag chair and eating dinner feels like camping.",
      },
      {
        text: "Throw an immediate housewarming party",
        effects: { health: -8, happiness: +15, money: -150 },
        outcome: "The party is legendary; someone breaks the vintage stove and somehow it works better now.",
      },
    ],
  },
  {
    id: "nb_ya_06",
    minAge: 22,
    maxAge: 28,
    title: "First Day at the Real Job",
    emoji: "💼",
    description: "You show up seven minutes early in business casual, clutching a coffee you bought specifically to look occupied, and discover that your desk is next to the office's loudest chewer.",
    choices: [
      {
        text: "Introduce yourself to everyone",
        effects: { happiness: +10, smarts: +5 },
        outcome: "You learn twelve names, retain four, and accidentally call the VP by his assistant's name for the rest of the quarter.",
      },
      {
        text: "Keep your head down and work",
        effects: { happiness: -5, smarts: +10 },
        outcome: "Your manager says you're 'very focused' which you later learn is code for 'we don't know your name yet.'",
      },
      {
        text: "Complain about the loud chewer on day one",
        effects: { happiness: -15, smarts: -8 },
        outcome: "The chewer is the founder's nephew; you are reassigned to the corner desk by the server room.",
      },
      {
        text: "Buy the whole team coffee",
        effects: { happiness: +12, money: -60 },
        outcome: "You are immediately beloved and also slightly broke, having misread how large the team was.",
      },
    ],
  },
  {
    id: "nb_ya_07",
    minAge: 22,
    maxAge: 29,
    title: "The Quarter-Life Crisis",
    emoji: "🌀",
    description: "At 3 AM on a Tuesday you find yourself googling 'is it too late to become a marine biologist' and then 'can adults be adopted by better families.'",
    choices: [
      {
        text: "Journal about your feelings",
        effects: { happiness: +6, smarts: +5 },
        outcome: "You fill seventeen pages with surprisingly lucid self-analysis and decide to sign up for one community class, which is either growth or procrastination.",
      },
      {
        text: "Call your parents",
        effects: { health: +3, happiness: +5 },
        outcome: "Your mom tells you she had the same crisis at your age and got through it; this helps and also somehow makes it worse.",
      },
      {
        text: "Book a spontaneous solo trip",
        effects: { happiness: +15, smarts: +8, money: -800 },
        outcome: "Three days alone in a city you've never visited rewires something important; you come home changed and significantly poorer.",
      },
      {
        text: "Spiral deeper and research new careers at 4 AM",
        effects: { health: -8, happiness: -10, smarts: +3 },
        outcome: "By 5 AM you're enrolled in an online welding certification and asleep on your keyboard; the welding never happens.",
      },
    ],
  },
  {
    id: "nb_ya_08",
    minAge: 19,
    maxAge: 25,
    title: "The Terrible Roommate",
    emoji: "🧟",
    description: "Your roommate has started leaving dishes in the sink for periods that could be measured in geological time, and you've begun to suspect he eats your yogurt and then replaces it with yogurt he considers equivalent.",
    choices: [
      {
        text: "Have the difficult conversation",
        effects: { happiness: +8, smarts: +10 },
        outcome: "The talk is awkward for eleven minutes and then genuinely productive; the dishes situation improves by 60%, which is all anyone can reasonably hope for.",
      },
      {
        text: "Leave a passive-aggressive note",
        effects: { happiness: -5, smarts: -5 },
        outcome: "He leaves a passive-aggressive note in response; you are now pen pals who hate each other and live together.",
      },
      {
        text: "Label all your food with threatening notes",
        effects: { happiness: +5, smarts: -3 },
        outcome: "The yogurt theft stops; however, your roommate now invites his girlfriend to move in 'as a test.'",
      },
      {
        text: "Start looking for a new place",
        effects: { happiness: +10, money: -400 },
        outcome: "The new apartment has a dishwasher and you feel, for the first time, like a person who has their life together.",
      },
    ],
  },
  {
    id: "nb_ya_09",
    minAge: 20,
    maxAge: 27,
    title: "The Side Hustle",
    emoji: "💸",
    description: "Your friend texts you a link to an app that promises you can 'monetize your free time' doing micro-tasks, which is a very polite way to describe the gig economy.",
    choices: [
      {
        text: "Sign up and grind it",
        effects: { health: -5, happiness: -8, money: +120 },
        outcome: "After forty hours of data labeling you've made $120 and a deep appreciation for why people unionize.",
      },
      {
        text: "Start a small resale business instead",
        effects: { happiness: +8, smarts: +10, money: +250 },
        outcome: "You flip thrift store finds on resale apps; it barely scales but teaches you more about economics than three semesters of coursework.",
      },
      {
        text: "Ignore it and pick up an extra shift",
        effects: { happiness: -5, money: +80 },
        outcome: "Honest work, honest money, and an honest headache that ibuprofen only half-addresses.",
      },
    ],
  },
  {
    id: "nb_ya_10",
    minAge: 18,
    maxAge: 23,
    title: "Picking a Major",
    emoji: "🎓",
    description: "Your advisor informs you that you must declare a major by Friday or be assigned one algorithmically, and the algorithm, she implies, has a fondness for agronomy.",
    choices: [
      {
        text: "Follow your passion (arts/humanities)",
        effects: { happiness: +12, smarts: +8, money: -50 },
        outcome: "You write a thesis that makes your professor weep; you graduate with genuine intellectual depth and genuinely unclear employment prospects.",
      },
      {
        text: "Follow the money (business/STEM)",
        effects: { happiness: -5, smarts: +10, money: +100 },
        outcome: "The coursework is brutal but the internship is real and the starting salary makes your English-major friends quiet.",
      },
      {
        text: "Double major in both",
        effects: { health: -12, happiness: -8, smarts: +15 },
        outcome: "You graduate a semester late, slightly unhinged, and with credentials that confuse every recruiter you meet.",
      },
      {
        text: "Pick 'Undeclared' and delay the question",
        effects: { happiness: +5, smarts: -3 },
        outcome: "A bold strategy that works until junior year, when it stops working completely and immediately.",
      },
    ],
  },
  {
    id: "nb_ya_11",
    minAge: 22,
    maxAge: 29,
    title: "The Horrible Hangover",
    emoji: "🤢",
    description: "You wake up fully clothed, one shoe on, with the clear certainty that something important was said or done last night and the equally clear certainty that you cannot verify this.",
    choices: [
      {
        text: "Hydrate, rest, recover like an adult",
        effects: { health: +5, happiness: +3 },
        outcome: "You spend the day in quiet, dignified suffering and emerge by evening as a person who has learned absolutely nothing.",
      },
      {
        text: "Scroll through your texts to assess the damage",
        effects: { happiness: -10, smarts: +3 },
        outcome: "You texted your ex three times, your boss once, and somehow ordered a mandolin from an artisan website; the mandolin arrives Thursday.",
      },
      {
        text: "Hair of the dog: brunch with friends",
        effects: { health: -10, happiness: +10, money: -55 },
        outcome: "The eggs benedict are divine, the Bloody Mary is medicinal, and you've kicked the problem three hours into the future.",
      },
    ],
  },
  {
    id: "nb_ya_12",
    minAge: 21,
    maxAge: 28,
    title: "The Long-Distance Situation",
    emoji: "✈️",
    description: "You and the person you've been seeing for four months are about to live in different cities for at least a year, and you haven't yet named what this relationship actually is.",
    choices: [
      {
        text: "Make it official before the move",
        effects: { happiness: +10, smarts: +5 },
        outcome: "The relationship is now defined; this is either the best decision of the year or the setup for its most painful ending.",
      },
      {
        text: "'See how it goes' from 800 miles apart",
        effects: { health: -5, happiness: -8 },
        outcome: "'Seeing how it goes' turns out to be a full-time job with no benefits and a lot of time zone math.",
      },
      {
        text: "End it cleanly",
        effects: { health: +5, happiness: -5, smarts: +8 },
        outcome: "It hurts for a season and then quietly becomes the most mature thing you've done all year.",
      },
    ],
  },
  {
    id: "nb_ya_13",
    minAge: 23,
    maxAge: 29,
    title: "The Performance Review",
    emoji: "📊",
    description: "Your manager schedules a performance review and prefaces it with 'don't worry, it's mostly positive,' which is the corporate equivalent of 'we need to talk.'",
    choices: [
      {
        text: "Prepare a self-assessment and talking points",
        effects: { happiness: +8, smarts: +10, money: +300 },
        outcome: "You walk in prepared; your manager is visibly impressed; you leave with a raise that feels both earned and slightly insufficient.",
      },
      {
        text: "Wing it with confidence",
        effects: { happiness: +5, smarts: -3 },
        outcome: "Your confidence reads as self-awareness, and you get a satisfactory rating and a note about 'documentation habits.'",
      },
      {
        text: "Use it to ask for a promotion",
        effects: { happiness: +6, smarts: +8, money: +600 },
        outcome: "The boldness pays off — not fully, but partially, which in corporate terms means it worked.",
      },
      {
        text: "Cry a little, involuntarily",
        effects: { health: -5, happiness: -10 },
        outcome: "The review was genuinely positive; the crying was not planned; your manager now calls you 'passionate' in a way that is both kind and slightly wary.",
      },
    ],
  },
  {
    id: "nb_ya_14",
    minAge: 19,
    maxAge: 25,
    title: "The Study Abroad Decision",
    emoji: "🌍",
    description: "The study abroad office sends an email with the subject line 'Your Future Awaits' and a photograph of someone eating gelato on a cobblestone street in a way that looks suspiciously like an ad.",
    choices: [
      {
        text: "Apply immediately",
        effects: { happiness: +15, smarts: +12, money: -1200 },
        outcome: "Six months abroad rearranges your entire understanding of what a life can look like, and the gelato is, in fact, excellent.",
      },
      {
        text: "Decide it's not practical right now",
        effects: { happiness: -5, smarts: +5, money: +200 },
        outcome: "Practically speaking, you're correct; the feeling of having chosen correctly will take a few years to arrive.",
      },
      {
        text: "Apply but then panic and defer",
        effects: { happiness: -8, smarts: -3 },
        outcome: "You defer, then the deferral window closes, and you tell people you 'considered' studying abroad, which is technically true.",
      },
    ],
  },
  {
    id: "nb_ya_15",
    minAge: 22,
    maxAge: 29,
    title: "The Viral Tweet",
    emoji: "🐦",
    description: "A joke you posted at 1 AM about your job — specifically about a species of corporate email you find contemptible — gets 40,000 likes while you're asleep.",
    choices: [
      {
        text: "Lean in and grow the account",
        effects: { happiness: +10, smarts: +5, money: +80 },
        outcome: "You gain followers and are briefly a micro-influencer in the 'dry workplace humor' niche, which is a real niche.",
      },
      {
        text: "Delete it before your boss sees it",
        effects: { happiness: -5, smarts: +5 },
        outcome: "Too late — it's been screenshotted, but nothing happens; this feels like surviving a car crash and you are aware of your luck.",
      },
      {
        text: "Ignore it and go back to sleep",
        effects: { health: +5, happiness: +8 },
        outcome: "The tweet fades in three days; you lose nothing and your sleep schedule remains the most intact of your entire generation.",
      },
    ],
  },
  {
    id: "nb_ya_16",
    minAge: 20,
    maxAge: 26,
    title: "The Broke Era",
    emoji: "🍜",
    description: "There are six days until payday, forty dollars in your account, and you've just discovered the stove burner that actually works requires holding it down for thirty seconds or it clicks off.",
    choices: [
      {
        text: "Ramen budget: embrace it philosophically",
        effects: { health: -8, happiness: +5, money: +20 },
        outcome: "You develop strong opinions on ramen brands and a loose understanding of flavor chemistry; it's somehow a good memory later.",
      },
      {
        text: "Ask a parent for a small loan",
        effects: { happiness: -8, money: +150 },
        outcome: "They send it without judgment but also with a spreadsheet template titled 'Monthly Budget (Simple Version).'",
      },
      {
        text: "Sell something online",
        effects: { happiness: +3, smarts: +5, money: +90 },
        outcome: "You sell a jacket, two textbooks, and a Bluetooth speaker you forgot you owned; the marketplace algorithms are dark and effective.",
      },
      {
        text: "Eat at a friend's apartment every night",
        effects: { health: +5, happiness: +10, money: +30 },
        outcome: "Your friends feed you generously; you repay this over the next five years in various currencies of loyalty.",
      },
    ],
  },
  {
    id: "nb_ya_17",
    minAge: 21,
    maxAge: 28,
    title: "The Friend Group Fracture",
    emoji: "💔",
    description: "Two of your closest friends have started dating each other and, three months later, have stopped dating each other in a manner that requires everyone else to choose geometry.",
    choices: [
      {
        text: "Refuse to take sides",
        effects: { happiness: -5, smarts: +10 },
        outcome: "Both of them are briefly annoyed at your neutrality and then, eventually, grateful for it; you are the Switzerland of this friend group.",
      },
      {
        text: "Side with your oldest friend",
        effects: { happiness: +5, smarts: -5 },
        outcome: "Loyalty wins; you lose the other friend for a year and then slowly get them back when everyone has processed.",
      },
      {
        text: "Attempt to mediate a reconciliation",
        effects: { health: -5, happiness: -10, smarts: +8 },
        outcome: "Your mediation session goes three hours and resolves nothing; you are now the group therapist without a license or compensation.",
      },
    ],
  },
  {
    id: "nb_ya_18",
    minAge: 23,
    maxAge: 29,
    title: "The Startup Pitch",
    emoji: "🚀",
    description: "A friend with very strong eye contact and a slide deck about 'disrupting the $400 billion X industry' needs a co-founder and has selected you with the energy of someone who has read exactly one biography of Elon Musk.",
    choices: [
      {
        text: "Join as co-founder",
        effects: { happiness: +10, smarts: +12, money: -300 },
        outcome: "The startup fails in eleven months and generates the single best material for future cocktail party stories you will ever have.",
      },
      {
        text: "Offer to advise but keep your day job",
        effects: { happiness: +5, smarts: +8 },
        outcome: "A wise hedge; you get the education without the burn rate and they respect you for the boundary, mostly.",
      },
      {
        text: "Politely decline",
        effects: { happiness: +3, smarts: +5 },
        outcome: "The startup raises a seed round six months later; you spend one week reconsidering every decision you've ever made.",
      },
      {
        text: "Invest your savings in it",
        effects: { happiness: -8, smarts: -5, money: -800 },
        outcome: "The startup pivots twice and then becomes a Google Sheets template business; your $800 is not returned.",
      },
    ],
  },
  {
    id: "nb_ya_19",
    minAge: 18,
    maxAge: 24,
    title: "The Campus Protest",
    emoji: "✊",
    description: "A protest outside the administration building has grown from a handful of students with a handwritten banner to a fully equipped media event with its own Spotify playlist.",
    choices: [
      {
        text: "Join and march",
        effects: { happiness: +10, smarts: +8 },
        outcome: "You feel the specific electricity of collective action for the first time; the administration releases a statement promising to 'review concerns.'",
      },
      {
        text: "Watch from the library steps with coffee",
        effects: { happiness: +3, smarts: +5 },
        outcome: "The observer position teaches you something about how change happens; it also teaches you that the playlist has some genuinely great tracks.",
      },
      {
        text: "Write a column in the student paper about it",
        effects: { happiness: +5, smarts: +12 },
        outcome: "The column earns you a minor campus reputation and one angry letter from an alumnus who graduated before email.",
      },
    ],
  },
  {
    id: "nb_ya_20",
    minAge: 24,
    maxAge: 29,
    title: "The 'We Should Catch Up' Text",
    emoji: "📨",
    description: "An old friend you haven't spoken to in two years texts 'we should catch up!' which can mean anything from genuine warmth to an MLM recruitment.",
    choices: [
      {
        text: "Respond enthusiastically and plan something",
        effects: { health: +5, happiness: +10 },
        outcome: "It's genuine; dinner is two hours of warm re-connection and you remember why you were friends in the first place.",
      },
      {
        text: "Reply vaguely and let it drift",
        effects: { happiness: -5 },
        outcome: "The conversation dies in the 'we should find a time!' limbo where 40% of adult friendships quietly go to rest.",
      },
      {
        text: "Ask directly what they've been up to first",
        effects: { happiness: +5, smarts: +8 },
        outcome: "Smart reconnaissance: they are genuinely just a person who misses you and not, in fact, selling essential oils.",
      },
      {
        text: "Ignore it",
        effects: { happiness: -8, smarts: -3 },
        outcome: "You regret it approximately four months later when you see their wedding photos on social media and realize you weren't invited.",
      },
    ],
  },
  {
    id: "nb_ya_21",
    minAge: 20,
    maxAge: 27,
    title: "The 3 AM Drive",
    emoji: "🌙",
    description: "Your friend calls you at 3 AM, upset about something large and unspecified, and asks if you'll just drive around for a while.",
    choices: [
      {
        text: "Get in the car, no questions",
        effects: { health: -8, happiness: +12 },
        outcome: "You drive for two hours in comfortable mostly-silence; this is one of those nights that becomes a fixed point in a friendship.",
      },
      {
        text: "Talk them through it on the phone instead",
        effects: { happiness: +5, smarts: +5 },
        outcome: "It's good enough; they feel heard; you stay in bed; everyone gets some sleep, which is also a form of love.",
      },
      {
        text: "Accidentally fall asleep and miss the call",
        effects: { health: +5, happiness: -10 },
        outcome: "You wake to three follow-up texts and a guilt that will take two sincere apologies and a very good breakfast to fully resolve.",
      },
    ],
  },
  {
    id: "nb_ya_22",
    minAge: 25,
    maxAge: 29,
    title: "The Night Out Gone Wrong",
    emoji: "🚨",
    description: "It's 1 AM, you've lost the group, your phone is at 4%, and you have a strong feeling the bar you're standing outside is the wrong bar.",
    choices: [
      {
        text: "Use the last 4% to call someone",
        effects: { health: +5, happiness: +5 },
        outcome: "Your friend answers, finds you on Find My, and you are reunited outside the correct bar with six minutes to spare before last call.",
      },
      {
        text: "Ask a stranger for directions",
        effects: { happiness: +3, smarts: +5 },
        outcome: "The stranger is kind, helpful, and slightly concerned about you; you make it back; you tip well for the rest of your life because of this.",
      },
      {
        text: "Wander confidently in a random direction",
        effects: { health: -100, happiness: -100 },
        outcome: "You walked into the road mid-thought about whether you left the stove on; the answer, it turns out, was yes, but you never made it home to confirm.",
      },
    ],
  },
  {
    id: "nb_ya_23",
    minAge: 21,
    maxAge: 29,
    title: "The Unexpected Windfall",
    emoji: "💰",
    description: "A grandparent you barely knew has left you $3,000 in a will, with a handwritten note that says only 'spend it on something real.'",
    choices: [
      {
        text: "Put it straight in savings",
        effects: { happiness: +3, smarts: +8, money: +3000 },
        outcome: "Responsible, sensible, and slightly haunted by the phrase 'something real,' which you will think about for years.",
      },
      {
        text: "Travel somewhere you've always meant to go",
        effects: { happiness: +15, smarts: +10, money: -500 },
        outcome: "You spend $2,500 and keep $500; the trip is exactly what was meant by 'something real' and you know it.",
      },
      {
        text: "Invest it in something",
        effects: { smarts: +12, money: +1200 },
        outcome: "Half goes into index funds and half into a single stock pick that your roommate recommended, which doubles, because life is sometimes absurd.",
      },
      {
        text: "Spend it on a really good couch",
        effects: { health: +5, happiness: +12, money: -2800 },
        outcome: "The couch is magnificent, life-alteringly comfortable, and survives four apartments; it is, in fact, something real.",
      },
    ],
  },
  {
    id: "nb_ad_01",
    minAge: 30,
    maxAge: 35,
    title: "The Proposal",
    emoji: "💍",
    description: "You've been dating for three years and your partner keeps leaving bridal magazines open to page 47. The ring in your sock drawer has been there for two months.",
    choices: [
      {
        text: "Propose at a fancy restaurant",
        effects: { happiness: +15, money: -800 },
        outcome: "They say yes, and the entire restaurant applauds — except the couple next to you, who are clearly fighting.",
      },
      {
        text: "Propose on the couch during a Netflix show",
        effects: { happiness: +10, money: -800 },
        outcome: "It's imperfect, and somehow that's exactly why they cry — you're both relieved the performance is over.",
      },
      {
        text: "Keep waiting for the 'right moment'",
        effects: { health: -3, happiness: -8 },
        outcome: "Another six months pass; the ring develops a small dent from all the times you've nervously checked if it's still there.",
      },
    ],
  },
  {
    id: "nb_ad_02",
    minAge: 30,
    maxAge: 38,
    title: "The Mortgage",
    emoji: "🏠",
    description: "A real estate agent hands you a packet thicker than a novel and calls the interest rate 'historically reasonable,' a phrase that should be illegal.",
    choices: [
      {
        text: "Sign the 30-year mortgage",
        effects: { happiness: +8, smarts: -3, money: -15000 },
        outcome: "Congratulations — you are now in a committed relationship with a bank for longer than most marriages last.",
      },
      {
        text: "Negotiate aggressively",
        effects: { happiness: +5, smarts: +5, money: -10000 },
        outcome: "You shave off half a percent, which the mortgage calculator says saves you $22,000 over 30 years, which means nothing to you right now.",
      },
      {
        text: "Keep renting",
        effects: { happiness: -5, money: +2000 },
        outcome: "Your parents call it 'throwing money away'; you call it 'not being responsible for a leaking roof.'",
      },
      {
        text: "Buy a fixer-upper to save money",
        effects: { health: -5, happiness: -10, money: -8000 },
        outcome: "The inspector said 'some cosmetic issues' — he meant structural, spiritual, and possibly cursed.",
      },
    ],
  },
  {
    id: "nb_ad_03",
    minAge: 31,
    maxAge: 42,
    title: "The Baby Announcement",
    emoji: "🍼",
    description: "Two pink lines on a stick have rearranged your entire internal calendar. You stare at them in the bathroom for a very long time.",
    choices: [
      {
        text: "Throw a gender reveal party",
        effects: { happiness: +8, money: -600 },
        outcome: "The blue smoke drifts directly into your neighbor's open window and she screams — but it's because she's allergic to the dye, and nobody reads the label.",
      },
      {
        text: "Tell family quietly over dinner",
        effects: { happiness: +12, money: -50 },
        outcome: "Your mother cries, your father pours a second drink, and your sibling immediately asks if they can have your old bedroom.",
      },
      {
        text: "Post it on social media first",
        effects: { happiness: +6, smarts: -5 },
        outcome: "Your mother finds out via Instagram notification and calls it 'a betrayal' — technically her first grandchild trauma and it hasn't even arrived yet.",
      },
    ],
  },
  {
    id: "nb_ad_05",
    minAge: 33,
    maxAge: 46,
    title: "The Toddler Refuses to Sleep",
    emoji: "😴",
    description: "It is 11:43 PM. Your toddler has been awake for four hours and has requested water, a different water, the absence of water, and now a song you don't know.",
    choices: [
      {
        text: "Sing something made up until they pass out",
        effects: { health: -5, happiness: +6 },
        outcome: "They finally sleep; you lie on their floor for fifteen minutes unable to move, technically the most peace you've had all week.",
      },
      {
        text: "Let them cry it out",
        effects: { health: -8, happiness: -10 },
        outcome: "Twenty minutes of existential guilt later, they're asleep — and you're wide awake replaying every parenting decision you've ever made.",
      },
      {
        text: "Put on a screen and surrender",
        effects: { happiness: +3, smarts: -3 },
        outcome: "A cartoon narrates the next 45 minutes of your life while your child watches with the focused intensity of a CEO in a board meeting.",
      },
      {
        text: "Wake your partner and tag them in",
        effects: { health: +5, happiness: +5 },
        outcome: "They grumble, you escape to the couch, and you both pretend tomorrow that this transaction never happened.",
      },
    ],
  },
  {
    id: "nb_ad_06",
    minAge: 34,
    maxAge: 47,
    title: "Suburban Homeowners Association",
    emoji: "📋",
    description: "A letter arrives informing you that your lawn is 2.3 inches above regulation height, and that a formal complaint has been filed by 'a concerned neighbor.'",
    choices: [
      {
        text: "Mow immediately and comply",
        effects: { happiness: -8, money: -50 },
        outcome: "You mow at 7 AM on a Saturday out of spite, and your neighbor watches from behind their curtain — you both know what this is.",
      },
      {
        text: "Attend the HOA meeting and fight it",
        effects: { health: -3, happiness: -5, smarts: +3 },
        outcome: "You spend two hours learning that 'motion to table' means the opposite of what you thought, and leave having accomplished nothing except a nemesis.",
      },
      {
        text: "Ignore the letter entirely",
        effects: { happiness: +5, money: -200 },
        outcome: "Three weeks later you receive a $150 fine, which you consider paying for the pure satisfaction of having lived your lawn your way.",
      },
    ],
  },
  {
    id: "nb_ad_07",
    minAge: 35,
    maxAge: 48,
    title: "The Mid-Life Motorcycle",
    emoji: "🏍️",
    description: "You test-rode a motorcycle last weekend and haven't stopped thinking about it. Your spouse has not stopped making the 'face.'",
    choices: [
      {
        text: "Buy the motorcycle",
        effects: { happiness: +12, looks: +5, money: -12000 },
        outcome: "You ride it for three glorious weekends before winter arrives and it lives in the garage like a very expensive sculpture.",
      },
      {
        text: "Compromise on a used one",
        effects: { happiness: +8, money: -4500 },
        outcome: "It needs work, which you were assured was 'minimal' — you are now on a first-name basis with your mechanic.",
      },
      {
        text: "Buy it and skip the safety course",
        effects: { health: -100, happiness: +10, money: -12000 },
        outcome: "You make it exactly four miles before the universe delivers a persuasive argument against overconfidence.",
      },
      {
        text: "Buy a stationary bike instead",
        effects: { health: +5, happiness: -6, money: -300 },
        outcome: "It becomes a $300 clothes rack by March, but at least it's not a medical bill.",
      },
    ],
  },
  {
    id: "nb_ad_08",
    minAge: 36,
    maxAge: 49,
    title: "The Burnout",
    emoji: "🔥",
    description: "You've been staring at the same email for 25 minutes. It's a calendar invite. You cannot decide whether to accept it. Something has gone wrong.",
    choices: [
      {
        text: "Take a week off",
        effects: { health: +10, happiness: +10, money: -500 },
        outcome: "You sleep until 9 AM for three days and feel a guilt so pure it has its own texture — but also better, measurably better.",
      },
      {
        text: "Push through and double down",
        effects: { health: -12, happiness: -12, money: +2000 },
        outcome: "Q3 numbers look great; you develop a persistent eye twitch that HR politely pretends not to notice.",
      },
      {
        text: "Talk to a therapist",
        effects: { happiness: +8, smarts: +5, money: -800 },
        outcome: "She says 'tell me about that' seventeen times, and somehow that's enough to start unraveling a knot you'd stopped being able to see.",
      },
      {
        text: "Quit and figure it out",
        effects: { health: +8, happiness: +6, money: -20000 },
        outcome: "The first Monday off feels like a miracle; the fourth feels like a debt; the eighth tastes like freedom with a side of terror.",
      },
    ],
  },
  {
    id: "nb_ad_09",
    minAge: 33,
    maxAge: 46,
    title: "Parent-Teacher Conference",
    emoji: "🍎",
    description: "Your child's teacher has asked to meet 'at your earliest convenience,' which in teacher-speak translates to 'now, urgently, bring both parents.'",
    choices: [
      {
        text: "Go in prepared and open-minded",
        effects: { happiness: +5, smarts: +3 },
        outcome: "Your kid bit someone — once, with context — and you leave with a homework chart and a new understanding of the phrase 'spirited learner.'",
      },
      {
        text: "Be defensive and take your child's side",
        effects: { happiness: -8, smarts: -5 },
        outcome: "The teacher writes 'spoke with parents' in her notes in a way that you suspect is not a compliment.",
      },
      {
        text: "Bring snacks to soften the mood",
        effects: { happiness: +8, money: -25 },
        outcome: "The cookies don't fix the situation, but Mrs. Patterson does seem slightly warmer when she tells you your child told the class you don't have a job.",
      },
    ],
  },
  {
    id: "nb_ad_10",
    minAge: 38,
    maxAge: 49,
    title: "The Divorce",
    emoji: "📄",
    description: "The word has been said out loud now, and it sits in the kitchen like a third person eating breakfast. You've slept on the couch for two weeks.",
    choices: [
      {
        text: "Hire a lawyer immediately",
        effects: { happiness: -10, smarts: +5, money: -15000 },
        outcome: "The process takes eleven months, costs more than your wedding, and ends in a document that makes the whole thing feel surprisingly bureaucratic.",
      },
      {
        text: "Try mediation first",
        effects: { happiness: -5, smarts: +3, money: -4000 },
        outcome: "You spend three sessions disagreeing about a couch you both hate, and somehow that clarity is the most honest you've been in years.",
      },
      {
        text: "Suggest couples therapy instead",
        effects: { health: +5, happiness: +3, money: -2000 },
        outcome: "It doesn't save the marriage but it changes the ending — quieter, less regret, an agreement reached without lawyers as witnesses.",
      },
    ],
  },
  {
    id: "nb_ad_11",
    minAge: 30,
    maxAge: 45,
    title: "The Career Pivot",
    emoji: "🔄",
    description: "A recruiter has slid into your LinkedIn messages with an opportunity in a field you've never worked in, offering 40% more money and the terrifying phrase 'room to grow.'",
    choices: [
      {
        text: "Apply and interview",
        effects: { happiness: +8, smarts: +5, money: +18000 },
        outcome: "You get the job, and your first week makes your old job look like a dress rehearsal for your actual career.",
      },
      {
        text: "Ignore it — stability matters",
        effects: { happiness: -5, smarts: -3 },
        outcome: "You check their Glassdoor page six months later and see they IPO'd; the recruiter is now a senior director.",
      },
      {
        text: "Negotiate your current salary using the offer",
        effects: { happiness: +5, smarts: +8, money: +8000 },
        outcome: "Your manager says 'we'd hate to lose you' — which turns out to be worth $8,000 annually, no desk move required.",
      },
    ],
  },
  {
    id: "nb_ad_12",
    minAge: 34,
    maxAge: 49,
    title: "Fitness Reckoning",
    emoji: "⚖️",
    description: "You bent down to tie your shoe and something made a sound it definitely should not have made. The sound had an opinion.",
    choices: [
      {
        text: "Join a gym and actually go",
        effects: { health: +12, happiness: +5, money: -600 },
        outcome: "Three months in, you can tie your shoes without incident and feel the quiet pride of someone who has fixed a thing they broke slowly.",
      },
      {
        text: "Buy home workout equipment",
        effects: { health: +5, money: -900 },
        outcome: "The equipment is excellent. The resistance bands are particularly good at hanging laundry.",
      },
      {
        text: "Sign up for a marathon on impulse",
        effects: { health: -8, happiness: -5, money: -200 },
        outcome: "Week three of training produces an injury that a physiotherapist will charitably describe as 'ambition outpacing preparation.'",
      },
      {
        text: "Accept the new normal",
        effects: { health: -5, happiness: +3 },
        outcome: "You read an article that says 'rest is part of fitness' and decide this counts, which it does not, but you need today.",
      },
    ],
  },
  {
    id: "nb_ad_14",
    minAge: 32,
    maxAge: 44,
    title: "The School District Problem",
    emoji: "🏫",
    description: "You've discovered that the elementary school three blocks from your house is rated a 4, while the one across town is rated an 8, and now you can't unknow this.",
    choices: [
      {
        text: "Move to the better school district",
        effects: { happiness: -5, smarts: +5, money: -30000 },
        outcome: "You pay $80,000 more for a house with a smaller kitchen, and your child immediately announces they hate their new teacher.",
      },
      {
        text: "Enroll in private school",
        effects: { smarts: +8, money: -18000 },
        outcome: "The tuition is what some people call a car payment — the very nice car — but the art room has a kiln, so.",
      },
      {
        text: "Trust the local school",
        effects: { happiness: +5, smarts: +3, money: +5000 },
        outcome: "The 4-rated school has a teacher who changes your child's relationship with reading, which no algorithm predicted.",
      },
    ],
  },
  {
    id: "nb_ad_15",
    minAge: 35,
    maxAge: 49,
    title: "Your Parents Need Help",
    emoji: "👴",
    description: "Your father called to say the fall 'wasn't serious' — third time this year using those exact words, in that exact order.",
    choices: [
      {
        text: "Move them closer to you",
        effects: { health: +5, happiness: -3, money: -8000 },
        outcome: "They're two miles away now, and you feel a complicated love that has approximately forty-seven different textures.",
      },
      {
        text: "Arrange in-home care",
        effects: { happiness: +5, money: -12000 },
        outcome: "Your father fires the first aide for 'hovering,' but the second one he tolerates, which is the highest praise he gives anyone.",
      },
      {
        text: "Discuss assisted living",
        effects: { happiness: -8, smarts: +5, money: -2000 },
        outcome: "The conversation takes four attempts over two months and ends in silence that means something none of you have words for yet.",
      },
      {
        text: "Fly out and assess the situation yourself",
        effects: { health: -3, happiness: +8, money: -1200 },
        outcome: "You stay a week, fix three things, argue about two others, and leave feeling both necessary and helpless.",
      },
    ],
  },
  {
    id: "nb_ad_16",
    minAge: 38,
    maxAge: 49,
    title: "Therapy or Podcast?",
    emoji: "🎧",
    description: "You've listened to 47 episodes of a self-improvement podcast and can accurately diagnose everyone you know except yourself.",
    choices: [
      {
        text: "Start actual therapy",
        effects: { happiness: +12, smarts: +8, money: -3000 },
        outcome: "Your therapist has never heard of the podcast but agrees with several of its premises, which you find both validating and annoying.",
      },
      {
        text: "Keep listening to podcasts",
        effects: { happiness: -3, smarts: +3 },
        outcome: "Episode 48 introduces the concept of 'shadow work' and you add it to a list of things you'll start after this episode.",
      },
      {
        text: "Start journaling instead",
        effects: { happiness: +5, smarts: +5, money: -30 },
        outcome: "Three entries in, your handwriting reveals you are angrier than you knew, which is progress, technically.",
      },
    ],
  },
  {
    id: "nb_ad_17",
    minAge: 30,
    maxAge: 43,
    title: "The Wedding Budget",
    emoji: "🎂",
    description: "The venue alone costs more than your first car, and the florist just used the phrase 'installation moment' without irony.",
    choices: [
      {
        text: "Go big — it's once in a lifetime",
        effects: { happiness: +10, money: -35000 },
        outcome: "The wedding is perfect; the photos look like a magazine; you spend the next four years discussing it as 'the expensive thing we'd do again.'",
      },
      {
        text: "Elope and throw a party instead",
        effects: { happiness: +12, money: -5000 },
        outcome: "Your parents are briefly wounded and then relieved, and the backyard party has better dancing than any wedding you've attended.",
      },
      {
        text: "Let both families contribute and weigh in",
        effects: { happiness: -10, money: -15000 },
        outcome: "The centerpieces are a compromise between two visions and represent neither — a perfect metaphor for the in-law years ahead.",
      },
    ],
  },
  {
    id: "nb_ad_18",
    minAge: 36,
    maxAge: 49,
    title: "The Neighborhood Facebook Group",
    emoji: "📱",
    description: "Someone has posted a blurry photo of a raccoon and accused it of being 'aggressive and possibly rabid.' Forty-three comments have followed in six hours.",
    choices: [
      {
        text: "Post a reasoned, calm reply",
        effects: { happiness: -5, smarts: +3 },
        outcome: "Seventeen people thank you privately; two call you a 'raccoon sympathizer,' which you will carry forever.",
      },
      {
        text: "Stay silent",
        effects: { happiness: +5, smarts: +5 },
        outcome: "The thread burns itself out by Tuesday and you feel the specific peace of someone who did not touch the stove.",
      },
      {
        text: "Escalate into a full argument",
        effects: { health: -3, happiness: -10, smarts: -5 },
        outcome: "You are now in a 214-comment thread about raccoon policy and your spouse has asked you to come to bed three times.",
      },
    ],
  },
  {
    id: "nb_ad_19",
    minAge: 41,
    maxAge: 49,
    title: "Mid-Life Reinvention",
    emoji: "🎨",
    description: "You took a pottery class with your spouse six months ago and haven't stopped thinking about it — not the marriage, the pottery.",
    choices: [
      {
        text: "Enroll in a serious ceramics program",
        effects: { happiness: +15, smarts: +5, money: -2000 },
        outcome: "You are genuinely bad at it for months, and then one afternoon a bowl comes out right, and you understand for the first time why people have hobbies.",
      },
      {
        text: "Quit your job to pursue art full-time",
        effects: { health: -5, happiness: +8, money: -40000 },
        outcome: "The art is real; the income is not; you produce your best work while quietly maxing out a credit card you haven't told anyone about.",
      },
      {
        text: "Keep it as a weekend hobby",
        effects: { health: +5, happiness: +10, money: -500 },
        outcome: "Every Sunday you make something imperfect and useful, and for two hours a week you are exactly who you meant to become.",
      },
    ],
  },
  {
    id: "nb_ad_20",
    minAge: 31,
    maxAge: 44,
    title: "The Sleep Training Debate",
    emoji: "🌙",
    description: "You and your partner have found two books with completely opposite advice, both written by confident doctors, and now you're arguing at 2 AM about philosophy.",
    choices: [
      {
        text: "Follow the attachment parenting book",
        effects: { health: -10, happiness: -5 },
        outcome: "The baby sleeps on your chest for four months, which is sweet and which has permanently rearranged your vertebrae.",
      },
      {
        text: "Follow the sleep training book",
        effects: { health: +8, happiness: -5 },
        outcome: "It works in nine days; you feel guilty for seven of them and grateful for the rest of the year.",
      },
      {
        text: "Wing it night by night",
        effects: { health: -8, happiness: -8, smarts: -3 },
        outcome: "By week six you have tried seventeen approaches and the baby has settled on a schedule that no book predicted and you cannot explain.",
      },
    ],
  },
  {
    id: "nb_ad_21",
    minAge: 37,
    maxAge: 49,
    title: "The College Savings Panic",
    emoji: "🎓",
    description: "A financial advisor shows you a graph of projected tuition costs in 2035 and you experience something that isn't quite grief but is in the same neighborhood.",
    choices: [
      {
        text: "Open a 529 and max contributions",
        effects: { smarts: +8, money: -10000 },
        outcome: "You sleep better knowing the account exists and worse knowing it covers roughly one semester at current projections.",
      },
      {
        text: "Explain that scholarships exist",
        effects: { happiness: +3, smarts: -3 },
        outcome: "The advisor nods in a way that means 'I get paid whether you listen or not.'",
      },
      {
        text: "Start talking to your kid about trade school",
        effects: { happiness: +5, smarts: +5 },
        outcome: "Your eight-year-old says 'what's a trade' and you realize you have ten years to figure out how to explain the economy.",
      },
    ],
  },
  {
    id: "nb_ad_22",
    minAge: 39,
    maxAge: 49,
    title: "The Vasectomy Conversation",
    emoji: "✂️",
    description: "You're sitting in a waiting room with a brochure that uses the word 'snip' four times and 'life-changing decision' once, and you are reconsidering both.",
    choices: [
      {
        text: "Go through with it",
        effects: { health: -5, happiness: +8, money: -1500 },
        outcome: "Recovery involves ice packs and 48 hours of television and a relief so total it borders on philosophical.",
      },
      {
        text: "Leave the waiting room",
        effects: { happiness: -5 },
        outcome: "You reschedule twice and eventually go through with it eight months later, which tells you nothing useful about yourself.",
      },
      {
        text: "Decide you want another kid instead",
        effects: { health: -8, happiness: +5, money: -20000 },
        outcome: "Eighteen months later you are back in this exact waiting room, older, more certain, and visibly tired.",
      },
    ],
  },
  {
    id: "nb_ma_01",
    minAge: 50,
    maxAge: 54,
    title: "The Empty Nest",
    emoji: "🪹",
    description: "You wave goodbye as the last child hauls a futon into a rented van. The house is suddenly very large and very quiet, and you can hear the refrigerator humming for what feels like the first time.",
    choices: [
      {
        text: "Redecorate their room immediately",
        effects: { happiness: +12, money: -800 },
        outcome: "Your new reading nook is glorious, though you do occasionally sit in it and cry a little.",
      },
      {
        text: "Call them every day",
        effects: { happiness: -8, smarts: -3 },
        outcome: "They start letting it go to voicemail, which teaches you something about love and letting go.",
      },
      {
        text: "Embrace the silence",
        effects: { health: +5, happiness: +10 },
        outcome: "You sleep in, eat cereal for dinner, and realize freedom has a very pleasant aftertaste.",
      },
      {
        text: "Get a dog",
        effects: { health: +8, happiness: +15, money: -1200 },
        outcome: "Biscuit demands more emotional labor than all your children combined, and you love him unconditionally.",
      },
    ],
  },
  {
    id: "nb_ma_02",
    minAge: 52,
    maxAge: 60,
    title: "Dad's Driving Problem",
    emoji: "🚗",
    description: "Your father, 81, has sideswiped a mailbox, two garbage cans, and what he describes as 'a very aggressive curb.' The DMV letter sits unopened on his kitchen table.",
    choices: [
      {
        text: "Have the hard conversation",
        effects: { happiness: -10, smarts: +8 },
        outcome: "He doesn't speak to you for three weeks, then calls to admit you were right, which is worse somehow.",
      },
      {
        text: "Hide the keys",
        effects: { health: +5, happiness: -12 },
        outcome: "He finds them immediately — he hid your Halloween candy in that same drawer for thirty years.",
      },
      {
        text: "Set up a rideshare account for him",
        effects: { happiness: +5, money: -600 },
        outcome: "He tips 50% every ride and is now on a first-name basis with every driver in the county.",
      },
    ],
  },
  {
    id: "nb_ma_03",
    minAge: 50,
    maxAge: 56,
    title: "The Motorcycle Revelation",
    emoji: "🏍️",
    description: "A gleaming vintage Triumph sits in the dealer's window, and something in your chest — dormant since approximately 1987 — roars back to life.",
    choices: [
      {
        text: "Buy it on the spot",
        effects: { health: -5, happiness: +18, money: -14000 },
        outcome: "You look incredible and your chiropractor is putting a new addition on his house.",
      },
      {
        text: "Take a safety course first",
        effects: { health: +8, happiness: +10, money: -9000 },
        outcome: "You buy a sensible used bike and wear all the gear, which is somehow more badass than the alternative.",
      },
      {
        text: "Resist the urge",
        effects: { happiness: -8, money: +200 },
        outcome: "You buy a very nice bicycle instead and tell everyone it's basically the same thing.",
      },
    ],
  },
  {
    id: "nb_ma_04",
    minAge: 51,
    maxAge: 59,
    title: "The Grey Divorce",
    emoji: "💔",
    description: "After 24 years, you and your spouse sit across from each other at the kitchen table and admit, with great civility and great sadness, that you have become excellent roommates.",
    choices: [
      {
        text: "File the paperwork",
        effects: { happiness: +5, money: -22000 },
        outcome: "The lawyers are brief, the settlement is fair, and you sleep better than you have in a decade.",
      },
      {
        text: "Try couples therapy",
        effects: { happiness: +6, money: -4000 },
        outcome: "You learn to communicate beautifully and decide to separate anyway, but very articulately.",
      },
      {
        text: "Suggest a trial separation",
        effects: { health: +4, happiness: +3 },
        outcome: "You both feel such immediate relief that the trial ends the same afternoon.",
      },
      {
        text: "Recommit to the marriage",
        effects: { happiness: -5, money: +500 },
        outcome: "You stay together, work hard, and find something that, if not love, is at least deeply comfortable.",
      },
    ],
  },
  {
    id: "nb_ma_05",
    minAge: 53,
    maxAge: 62,
    title: "The Health Scare",
    emoji: "🩺",
    description: "A routine checkup produces a look on your doctor's face that you do not like at all, followed by the phrase 'we should run some more tests.'",
    choices: [
      {
        text: "Get all the tests immediately",
        effects: { health: +12, happiness: -5, money: -3000 },
        outcome: "It's benign, but the anxiety of waiting ages you approximately four years in ten days.",
      },
      {
        text: "Change your diet and exercise",
        effects: { health: +15, happiness: +8, looks: +5 },
        outcome: "The numbers improve dramatically; your doctor calls it a 'lifestyle turnaround,' you call it spite.",
      },
      {
        text: "Ignore it and hope for the best",
        effects: { health: -20, happiness: -8 },
        outcome: "The body keeps the score, and right now it's winning.",
      },
    ],
  },
  {
    id: "nb_ma_06",
    minAge: 50,
    maxAge: 58,
    title: "Old Flame Found",
    emoji: "🔥",
    description: "A notification from a classmate-finder app: your first love, the one you let get on a Greyhound bus in 1993, has just followed your profile.",
    choices: [
      {
        text: "Send a message",
        effects: { health: -3, happiness: +10 },
        outcome: "The conversation is electric and nostalgic right up until they mention their spouse and four children.",
      },
      {
        text: "Don't respond — let it be",
        effects: { happiness: +5, smarts: +5 },
        outcome: "Some doors are better kept closed; you feel wise and only a little cowardly.",
      },
      {
        text: "Meet for coffee",
        effects: { happiness: +8, money: -25 },
        outcome: "You talk for four hours and realize the relationship was better as a myth than a memory.",
      },
      {
        text: "Pursue it romantically",
        effects: { health: -5, happiness: +12, money: -5000 },
        outcome: "It's passionate, chaotic, and burns out in six months, leaving you with great stories and a mediocre credit score.",
      },
    ],
  },
  {
    id: "nb_ma_07",
    minAge: 55,
    maxAge: 64,
    title: "Retirement Planning Panic",
    emoji: "📊",
    description: "A financial advisor slides a chart across the desk. The line representing your retirement savings is doing something you can only describe as 'embarrassingly horizontal.'",
    choices: [
      {
        text: "Maximize contributions immediately",
        effects: { happiness: -8, money: +18000 },
        outcome: "You live on beans and discipline for two years and your future self will be profoundly grateful.",
      },
      {
        text: "Hire the advisor",
        effects: { smarts: +6, money: +8000 },
        outcome: "For a modest fee, someone else worries about this so you don't have to.",
      },
      {
        text: "Invest aggressively",
        effects: { health: -8, money: +25000 },
        outcome: "It pays off, though the sleepless nights tracking market swings take a visible toll on your hairline.",
      },
      {
        text: "Pretend the chart isn't real",
        effects: { happiness: +8, money: -500 },
        outcome: "You feel great for eighteen months, at which point the chart is still there, more horizontal than ever.",
      },
    ],
  },
  {
    id: "nb_ma_08",
    minAge: 50,
    maxAge: 58,
    title: "The Second Career",
    emoji: "🎨",
    description: "Twenty-three years in insurance have left you with a respectable 401k and a nagging sense that you were meant to do something else entirely.",
    choices: [
      {
        text: "Go back to school",
        effects: { happiness: +10, smarts: +15, money: -18000 },
        outcome: "You are the oldest person in every class and give the best exam-eve advice in the building.",
      },
      {
        text: "Start a small business",
        effects: { health: -5, happiness: +12, money: -8000 },
        outcome: "It barely breaks even but you whistle on the way to work, which is new.",
      },
      {
        text: "Stay put for the pension",
        effects: { happiness: -10, money: +12000 },
        outcome: "The smart move; you know it and so does the quiet, aching thing behind your ribs.",
      },
    ],
  },
  {
    id: "nb_ma_09",
    minAge: 56,
    maxAge: 64,
    title: "Mom's Memory",
    emoji: "🧩",
    description: "Your mother calls you by your brother's name for the third time this month. When you correct her gently, she laughs it off, but you both pretend to believe her.",
    choices: [
      {
        text: "Arrange a cognitive evaluation",
        effects: { health: +5, happiness: -12, money: -2000 },
        outcome: "The diagnosis is hard to hear, but having a name for it makes the road ahead clearer.",
      },
      {
        text: "Move her closer to you",
        effects: { health: +5, happiness: -5, money: -15000 },
        outcome: "It's hard and tender and expensive and the right thing, all at once.",
      },
      {
        text: "Hire in-home care",
        effects: { happiness: +8, money: -28000 },
        outcome: "Her caregiver teaches her card games and calls you every Friday with a full report.",
      },
      {
        text: "Pretend everything is fine",
        effects: { health: -5, happiness: -15 },
        outcome: "The pretending costs more than any of the other options.",
      },
    ],
  },
  {
    id: "nb_ma_10",
    minAge: 50,
    maxAge: 56,
    title: "The Surprise Reunion",
    emoji: "🪩",
    description: "Your 30-year high school reunion is this weekend. The invitation has been sitting on your kitchen counter for two months, accusingly.",
    choices: [
      {
        text: "Go, own the room",
        effects: { happiness: +12, looks: +5, money: -300 },
        outcome: "You've aged better than most and worse than one infuriating person who is glowing like a lighthouse.",
      },
      {
        text: "Go, hide near the bar",
        effects: { health: -4, happiness: +5 },
        outcome: "You have exactly one good conversation and leave before the slow songs, which is a victory.",
      },
      {
        text: "Skip it entirely",
        effects: { happiness: +8 },
        outcome: "You watch a nature documentary and feel superior until the group photo lands in your inbox.",
      },
    ],
  },
  {
    id: "nb_ma_11",
    minAge: 52,
    maxAge: 62,
    title: "The Knee",
    emoji: "🦵",
    description: "Your doctor says the phrase 'bone on bone' in the same casual tone one might use to describe the weather, and now you have a decision to make about your right knee.",
    choices: [
      {
        text: "Get the replacement surgery",
        effects: { health: +20, happiness: +8, money: -8000 },
        outcome: "Recovery takes six months and is deeply humbling, but you eventually hike again.",
      },
      {
        text: "Manage with physical therapy",
        effects: { health: +8, money: -3000 },
        outcome: "You make a brave peace with stairs.",
      },
      {
        text: "Push through and ignore it",
        effects: { health: -15, happiness: -8 },
        outcome: "The knee, unimpressed by your stoicism, files its own complaint.",
      },
    ],
  },
  {
    id: "nb_ma_12",
    minAge: 50,
    maxAge: 60,
    title: "Teaching the Grandchild",
    emoji: "🎣",
    description: "Your grandchild, age seven and easily distracted, has agreed to learn fishing. You have approximately one afternoon before they permanently prefer screens.",
    choices: [
      {
        text: "Make it a proper lesson",
        effects: { happiness: +15, smarts: +5 },
        outcome: "They catch nothing but ask you every question you've always wanted to be asked.",
      },
      {
        text: "Let them do it their way",
        effects: { health: +5, happiness: +12 },
        outcome: "They drop the rod twice and name a minnow Gerald; it's the best afternoon in years.",
      },
      {
        text: "Give up when they lose interest",
        effects: { happiness: -5 },
        outcome: "You're back inside in forty minutes, and you're not entirely sure who gave up first.",
      },
    ],
  },
  {
    id: "nb_ma_13",
    minAge: 54,
    maxAge: 64,
    title: "The Inheritance Question",
    emoji: "📜",
    description: "Your father has left a modest estate and an immodest amount of ambiguity about who gets the lake house. Your siblings are already texting.",
    choices: [
      {
        text: "Propose a family vote",
        effects: { happiness: -5, smarts: +8 },
        outcome: "The vote is three-way tied and the family chat goes silent for a month.",
      },
      {
        text: "Hire an estate lawyer",
        effects: { happiness: +8, money: -4000 },
        outcome: "It costs money and goodwill but produces a document everyone can equally resent.",
      },
      {
        text: "Offer to buy out the siblings",
        effects: { happiness: +14, money: -35000 },
        outcome: "You own the lake house; they own the memory of getting a fair price, and family dinners resume.",
      },
      {
        text: "Let them have it",
        effects: { happiness: +5, smarts: +5 },
        outcome: "You keep nothing material and lose nothing important, which turns out to be the best deal.",
      },
    ],
  },
  {
    id: "nb_ma_14",
    minAge: 50,
    maxAge: 58,
    title: "The Reading Glasses",
    emoji: "👓",
    description: "You find yourself holding the menu at arm's length, then further, then at a distance that is frankly geological. The waitress is watching.",
    choices: [
      {
        text: "Get reading glasses",
        effects: { happiness: +5, smarts: +5, looks: -3 },
        outcome: "Everything snaps into focus and you order something you'd never accidentally order again.",
      },
      {
        text: "Use your phone to zoom in",
        effects: { happiness: -3 },
        outcome: "You photograph the menu, pinch and zoom, and accidentally call the waiter.",
      },
      {
        text: "Order by memory and confidence",
        effects: { happiness: +8, money: -30 },
        outcome: "You receive something unexpected and eat it with the dignity of someone who definitely meant to order this.",
      },
    ],
  },
  {
    id: "nb_ma_15",
    minAge: 56,
    maxAge: 64,
    title: "The Vintage Motorcycle on a Mountain Road",
    emoji: "⛰️",
    description: "You've ridden this bike for three years without incident. Today, on a particularly beautiful mountain pass, you decide to see what she'll really do.",
    choices: [
      {
        text: "Open her up — live a little",
        effects: { health: -100, happiness: +20 },
        outcome: "The corner arrives sooner than the speedometer, and so does everything else.",
      },
      {
        text: "Ride steadily and enjoy the view",
        effects: { health: +5, happiness: +15 },
        outcome: "You arrive at the summit overlook with your pulse at a respectable rate and the whole valley below you.",
      },
    ],
  },
  {
    id: "nb_ma_16",
    minAge: 50,
    maxAge: 56,
    title: "The Midlife Wardrobe",
    emoji: "👔",
    description: "Your adult child visits and, with the precision of someone who loves you, informs you that you dress like a man who has surrendered.",
    choices: [
      {
        text: "Take them shopping with you",
        effects: { happiness: +8, looks: +12, money: -900 },
        outcome: "You leave with three outfits you'd never have chosen and receive three compliments the following week.",
      },
      {
        text: "Hire a stylist",
        effects: { looks: +15, money: -2000 },
        outcome: "The stylist uses the word 'elevated' fourteen times and you look genuinely good.",
      },
      {
        text: "Defend your wardrobe vigorously",
        effects: { happiness: -5, looks: -3 },
        outcome: "You explain that comfort is a value, and your child nods in the way people nod when they've given up.",
      },
    ],
  },
  {
    id: "nb_ma_17",
    minAge: 58,
    maxAge: 64,
    title: "Writing the Memoir",
    emoji: "✍️",
    description: "You sit down with a blank document and the working title 'A Life: Probably Worth Reading,' and immediately realize you've been carrying several good stories for forty years.",
    choices: [
      {
        text: "Write it seriously",
        effects: { happiness: +10, smarts: +12 },
        outcome: "Two chapters in, you realize the protagonist is more interesting than you remembered.",
      },
      {
        text: "Hire a ghostwriter",
        effects: { happiness: +8, smarts: +5, money: -12000 },
        outcome: "They make you sound better than you are, which is more or less what you paid for.",
      },
      {
        text: "Abandon it after one page",
        effects: { happiness: -6 },
        outcome: "The document is saved as 'memoir draft 1 FINAL real.docx' and never opened again.",
      },
      {
        text: "Write it for your family only",
        effects: { happiness: +15, smarts: +8 },
        outcome: "Your grandchildren read it in forty years and finally understand where the stubbornness comes from.",
      },
    ],
  },
  {
    id: "nb_ma_18",
    minAge: 52,
    maxAge: 62,
    title: "The Meditation App",
    emoji: "🧘",
    description: "Three people in your office have recommended the same meditation app, which either means it's genuinely helpful or there's something quietly alarming happening at work.",
    choices: [
      {
        text: "Commit to 30 days",
        effects: { health: +8, happiness: +10, smarts: +5 },
        outcome: "By day twelve you stop checking your phone during dinner, which your family considers a miracle.",
      },
      {
        text: "Try it once and forget",
        effects: { happiness: -3 },
        outcome: "The app sends you passive-aggressive streaks notifications for six months.",
      },
      {
        text: "Start therapy instead",
        effects: { happiness: +12, smarts: +10, money: -4800 },
        outcome: "It costs more and goes deeper and is exactly what you actually needed.",
      },
    ],
  },
  {
    id: "nb_ma_20",
    minAge: 60,
    maxAge: 64,
    title: "The Retirement Party",
    emoji: "🎉",
    description: "After 35 years, a sheet cake reads 'Happy Retirement!' in festive blue icing. Your colleagues are smiling. You are smiling. Everyone is smiling in ways that seem slightly too large.",
    choices: [
      {
        text: "Make a speech from the heart",
        effects: { happiness: +14, smarts: +5 },
        outcome: "You make three people cry, including yourself and the intern who doesn't actually know you.",
      },
      {
        text: "Keep it brief and gracious",
        effects: { happiness: +10 },
        outcome: "Two minutes, two jokes, one exit — elegant, like everything you've done well.",
      },
      {
        text: "Quietly panic and reconsider retiring",
        effects: { health: -5, happiness: -8 },
        outcome: "You stare into the cake and wonder if you've made a catastrophic mistake, which is normal, your doctor later confirms.",
      },
      {
        text: "Announce you're starting a new venture",
        effects: { happiness: +12, smarts: +8, money: -2000 },
        outcome: "Everyone applauds, though they share a look that suggests they've heard this before.",
      },
    ],
  },
  {
    id: "nb_ma_21",
    minAge: 50,
    maxAge: 60,
    title: "The College Fund Regret",
    emoji: "🎓",
    description: "Your child calls from their dorm room to inform you the college savings you carefully built across eighteen years covers roughly one semester.",
    choices: [
      {
        text: "Help cover the gap yourself",
        effects: { happiness: +5, money: -30000 },
        outcome: "Your own retirement timeline shifts by two years, which you discover is the going rate for parental guilt.",
      },
      {
        text: "Encourage them to work and apply for aid",
        effects: { happiness: -5, smarts: +8 },
        outcome: "They find a way; it builds them; you still feel terrible about it.",
      },
      {
        text: "Research community college options together",
        effects: { happiness: +8, smarts: +10, money: -500 },
        outcome: "Two years later they transfer in with better grades and no debt, and you allow yourself to feel clever.",
      },
    ],
  },
  {
    id: "nb_ma_22",
    minAge: 53,
    maxAge: 63,
    title: "The Sleep Study",
    emoji: "😴",
    description: "Your partner has begun sleeping in the guest room and presents evidence, in the form of a recording, that you snore like a determined freight train.",
    choices: [
      {
        text: "Get a sleep study done",
        effects: { health: +12, happiness: +10, money: -1800 },
        outcome: "Moderate apnea, a CPAP machine, and the best sleep of your adult life.",
      },
      {
        text: "Try over-the-counter remedies",
        effects: { health: +3, money: -200 },
        outcome: "The nasal strip helps approximately seventeen percent, which is seventeen percent more than nothing.",
      },
      {
        text: "Deny the recording is accurate",
        effects: { health: -5, happiness: -10 },
        outcome: "Your partner remains in the guest room; the recording is sent to two family members.",
      },
    ],
  },
  {
    id: "nb_el_01",
    minAge: 65,
    maxAge: 70,
    title: "The Gold Watch",
    emoji: "⌚",
    description: "Your coworkers gather in the break room for your retirement party. Someone bought a sheet cake that says 'Happy Retirement, [Name]!' — they spelled your name wrong.",
    choices: [
      {
        text: "Laugh it off and eat two slices",
        effects: { health: -5, happiness: +10 },
        outcome: "The cake is terrible and the name is wrong but the tears are real, and somehow that's enough.",
      },
      {
        text: "Correct them loudly in front of everyone",
        effects: { happiness: -5, smarts: +5 },
        outcome: "You spend your last day of work exactly the way you spent the first: being technically right and socially exhausting.",
      },
      {
        text: "Give a heartfelt speech",
        effects: { happiness: +15, looks: +5 },
        outcome: "Three people cry, one person checks their phone, and you leave with a dignity cake cannot diminish.",
      },
    ],
  },
  {
    id: "nb_el_02",
    minAge: 65,
    maxAge: 75,
    title: "The Grandchild Arrives",
    emoji: "👶",
    description: "Your child places a small, wrinkled, screaming creature into your arms and says, 'Meet your grandchild.' The creature stares at you with ancient, skeptical eyes.",
    choices: [
      {
        text: "Tear up and whisper something poetic",
        effects: { happiness: +15, looks: +5 },
        outcome: "You become, in that moment, exactly the kind of grandparent who has a nickname and a signature cookie recipe.",
      },
      {
        text: "Hand the baby back immediately",
        effects: { health: +5, happiness: +5 },
        outcome: "Wise. You've raised your children; you are now available for spoiling only.",
      },
      {
        text: "Start planning what to teach them first",
        effects: { happiness: +12, smarts: +5 },
        outcome: "You already have a lesson plan for chess, fishing, and why their parents were wrong about the thermostat.",
      },
    ],
  },
  {
    id: "nb_el_03",
    minAge: 66,
    maxAge: 80,
    title: "The Bucket List",
    emoji: "📋",
    description: "You find an old journal with a bucket list you wrote at 35. You've completed exactly one item: 'eat a whole pizza alone.' The rest involves motorcycles and Machu Picchu.",
    choices: [
      {
        text: "Book the trip to Machu Picchu",
        effects: { health: -10, happiness: +15, money: -3500 },
        outcome: "The altitude nearly kills you but the view makes you briefly forget you have knees.",
      },
      {
        text: "Add easier items and check them off immediately",
        effects: { happiness: +10, smarts: +5 },
        outcome: "You add 'eat a good sandwich' and 'watch the sunrise' and feel profoundly accomplished by noon.",
      },
      {
        text: "Burn the journal",
        effects: { happiness: +8 },
        outcome: "The version of you who wanted to skydive was a stranger; the current you prefers a good chair and a dim lamp.",
      },
      {
        text: "Buy the motorcycle",
        effects: { health: -15, happiness: +12, money: -8000 },
        outcome: "You ride exactly once, drop it in the driveway, and the motorcycle becomes an extremely expensive lawn ornament.",
      },
    ],
  },
  {
    id: "nb_el_04",
    minAge: 67,
    maxAge: 85,
    title: "The Rivalry at Shuffleboard",
    emoji: "🏒",
    description: "At the Meadowbrook Senior Center, a white-haired man named Gerald has beaten you at shuffleboard for six weeks straight and he absolutely knows it.",
    choices: [
      {
        text: "Train obsessively for a week",
        effects: { health: -5, happiness: +10, smarts: +5 },
        outcome: "You beat Gerald by one point and his expression suggests this is not over, not by a long shot.",
      },
      {
        text: "Accuse Gerald of cheating",
        effects: { happiness: -5, smarts: -5 },
        outcome: "There is no evidence, Gerald knows there is no evidence, and he smiles the smile of a man who has done this before.",
      },
      {
        text: "Befriend Gerald instead",
        effects: { happiness: +15 },
        outcome: "It turns out Gerald was a maritime lawyer and has stories that make your shuffleboard rivalry seem quaint and small.",
      },
    ],
  },
  {
    id: "nb_el_05",
    minAge: 68,
    maxAge: 90,
    title: "The Doctor's Waiting Room",
    emoji: "🩺",
    description: "Your new doctor looks like she might have been in your grandchild's kindergarten class. She calls you 'young man' or 'young lady' with what can only be described as aggressive optimism.",
    choices: [
      {
        text: "Trust her completely",
        effects: { health: +10, happiness: +5 },
        outcome: "Her prescription is exactly right and her confidence is earned; you resolve to stop judging people by their face.",
      },
      {
        text: "Demand to see a senior physician",
        effects: { health: -5, happiness: -5 },
        outcome: "The senior physician is the same age as her and also calls you 'young man,' and now you've wasted everyone's time.",
      },
      {
        text: "Ask her age outright",
        effects: { happiness: -5, smarts: -5 },
        outcome: "She is thirty-four, board certified, and deeply tired of this question.",
      },
    ],
  },
  {
    id: "nb_el_06",
    minAge: 70,
    maxAge: 85,
    title: "Grandkid Teaches You a Video Game",
    emoji: "🎮",
    description: "Your nine-year-old grandchild sits you down in front of a television and hands you a controller with approximately forty buttons. This is apparently a game about building a house.",
    choices: [
      {
        text: "Try your best with genuine enthusiasm",
        effects: { happiness: +15, smarts: +5 },
        outcome: "You build a lopsided dirt hut and your grandchild calls it 'actually pretty good' in the way that means it is not.",
      },
      {
        text: "Pretend to understand and mash buttons randomly",
        effects: { happiness: +10, smarts: -5 },
        outcome: "You accidentally start a fire, flood a village, and your grandchild is laughing so hard they can't breathe.",
      },
      {
        text: "Hand the controller back after thirty seconds",
        effects: { happiness: +5 },
        outcome: "You watch them play instead, and the delight on their face costs you nothing and gives you everything.",
      },
    ],
  },
  {
    id: "nb_el_07",
    minAge: 72,
    maxAge: 90,
    title: "The Retirement Home Talent Show",
    emoji: "🎤",
    description: "Meadowbrook's annual talent show has arrived and the competition is fierce. Helen from 4B does a tap routine. You have three days to prepare something.",
    choices: [
      {
        text: "Recite a dramatic poem from memory",
        effects: { happiness: +12, smarts: +5, looks: +5 },
        outcome: "The room goes very quiet, and then someone starts crying, and then everyone applauds — even Helen.",
      },
      {
        text: "Do a magic trick you barely remember",
        effects: { happiness: +8, looks: -5 },
        outcome: "The card trick fails catastrophically but you recover with a bow that earns a standing ovation for sheer audacity.",
      },
      {
        text: "Sing an old song a cappella",
        effects: { health: +5, happiness: +15 },
        outcome: "Your voice is not what it was but the song is and the audience sings the chorus back to you unbidden.",
      },
      {
        text: "Refuse to participate",
        effects: { happiness: -8 },
        outcome: "Helen wins with her tap routine and stares at you the entire time she accepts the plastic trophy.",
      },
    ],
  },
  {
    id: "nb_el_08",
    minAge: 68,
    maxAge: 95,
    title: "Passing Down the Recipe",
    emoji: "📖",
    description: "Your grandchild asks you to teach them the family recipe — the one your mother made, and her mother before her, written on a card so old it's translucent.",
    choices: [
      {
        text: "Teach them every step with full ceremony",
        effects: { happiness: +15, smarts: +5 },
        outcome: "The recipe survives another generation, and with it the afternoon light in your grandmother's kitchen.",
      },
      {
        text: "Write it down and hand it over",
        effects: { happiness: +10 },
        outcome: "They lose the card within the week but photograph it first, which you decide to count as a win.",
      },
      {
        text: "Keep one ingredient secret",
        effects: { happiness: +8, smarts: +5 },
        outcome: "You will take the secret to your grave and this is the most power you have felt in decades.",
      },
    ],
  },
  {
    id: "nb_el_09",
    minAge: 73,
    maxAge: 95,
    title: "The 3 AM Infomercial",
    emoji: "📺",
    description: "You can't sleep again. At 3 AM, a man on television is telling you that a blender can change your life, and something about his certainty is deeply compelling.",
    choices: [
      {
        text: "Buy the blender",
        effects: { happiness: +5, money: -120 },
        outcome: "The blender arrives in nine pieces and you make one smoothie and store it in the cupboard forever.",
      },
      {
        text: "Call the number just to talk to someone",
        effects: { happiness: +10, money: +0 },
        outcome: "The operator patches you through, and the person who answers is also 73 and also can't sleep, and you talk for an hour.",
      },
      {
        text: "Make warm milk and go back to bed",
        effects: { health: +5, happiness: +5 },
        outcome: "It works, grudgingly and without drama, the way the best solutions always do.",
      },
    ],
  },
  {
    id: "nb_el_10",
    minAge: 75,
    maxAge: 95,
    title: "The Forbidden Dessert",
    emoji: "🍰",
    description: "Your doctor has told you to watch your sugar. Your grandchild has baked you a birthday cake with three layers and enough frosting to constitute a structural hazard.",
    choices: [
      {
        text: "Eat the whole slice with commitment",
        effects: { health: -10, happiness: +15 },
        outcome: "It is the best cake you've ever eaten and you feel briefly immortal and then briefly terrible.",
      },
      {
        text: "Eat half and save the rest",
        effects: { health: -3, happiness: +10 },
        outcome: "A diplomatic victory appreciated by no one, but your bloodwork next month will look excellent.",
      },
      {
        text: "Decline politely",
        effects: { health: +5, happiness: -5 },
        outcome: "You watch everyone else eat cake and accumulate virtue like a man gathering stones in a river.",
      },
    ],
  },
  {
    id: "nb_el_11",
    minAge: 75,
    maxAge: 92,
    title: "The Retirement Home Escape",
    emoji: "🚪",
    description: "You and your friend Margaret have decided that the Friday night fish dinner at Meadowbrook is a crime against cuisine. A taxi is waiting. Curfew is 9 PM.",
    choices: [
      {
        text: "Sneak out and go to the Italian place downtown",
        effects: { health: -5, happiness: +15, money: -60 },
        outcome: "The carbonara is transcendent, you're caught coming back in, and the staff cannot legally stop you but they are not pleased.",
      },
      {
        text: "Talk Margaret out of it",
        effects: { health: +5, happiness: -8 },
        outcome: "Margaret goes alone, comes back smelling of garlic and triumph, and you eat the fish in silence.",
      },
      {
        text: "Go — and invite three more residents",
        effects: { health: -8, happiness: +15, money: -45 },
        outcome: "Five elderly people descend on Ristorante Napoli like a small benevolent invasion, and they are asked, gently, not to return.",
      },
    ],
  },
  {
    id: "nb_el_12",
    minAge: 70,
    maxAge: 88,
    title: "The Old Photograph",
    emoji: "📷",
    description: "Sorting through a box in the attic, you find a photograph of yourself at twenty-two — laughing at something, sunlit, with hair you'd entirely forgotten you'd had.",
    choices: [
      {
        text: "Show it to your grandchildren",
        effects: { happiness: +15, smarts: +5 },
        outcome: "They are amazed that you were ever young, and briefly, through their eyes, so are you.",
      },
      {
        text: "Put it on the mantelpiece",
        effects: { happiness: +10, looks: +5 },
        outcome: "It sits there as proof — that you existed fully, and beautifully, before any of this.",
      },
      {
        text: "Hide it back in the box",
        effects: { happiness: -5 },
        outcome: "The person in that photograph is too cheerful and you are not ready to explain the gap between you two.",
      },
      {
        text: "Write the story behind it down",
        effects: { happiness: +12, smarts: +8 },
        outcome: "Three pages in you realize you have a whole memoir and no one will believe any of it.",
      },
    ],
  },
  {
    id: "nb_el_13",
    minAge: 78,
    maxAge: 100,
    title: "The Noisy New Neighbor",
    emoji: "🔊",
    description: "A new resident has moved into the room next to yours at Meadowbrook. He plays jazz at a volume you can feel in your teeth and he seems unbothered by the look you give him in the hallway.",
    choices: [
      {
        text: "Knock and complain formally",
        effects: { happiness: -5, smarts: +5 },
        outcome: "He turns it down three decibels, you feel heard, and nothing has actually changed.",
      },
      {
        text: "Start a counter-campaign with classical music",
        effects: { health: -5, happiness: +8 },
        outcome: "You are both now in a cold war conducted entirely through the medium of dead composers.",
      },
      {
        text: "Ask him about the music",
        effects: { happiness: +15, smarts: +5 },
        outcome: "He played in a band in New Orleans for thirty years and has exactly the kind of stories that make noise forgivable.",
      },
    ],
  },
  {
    id: "nb_el_14",
    minAge: 80,
    maxAge: 100,
    title: "The Last Will",
    emoji: "📜",
    description: "Your lawyer calls to say your will is due for an update. This is, she assures you, entirely routine. You have been thinking about the good lamp.",
    choices: [
      {
        text: "Leave the lamp to whomever needs it most",
        effects: { happiness: +10, smarts: +5 },
        outcome: "You spend two hours deciding who 'needs' a lamp the most and end up with a flowchart and real feelings about your children.",
      },
      {
        text: "Split everything evenly, no drama",
        effects: { happiness: +5, smarts: +5 },
        outcome: "The will is clean and fair and your children will find something to argue about anyway; this is their gift to you.",
      },
      {
        text: "Add one petty clause just for character",
        effects: { happiness: +15, smarts: -5 },
        outcome: "The lawyer reads the clause aloud without expression and charges you full rate, and you have never felt more alive.",
      },
    ],
  },
  {
    id: "nb_el_15",
    minAge: 67,
    maxAge: 85,
    title: "Back to School",
    emoji: "🎓",
    description: "The community college offers a free course for seniors: Introduction to Creative Writing. The professor is twenty-six and has published one chapbook.",
    choices: [
      {
        text: "Enroll and take it seriously",
        effects: { happiness: +12, smarts: +10 },
        outcome: "Your first assignment earns a note that says 'visceral and surprising' and you carry the paper around for a month.",
      },
      {
        text: "Enroll and correct the professor's examples",
        effects: { happiness: -8, smarts: +5 },
        outcome: "You are technically right three times and are asked, gently, not to return for week four.",
      },
      {
        text: "Audit without enrolling",
        effects: { happiness: +8, smarts: +5 },
        outcome: "You learn in silence, commit nothing to paper, and leave each class with something you can't name.",
      },
    ],
  },
  {
    id: "nb_el_16",
    minAge: 82,
    maxAge: 100,
    title: "The Midnight Fall",
    emoji: "🌙",
    description: "It is 2 AM. You are walking to the bathroom. There is a rug that has always been there and has always been fine and tonight it is not fine.",
    choices: [
      {
        text: "Lie still and call for help",
        effects: { health: -10, happiness: -5 },
        outcome: "You are bruised and your pride is bruised worse, but you are examined, cleared, and given a non-slip mat with great ceremony.",
      },
      {
        text: "Get up and say nothing to anyone",
        effects: { health: -20, happiness: -10 },
        outcome: "Three days later the pain insists you tell someone, and the something-something they find on the X-ray requires a stern conversation.",
      },
      {
        text: "Install grab bars the next morning",
        effects: { health: +10, smarts: +5, money: -250 },
        outcome: "You view it not as surrender but as excellent infrastructure, the way a general would.",
      },
    ],
  },
  {
    id: "nb_el_17",
    minAge: 70,
    maxAge: 90,
    title: "The Family Reunion Speech",
    emoji: "🎙️",
    description: "Someone has handed you a microphone at the family reunion. Forty-seven people are looking at you. Your cousin's new husband is already reaching for his phone.",
    choices: [
      {
        text: "Tell the story everyone already knows",
        effects: { happiness: +10 },
        outcome: "They laugh in the right places because they know the right places, and familiarity is its own kind of love.",
      },
      {
        text: "Tell a story no one has heard before",
        effects: { happiness: +15, smarts: +8 },
        outcome: "The room goes quiet in a way that means they are actually listening, and your cousin's husband puts his phone away.",
      },
      {
        text: "Keep it very short",
        effects: { happiness: +8, looks: +5 },
        outcome: "Two sentences, a toast, the microphone returned — and people say it was the best speech all evening.",
      },
      {
        text: "Go long. Very long.",
        effects: { happiness: -5, smarts: -5 },
        outcome: "Forty minutes later, three children are asleep, the potato salad has warmed, and your cousin's husband was right to reach for his phone.",
      },
    ],
  },
  {
    id: "nb_el_18",
    minAge: 85,
    maxAge: 100,
    title: "The Great Nap",
    emoji: "💤",
    description: "You sit down in your favorite chair after lunch on a Tuesday. The sunlight is warm. A bird is doing something pleasant outside. You close your eyes for just a moment.",
    choices: [
      {
        text: "Let it happen completely",
        effects: { health: +10, happiness: +15 },
        outcome: "You wake two hours later with no memory of dreaming and a feeling you cannot explain that everything is, somehow, fine.",
      },
      {
        text: "Fight it — you have things to do",
        effects: { health: -5, happiness: -5 },
        outcome: "You do not accomplish the things and you do not nap and you sit awake in the chair feeling cheated by both options.",
      },
    ],
  },
  {
    id: "nb_el_19",
    minAge: 76,
    maxAge: 95,
    title: "The Grandchild's Big Question",
    emoji: "❓",
    description: "Your grandchild, age seven, looks up at you during a walk and asks: 'Are you going to die?' The ducks on the pond continue to exist without opinion.",
    choices: [
      {
        text: "Answer honestly and gently",
        effects: { happiness: +12, smarts: +8 },
        outcome: "They think about it, nod, and ask if the ducks will also die, and together you work through the whole thing with the ducks as examples.",
      },
      {
        text: "Deflect with humor",
        effects: { happiness: +8, smarts: -5 },
        outcome: "You say 'not today' and they seem satisfied and you spend the walk wondering if that was the right answer.",
      },
      {
        text: "Tell them you'll be around a very long time",
        effects: { happiness: +5, smarts: -8 },
        outcome: "They seem comforted and you feel, briefly, the weight of a promise you cannot keep.",
      },
    ],
  },
  {
    id: "nb_el_20",
    minAge: 88,
    maxAge: 100,
    title: "One More Summer",
    emoji: "☀️",
    description: "It is July. Your family has rented the same lake house you used to bring them to when they were small. The dock is still crooked. The water is still cold.",
    choices: [
      {
        text: "Wade in up to your knees",
        effects: { health: -5, happiness: +15 },
        outcome: "It is cold and the dock is still crooked and your children are watching you with careful eyes and you are, for a moment, thirty-eight.",
      },
      {
        text: "Sit on the dock and watch the others swim",
        effects: { health: +5, happiness: +12 },
        outcome: "You have a perfect view of everything and the sunlight on the water is the same sunlight it has always been.",
      },
      {
        text: "Jump in from the dock",
        effects: { health: -100, happiness: +15 },
        outcome: "The cold takes your breath and then the shock takes the rest, and the last thing you see is the surface of the water from below, shimmering like a cathedral window.",
      },
    ],
  },
  {
    id: "nb_el_21",
    minAge: 66,
    maxAge: 82,
    title: "The Inheritance",
    emoji: "💰",
    description: "An elderly aunt you barely knew has passed away and left you a sum of money that causes your accountant to make a face you've never seen him make before.",
    choices: [
      {
        text: "Put it all into savings",
        effects: { smarts: +5, money: +40000 },
        outcome: "Sensible, correct, and impossible to make a good story out of at dinner.",
      },
      {
        text: "Give a portion to each grandchild",
        effects: { happiness: +15, money: +20000 },
        outcome: "Their reactions range from tearful to immediately distracted by something shiny, and you love them for both.",
      },
      {
        text: "Spend some on a trip you've always wanted",
        effects: { health: -5, happiness: +15, money: +28000 },
        outcome: "Your aunt, whoever she was, would have approved of the hotel, the wine, and the complete lack of itinerary.",
      },
    ],
  },
  {
    id: "nb_el_22",
    minAge: 69,
    maxAge: 88,
    title: "The Feud with the Neighborhood Cat",
    emoji: "🐱",
    description: "A large orange cat from three houses down has been using your garden as a personal facility and staring at you afterward with what you can only describe as contempt.",
    choices: [
      {
        text: "Install a humane deterrent",
        effects: { happiness: +5, smarts: +5, money: -45 },
        outcome: "The cat defeats it in two days without appearing to notice it was there.",
      },
      {
        text: "Make friends with the cat",
        effects: { health: +5, happiness: +12 },
        outcome: "It takes six weeks, a great deal of dignity, and approximately four hundred treats, but the cat now sleeps on your porch and you have told no one.",
      },
      {
        text: "Complain to the neighbor",
        effects: { happiness: -8, smarts: -5 },
        outcome: "The neighbor apologizes and the cat escalates, which suggests, against all reason, that it understood the conversation.",
      },
    ],
  },
  {
    id: "nb_el_23",
    minAge: 74,
    maxAge: 95,
    title: "The Memoir Begins",
    emoji: "✍️",
    description: "You have decided to write your memoirs. Chapter One is titled, alternately, 'The Early Years' and 'Everything Before The Incident' and you haven't decided which.",
    choices: [
      {
        text: "Start with the incident",
        effects: { happiness: +15, smarts: +8 },
        outcome: "You write four thousand words in one sitting and your hands ache and it is the best afternoon you have had in years.",
      },
      {
        text: "Start at the very beginning, chronologically",
        effects: { happiness: +5, smarts: +5 },
        outcome: "Birth, childhood, first dog — you are thorough and correct and your editor, if you ever get one, will despair.",
      },
      {
        text: "Give up after the first paragraph",
        effects: { happiness: -5 },
        outcome: "The paragraph is actually very good and it will sit in a drawer for two years before someone finds it and finishes the job.",
      },
    ],
  },
  {
    id: "nb_wd_01",
    minAge: 6,
    maxAge: 12,
    title: "The Incident at the Cheese Festival",
    emoji: "🧀",
    description: "Your town holds its annual Cheese Festival, and somehow you end up at the center of it when a giant wheel of gouda escapes its display stand and rolls directly toward you.",
    choices: [
      {
        text: "Dive heroically out of the way",
        effects: { health: -5, happiness: +10 },
        outcome: "You dodge magnificently but land face-first in a fondue display, emerging victorious and delicious.",
      },
      {
        text: "Stand your ground and stop it",
        effects: { health: -15, smarts: +5 },
        outcome: "The gouda wins — but the town paper prints your photo under the headline 'Local Child: Briefly Heroic.'",
      },
      {
        text: "Ride the cheese wheel",
        effects: { happiness: +15, looks: -5 },
        outcome: "You ride it twelve feet before tumbling into a crowd of impressed strangers and one horrified cheesemaker.",
      },
    ],
  },
  {
    id: "nb_wd_02",
    minAge: 7,
    maxAge: 14,
    title: "The Psychic Goldfish",
    emoji: "🐟",
    description: "Your carnival goldfish, named Gerald, begins swimming in figure-eights whenever the phone rings — and every single time, it's bad news. Word spreads.",
    choices: [
      {
        text: "Charge neighbors for goldfish consultations",
        effects: { happiness: +10, smarts: +5, money: +25 },
        outcome: "Gerald correctly predicts two breakups and a meatloaf incident, netting you a small fortune in consulting fees.",
      },
      {
        text: "Flush Gerald before anyone finds out",
        effects: { health: +5, happiness: -10 },
        outcome: "Gerald's final prophecy was apparently his own departure — you miss three important calls that week.",
      },
      {
        text: "Enter Gerald in the local science fair",
        effects: { happiness: +5, smarts: +10, money: +10 },
        outcome: "Gerald refuses to perform under pressure, but your presentation on 'fish stress response' wins second place anyway.",
      },
    ],
  },
  {
    id: "nb_wd_03",
    minAge: 8,
    maxAge: 16,
    title: "You Swallowed a Bug",
    emoji: "🐛",
    description: "Mid-sentence during a school presentation on clouds, a large flying insect enters your open mouth. The class goes completely silent.",
    choices: [
      {
        text: "Swallow and continue the presentation",
        effects: { happiness: +5, smarts: +10 },
        outcome: "Your composure is so extraordinary that the teacher gives you extra credit for 'academic resilience.'",
      },
      {
        text: "Spit it out dramatically",
        effects: { happiness: -5, looks: -5 },
        outcome: "You spend the rest of middle school known as 'the spitter,' which is worse than it sounds.",
      },
      {
        text: "Claim it was intentional for protein",
        effects: { happiness: +10, smarts: +5, looks: -5 },
        outcome: "Three kids copy you the next day and the cafeteria briefly considers adding 'bug protein wraps' to the menu.",
      },
    ],
  },
  {
    id: "nb_wd_04",
    minAge: 10,
    maxAge: 20,
    title: "The Sleepwalking Incident",
    emoji: "🚶",
    description: "You wake up in your neighbor's living room at 3am, fully dressed, holding a spatula that belongs to neither of you. Your neighbor is already making tea.",
    choices: [
      {
        text: "Apologize profusely and leave",
        effects: { health: +5, happiness: -5 },
        outcome: "Your neighbor waves it off, says it happens more than you'd think, and you never speak of it again.",
      },
      {
        text: "Offer to make pancakes since you have the spatula",
        effects: { happiness: +15, looks: +5 },
        outcome: "The pancakes are excellent, and your neighbor invites you for monthly 3am breakfasts for the next two years.",
      },
      {
        text: "Deny everything and accuse them of sleepwalking",
        effects: { happiness: -10, smarts: -10 },
        outcome: "They have a security camera. This information is delivered calmly, over tea.",
      },
    ],
  },
  {
    id: "nb_wd_05",
    minAge: 14,
    maxAge: 30,
    title: "Viral for the Wrong Reasons",
    emoji: "📱",
    description: "A stranger films you attempting to open an umbrella in heavy wind, and the resulting thirty-second struggle gets twelve million views under the title 'Pure Chaos Energy.'",
    choices: [
      {
        text: "Lean into the fame and start a content channel",
        effects: { happiness: +10, looks: +5, money: +200 },
        outcome: "You monetize the clip, gain 40,000 followers, and pivot your entire personality around umbrella content.",
      },
      {
        text: "Try to get the video taken down",
        effects: { happiness: -10, smarts: -5, money: -50 },
        outcome: "The legal attempt fails spectacularly, generating a second viral video about the first viral video.",
      },
      {
        text: "Accept your fate with dignity",
        effects: { happiness: +5, smarts: +5 },
        outcome: "You become a minor internet legend and strangers occasionally stop you to reenact the umbrella bit.",
      },
      {
        text: "Move to a new city",
        effects: { happiness: +5, money: -300 },
        outcome: "Someone recognizes you at the new city's airport on arrival. The internet is infinite and merciless.",
      },
    ],
  },
  {
    id: "nb_wd_06",
    minAge: 16,
    maxAge: 35,
    title: "The Wrong Wedding",
    emoji: "💒",
    description: "You arrive at what you believe is your coworker's wedding reception, eat three plates of food, and give a heartfelt toast before realizing you are in the wrong ballroom entirely.",
    choices: [
      {
        text: "Finish the toast and exit gracefully",
        effects: { happiness: +10, smarts: -5, looks: +5 },
        outcome: "The real couple loves your speech so much they ask for your number; you receive a holiday card every year after.",
      },
      {
        text: "Quietly slip out mid-toast",
        effects: { health: +5, happiness: -10 },
        outcome: "The microphone is still on and your departure is audible to all 200 guests.",
      },
      {
        text: "Confess immediately and apologize",
        effects: { happiness: +5, smarts: +5 },
        outcome: "The couple finds it hilarious, insists you stay, and you become a beloved story at every subsequent family gathering.",
      },
    ],
  },
  {
    id: "nb_wd_07",
    minAge: 18,
    maxAge: 45,
    title: "The Mysterious Briefcase",
    emoji: "💼",
    description: "You find a locked briefcase on a park bench with a note reading 'DO NOT OPEN — but if you do, good luck.' There is no other information.",
    choices: [
      {
        text: "Open it",
        effects: { happiness: +15, smarts: -5, money: +500 },
        outcome: "Inside is $500 in small bills, a harmonica, and a photo of a lighthouse — no context provided, none forthcoming.",
      },
      {
        text: "Turn it in to the police",
        effects: { happiness: +5, smarts: +10 },
        outcome: "The police call you three weeks later; the case remains officially 'bizarre' and is mentioned in a department newsletter.",
      },
      {
        text: "Leave it and walk away",
        effects: { happiness: -5, smarts: +5 },
        outcome: "You spend the next decade wondering what was in it, which is somehow worse than any possible answer.",
      },
    ],
  },
  {
    id: "nb_wd_08",
    minAge: 6,
    maxAge: 12,
    title: "The Extremely Convincing Costume",
    emoji: "🎃",
    description: "Your Halloween costume is so realistic that a mail carrier leaves an official package at your feet and drives away, apparently believing you are a mailbox.",
    choices: [
      {
        text: "Keep the package",
        effects: { happiness: +10, smarts: -10, money: +15 },
        outcome: "It contains a stranger's anniversary gift; the guilt is significant, but the gift is honestly very good.",
      },
      {
        text: "Deliver it to the correct address yourself",
        effects: { happiness: +15, smarts: +5 },
        outcome: "The recipient gives you five dollars and calls you 'the best mailbox they've ever met.'",
      },
      {
        text: "Stand very still and collect more packages",
        effects: { happiness: +15, smarts: -5, looks: -5 },
        outcome: "You acquire seven packages before a neighbor recognizes your shoes and the scheme collapses.",
      },
    ],
  },
  {
    id: "nb_wd_09",
    minAge: 20,
    maxAge: 55,
    title: "Mistaken for a Celebrity",
    emoji: "🌟",
    description: "At an airport, three separate people approach you for autographs, convinced you are a moderately famous regional weather presenter named 'Dave Tillman.'",
    choices: [
      {
        text: "Sign autographs as Dave Tillman",
        effects: { happiness: +15, smarts: -5, looks: +5 },
        outcome: "You give a three-minute weather forecast from memory, receive a standing ovation, and catch your flight on time.",
      },
      {
        text: "Explain you are not Dave Tillman",
        effects: { happiness: -5, smarts: +5 },
        outcome: "They insist you are, and you spend seventeen minutes in a polite standoff before your gate closes.",
      },
      {
        text: "Become Dave Tillman permanently",
        effects: { happiness: +10, smarts: -10, money: -200 },
        outcome: "This works remarkably well until you meet the actual Dave Tillman at a conference six months later.",
      },
    ],
  },
  {
    id: "nb_wd_10",
    minAge: 25,
    maxAge: 60,
    title: "The Office Plant That Hisses",
    emoji: "🌿",
    description: "The ficus in your office begins making a faint hissing noise whenever your boss enters the room. You are the only one who notices.",
    choices: [
      {
        text: "Tell your coworkers about the hissing plant",
        effects: { happiness: +10, smarts: -5, looks: -5 },
        outcome: "They do not believe you until it hisses during a board meeting; the plant is subsequently given its own name badge.",
      },
      {
        text: "Use the plant as a warning system",
        effects: { happiness: +10, smarts: +10 },
        outcome: "Your uncanny ability to 'sense' the boss's arrival earns you a reputation as deeply professional and impossible to catch slacking.",
      },
      {
        text: "Have the plant tested by a botanist",
        effects: { smarts: +5, money: -150 },
        outcome: "The botanist finds nothing unusual but charges full rate and seems personally offended by the inquiry.",
      },
    ],
  },
  {
    id: "nb_wd_11",
    minAge: 30,
    maxAge: 70,
    title: "The Doppelgänger Situation",
    emoji: "👯",
    description: "You are seated across from someone at a coffee shop who looks exactly like you — same coat, same drink, reading the same book, on the same page.",
    choices: [
      {
        text: "Approach them",
        effects: { happiness: +10, smarts: +5 },
        outcome: "They are equally unsettled, you exchange numbers, and you become friends who are contractually obligated never to be in the same room.",
      },
      {
        text: "Leave immediately without making eye contact",
        effects: { health: -5, happiness: -10 },
        outcome: "You spend the walk home wondering if they also just left without making eye contact.",
      },
      {
        text: "Slowly turn to the same page they are on",
        effects: { happiness: +15, looks: +5 },
        outcome: "They notice, lock eyes with you, and nod with the gravity of two people who understand something no one else does.",
      },
      {
        text: "Take a photo and post it online",
        effects: { happiness: +10, money: +50 },
        outcome: "It goes mildly viral; the other person also posts it; your combined follower counts nearly double.",
      },
    ],
  },
  {
    id: "nb_wd_12",
    minAge: 6,
    maxAge: 15,
    title: "The Crow That Brings Gifts",
    emoji: "🐦‍⬛",
    description: "A crow starts leaving small objects on your windowsill every morning — a button, a marble, a single earring — and cocks its head at you expectantly.",
    choices: [
      {
        text: "Leave food out to encourage the crow",
        effects: { happiness: +15, smarts: +5, money: -5 },
        outcome: "The crow recruits two friends; your windowsill becomes a curio shop of other people's lost items.",
      },
      {
        text: "Keep the items in a shoebox",
        effects: { happiness: +10, smarts: +5 },
        outcome: "By summer you have assembled what appears to be most of a pocket watch, though no single crow takes credit.",
      },
      {
        text: "Shoo the crow away",
        effects: { health: -5, happiness: -10 },
        outcome: "The crow holds a grudge for fourteen months and dive-bombs your hat every Tuesday.",
      },
    ],
  },
  {
    id: "nb_wd_13",
    minAge: 18,
    maxAge: 40,
    title: "The Extremely Specific Fortune Cookie",
    emoji: "🥠",
    description: "Your fortune cookie at a mediocre Chinese restaurant reads: 'Do not trust the man in the yellow hat on the 14th. You know which man.'",
    choices: [
      {
        text: "Avoid all men in yellow hats for the entire month",
        effects: { happiness: -5, smarts: -5 },
        outcome: "You successfully avoid three yellow-hatted men; whether any of them were 'the one' remains unknowable.",
      },
      {
        text: "Find the man in the yellow hat and confront him",
        effects: { happiness: +10, smarts: -10 },
        outcome: "He is a beekeeper, confused and pleasant, and invites you to see the hives — which is wonderful.",
      },
      {
        text: "Keep the fortune and say nothing",
        effects: { happiness: +5, smarts: +5 },
        outcome: "Nothing bad happens on the 14th, which is either comforting or proof the cookie works.",
      },
    ],
  },
  {
    id: "nb_wd_14",
    minAge: 35,
    maxAge: 65,
    title: "The Neighborhood Emu",
    emoji: "🦤",
    description: "An emu appears in your backyard on a Tuesday morning. It has no collar, no explanation, and a look of calm authority.",
    choices: [
      {
        text: "Call animal control",
        effects: { happiness: -5, smarts: +5 },
        outcome: "Animal control takes forty minutes to arrive, during which the emu rearranges your garden furniture.",
      },
      {
        text: "Feed it and name it Gerald",
        effects: { happiness: +15, money: -100 },
        outcome: "Gerald stays for eleven days, becomes locally beloved, and leaves without warning, leaving a single feather on your doorstep.",
      },
      {
        text: "Pretend it isn't there",
        effects: { health: -5, smarts: -5 },
        outcome: "The emu follows you to the mailbox, then to the car, then to work, where it sits in the parking lot for three hours.",
      },
      {
        text: "Take a selfie and post it",
        effects: { happiness: +10, money: +30 },
        outcome: "The local news runs a segment; the emu's owner calls within the hour and is somehow not surprised.",
      },
    ],
  },
  {
    id: "nb_wd_15",
    minAge: 40,
    maxAge: 80,
    title: "The Obituary Mix-Up",
    emoji: "📰",
    description: "The local paper accidentally publishes your obituary — you are very much alive. The article is warm, well-written, and mentions your love of bridge, which is incorrect.",
    choices: [
      {
        text: "Write a letter to the editor correcting the error",
        effects: { happiness: +5, smarts: +5 },
        outcome: "The correction runs next week; the editor apologizes and your actual interests are now also on record.",
      },
      {
        text: "Attend your own memorial service",
        effects: { happiness: +15, looks: +5 },
        outcome: "The turnout is flattering; several people say things they'd been meaning to say for years, and you weep in the good way.",
      },
      {
        text: "Lean into being legally dead for a while",
        effects: { happiness: +10, smarts: -10, money: -500 },
        outcome: "This is much more legally complicated than anticipated and causes significant problems with your dentist.",
      },
    ],
  },
  {
    id: "nb_wd_16",
    minAge: 10,
    maxAge: 25,
    title: "The Haunted Vending Machine",
    emoji: "🤖",
    description: "The vending machine at your school/workplace begins dispensing the exact snack each person needs most, even before they make a selection. You're the third person to notice.",
    choices: [
      {
        text: "Document the phenomenon scientifically",
        effects: { happiness: +5, smarts: +15 },
        outcome: "Your notes are thorough; the machine is replaced the following week and your research is permanently inconclusive.",
      },
      {
        text: "Guard the machine and charge for access",
        effects: { happiness: +10, smarts: -5, money: +150 },
        outcome: "You clear $150 before a technician arrives, finds a stuck sensor, and restores ordinary vending chaos.",
      },
      {
        text: "Ask the machine a question",
        effects: { happiness: +10, smarts: -5 },
        outcome: "It dispenses a granola bar with unusual conviction and you feel, briefly, completely understood.",
      },
    ],
  },
  {
    id: "nb_wd_17",
    minAge: 22,
    maxAge: 50,
    title: "The Wrong Tattoo",
    emoji: "🎨",
    description: "You fall asleep at a tattoo shop and wake up with a small, impeccably rendered portrait of a golden retriever on your shoulder — you did not request this, and neither did anyone else.",
    choices: [
      {
        text: "Keep it, it's honestly nice",
        effects: { happiness: +10, looks: +5, money: -200 },
        outcome: "You name the dog Watson and feel a profound, inexplicable loyalty toward him for the rest of your life.",
      },
      {
        text: "Demand the shop fix it",
        effects: { happiness: -10, money: -400 },
        outcome: "The artist insists it was your choice, shows you a signed consent form in your own handwriting, and you never get answers.",
      },
      {
        text: "Use it to start conversations",
        effects: { happiness: +15, smarts: +5, looks: +5 },
        outcome: "Watson becomes your most reliable icebreaker; two people have cried at the story, in a good way.",
      },
    ],
  },
  {
    id: "nb_wd_18",
    minAge: 6,
    maxAge: 90,
    title: "The Time It Rained Fish",
    emoji: "🐠",
    description: "During an otherwise ordinary afternoon, a small waterspout deposits approximately forty sardines across a two-block radius. Several land in your yard. The weather app says 'partly cloudy.'",
    choices: [
      {
        text: "Cook and eat the fish",
        effects: { health: -10, happiness: +10, money: +5 },
        outcome: "They are surprisingly fresh; you tell people for years and no one believes you, which is somehow satisfying.",
      },
      {
        text: "Return the fish to the sea",
        effects: { health: +5, happiness: +15 },
        outcome: "This requires driving forty minutes to the coast; the fish do not survive, but the gesture is noted by the universe.",
      },
      {
        text: "Photograph the fish and file a weather complaint",
        effects: { happiness: +5, smarts: +5 },
        outcome: "The weather service responds with a two-page letter on atmospheric waterspout mechanics that you frame and hang up.",
      },
      {
        text: "Attempt to sell the fish",
        effects: { happiness: +10, smarts: -5, money: +20 },
        outcome: "You sell fifteen sardines to a neighbor before the novelty wears off; it is your strangest business venture by a slim margin.",
      },
    ],
  },
  {
    id: "nb_wd_19",
    minAge: 55,
    maxAge: 90,
    title: "The Extremely Well-Trained Parrot",
    emoji: "🦜",
    description: "Your neighbor's parrot escapes and lands on your porch, where it proceeds to recite what sounds like your neighbor's voicemail password, social security number, and WiFi password, in order.",
    choices: [
      {
        text: "Return the parrot immediately and mention nothing",
        effects: { happiness: +10, smarts: +10 },
        outcome: "You sleep soundly knowing you are a person of integrity; also, their WiFi is very fast.",
      },
      {
        text: "Write down the information just in case",
        effects: { happiness: -5, smarts: -10 },
        outcome: "You never use it, but its existence on a Post-it note haunts you for months.",
      },
      {
        text: "Coach the parrot to say something funny instead",
        effects: { happiness: +15, smarts: +5 },
        outcome: "The parrot now greets your neighbor every morning with 'good morning, you absolute legend,' which they love.",
      },
    ],
  },
  {
    id: "nb_wd_20",
    minAge: 16,
    maxAge: 45,
    title: "The Spontaneous Flash Mob (Not Your Fault)",
    emoji: "💃",
    description: "You stop on a busy street to tie your shoe and when you stand up, thirty people are in formation around you performing a choreographed dance — apparently you are in their designated 'center spot.'",
    choices: [
      {
        text: "Dance along as if you planned this",
        effects: { happiness: +15, smarts: -5, looks: +10 },
        outcome: "You nail approximately 60% of the moves; your unplanned solo in the middle becomes the highlight of the event video.",
      },
      {
        text: "Stand completely still",
        effects: { happiness: +5, smarts: +5 },
        outcome: "Your serene, motionless presence in the center gives the performance an unintentional avant-garde quality that people love.",
      },
      {
        text: "Try to leave through the crowd",
        effects: { health: -5, happiness: -10 },
        outcome: "You knock over two performers, become part of the routine whether you like it or not, and trend locally for one day.",
      },
    ],
  },
  {
    id: "nb_wd_21",
    minAge: 28,
    maxAge: 70,
    title: "The Self-Rescheduling Calendar",
    emoji: "📅",
    description: "Your phone calendar begins moving all your appointments to times you'd actually prefer, canceling the meetings you dread, and blocking 'personal time' — without your input. Things are, objectively, improving.",
    choices: [
      {
        text: "Let it keep running your schedule",
        effects: { happiness: +15, smarts: -10 },
        outcome: "Life is measurably better for three weeks until the calendar schedules you a 6am dentist appointment on your birthday.",
      },
      {
        text: "Try to find the bug and fix it",
        effects: { happiness: -10, smarts: +10 },
        outcome: "You find nothing; the calendar returns to normal of its own accord and you mourn its absence quietly.",
      },
      {
        text: "Screenshot everything and sell the story",
        effects: { happiness: +10, money: +300 },
        outcome: "A tech blog runs it under 'Sentient Calendar or Sleep-Scheduling?' — the jury remains out.",
      },
    ],
  },
  {
    id: "nb_wd_22",
    minAge: 12,
    maxAge: 30,
    title: "The Gas Station Séance",
    emoji: "⛽",
    description: "You stop at a late-night gas station and find four strangers seated around a card table behind the snack aisle, conducting what appears to be a fully committed séance. The cashier is also in it.",
    choices: [
      {
        text: "Buy your chips and leave without comment",
        effects: { happiness: +5, smarts: +10 },
        outcome: "You drive away feeling wise; the receipt later reads 'GOOD CHOICE' where the cashier usually types the register number.",
      },
      {
        text: "Ask if you can join",
        effects: { health: -5, happiness: +15, smarts: -5 },
        outcome: "They welcome you; the spirit they contact is chatty, harmless, and eerily knowledgeable about your high school.",
      },
      {
        text: "Film it and post online",
        effects: { happiness: +10, looks: -5, money: +80 },
        outcome: "It gets modest engagement; the cashier DMs you to say the spirit asked you not to.",
      },
      {
        text: "Politely ask them to wrap it up, you need the aisle",
        effects: { happiness: -10, smarts: -5 },
        outcome: "They stare at you for seven full seconds in unified silence. You put the chips back and leave.",
      },
    ],
  },
  {
    id: "nb_wd_23",
    minAge: 40,
    maxAge: 85,
    title: "The Town That Forgot a Tuesday",
    emoji: "🗓️",
    description: "Your small town collectively loses track of a Tuesday — everyone skips it in their journals, no one filmed anything, the newspaper ran a Wednesday issue on what should have been Tuesday morning.",
    choices: [
      {
        text: "Accept it and move on with your life",
        effects: { happiness: +10, smarts: +5 },
        outcome: "You are the most well-adjusted person in town; your blood pressure remains excellent.",
      },
      {
        text: "Investigate what happened on the lost Tuesday",
        effects: { happiness: +5, smarts: +10, money: -100 },
        outcome: "You find three people who remember it; their accounts are identical, uneventful, and somehow make things stranger.",
      },
      {
        text: "File a formal complaint with the county",
        effects: { happiness: -5, smarts: -5 },
        outcome: "The county clerk responds that Tuesday was 'under review' and closes the inquiry without further comment.",
      },
    ],
  },
  {
    id: "nb_wd_24",
    minAge: 18,
    maxAge: 55,
    title: "The Extremely Long Escalator",
    emoji: "🏬",
    description: "You step onto a mall escalator and it is, inexplicably, at least four minutes long. Other shoppers on it have started quiet conversations. One couple is eating lunch.",
    choices: [
      {
        text: "Make friends with your fellow passengers",
        effects: { happiness: +15, smarts: +5 },
        outcome: "You emerge with two new acquaintances, a restaurant recommendation, and a deep sense of community.",
      },
      {
        text: "Walk up briskly to beat the system",
        effects: { health: +5, happiness: -5 },
        outcome: "You reach the top in ninety seconds, breathless, and find a completely ordinary Sunglass Hut.",
      },
      {
        text: "Sit down on a step and wait it out",
        effects: { health: +5, happiness: +10 },
        outcome: "A mall employee gives you a thumbs up from the bottom; this is, you understand, a regular occurrence.",
      },
      {
        text: "Ride it down again to investigate",
        effects: { health: -5, happiness: +10, smarts: +5 },
        outcome: "The return journey is only forty-five seconds; the discrepancy is never explained by physics or management.",
      },
    ],
  },
  {
    id: "nb_wd_25",
    minAge: 30,
    maxAge: 80,
    title: "The Unsolicited Expert",
    emoji: "🧑‍🏫",
    description: "At a party, a stranger corners you and delivers a forty-minute lecture on a topic you are, professionally, the world's leading expert in. They have several facts wrong.",
    choices: [
      {
        text: "Gently mention your credentials",
        effects: { happiness: -5, smarts: +5 },
        outcome: "They spend five minutes insisting you've been misinformed before gracefully pivoting to cheese selection.",
      },
      {
        text: "Listen politely and nod throughout",
        effects: { health: +5, happiness: -10 },
        outcome: "By the end, they call you 'the best student they've ever had,' which stings in a very specific way.",
      },
      {
        text: "Correct every mistake with citations",
        effects: { happiness: -10, smarts: +10, looks: -5 },
        outcome: "They leave; you spend the rest of the party alone, technically right, with very good cheese.",
      },
      {
        text: "Play along and build on their errors",
        effects: { happiness: +15, smarts: -5 },
        outcome: "By the end you have co-invented an entirely new field of study that neither of you will ever pursue.",
      },
    ],
  },
  {
    id: "nb_mo_01",
    minAge: 12,
    maxAge: 16,
    title: "First Viral Moment",
    emoji: "📱",
    description: "You accidentally post a video of yourself tripping over the cat. By morning, it has four million views and a nickname you didn't choose.",
    choices: [
      {
        text: "Lean into it — post a follow-up",
        effects: { happiness: +8, smarts: -5, looks: +5 },
        outcome: "Your second video gets twelve views, but sponsors start sliding into your DMs anyway.",
      },
      {
        text: "Delete everything and deny it was you",
        effects: { happiness: -8, smarts: +5 },
        outcome: "Your classmates screenshot it first; the deletion only makes the legend grow.",
      },
      {
        text: "Start a merchandise store immediately",
        effects: { happiness: +10, smarts: +3, money: +200 },
        outcome: "You sell forty-three 'Trip King' hoodies before your parents find out you used their PayPal.",
      },
    ],
  },
  {
    id: "nb_mo_02",
    minAge: 13,
    maxAge: 18,
    title: "Doomscroll Spiral",
    emoji: "🌀",
    description: "It's 2 a.m. You meant to check one notification. Somehow three hours of geopolitical catastrophe and celebrity drama have passed in what felt like minutes.",
    choices: [
      {
        text: "Put the phone down and go to sleep",
        effects: { health: +5, happiness: +3, smarts: +2 },
        outcome: "You wake up rested, which feels so alien you briefly think something is wrong.",
      },
      {
        text: "Keep scrolling — you need to know what happens next",
        effects: { health: -8, happiness: -10, smarts: -3 },
        outcome: "Nothing happens next. The feed just refreshes with the same dread in a different font.",
      },
      {
        text: "Download a screen-time app to fix yourself",
        effects: { happiness: -3, smarts: +4 },
        outcome: "You spend forty minutes customizing the app's settings, which counts as screen time.",
      },
    ],
  },
  {
    id: "nb_mo_03",
    minAge: 14,
    maxAge: 20,
    title: "The Free Robux Incident",
    emoji: "🎮",
    description: "A website promises unlimited in-game currency if you just enter your login credentials. It looks almost exactly like the real site — almost.",
    choices: [
      {
        text: "Enter your details — free currency is free currency",
        effects: { happiness: -12, smarts: -8, money: -80 },
        outcome: "Your account is emptied, renamed 'xX_HaX0r_Xx', and your character wears nothing but shame.",
      },
      {
        text: "Close the tab immediately",
        effects: { smarts: +6 },
        outcome: "You feel smugly superior for the rest of the afternoon, which is its own reward.",
      },
      {
        text: "Report it and warn your friends",
        effects: { happiness: +5, smarts: +8 },
        outcome: "Three friends ignore your warning, get scammed, and somehow blame you anyway.",
      },
    ],
  },
  {
    id: "nb_mo_04",
    minAge: 15,
    maxAge: 22,
    title: "Influencer Apprentice",
    emoji: "✨",
    description: "A lifestyle influencer with 800k followers offers you an unpaid internship: fifteen hours a week of editing Reels in exchange for 'exposure.'",
    choices: [
      {
        text: "Accept — exposure pays the bills eventually",
        effects: { happiness: -8, smarts: +5, money: -50 },
        outcome: "You gain skills, lose your weekends, and learn that 'exposure' is the currency of people who can't afford to pay you.",
      },
      {
        text: "Negotiate for actual payment",
        effects: { happiness: +5, smarts: +10 },
        outcome: "She blocks you, which you later realize was the best possible outcome.",
      },
      {
        text: "Decline politely and start your own channel",
        effects: { happiness: +8, smarts: +6, money: -30 },
        outcome: "Your first video gets eleven views — nine of which are your mother refreshing the page.",
      },
    ],
  },
  {
    id: "nb_mo_05",
    minAge: 18,
    maxAge: 30,
    title: "The Dating App Paradox",
    emoji: "💘",
    description: "You've been on the app for three weeks. You have 200 matches, zero conversations that lasted past 'hey,' and a detailed taxonomy of red flags.",
    choices: [
      {
        text: "Keep swiping — the algorithm will reward persistence",
        effects: { health: -5, happiness: -10, smarts: -3 },
        outcome: "The algorithm rewards your persistence with a premium subscription upsell.",
      },
      {
        text: "Delete the app and try meeting people in person",
        effects: { health: +5, happiness: +8, smarts: +5 },
        outcome: "You meet someone at a coffee shop who is also deleting a dating app, which is either fate or a red flag.",
      },
      {
        text: "Write a genuinely thoughtful bio",
        effects: { happiness: +5, smarts: +6, looks: +3 },
        outcome: "Your match rate drops 40% because sincerity is apparently the scarcest resource on the internet.",
      },
      {
        text: "Pay for the premium tier",
        effects: { happiness: -5, money: -120 },
        outcome: "You can now see who super-liked you; it is exactly one person, and they do this to everyone.",
      },
    ],
  },
  {
    id: "nb_mo_06",
    minAge: 19,
    maxAge: 35,
    title: "Crypto Curious",
    emoji: "🪙",
    description: "Your college roommate won't stop talking about a new cryptocurrency called SQUIDCOIN. He has a whitepaper, a Discord server, and absolutely no credentials.",
    choices: [
      {
        text: "Invest a small amount just to understand it",
        effects: { happiness: -5, smarts: +5, money: -200 },
        outcome: "You understand it perfectly now: you had $200 and then you didn't.",
      },
      {
        text: "Invest everything you have",
        effects: { health: -10, happiness: -20, money: -1500 },
        outcome: "SQUIDCOIN hits zero in eleven days; your roommate moves to Bali and stops replying to texts.",
      },
      {
        text: "Do your own research first",
        effects: { happiness: +3, smarts: +8 },
        outcome: "Your research concludes it is a scam, which is a free lesson worth approximately $1,500.",
      },
      {
        text: "Report it as a potential Ponzi scheme",
        effects: { happiness: +5, smarts: +10 },
        outcome: "Regulators take eighteen months to act, but you sleep soundly knowing you tried.",
      },
    ],
  },
  {
    id: "nb_mo_07",
    minAge: 20,
    maxAge: 40,
    title: "The AI Side Hustle",
    emoji: "🤖",
    description: "You've discovered that AI can write, design, and code. You spend a weekend building what you call a 'disruptive content automation agency' from your kitchen table.",
    choices: [
      {
        text: "Pitch it to local businesses",
        effects: { happiness: +10, smarts: +8, money: +800 },
        outcome: "Three businesses pay you before realizing they could just use the same tools directly; by then, you've bought a standing desk.",
      },
      {
        text: "Scale immediately with ads",
        effects: { happiness: -8, smarts: -5, money: -600 },
        outcome: "Your ads generate seventeen clicks and zero clients; the algorithm took your tuition money as a lesson.",
      },
      {
        text: "Keep it as a small side income",
        effects: { happiness: +12, smarts: +6, money: +300 },
        outcome: "Quietly profitable and entirely uninstagrammable — you've cracked the rarest code.",
      },
    ],
  },
  {
    id: "nb_mo_08",
    minAge: 21,
    maxAge: 45,
    title: "Data Breach Notification",
    emoji: "🔓",
    description: "You receive an email informing you that a major platform exposed your personal data, including your password, address, and most embarrassingly, your 2009 username.",
    choices: [
      {
        text: "Change all your passwords immediately",
        effects: { health: +3, happiness: -5, smarts: +10 },
        outcome: "You create forty-seven unique passwords, promptly forget all of them, and reset everything within a week.",
      },
      {
        text: "Ignore it — nothing bad has happened yet",
        effects: { smarts: -8, money: -400 },
        outcome: "Six weeks later, someone buys $400 in gift cards using your details; turns out 'yet' was doing a lot of work.",
      },
      {
        text: "Join the class-action lawsuit",
        effects: { happiness: +3, smarts: +5, money: +15 },
        outcome: "Three years later you receive a check for $15.42 and a settlement email written by a lawyer who has never met a human.",
      },
    ],
  },
  {
    id: "nb_mo_09",
    minAge: 22,
    maxAge: 50,
    title: "Streaming Wars Casualty",
    emoji: "📺",
    description: "You are subscribed to seven streaming services and haven't watched anything in three weeks because choosing feels harder than just going to bed.",
    choices: [
      {
        text: "Cancel half the subscriptions",
        effects: { happiness: +8, smarts: +5, money: +600 },
        outcome: "You immediately want to watch something only available on the cancelled ones; this is by design.",
      },
      {
        text: "Make a spreadsheet to optimize viewing",
        effects: { happiness: -5, smarts: +3 },
        outcome: "The spreadsheet becomes the hobby; you haven't pressed play in two months but the data is immaculate.",
      },
      {
        text: "Just pick something randomly and commit",
        effects: { health: +3, happiness: +10 },
        outcome: "It's a documentary about competitive cheese sculpting and it is the best thing you've ever seen.",
      },
    ],
  },
  {
    id: "nb_mo_10",
    minAge: 25,
    maxAge: 55,
    title: "The Phishing Grandmaster",
    emoji: "🎣",
    description: "An email arrives from your 'bank,' written in slightly too urgent English, asking you to verify your account before it is 'permanently suspending.'",
    choices: [
      {
        text: "Click the link and enter your details",
        effects: { happiness: -15, smarts: -10, money: -2500 },
        outcome: "You are now funding someone's operation in a time zone you've never visited; your bank is very sympathetic about it.",
      },
      {
        text: "Call your bank directly to verify",
        effects: { happiness: +5, smarts: +8 },
        outcome: "The bank rep sounds wearily impressed, which tells you everything about how often people do this.",
      },
      {
        text: "Forward it to the authorities and your group chat",
        effects: { happiness: +8, smarts: +6 },
        outcome: "Your group chat names you 'Scam Inspector General' and the title sticks longer than you'd like.",
      },
    ],
  },
  {
    id: "nb_mo_11",
    minAge: 12,
    maxAge: 17,
    title: "The Algorithm Chose Your Identity",
    emoji: "🧠",
    description: "Over the last six months, a short-video app has quietly decided who you are: your aesthetics, your opinions, your sense of humor — all gently curated by a server farm.",
    choices: [
      {
        text: "Diversify what you watch intentionally",
        effects: { happiness: +5, smarts: +10 },
        outcome: "You discover you like jazz, urban planning, and crabs — none of which the algorithm would have guessed.",
      },
      {
        text: "Lean into your algorithmic identity — it knows you",
        effects: { happiness: +5, smarts: -8 },
        outcome: "You become genuinely indistinguishable from your For You page, which is someone else's intellectual property.",
      },
      {
        text: "Delete the app for a month as an experiment",
        effects: { health: +8, happiness: -5, smarts: +8 },
        outcome: "By day three you feel withdrawal; by week two you feel like a person again, which is more unsettling.",
      },
    ],
  },
  {
    id: "nb_mo_12",
    minAge: 16,
    maxAge: 28,
    title: "Gadget Envy",
    emoji: "📦",
    description: "The new phone model drops. Your current phone works perfectly, has no cracks, and will be emotionally obsolete the moment you see the unboxing videos.",
    choices: [
      {
        text: "Pre-order immediately",
        effects: { happiness: +5, looks: +3, money: -1200 },
        outcome: "It arrives. It is a rectangle. Your old rectangle was also a rectangle. You are content.",
      },
      {
        text: "Wait six months for the price to drop",
        effects: { happiness: +5, smarts: +8, money: +400 },
        outcome: "The price drops, you buy it, and the new new model is announced simultaneously — a perfect, eternal cycle.",
      },
      {
        text: "Decide to keep your current phone indefinitely",
        effects: { happiness: +8, smarts: +10, money: +1200 },
        outcome: "You become the person who says 'I don't need the latest phone' at parties — insufferable but solvent.",
      },
    ],
  },
  {
    id: "nb_mo_13",
    minAge: 18,
    maxAge: 35,
    title: "NFT Gallery Opening",
    emoji: "🖼️",
    description: "A friend invites you to an NFT 'gallery opening' that is actually a Discord server with a Google Slides presentation and surprisingly good cheese.",
    choices: [
      {
        text: "Buy one NFT to support your friend",
        effects: { happiness: +3, smarts: -5, money: -350 },
        outcome: "The project rug-pulls in three weeks; you still have a JPEG of a sad monkey with a hat.",
      },
      {
        text: "Eat the cheese and leave early",
        effects: { health: +3, happiness: +8 },
        outcome: "Objectively the correct decision; the cheese was a Manchego and it asked nothing of you.",
      },
      {
        text: "Ask pointed questions about the utility",
        effects: { happiness: -3, smarts: +6 },
        outcome: "Your friend doesn't speak to you for a month, then thanks you once the project collapses.",
      },
    ],
  },
  {
    id: "nb_mo_14",
    minAge: 22,
    maxAge: 45,
    title: "AI Writes Your Resignation Letter",
    emoji: "✉️",
    description: "You ask an AI to write your resignation letter. It produces something eloquent, professional, and slightly more self-aware than anything you've ever written.",
    choices: [
      {
        text: "Send it as-is",
        effects: { happiness: +8, smarts: -5 },
        outcome: "Your manager replies that it's the most beautifully written resignation they've ever received, which stings a little.",
      },
      {
        text: "Edit it heavily to sound like yourself",
        effects: { happiness: +10, smarts: +8 },
        outcome: "It's messier and more honest and your manager cries, which is also a kind of compliment.",
      },
      {
        text: "Decide not to resign — the letter was too good to waste",
        effects: { happiness: -5, smarts: +5 },
        outcome: "You stay, which the AI probably could have predicted if you'd asked.",
      },
    ],
  },
  {
    id: "nb_mo_15",
    minAge: 30,
    maxAge: 60,
    title: "Crypto Retirement Plan",
    emoji: "📉",
    description: "A financial influencer on a podcast — monetized by a mattress company and three supplement brands — advises putting your retirement savings into a specific altcoin.",
    choices: [
      {
        text: "Move 20% of your retirement savings in",
        effects: { happiness: -15, smarts: -10, money: -8000 },
        outcome: "The coin drops 94% in one weekend; the influencer posts a 'we must stay strong' video from a yacht.",
      },
      {
        text: "Consult an actual financial advisor",
        effects: { happiness: +5, smarts: +10, money: +500 },
        outcome: "The advisor says 'absolutely not' in the most expensive-sounding voice you've ever heard, and it is worth every cent.",
      },
      {
        text: "Unsubscribe from the podcast",
        effects: { health: +5, happiness: +8, smarts: +8 },
        outcome: "Your cortisol levels drop measurably; your portfolio, unmolested, continues its boring upward trajectory.",
      },
    ],
  },
  {
    id: "nb_mo_16",
    minAge: 14,
    maxAge: 22,
    title: "Cancellation Season",
    emoji: "🚫",
    description: "A post you made two years ago — meant as a joke, contextless, and featuring a now-defunct meme format — has resurfaced and is gaining traction for the wrong reasons.",
    choices: [
      {
        text: "Post a genuine apology and explanation",
        effects: { happiness: -5, smarts: +8, looks: -3 },
        outcome: "Half the internet accepts it; the other half screenshots the apology as new evidence. Progress.",
      },
      {
        text: "Delete it and say nothing",
        effects: { happiness: -8, smarts: -5 },
        outcome: "The deletion is archived within minutes; 'silence is complicity' trends briefly in your mentions.",
      },
      {
        text: "Laugh it off publicly",
        effects: { happiness: +5, smarts: -8, looks: -5 },
        outcome: "This is perceived as doubling down; the algorithm feeds it to three more communities over the weekend.",
      },
      {
        text: "Go offline for two weeks",
        effects: { health: +10, happiness: +5, smarts: +5 },
        outcome: "By the time you return, a celebrity has done something worse and you are completely forgotten.",
      },
    ],
  },
  {
    id: "nb_mo_17",
    minAge: 28,
    maxAge: 50,
    title: "Work-From-Home Surveillance",
    emoji: "👁️",
    description: "Your company installs productivity monitoring software that takes screenshots every ten minutes. The software has caught you watching a documentary about competitive cheese sculpting.",
    choices: [
      {
        text: "Accept it and actually work",
        effects: { happiness: -8, smarts: +5, money: +200 },
        outcome: "Your productivity scores are excellent; your soul has filed a formal complaint.",
      },
      {
        text: "Find a technical workaround",
        effects: { happiness: +5, smarts: +10, money: -300 },
        outcome: "It works for six weeks until IT updates the software; you get a written warning and a grudging respect from the IT guy.",
      },
      {
        text: "Raise the issue with HR as a privacy concern",
        effects: { happiness: +3, smarts: +8 },
        outcome: "HR thanks you for your feedback and adds it to a document that will never be opened again.",
      },
      {
        text: "Start job hunting immediately",
        effects: { happiness: +8, smarts: +10, money: +3000 },
        outcome: "You find a company with a 'results only' policy; turns out cheese documentaries are fine if you hit your targets.",
      },
    ],
  },
  {
    id: "nb_mo_18",
    minAge: 35,
    maxAge: 65,
    title: "The Metaverse Meeting",
    emoji: "🥽",
    description: "Your company mandates an all-hands meeting in a virtual reality workspace. You are a floating torso. Your boss is a floating torso with a nicer shirt.",
    choices: [
      {
        text: "Participate enthusiastically",
        effects: { happiness: -5, smarts: -3, money: +100 },
        outcome: "You are awarded the 'Metaverse Pioneer' badge, which exists only in a server and can never be framed.",
      },
      {
        text: "Attend but mute yourself and browse news",
        effects: { happiness: +5, smarts: +3 },
        outcome: "The metaverse is identical to every other meeting; you have simply added motion sickness to the experience.",
      },
      {
        text: "Cite motion sickness and call in via phone",
        effects: { health: +5, happiness: +8, smarts: +5 },
        outcome: "You are a disembodied voice in a room of floating torsos, which is technically an improvement.",
      },
    ],
  },
  {
    id: "nb_mo_19",
    minAge: 20,
    maxAge: 40,
    title: "The Viral Rage Bait",
    emoji: "😤",
    description: "A post specifically designed to make you furious appears in your feed. You can feel it working. The comment section is already a archaeological dig of human suffering.",
    choices: [
      {
        text: "Write a lengthy, devastating rebuttal",
        effects: { health: -5, happiness: -10, smarts: -3 },
        outcome: "You feel nothing afterward except a mild headache and the awareness that the poster has now gone viral thanks partly to you.",
      },
      {
        text: "Scroll past without engaging",
        effects: { health: +5, happiness: +5, smarts: +8 },
        outcome: "The algorithm notes your restraint with complete indifference and shows you the same post again in an hour.",
      },
      {
        text: "Block the account and move on",
        effects: { health: +8, happiness: +8, smarts: +6 },
        outcome: "The rage-bait machine continues without you; somewhere, an engagement metric drops by exactly one.",
      },
    ],
  },
  {
    id: "nb_mo_20",
    minAge: 40,
    maxAge: 70,
    title: "AI Replaces Your Job (Sort Of)",
    emoji: "🤯",
    description: "Your employer announces that an AI tool will 'assist' with your core responsibilities, which is corporate language you've learned to translate accurately.",
    choices: [
      {
        text: "Master the AI tool before anyone else",
        effects: { happiness: +8, smarts: +15, money: +2000 },
        outcome: "You become the person who trains others on the tool, which means the AI has made you more indispensable, not less.",
      },
      {
        text: "Resist and insist on doing things the old way",
        effects: { happiness: -8, smarts: -10, money: -1000 },
        outcome: "You are reassigned to a role that the AI cannot yet do, which exists in a quiet corner of the building.",
      },
      {
        text: "Negotiate a severance package early",
        effects: { happiness: +5, smarts: +8, money: +15000 },
        outcome: "You leave with a check and a plan; the AI immediately begins making the same mistakes you did, but faster.",
      },
      {
        text: "Start a blog about the experience",
        effects: { happiness: +10, smarts: +5, money: +50 },
        outcome: "It gets 200 readers, mostly people in the same situation, and the collective commiseration is worth more than the ad revenue.",
      },
    ],
  },
  {
    id: "nb_mo_21",
    minAge: 17,
    maxAge: 30,
    title: "Crypto Airdrop Scam",
    emoji: "💸",
    description: "A message arrives claiming you've been randomly selected to receive a free cryptocurrency airdrop. All you need to do is connect your wallet and pay a small 'gas fee.'",
    choices: [
      {
        text: "Connect your wallet — free money is free money",
        effects: { happiness: -15, smarts: -12, money: -900 },
        outcome: "Your wallet is drained within seconds; the 'airdrop' was a trapdoor and you walked into it at a brisk pace.",
      },
      {
        text: "Research it thoroughly first",
        effects: { happiness: +5, smarts: +10 },
        outcome: "Ten minutes of searching confirms it is a well-documented scam; you feel smarter than you have any right to.",
      },
      {
        text: "Ask a crypto-savvy friend to check it",
        effects: { happiness: +5, smarts: +6 },
        outcome: "Your friend laughs for a full minute and then blocks the sender on your behalf, which is friendship.",
      },
    ],
  },
  {
    id: "nb_mo_22",
    minAge: 13,
    maxAge: 19,
    title: "Finsta Discovered",
    emoji: "🙈",
    description: "Your private account — home to your authentic opinions, experimental aesthetic phase, and three years of unfiltered selfies — has been found by your parents.",
    choices: [
      {
        text: "Claim it belongs to someone else",
        effects: { happiness: -10, smarts: -8 },
        outcome: "The account uses your face, your cat, and your grandmother's birthday cake; the alibi doesn't land.",
      },
      {
        text: "Have an honest conversation about privacy",
        effects: { health: +3, happiness: +5, smarts: +8 },
        outcome: "It's awkward for a week and then fine; your parents are more internet-aware than you wanted them to be.",
      },
      {
        text: "Delete it immediately and start a new, better-hidden one",
        effects: { happiness: +3, smarts: -3 },
        outcome: "You make the same posts with slightly better operational security; the cycle continues.",
      },
    ],
  },
  {
    id: "nb_mo_23",
    minAge: 24,
    maxAge: 45,
    title: "Subscription Creep",
    emoji: "💳",
    description: "You review your bank statement and discover seventeen recurring charges from services you have no memory of signing up for, including one called 'BrightMindFlow Premium.'",
    choices: [
      {
        text: "Cancel everything and audit your finances",
        effects: { happiness: +8, smarts: +10, money: +1400 },
        outcome: "You recover $116 a month and feel the particular satisfaction of someone who has reclaimed their own life.",
      },
      {
        text: "Cancel only the ones you recognize",
        effects: { smarts: +3, money: +600 },
        outcome: "BrightMindFlow continues billing you; you still don't know what it is but it has a 4.2-star rating.",
      },
      {
        text: "Get a new card number to stop them all at once",
        effects: { happiness: +5, smarts: +5, money: +1400 },
        outcome: "This works perfectly except you also cancel your legitimate subscriptions; the chaos is yours now.",
      },
    ],
  },
  {
    id: "nb_dl_01",
    minAge: 12,
    maxAge: 16,
    title: "The Lunch Money Heist",
    emoji: "💸",
    description: "You find a crumpled $20 bill on the cafeteria floor. It fell from Tyler Nguyen's pocket — you watched it happen. Tyler is currently in line, oblivious, about to discover he can't pay.",
    choices: [
      {
        text: "Return it to Tyler",
        effects: { happiness: +8, smarts: +3 },
        outcome: "Tyler is so grateful he shares his fries with you every Tuesday for a month — a surprisingly good deal.",
      },
      {
        text: "Keep it quietly",
        effects: { happiness: -5, money: +20 },
        outcome: "You spend it on snacks, but every time Tyler mentions being broke, a small piece of your soul files a complaint.",
      },
      {
        text: "Pretend to 'find' it loudly and turn it in to the office",
        effects: { happiness: +5, smarts: +5 },
        outcome: "The principal praises your honesty — Tyler gets it back and you get a reputation, which is worth more than $20 at this age.",
      },
    ],
  },
  {
    id: "nb_dl_02",
    minAge: 13,
    maxAge: 17,
    title: "The Test Answer Sheet",
    emoji: "📝",
    description: "Your best friend slides you a folded paper under the desk during a history final. It's a complete answer key. The teacher is writing on the board with her back turned.",
    choices: [
      {
        text: "Use it — you need this grade",
        effects: { happiness: +5, smarts: -8, money: +0 },
        outcome: "You ace the test, but when the teacher hands back identical papers, she calls you both to the hall with the energy of someone who has done this before.",
      },
      {
        text: "Pocket it but don't use it",
        effects: { happiness: -5, smarts: +3 },
        outcome: "You get a C on your own merit, which feels terrible and noble in equal, unsatisfying measure.",
      },
      {
        text: "Slide it back with a small headshake",
        effects: { happiness: +3, smarts: +5 },
        outcome: "Your friend is annoyed for a week, then grateful when she's not suspended — and you have leverage for life.",
      },
      {
        text: "Tell the teacher",
        effects: { happiness: -10, smarts: +8 },
        outcome: "You are academically vindicated and socially destroyed; the cafeteria parts for you like the Red Sea, but colder.",
      },
    ],
  },
  {
    id: "nb_dl_03",
    minAge: 14,
    maxAge: 18,
    title: "The Party Photo",
    emoji: "📱",
    description: "You took a photo at a party that shows a classmate doing something their parents — and the school — would find deeply interesting. The classmate in question has been making your life difficult for years.",
    choices: [
      {
        text: "Delete it without a word",
        effects: { happiness: +10, smarts: +5 },
        outcome: "You feel inexplicably powerful. They somehow sense something changed and leave you alone — fear works both ways.",
      },
      {
        text: "Send it to their parents anonymously",
        effects: { happiness: -8, smarts: -5 },
        outcome: "The fallout is immense and everyone somehow knows it was you; anonymity is a fantasy invented by people with no mutual contacts.",
      },
      {
        text: "Keep it as insurance",
        effects: { happiness: +5, smarts: -5 },
        outcome: "Having a blackmail photo on your phone makes you feel like a villain in a teen drama, which is accurate.",
      },
    ],
  },
  {
    id: "nb_dl_04",
    minAge: 15,
    maxAge: 20,
    title: "The Convenience Store Incident",
    emoji: "🏪",
    description: "You witness your older cousin pocket a candy bar and walk out of a convenience store without paying. The cashier didn't notice. Your cousin winks at you like this is normal.",
    choices: [
      {
        text: "Say nothing — family first",
        effects: { happiness: -5, smarts: -3 },
        outcome: "You and your cousin drive home in a comfortable silence that feels slightly like an accomplice agreement.",
      },
      {
        text: "Go back and pay for it yourself",
        effects: { happiness: +8, smarts: +5, money: -5 },
        outcome: "The cashier looks confused. Your cousin calls you a 'weird little saint' but with a note of genuine respect.",
      },
      {
        text: "Confront your cousin privately",
        effects: { happiness: +5, smarts: +8 },
        outcome: "They shrug it off but never do it in front of you again — sometimes accountability is just raising the inconvenience cost.",
      },
    ],
  },
  {
    id: "nb_dl_05",
    minAge: 16,
    maxAge: 22,
    title: "The Job Reference",
    emoji: "📋",
    description: "A friend asks you to be their job reference and casually mentions what they told the employer about their experience — which is, to put it gently, creative fiction. The hiring manager just called you.",
    choices: [
      {
        text: "Back up the story",
        effects: { happiness: -8, smarts: -5 },
        outcome: "Your friend gets hired and immediately asks you to lie for them again; you have created a dependency.",
      },
      {
        text: "Give a vague, neutral reference",
        effects: { happiness: +3, smarts: +5 },
        outcome: "The employer reads between the lines expertly and your friend doesn't get the job — but you sleep fine.",
      },
      {
        text: "Tell the truth",
        effects: { happiness: -12, smarts: +10 },
        outcome: "Your friend is not hired and not speaking to you; you have learned that honesty is a high-cost, long-term investment.",
      },
    ],
  },
  {
    id: "nb_dl_06",
    minAge: 18,
    maxAge: 30,
    title: "The Wallet on the Subway",
    emoji: "👛",
    description: "You find a fat leather wallet on an empty subway seat. Inside: $340 cash, a transit card, and a driver's license belonging to someone who lives three stops away. The train is pulling into your stop.",
    choices: [
      {
        text: "Take it to the police lost-and-found",
        effects: { happiness: +10, smarts: +5 },
        outcome: "The owner tracks you down through the precinct and gives you $40 as a thank-you, which is almost enough to cover the two hours it took.",
      },
      {
        text: "Keep the cash, return the wallet minus money",
        effects: { happiness: -10, smarts: -5, money: +340 },
        outcome: "You spend the $340 on things you immediately forget and remember this moment with disproportionate guilt for the next decade.",
      },
      {
        text: "Return everything directly to the address on the license",
        effects: { happiness: +15, smarts: +5, money: +80 },
        outcome: "The owner turns out to be a grateful elderly woman who insists on giving you cash and feeding you a meal — sometimes virtue has excellent catering.",
      },
      {
        text: "Leave it — not your problem",
        effects: { happiness: -8 },
        outcome: "You think about it for three subway stops and then periodically for the rest of your life.",
      },
    ],
  },
  {
    id: "nb_dl_07",
    minAge: 20,
    maxAge: 35,
    title: "The Overheard Conversation",
    emoji: "👂",
    description: "From a bathroom stall at work, you hear two senior colleagues planning to blame an upcoming project failure on a junior employee — someone you barely know but who genuinely didn't cause it.",
    choices: [
      {
        text: "Warn the junior employee anonymously",
        effects: { happiness: +10, smarts: +8 },
        outcome: "They arrive at the meeting prepared with documentation; the real culprits are exposed in a meeting so tense it has its own weather.",
      },
      {
        text: "Stay out of it completely",
        effects: { happiness: -10, smarts: -5 },
        outcome: "The junior employee is let go. You see them at a coffee shop two years later and both of you look at the floor.",
      },
      {
        text: "Confront the senior colleagues directly",
        effects: { happiness: -5, smarts: +10, money: -500 },
        outcome: "They smile, deny everything, and quietly ensure you're passed over for the next promotion — corporate courage is expensive.",
      },
    ],
  },
  {
    id: "nb_dl_08",
    minAge: 22,
    maxAge: 40,
    title: "The Billing Error in Your Favor",
    emoji: "🧾",
    description: "Your landlord has been charging you rent via automatic transfer. You notice they miscalculated and have been undercharging you by $200 a month for the past six months. They haven't noticed.",
    choices: [
      {
        text: "Say nothing and enjoy it",
        effects: { happiness: -8, smarts: -5, money: +1200 },
        outcome: "The landlord discovers the error at renewal, adds $200 to every month going forward, and is now noticeably less pleasant about maintenance requests.",
      },
      {
        text: "Tell them immediately and pay back what's owed",
        effects: { happiness: +12, smarts: +5, money: -1200 },
        outcome: "Your landlord is so shocked by your honesty that they fix the broken radiator the very same day — correlation is not causation, but still.",
      },
      {
        text: "Tell them now but negotiate to not pay it back",
        effects: { happiness: +5, smarts: +8, money: +600 },
        outcome: "They agree to split the difference; everyone feels slightly cheated, which is the hallmark of a successful negotiation.",
      },
    ],
  },
  {
    id: "nb_dl_09",
    minAge: 25,
    maxAge: 45,
    title: "The Whistleblower's Dilemma",
    emoji: "🚨",
    description: "You discover your employer has been quietly dumping chemical waste in violation of environmental regulations. You have documentation. You also have a mortgage.",
    choices: [
      {
        text: "Report it to the regulatory agency",
        effects: { happiness: +12, smarts: +10, money: -8000 },
        outcome: "The company is fined, the story runs in the local paper, and you are technically not fired — but somehow you no longer have projects.",
      },
      {
        text: "Bring it to your manager first",
        effects: { happiness: -5, smarts: +5 },
        outcome: "Your manager thanks you, says they'll 'look into it,' and the dumping continues with slightly better paperwork.",
      },
      {
        text: "Say nothing and start job hunting",
        effects: { happiness: -12, smarts: -5, money: +5000 },
        outcome: "You leave with your savings intact and your self-image in a box you keep meaning to unpack.",
      },
      {
        text: "Go directly to the press",
        effects: { happiness: +8, smarts: +5, money: -15000 },
        outcome: "The story goes regional, then national; you are the hero of a documentary and the protagonist of a lawsuit, simultaneously.",
      },
    ],
  },
  {
    id: "nb_dl_10",
    minAge: 28,
    maxAge: 50,
    title: "The Inheritance Secret",
    emoji: "🏠",
    description: "Your mother passes away and, while settling the estate, you discover she had a second bank account she never disclosed to the family — $40,000, with your name as the sole beneficiary. Your siblings don't know it exists.",
    choices: [
      {
        text: "Keep it entirely — your name is on it",
        effects: { happiness: -15, money: +40000 },
        outcome: "The money clears and sits in your account while your siblings gather to divide the rest fairly; you smile a smile that does not reach your eyes.",
      },
      {
        text: "Split it equally with your siblings",
        effects: { happiness: +15, smarts: +5, money: +13000 },
        outcome: "Your siblings never know what you gave up; you know, and it turns out that's enough.",
      },
      {
        text: "Tell your siblings and let them decide",
        effects: { happiness: +10, smarts: +8, money: +10000 },
        outcome: "The family meeting is emotional and long, but no one walks away feeling cheated — which is unprecedented in your family history.",
      },
    ],
  },
  {
    id: "nb_dl_11",
    minAge: 30,
    maxAge: 55,
    title: "The Friend's Affair",
    emoji: "💌",
    description: "You see your close friend's spouse at a restaurant — candles, wine, definitely-not-their-spouse energy. The spouse sees you too and then looks away with the focused calm of someone doing math.",
    choices: [
      {
        text: "Tell your friend what you saw",
        effects: { happiness: -8, smarts: +5 },
        outcome: "Your friend believes you, then doesn't, then does again — you are now central to a drama you only witnessed for forty-five seconds.",
      },
      {
        text: "Confront the spouse directly",
        effects: { happiness: -12, smarts: -5 },
        outcome: "The spouse denies everything fluently and you realize you have made an enemy who is currently sharing a bed with your evidence.",
      },
      {
        text: "Say nothing and wait",
        effects: { happiness: -10, smarts: -5 },
        outcome: "Six months later the truth comes out another way; your friend wonders aloud why you didn't say anything and you have no good answer.",
      },
      {
        text: "Ask the spouse directly, in private",
        effects: { happiness: +5, smarts: +8 },
        outcome: "They confess, end the affair, and go to therapy — you will never know if you saved the marriage or merely delayed its scheduled demolition.",
      },
    ],
  },
  {
    id: "nb_dl_13",
    minAge: 15,
    maxAge: 25,
    title: "The Hit and Run Witness",
    emoji: "🚗",
    description: "You see a car clip a parked vehicle and speed away. You got the plate number. The driver was someone you recognize from your neighborhood — a generally decent person who clearly panicked.",
    choices: [
      {
        text: "Report the plate to the police",
        effects: { happiness: +5, smarts: +8 },
        outcome: "The driver is cited and required to pay damages; they give you a look at the mail slot for the next two years that communicates a great deal.",
      },
      {
        text: "Leave a note on the damaged car with the plate number",
        effects: { happiness: +12, smarts: +8 },
        outcome: "You split the moral difference neatly — the victim has their information and you've avoided becoming a reluctant protagonist.",
      },
      {
        text: "Do nothing",
        effects: { happiness: -8, smarts: -5 },
        outcome: "The damaged car sits there for weeks. You drive past it every day like a recurring dream you can't interpret.",
      },
    ],
  },
  {
    id: "nb_dl_14",
    minAge: 18,
    maxAge: 30,
    title: "The Drug Test",
    emoji: "🧪",
    description: "Your dream company calls with a job offer contingent on passing a drug test scheduled for Thursday. You have been to a festival this weekend and are currently not in compliance with the laws of Thursday.",
    choices: [
      {
        text: "Postpone the test with a plausible excuse",
        effects: { happiness: +5, smarts: +5 },
        outcome: "They reschedule with mild suspicion; you hydrate aggressively and emerge victorious from your own biology.",
      },
      {
        text: "Take the test as scheduled",
        effects: { happiness: -15, smarts: -5, money: -3000 },
        outcome: "The results are what you predicted; the offer is rescinded with the brisk efficiency of a company that has done this before.",
      },
      {
        text: "Decline the offer honestly",
        effects: { happiness: +5, smarts: +8 },
        outcome: "You cite 'personal timing' and reapply in three months; they remember you as 'the honest one,' which turns out to be a useful reputation.",
      },
    ],
  },
  {
    id: "nb_dl_15",
    minAge: 40,
    maxAge: 70,
    title: "The Neighbor's Secret Garden",
    emoji: "🌿",
    description: "Your neighbor has been growing what appears to be an industrious quantity of cannabis in their backyard, visible from your upstairs window. They also just brought you soup when you had the flu.",
    choices: [
      {
        text: "Report them anonymously",
        effects: { happiness: -10, smarts: -5 },
        outcome: "Police arrive, your neighbor is fined, and the soup-to-betrayal ratio of your relationship is permanently recalibrated.",
      },
      {
        text: "Say nothing — not your garden",
        effects: { happiness: +5, smarts: +3 },
        outcome: "The garden thrives, the soup keeps coming, and you develop a principled position on personal liberty that is partially self-serving.",
      },
      {
        text: "Talk to them directly and privately",
        effects: { happiness: +8, smarts: +8 },
        outcome: "They move the operation indoors with gratitude and some minor structural modifications; you have brokered a détente and earned a neighbor for life.",
      },
    ],
  },
  {
    id: "nb_dl_16",
    minAge: 22,
    maxAge: 45,
    title: "The Resume Temptation",
    emoji: "💼",
    description: "You are finalizing a job application for a role you desperately want. You graduated one semester shy of your degree before dropping out for financial reasons. The application has a checkbox: 'Bachelor's Degree: Yes/No.'",
    choices: [
      {
        text: "Check 'Yes' — close enough, surely",
        effects: { happiness: -8, smarts: -10, money: +8000 },
        outcome: "You get the job and spend your first year waiting for a background check email that never comes but also never fully leaves.",
      },
      {
        text: "Check 'No' and explain in the cover letter",
        effects: { happiness: +5, smarts: +10 },
        outcome: "The hiring manager calls specifically because of how you explained it; turns out, self-awareness is a rarer credential than a diploma.",
      },
      {
        text: "Finish the last semester first, then apply",
        effects: { happiness: +8, smarts: +15, money: -2000 },
        outcome: "You apply six months later with a clean record and a story — some corners are worth going around.",
      },
    ],
  },
  {
    id: "nb_dl_17",
    minAge: 45,
    maxAge: 75,
    title: "The Dying Wish",
    emoji: "✉️",
    description: "Your terminally ill parent asks you to deliver a letter to someone from their past — 'an old friend,' they say, with the specific weight that phrase carries when said from a hospital bed. The sealed letter is in your hands.",
    choices: [
      {
        text: "Deliver it without reading it",
        effects: { happiness: +10, smarts: +5 },
        outcome: "The recipient reads it and weeps quietly; you will never know what it said, which feels like the right price for having done the right thing.",
      },
      {
        text: "Open and read it first",
        effects: { happiness: -5, smarts: +5 },
        outcome: "The letter reveals a secret that reframes your entire understanding of your family; the information is free, the therapy costs extra.",
      },
      {
        text: "Refuse to deliver it — too complicated",
        effects: { happiness: -15, smarts: -5 },
        outcome: "Your parent passes before you change your mind; that letter becomes the thing you think about every time you are otherwise at peace.",
      },
    ],
  },
  {
    id: "nb_dl_18",
    minAge: 25,
    maxAge: 50,
    title: "The Business Partner's Lie",
    emoji: "🤝",
    description: "You discover your business partner has been misrepresenting your company's revenue figures to investors — not by much, but enough. The next funding round closes in two weeks. You are also named on the pitch deck.",
    choices: [
      {
        text: "Confront your partner and demand they correct it",
        effects: { happiness: +5, smarts: +12, money: -20000 },
        outcome: "The round is delayed, some investors walk, but the company survives with its integrity and your name intact — a slower win.",
      },
      {
        text: "Say nothing and take the money",
        effects: { happiness: -12, smarts: -8, money: +35000 },
        outcome: "The round closes; you have technically committed securities fraud and now have a partner you cannot fully trust and a secret you share.",
      },
      {
        text: "Disclose to the investors directly",
        effects: { happiness: +8, smarts: +10, money: -50000 },
        outcome: "Two investors pull out, one doubles down calling it 'the most honest founder behavior they'd seen in years' — at least the story is good.",
      },
      {
        text: "Quietly exit the partnership before the close",
        effects: { happiness: -5, smarts: +8, money: -10000 },
        outcome: "You escape the fraud but not the fallout; your partner tells everyone the breakup was your fault, which is almost true in a different direction.",
      },
    ],
  },
  {
    id: "nb_dl_19",
    minAge: 16,
    maxAge: 22,
    title: "The Car Keys",
    emoji: "🔑",
    description: "Your friend is about to drive home from a party in a condition that is medically inadvisable. They hand you their keys to hold, then demand them back five minutes later with great conviction.",
    choices: [
      {
        text: "Give them back — they're an adult",
        effects: { health: -30, happiness: -15 },
        outcome: "They wrap the car around a signpost two blocks away; they survive, but just barely, and the night becomes a before-and-after moment for everyone present.",
      },
      {
        text: "Refuse and call a rideshare",
        effects: { happiness: +10, smarts: +10 },
        outcome: "Your friend is furious for the duration of the car ride and grateful for approximately the rest of their life.",
      },
      {
        text: "Hide the keys and pretend you lost them",
        effects: { happiness: +5, smarts: +8 },
        outcome: "The forty-minute 'key search' is long enough for your friend to fall asleep on the couch — problem solved through strategic incompetence.",
      },
    ],
  },
  {
    id: "nb_dl_20",
    minAge: 50,
    maxAge: 80,
    title: "The Old Grudge",
    emoji: "🕯️",
    description: "Someone who wronged you badly twenty years ago has tracked you down and is asking for forgiveness. They have clearly had a rough time. They owe you nothing material — only that conversation you never got.",
    choices: [
      {
        text: "Forgive them genuinely",
        effects: { health: +8, happiness: +15 },
        outcome: "A weight you forgot you were carrying lifts; you do not become friends, but you both leave lighter, which turns out to be the point.",
      },
      {
        text: "Tell them what they did to you, in full",
        effects: { happiness: +8, smarts: +5 },
        outcome: "They listen without interrupting; the act of being heard is unexpectedly more healing than any apology they could have offered.",
      },
      {
        text: "Refuse to see them",
        effects: { health: -5, happiness: -8 },
        outcome: "The grudge, denied its resolution, takes up renewed residence in your chest — some rooms need clearing out, not locking up.",
      },
    ],
  },
  {
    id: "nb_dl_21",
    minAge: 12,
    maxAge: 18,
    title: "The Rumor",
    emoji: "🗣️",
    description: "You know for a fact that a rumor spreading about a classmate isn't true — you were there. Repeating it would make you popular with the group currently discussing it. The classmate has no idea any of this is happening.",
    choices: [
      {
        text: "Go along with it — the truth is complicated",
        effects: { happiness: +3, smarts: -8 },
        outcome: "You are briefly popular and permanently aware that you chose convenience over a person; teenagers remember this longer than you'd expect.",
      },
      {
        text: "Correct the record on the spot",
        effects: { happiness: +8, smarts: +10 },
        outcome: "The group is annoyed, then awkward, then quietly impressed; the classmate hears about it and you have made an unexpected ally.",
      },
      {
        text: "Tell the classmate privately so they can defend themselves",
        effects: { happiness: +10, smarts: +8 },
        outcome: "They handle it with more grace than you expected, and you've started a friendship that outlasts everyone who was at that lunch table.",
      },
    ],
  },
  {
    id: "nb_dl_22",
    minAge: 30,
    maxAge: 60,
    title: "The Loyalty Bonus",
    emoji: "🏆",
    description: "Your employer offers you a significant retention bonus — if you stay for one more year. You already have an offer from a competitor that starts next month and pays substantially more. No one knows yet.",
    choices: [
      {
        text: "Take the bonus, then leave anyway",
        effects: { happiness: -12, smarts: -5, money: +15000 },
        outcome: "The industry is smaller than you thought; your old manager and new manager play golf together, as managers inexplicably do.",
      },
      {
        text: "Decline the bonus and announce your resignation",
        effects: { happiness: +10, smarts: +10 },
        outcome: "Your employer is startled by your honesty and makes a counteroffer; you now have three offers and a reputation for being reliably difficult to keep.",
      },
      {
        text: "Accept the bonus and stay the year",
        effects: { happiness: +5, money: +15000 },
        outcome: "You honor the agreement; the competitor finds someone else, and a better opportunity appears eleven months later, as they tend to when you're not desperately seeking one.",
      },
    ],
  },
  {
    id: "nb_dl_23",
    minAge: 20,
    maxAge: 40,
    title: "The Overpayment",
    emoji: "💳",
    description: "A cashier at a busy bar gives you change for a $100 bill. You paid with a $20. The bar is packed, the cashier is slammed, and the error is entirely in your favor.",
    choices: [
      {
        text: "Keep it — their mistake",
        effects: { happiness: -5, money: +80 },
        outcome: "You pocket $80 and spend it that same night; the cashier's till is short and their evening gets quietly worse.",
      },
      {
        text: "Point it out immediately",
        effects: { happiness: +10, smarts: +5 },
        outcome: "The cashier looks at you like you've spoken in a lost language; they give you a free drink out of shock and gratitude.",
      },
      {
        text: "Leave a big tip to approximate justice",
        effects: { happiness: +8, money: -20 },
        outcome: "You negotiate a personal moral settlement at roughly $20 profit; this is what philosophers call 'satisficing.'",
      },
    ],
  },
  {
    id: "nb_dl_24",
    minAge: 55,
    maxAge: 85,
    title: "The Will Revision",
    emoji: "📜",
    description: "Your elderly parent asks you to help them draft a new will. The new version disinherits your sibling entirely over a recent argument. Your parent is lucid but clearly still emotional about it.",
    choices: [
      {
        text: "Help draft exactly what they ask — it's their estate",
        effects: { happiness: -10, smarts: +3 },
        outcome: "The will is signed; your sibling discovers it at the reading and looks at you with an expression that will cost a great deal to resolve.",
      },
      {
        text: "Suggest waiting a month before changing it",
        effects: { happiness: +8, smarts: +10 },
        outcome: "Your parent is annoyed, then grateful; the sibling is never disinherited because the argument, like most, dissolves in time.",
      },
      {
        text: "Refuse to help with this version",
        effects: { happiness: +5, smarts: +8 },
        outcome: "Your parent finds a lawyer, who also advises waiting — professionals charge more for the same advice, but it lands differently.",
      },
    ],
  },
  {
    id: "nb_dl_25",
    minAge: 18,
    maxAge: 35,
    title: "The Bag Left Behind",
    emoji: "🎒",
    description: "You find an unattended backpack on a park bench. Inside: a laptop, $200 in cash, a student ID, and a USB drive labeled 'THESIS - FINAL.' The student's contact info is in the front pocket.",
    choices: [
      {
        text: "Call the number and return everything",
        effects: { happiness: +15, smarts: +5 },
        outcome: "The student arrives in seventeen minutes at a pace that suggests dissertation deadlines are an excellent motivator; their gratitude is magnificent and completely disproportionate.",
      },
      {
        text: "Take the cash and return the rest",
        effects: { happiness: -10, smarts: -5, money: +200 },
        outcome: "The student gets their thesis back and you get $200 and the specific category of shame that comes from stealing from a graduate student.",
      },
      {
        text: "Turn it in to the nearest building's front desk",
        effects: { happiness: +8, smarts: +5 },
        outcome: "The front desk staff know exactly whose bag it is; you did the right thing with maximum efficiency and minimal drama.",
      },
    ],
  },
  {
    id: "nb_wc_01",
    minAge: 8,
    maxAge: 14,
    title: "Lucky Penny, Lucky Day",
    emoji: "🪙",
    description: "You find a crumpled twenty-dollar bill wedged under a park bench. No one else is around, and it smells faintly of sunscreen.",
    choices: [
      {
        text: "Pocket it immediately",
        effects: { happiness: +8, money: +20 },
        outcome: "You buy candy and a magazine and feel briefly like a capitalist titan.",
      },
      {
        text: "Turn it in to the park office",
        effects: { happiness: +5, smarts: +3 },
        outcome: "The attendant is so shocked by your honesty that she gives you a free ice cream — worth about $4.50.",
      },
      {
        text: "Leave it for someone needier",
        effects: { happiness: +10, money: -5 },
        outcome: "A pigeon immediately lands on it and you spend $5 chasing it away, but your soul feels very clean.",
      },
    ],
  },
  {
    id: "nb_wc_02",
    minAge: 10,
    maxAge: 18,
    title: "Viral Moment",
    emoji: "📱",
    description: "A bystander films you accidentally catching a runaway toddler who rolled off a park bench, and the clip hits ten million views overnight.",
    choices: [
      {
        text: "Lean into the fame — do interviews",
        effects: { happiness: +12, smarts: -3, looks: +5 },
        outcome: "You spend three glorious days being called a hero before a dog-rescuing grandma steals your spotlight.",
      },
      {
        text: "Ignore it and stay private",
        effects: { happiness: +5, smarts: +5 },
        outcome: "The internet moves on in 48 hours, and you retain the rare dignity of not having opinions on morning television.",
      },
      {
        text: "Monetize with merchandise",
        effects: { happiness: +7, looks: -2, money: +800 },
        outcome: "You sell 160 T-shirts that say 'Catch Life' before the manufacturer ghosts you with the rest of the profits.",
      },
    ],
  },
  {
    id: "nb_wc_03",
    minAge: 16,
    maxAge: 40,
    title: "Lightning Doesn't Ask Permission",
    emoji: "⚡",
    description: "You're walking across an open field during what was supposed to be a 'partly cloudy' afternoon when a bolt of lightning strikes the oak tree six feet to your left.",
    choices: [
      {
        text: "Sprint for cover — now",
        effects: { health: -10, happiness: -5 },
        outcome: "You make it to a barn but your shoes are somehow on fire, which the paramedics find medically unprecedented.",
      },
      {
        text: "Stand completely still and wait it out",
        effects: { health: -100 },
        outcome: "The next bolt has your name on it. Meteorologists later call it 'statistically astonishing.'",
      },
      {
        text: "Drop flat to the ground",
        effects: { health: -5, smarts: +8 },
        outcome: "You survive, slightly singed, and become the only person at parties who can truthfully say they've been struck by lightning and lived.",
      },
    ],
  },
  {
    id: "nb_wc_04",
    minAge: 21,
    maxAge: 65,
    title: "Scratch Ticket Revelation",
    emoji: "🎰",
    description: "You buy a $5 scratch ticket on a whim at the gas station and uncover three matching symbols you've never seen align before.",
    choices: [
      {
        text: "Cash it out immediately — $2,500",
        effects: { happiness: +15, money: +2500 },
        outcome: "You cash out before you can talk yourself into reinvesting it, which is arguably the smartest financial decision of your life.",
      },
      {
        text: "Buy more scratch tickets to press your luck",
        effects: { happiness: -8, money: -200 },
        outcome: "You spend $205 chasing the feeling and net a free ticket worth $1, which you also lose.",
      },
      {
        text: "Frame the ticket as a keepsake",
        effects: { happiness: +10, money: -5 },
        outcome: "You never cash it but it hangs above your desk for years, a small monument to the day fortune briefly waved at you.",
      },
      {
        text: "Give the winnings to a friend in need",
        effects: { happiness: +14, money: +2500 },
        outcome: "You hand them the ticket — turns out cashing it in their name means they net $2,500 and owe you a very large dinner.",
      },
    ],
  },
  {
    id: "nb_wc_05",
    minAge: 25,
    maxAge: 70,
    title: "Distant Uncle You Never Met",
    emoji: "📜",
    description: "A letter arrives from a solicitor informing you that a great-uncle you've never heard of has died and left you a modest sum — apparently he admired 'the spirited one in the family photos.'",
    choices: [
      {
        text: "Accept the inheritance gratefully",
        effects: { happiness: +10, money: +18000 },
        outcome: "You pocket $18,000 and spend a week wondering what made you 'the spirited one.'",
      },
      {
        text: "Contest it — you deserve more",
        effects: { happiness: -10, smarts: -3, money: -3000 },
        outcome: "Legal fees eat $3,000 and the court finds that great-uncle Gerald was perfectly entitled to leave the rest to his cats.",
      },
      {
        text: "Use it to travel somewhere you've always wanted",
        effects: { health: +5, happiness: +15, money: +18000 },
        outcome: "You spend every cent on a three-week trip and return with approximately zero regrets and forty-seven photographs.",
      },
    ],
  },
  {
    id: "nb_wc_06",
    minAge: 30,
    maxAge: 80,
    title: "The Lawsuit You Didn't See Coming",
    emoji: "⚖️",
    description: "A neighbor trips on a crack in the sidewalk outside your home and files a lawsuit, claiming emotional distress, a sore knee, and 'a diminished enjoyment of mornings.'",
    choices: [
      {
        text: "Settle out of court",
        effects: { happiness: -5, money: -8000 },
        outcome: "You pay $8,000 to make it go away and immediately fix the sidewalk, four years too late.",
      },
      {
        text: "Fight it in court",
        effects: { happiness: -10, smarts: +5, money: -5000 },
        outcome: "You win, but legal fees cost $5,000 and your neighbor now waves at you with only four fingers.",
      },
      {
        text: "Countersue for your time and stress",
        effects: { happiness: +8, smarts: +3, money: +500 },
        outcome: "The judge dismisses both cases but admires your audacity enough to wish you good luck on the way out.",
      },
    ],
  },
  {
    id: "nb_wc_07",
    minAge: 18,
    maxAge: 45,
    title: "Right Place, Right Audition",
    emoji: "🎬",
    description: "A film crew on location asks if you'd fill in as an extra for an afternoon — the lead actor notices you and tells the director you have 'a face the camera wants to follow.'",
    choices: [
      {
        text: "Ask for an audition for a real part",
        effects: { happiness: +10, looks: +8, money: +1200 },
        outcome: "You land a two-line speaking role, get paid $1,200, and spend months watching for yourself in the background.",
      },
      {
        text: "Just do the extra work and go home",
        effects: { happiness: +5, money: +150 },
        outcome: "You earn $150 standing near a fire hydrant for six hours and gain enormous respect for the craft of acting.",
      },
      {
        text: "Quit your job and pursue Hollywood",
        effects: { happiness: -8, looks: +5, money: -4000 },
        outcome: "Hollywood is less interested than the director implied, and you spend four months unemployed and photogenic.",
      },
    ],
  },
  {
    id: "nb_wc_08",
    minAge: 40,
    maxAge: 85,
    title: "The Heirloom Appraisal",
    emoji: "🏺",
    description: "You bring a dusty vase from your attic to an antiques roadshow mostly for something to do on a Saturday, and the appraiser goes very quiet for a very long time.",
    choices: [
      {
        text: "Auction it immediately",
        effects: { happiness: +15, money: +45000 },
        outcome: "It sells for $45,000 to a museum and you never think about the attic the same way again.",
      },
      {
        text: "Keep it — it was Grandma's",
        effects: { happiness: +12, smarts: +4 },
        outcome: "It stays on your mantelpiece and you develop the pleasant habit of telling guests its value within thirty seconds.",
      },
      {
        text: "Donate it to the museum for the tax deduction",
        effects: { happiness: +10, smarts: +6, money: +9000 },
        outcome: "The deduction saves you $9,000 in taxes and earns you a small plaque that says your name almost correctly.",
      },
    ],
  },
  {
    id: "nb_wc_09",
    minAge: 8,
    maxAge: 25,
    title: "Freak Snow Day Fortune",
    emoji: "❄️",
    description: "An unprecedented blizzard shuts down your city for three days. Your school is canceled, your chores are forgiven, and the world outside is perfectly, blissfully white.",
    choices: [
      {
        text: "Start a neighborhood shoveling business",
        effects: { health: +8, happiness: +10, money: +180 },
        outcome: "You earn $180 in two days and develop both biceps and a ruthless entrepreneurial streak.",
      },
      {
        text: "Build the most ambitious snow sculpture possible",
        effects: { health: +5, happiness: +14, looks: +3 },
        outcome: "You construct a six-foot snow dragon that the local paper photographs, and briefly you are an artist.",
      },
      {
        text: "Stay inside and read everything",
        effects: { happiness: +7, smarts: +8 },
        outcome: "You finish four books and begin a fifth, which you won't finish for eleven years.",
      },
    ],
  },
  {
    id: "nb_wc_10",
    minAge: 28,
    maxAge: 60,
    title: "The Stock Tip at the Dinner Party",
    emoji: "📈",
    description: "A loud man at a dinner party leans over and whispers a stock tip into your ear with the confidence of someone who has been wrong many times but has not noticed yet.",
    choices: [
      {
        text: "Invest $3,000 — go big",
        effects: { happiness: +15, smarts: -3, money: +12000 },
        outcome: "Against all probability, the stock triples in four months and you become insufferably confident at dinner parties.",
      },
      {
        text: "Invest a cautious $200",
        effects: { happiness: +6, money: +800 },
        outcome: "It goes up $800 and you feel wise for hedging, even though you got lucky and you know it.",
      },
      {
        text: "Politely ignore him",
        effects: { happiness: +5, smarts: +5 },
        outcome: "The stock quadruples and you spend a year not thinking about it, unsuccessfully.",
      },
      {
        text: "Short the stock instead",
        effects: { happiness: -12, smarts: -5, money: -2500 },
        outcome: "The stock explodes upward, costing you $2,500, and the loud man sends you a smug emoji.",
      },
    ],
  },
  {
    id: "nb_wc_11",
    minAge: 18,
    maxAge: 55,
    title: "Earthquake Morning",
    emoji: "🌍",
    description: "A 5.8 magnitude earthquake rattles your city at 6 a.m. on a Tuesday, shaking pictures off walls and inspiring everyone to finally Google 'what to do during an earthquake.'",
    choices: [
      {
        text: "Drop under a sturdy table",
        effects: { health: +5, smarts: +4 },
        outcome: "You emerge unscathed and feel vindicated for having bought a solid oak dining table.",
      },
      {
        text: "Run outside immediately",
        effects: { health: -12, happiness: -6 },
        outcome: "A roof tile clips your shoulder on the way out and you spend two weeks explaining the bruise to coworkers.",
      },
      {
        text: "Film it for social media",
        effects: { health: -8, happiness: +5, money: +300 },
        outcome: "The video earns $300 in ad revenue but you also walk into a falling shelf, which appears dramatically at the end of the clip.",
      },
    ],
  },
  {
    id: "nb_wc_12",
    minAge: 22,
    maxAge: 75,
    title: "Accidental Inventor",
    emoji: "💡",
    description: "A mistake you made while cooking — combining three things that should not be combined — produces something people at the party won't stop eating and demanding a recipe for.",
    choices: [
      {
        text: "Patent the recipe and pitch it to food companies",
        effects: { happiness: +12, smarts: +8, money: +22000 },
        outcome: "A regional snack brand licenses it for $22,000 and you find your creation on gas station shelves within a year.",
      },
      {
        text: "Post it online for free",
        effects: { happiness: +10, smarts: +3 },
        outcome: "It goes modestly viral, you receive zero dollars, and a food blogger gains 40,000 followers claiming to have invented it.",
      },
      {
        text: "Keep it secret and make it only for yourself",
        effects: { health: +3, happiness: +14 },
        outcome: "You become legendary in your social circle for the thing you will not share, which may be the most power you've ever held.",
      },
    ],
  },
  {
    id: "nb_wc_13",
    minAge: 35,
    maxAge: 90,
    title: "The Hospital Billing Error",
    emoji: "🏥",
    description: "You receive a corrected hospital bill informing you that due to an administrative error, you were charged for a procedure performed on a different patient named something almost like your name.",
    choices: [
      {
        text: "Demand a full refund",
        effects: { happiness: +10, money: +6000 },
        outcome: "After three weeks of firmly worded emails, you receive $6,000 back and a letter that apologizes without quite admitting fault.",
      },
      {
        text: "Hire a medical billing advocate",
        effects: { happiness: +8, smarts: +5, money: +9000 },
        outcome: "The advocate uncovers two additional errors, netting you $9,000 total and a new appreciation for the medical billing industry's creativity.",
      },
      {
        text: "Let it go — too exhausting",
        effects: { health: -3, happiness: -5 },
        outcome: "You decide life is too short, which is ironic because the overcharge was for a procedure meant to make it longer.",
      },
    ],
  },
  {
    id: "nb_wc_14",
    minAge: 12,
    maxAge: 30,
    title: "The Talent Show Upset",
    emoji: "🎤",
    description: "You enter a local talent show on a dare, expecting nothing, and somehow the audience goes wild for your completely unrehearsed, slightly chaotic performance.",
    choices: [
      {
        text: "Accept the $500 prize and take a bow",
        effects: { happiness: +15, looks: +4, money: +500 },
        outcome: "You win $500 and briefly believe you have found your calling, until you remember you have no idea what you actually did.",
      },
      {
        text: "Dedicate the win to someone in the crowd",
        effects: { happiness: +12, looks: +6 },
        outcome: "The crowd swoons, a local reporter quotes you, and the dedicated person never quite lets you live it down.",
      },
      {
        text: "Demand a rematch with better preparation",
        effects: { happiness: -5, smarts: +3 },
        outcome: "The rematch is competent but forgettable, proving that lightning refuses to be scheduled.",
      },
    ],
  },
  {
    id: "nb_wc_15",
    minAge: 45,
    maxAge: 85,
    title: "Long-Lost Property Deed",
    emoji: "🗺️",
    description: "While cleaning out a deceased relative's attic, you find a property deed to a small parcel of land that nobody in the family knew existed.",
    choices: [
      {
        text: "Research the land and sell it",
        effects: { happiness: +12, smarts: +7, money: +35000 },
        outcome: "After six months of title work, you sell it for $35,000 and feel like a character in a novel about inheritances.",
      },
      {
        text: "Visit it and decide what it's worth to you",
        effects: { health: +5, happiness: +15 },
        outcome: "It's a beautiful half-acre of nothing in particular, and you decide it is priceless, which is a tax nightmare.",
      },
      {
        text: "Donate it to a land conservation trust",
        effects: { happiness: +13, smarts: +5, money: +7000 },
        outcome: "The tax deduction saves you $7,000 and the trust names a walking trail after your relative, who would have hated being outdoors.",
      },
    ],
  },
  {
    id: "nb_wc_16",
    minAge: 20,
    maxAge: 50,
    title: "The Bus You Almost Took",
    emoji: "🚌",
    description: "You miss your usual bus by thirty seconds, grumbling, and watch it pull away — then hear over the radio that it was involved in a serious collision two stops later.",
    choices: [
      {
        text: "Call your family to say you're okay",
        effects: { health: +3, happiness: +10 },
        outcome: "Your family is confused because they didn't know you were on that bus, but they're glad to hear from you.",
      },
      {
        text: "Take the day off — you've earned it",
        effects: { health: +5, happiness: +14 },
        outcome: "You sit in a café for four hours feeling profoundly grateful and slightly theatrical about it.",
      },
      {
        text: "Go to work anyway and tell everyone",
        effects: { happiness: +8, smarts: +3 },
        outcome: "You tell the story twelve times and each time the bus leaves a little more narrowly and you miss it a little more heroically.",
      },
      {
        text: "Buy a lottery ticket — luck is clearly with you",
        effects: { happiness: +5, money: -10 },
        outcome: "The ticket wins nothing, but the scratch itself felt profound, which is perhaps the point of both luck and lottery tickets.",
      },
    ],
  },
  {
    id: "nb_wc_17",
    minAge: 30,
    maxAge: 70,
    title: "Flood Season",
    emoji: "🌊",
    description: "A once-in-fifty-years flood warning sends your neighborhood into a controlled panic, and you have about two hours to decide what to do.",
    choices: [
      {
        text: "Evacuate immediately with valuables",
        effects: { health: +8, happiness: -5, money: +5000 },
        outcome: "You save what matters, the house suffers $5,000 less damage than your unprepped neighbors, and you feel smugly alive.",
      },
      {
        text: "Sandbag the house and ride it out",
        effects: { health: -8, happiness: -12, money: -12000 },
        outcome: "The sandbags hold for four hours before the water finds a creative alternative route through your kitchen.",
      },
      {
        text: "Help elderly neighbors evacuate first",
        effects: { health: -5, happiness: +14, money: -2000 },
        outcome: "You save three neighbors, lose $2,000 in flooring, and gain the quiet moral authority of someone who did the right thing.",
      },
    ],
  },
  {
    id: "nb_wc_18",
    minAge: 16,
    maxAge: 40,
    title: "Scholarship You Forgot You Applied For",
    emoji: "🎓",
    description: "An acceptance letter arrives for a scholarship you submitted a hasty essay to six months ago and entirely forgot about.",
    choices: [
      {
        text: "Accept and use it for school",
        effects: { happiness: +12, smarts: +10, money: +8000 },
        outcome: "You accept $8,000 toward tuition and briefly consider becoming the kind of person who writes scholarship essays on purpose.",
      },
      {
        text: "Decline — you've changed your plans",
        effects: { happiness: +4, smarts: +5 },
        outcome: "You politely decline and the foundation writes back that you are 'unusually principled,' which is probably not worth $8,000.",
      },
      {
        text: "Ask if a friend can have it instead",
        effects: { happiness: +13, smarts: +4 },
        outcome: "The foundation says no, but your friend is so moved that they pay for dinner for the next three months.",
      },
    ],
  },
  {
    id: "nb_wc_19",
    minAge: 50,
    maxAge: 90,
    title: "The Investment That Time Forgot",
    emoji: "💰",
    description: "Your financial advisor calls to inform you that a $500 investment you made decades ago and completely forgot about has compounded into something that requires sitting down to hear.",
    choices: [
      {
        text: "Cash it all out now",
        effects: { happiness: +15, money: +55000 },
        outcome: "You receive $55,000 and spend the rest of the week unable to stop saying 'compounding interest' in a reverent whisper.",
      },
      {
        text: "Leave it to keep growing",
        effects: { happiness: +10, smarts: +8 },
        outcome: "You resist the urge to touch it and feel the rare satisfaction of someone who beat their own impatience.",
      },
      {
        text: "Cash out half and reinvest half",
        effects: { happiness: +12, smarts: +6, money: +27000 },
        outcome: "You take $27,000 home and leave the rest to become someone else's pleasant surprise, possibly your children's.",
      },
    ],
  },
  {
    id: "nb_wc_20",
    minAge: 19,
    maxAge: 60,
    title: "The Bet You Made at Last Year's Party",
    emoji: "🎲",
    description: "A friend calls to remind you of a ridiculous wager you made at a party — that a particular underdog sports team would win the championship — and apparently they did.",
    choices: [
      {
        text: "Collect your winnings — $4,000",
        effects: { happiness: +15, money: +4000 },
        outcome: "You collect $4,000 from five very unhappy people and develop what you will later call 'a gift for prediction.'",
      },
      {
        text: "Forgive the debt — it was just a party bet",
        effects: { happiness: +10, money: -4000 },
        outcome: "You waive the $4,000 and five people who owe you enormous social capital pretend not to notice.",
      },
      {
        text: "Take half and call it even",
        effects: { happiness: +12, money: +2000 },
        outcome: "Everyone pays $2,000 less and you gain a reputation for magnanimity that will prove surprisingly useful.",
      },
    ],
  },
  {
    id: "nb_wc_21",
    minAge: 8,
    maxAge: 20,
    title: "Found: One Very Lost Dog",
    emoji: "🐕",
    description: "A frantic owner posts a $300 reward for their missing purebred dog, and you spot the very animal sitting outside a convenience store eating a dropped hot dog with great dignity.",
    choices: [
      {
        text: "Return it and claim the reward",
        effects: { happiness: +12, money: +300 },
        outcome: "You receive $300 and a tearful hug, and briefly consider a career in professional dog location.",
      },
      {
        text: "Keep it — you've always wanted a dog",
        effects: { health: +5, happiness: +8, money: -500 },
        outcome: "You keep it for two weeks before your parents' allergies, vet bills, and a guilty conscience return the dog.",
      },
      {
        text: "Return it but refuse the money",
        effects: { happiness: +15, looks: +4 },
        outcome: "The owner is so overwhelmed that they write a letter to your school, and you spend a week being the school's moral compass.",
      },
    ],
  },
  {
    id: "nb_wc_22",
    minAge: 25,
    maxAge: 65,
    title: "The Hailstorm Insurance Windfall",
    emoji: "🌨️",
    description: "A freak hailstorm dents your car, damages your roof, and somehow simultaneously qualifies you for three separate insurance claims you had forgotten you were paying for.",
    choices: [
      {
        text: "File all three claims diligently",
        effects: { happiness: +10, smarts: +6, money: +14000 },
        outcome: "You receive $14,000 in total payouts and briefly love insurance with the passion of someone newly converted.",
      },
      {
        text: "Just fix the car and ignore the roof",
        effects: { happiness: -4, money: -2500 },
        outcome: "Six months later the roof leaks into your bedroom and you will not discuss how much it cost to fix.",
      },
      {
        text: "Use the payout to upgrade, not just repair",
        effects: { happiness: +13, looks: +3, money: +5000 },
        outcome: "You cash in $14,000 of claims, spend $9,000 on upgrades, and emerge with a better car, better roof, and net $5,000 ahead.",
      },
    ],
  },
];