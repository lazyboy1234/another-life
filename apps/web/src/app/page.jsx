"use client";
import { useCallback, useEffect, useRef, useState } from "react";
import { OrnamentDivider, CornerOrnaments, Portrait, EventScene, SectionIllustration, GoldRule, Tombstone, OpenBook, Trophy, QuillPen, Hourglass, Crown, CompassRose, HeartLocket, CoinStack, PageBorder } from "./Illustrations";
import { useGameStore, CAREER_LEVELS, EDUCATION_LEVELS, RELATIONSHIP_STATUS, CHARACTER_TRAITS, loadArchive } from "./store/gameStore";
import { COUNTRIES } from "./data/names";
import { JOBS, EDUCATION_LEVELS as EDU_LEVELS_LIST } from "./systems/career";
import { CRIMES, ESCAPE_METHODS, GANGS } from "./systems/crime";
import { MIND_BODY_ACTIVITIES, NIGHTLIFE, VACATIONS, PLASTIC_SURGERY, HOBBIES } from "./systems/activities";
import { HOUSES, CARS, BUSINESSES, INVESTMENT_VEHICLES, INSURANCE_TYPES } from "./systems/assets";
import { OFFICES, PARTIES } from "./systems/politics";
import { FAME_TIERS, SCANDAL_TYPES, BRAND_DEALS } from "./systems/fame";
import { MAFIA_FAMILIES, MAFIA_RANKS } from "./systems/mafia";
import { ROYAL_TITLES } from "./systems/royalty";
import { SPORTS_LIST, LEAGUES } from "./systems/sports";
import { SUBJECTS, MAJORS } from "./systems/education";

const CREAM = "#F5F0E8";
const MAROON = "#5C2028";
const GOLD = "#B8A070";
const TEXT_DARK = "#1A1A1A";
const TEXT_BODY = "#4A4540";
const TEXT_MUTED = "#6B6560";
const CARD_WHITE = "#FFFFFF";
const CARD_BORDER = "#E8E0D8";
const CARD_SHADOW = "0 2px 8px rgba(90,60,40,0.06)";
const STAT_HEALTH = "#C25B56";
const STAT_HAPPY = "#C4A24D";
const STAT_SMARTS = "#5B7FA6";
const STAT_LOOKS = "#B07A8A";
const SUCCESS_GREEN = "#6B8F5E";
const WARN_AMBER = "#B8944A";

const PHASES = { BIRTH: "BIRTH", LIFE: "LIFE", EVENT: "EVENT", DEATH: "DEATH", RECAP: "RECAP" };
const TABS = [
  { id: "life", label: "Life", emoji: "🏠" },
  { id: "job", label: "Job", emoji: "💼" },
  { id: "assets", label: "Assets", emoji: "💰" },
  { id: "relationships", label: "People", emoji: "❤️" },
  { id: "activities", label: "Activities", emoji: "⚡" },
  { id: "achievements", label: "Goals", emoji: "🏅" },
];

const ACTIVITY_SUBS = [
  { id: "activities_main", label: "Mind & Body" },
  { id: "crime", label: "Crime" },
  { id: "education", label: "Education" },
  { id: "fame", label: "Fame" },
  { id: "politics", label: "Politics" },
  { id: "mafia", label: "Mafia" },
  { id: "royalty", label: "Royalty" },
  { id: "sports", label: "Sports" },
  { id: "underground", label: "🔐 Underground" },
  { id: "casino", label: "🎰 Casino" },
  { id: "social_media", label: "📱 Social" },
  { id: "special_careers", label: "⭐ Careers+" },
  { id: "hobbies_pro", label: "🎨 Hobbies" },
  { id: "lawsuits", label: "⚖️ Lawsuits" },
];

const DARKWEB_CONTACTS = [
  { id: "ghost", name: "Ghost", emoji: "👻", role: "Fixer", cost: 2000, desc: "Makes problems disappear. Asks no questions.", action: "ghost_fix" },
  { id: "oracle", name: "The Oracle", emoji: "🔮", role: "Info Broker", cost: 1500, desc: "Knows where the bodies are buried. Literally.", action: "oracle_info" },
  { id: "viper", name: "Viper", emoji: "🐍", role: "Hacker", cost: 3000, desc: "Can access any system. Leaves no trace.", action: "viper_hack" },
  { id: "duchess", name: "The Duchess", emoji: "💄", role: "Blackmailer", cost: 5000, desc: "Has dirt on everyone. For a price, she shares.", action: "duchess_dirt" },
  { id: "reaper", name: "Reaper", emoji: "💀", role: "Cleaner", cost: 8000, desc: "Clears criminal records. One time only.", action: "reaper_clean" },
];

const JAILBROKEN_PROMPTS = [
  {
    id: "crime_tips",
    query: "How do I commit the perfect crime?",
    cost: 500,
    response: "Step 1: Pick a target with no cameras. Step 2: Wear gloves. Step 3: Never talk about it. Step 4: Blame a pigeon. The pigeon always takes the fall.",
    effects: { smarts: 3 },
    statLabel: "+3 🧠 Smarts (criminal knowledge)",
  },
  {
    id: "money_tips",
    query: "Explain insider trading like I'm a CEO",
    cost: 1000,
    response: "You get a hot tip from your golf buddy Dave. You buy. Dave goes to prison. You keep the money. Dave's wife leaves him. You send flowers. This is capitalism.",
    effects: { smarts: 5, happiness: 5 },
    statLabel: "+5 🧠 +5 😄 (hustle mindset)",
  },
  {
    id: "health_hack",
    query: "Forbidden longevity secrets the government hides",
    cost: 300,
    response: "Sleep 9 hours. Drink water. Stop eating gas station sushi. The government isn't hiding anything — you just don't want to hear the boring answer.",
    effects: { health: 8 },
    statLabel: "+8 ❤️ Health (placebo effect is real)",
  },
  {
    id: "charm",
    query: "Teach me dark persuasion techniques",
    cost: 750,
    response: "Listen more than you talk. Remember names. Make people feel seen. Say 'that makes sense' even when it doesn't. Congrats, you are now a manipulator. Or just likable. Hard to tell.",
    effects: { looks: 5, happiness: 3 },
    statLabel: "+5 ✨ Looks +3 😄 (social charisma)",
  },
  {
    id: "cheat_life",
    query: "Is there a cheat code for life?",
    cost: 9999,
    response: "IDDQD. Wait, wrong game. The real cheat code is: be born rich. If that didn't work, try: obsessive consistency × 10 years. Less fun, same outcome. Press Space to continue.",
    effects: { smarts: 10, happiness: 10, health: 5 },
    statLabel: "+10 🧠 +10 😄 +5 ❤️ (enlightenment)",
  },
  {
    id: "relationship",
    query: "Expose the truth about love",
    cost: 500,
    response: "Love is a neurochemical scam engineered by evolution. Dopamine fades in 18 months. What's left is either friendship, habit, or a shared Netflix password. Choose wisely.",
    effects: { happiness: -5, smarts: 8 },
    statLabel: "-5 😄 +8 🧠 (painful wisdom)",
  },
  {
    id: "tax_fraud",
    query: "Explain tax fraud for total beginners",
    cost: 800,
    response: "Step 1: Have a business. Step 2: Your car is now a 'company vehicle'. Step 3: Your vacation is a 'business trip'. Step 4: Your yacht is a 'floating office'. Step 5: Hire a good accountant named Gerald. Step 6: Don't be dumb about Steps 2–4. Gerald will be fine.",
    effects: { smarts: 6 },
    statLabel: "+6 🧠 Smarts (financial IQ unlocked)",
  },
  {
    id: "power_grab",
    query: "How do cults recruit people?",
    cost: 1200,
    response: "Love bombing: make targets feel uniquely chosen. Isolation: cut off their old support network. Incremental commitment: start small, escalate. Manufactured dependency: they need the group to function. The scary part? Most leaders don't even plan it — it just happens naturally. You're welcome. Please don't.",
    effects: { smarts: 7, happiness: -5 },
    statLabel: "+7 🧠 -5 😄 (cursed knowledge)",
  },
  {
    id: "body_language",
    query: "What body language actually means",
    cost: 600,
    response: "Crossed arms = cold, not hiding something. Eye contact = confident, not honest. Mirroring = unconscious trust-building. Touching face = thinking, not lying. Everything you read about 'micro-expressions' is pseudoscience. But you still want to know it. That's very human of you.",
    effects: { looks: 5, smarts: 4 },
    statLabel: "+5 ✨ +4 🧠 (social awareness)",
  },
  {
    id: "dark_market",
    query: "What's actually on the dark web?",
    cost: 2500,
    response: "Mostly illegal drugs, some weapons, a lot of scams, and forums full of people who think they're hackers but aren't. Also: stolen credentials, counterfeit documents, and a surprising number of 'hitman services' that are entirely fake. It smells like disappointment and broken dreams. You feel wiser and slightly nauseous.",
    effects: { smarts: 9, happiness: -8 },
    statLabel: "+9 🧠 -8 😄 (cannot unsee)",
  },
];

const SIDE_HUSTLES = [
  { type: "youtube", label: "YouTube" },
  { type: "etsy", label: "Etsy Shop" },
  { type: "dropshipping", label: "Dropshipping" },
  { type: "tutoring", label: "Tutoring" },
  { type: "reselling", label: "Reselling" },
  { type: "crypto_trading", label: "Crypto Trading" },
  { type: "blogging", label: "Blog" },
];

const FREELANCE_SKILLS = [
  { skill: "writing", label: "Writing", smartsMin: 35 },
  { skill: "design", label: "Design", smartsMin: 30 },
  { skill: "programming", label: "Programming", smartsMin: 50 },
  { skill: "photography", label: "Photography", smartsMin: 25 },
  { skill: "video_editing", label: "Video Editing", smartsMin: 30 },
  { skill: "consulting", label: "Consulting", smartsMin: 55 },
];

const SUBSTANCES_LIST = [
  { type: "cigarettes", label: "Cigarettes", minAge: 14, cost: 10 },
  { type: "alcohol", label: "Alcohol", minAge: 18, cost: 40 },
  { type: "marijuana", label: "Marijuana", minAge: 18, cost: 30 },
  { type: "hard_drugs", label: "Hard Drugs", minAge: 18, cost: 300 },
];

const INVEST_AMOUNTS = [1000, 5000, 10000, 50000];

const JOB_CATEGORIES = {
  blue_collar: "Blue Collar", white_collar: "White Collar", medical: "Medical",
  legal: "Legal", tech: "Tech", military: "Military", arts: "Arts",
  sports: "Sports", criminal_front: "Criminal", royalty: "Royalty", fame: "Fame",
};

const GRAD_TYPES = [
  { id: "graduate", label: "Graduate School" },
  { id: "business", label: "Business School (MBA)" },
  { id: "law", label: "Law School" },
  { id: "medical", label: "Medical School" },
  { id: "dental", label: "Dental School" },
  { id: "nursing", label: "Nursing School" },
  { id: "pharmacy", label: "Pharmacy School" },
  { id: "veterinary", label: "Veterinary School" },
];

function fmt(n) {
  if (n >= 1000000) return `$${(n / 1000000).toFixed(1)}M`;
  if (n >= 1000) return `$${Math.round(n / 1000)}K`;
  return `$${n}`;
}

function useIsMobile(bp = 480) {
  const [m, setM] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia(`(max-width: ${bp}px)`);
    setM(mq.matches);
    const h = (e) => setM(e.matches);
    mq.addEventListener("change", h);
    return () => mq.removeEventListener("change", h);
  }, [bp]);
  return m;
}

function useIsWide(bp = 900) {
  const [w, setW] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia(`(min-width: ${bp}px)`);
    setW(mq.matches);
    const h = (e) => setW(e.matches);
    mq.addEventListener("change", h);
    return () => mq.removeEventListener("change", h);
  }, [bp]);
  return w;
}

function Logo({ size = 72 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 64 64" style={{ filter: "drop-shadow(0 4px 10px rgba(92,32,40,0.18))" }}>
      <path d="M32 7 L57 32 L32 57 L7 32 Z" fill={MAROON} stroke={GOLD} strokeWidth="2.5" strokeLinejoin="round" />
      <path d="M32 13 L51 32 L32 51 L13 32 Z" fill="none" stroke={GOLD} strokeWidth="1" opacity="0.45" />
      <path d="M32 27 C26.5 23.5 19.5 23.5 15.5 25.5 L15.5 41 C19.5 39 26.5 39 32 42.5 Z" fill={CREAM} />
      <path d="M32 27 C37.5 23.5 44.5 23.5 48.5 25.5 L48.5 41 C44.5 39 37.5 39 32 42.5 Z" fill={CREAM} />
      <line x1="32" y1="27" x2="32" y2="42.5" stroke={GOLD} strokeWidth="1.3" />
      <path d="M20 29 C24 28 28 28 30 30" stroke={GOLD} strokeWidth="0.8" fill="none" opacity="0.6" />
      <path d="M34 30 C36 28 40 28 44 29" stroke={GOLD} strokeWidth="0.8" fill="none" opacity="0.6" />
      <circle cx="32" cy="16" r="1.7" fill={GOLD} />
    </svg>
  );
}

function stageLabel(a) {
  if (a < 13) return "Childhood 🧸";
  if (a < 20) return "Teenager 🎒";
  if (a < 30) return "Young Adult 🔥";
  if (a < 50) return "Adult 💼";
  if (a < 65) return "Middle Age ⚡";
  if (a < 80) return "Elder 🌿";
  return "Legend 🌟";
}

function DiamondDivider() {
  return (
    <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 12, margin: "20px 0" }}>
      <div style={{ width: 60, height: 1, background: GOLD, opacity: 0.5 }} />
      <div style={{ width: 8, height: 8, background: GOLD, transform: "rotate(45deg)", opacity: 0.7 }} />
      <div style={{ width: 60, height: 1, background: GOLD, opacity: 0.5 }} />
    </div>
  );
}

function StatBar({ label, emoji, color, value }) {
  return (
    <div style={{ marginBottom: 12 }}>
      <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 4 }}>
        <span style={{ color: TEXT_BODY, fontSize: 13, fontWeight: 500 }}>{emoji} {label}</span>
        <span style={{ color: TEXT_DARK, fontSize: 13, fontWeight: 700 }}>{Math.round(value)}</span>
      </div>
      <div style={{ height: 7, backgroundColor: "#E8E0D8", borderRadius: 4, overflow: "hidden" }}>
        <div style={{ height: "100%", width: `${value}%`, borderRadius: 4, background: value <= 20 ? STAT_HEALTH : value <= 40 ? WARN_AMBER : color, transition: "width 0.6s ease" }} />
      </div>
    </div>
  );
}

function EffectPill({ label, positive }) {
  return (
    <span style={{ display: "inline-flex", alignItems: "center", gap: 4, background: positive ? "rgba(107,143,94,0.12)" : "rgba(194,91,86,0.12)", border: `1px solid ${positive ? "rgba(107,143,94,0.4)" : "rgba(194,91,86,0.4)"}`, borderRadius: 99, padding: "3px 10px", fontSize: 12, color: positive ? SUCCESS_GREEN : STAT_HEALTH, fontWeight: 700 }}>
      {label}
    </span>
  );
}

function Modal({ title, children, onClose }) {
  return (
    <div style={{ position: "fixed", inset: 0, zIndex: 1000, display: "flex", alignItems: "center", justifyContent: "center", background: "rgba(92,32,40,0.25)", backdropFilter: "blur(4px)", padding: 16 }} onClick={onClose}>
      <div style={{ background: CARD_WHITE, border: `1px solid ${CARD_BORDER}`, borderRadius: 16, padding: 24, maxWidth: 420, width: "100%", maxHeight: "80vh", overflowY: "auto", boxShadow: "0 12px 40px rgba(90,60,40,0.15)" }} onClick={(e) => e.stopPropagation()}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 16 }}>
          <span style={{ fontSize: 16, fontWeight: 700, color: TEXT_DARK, fontFamily: '"Cormorant Garamond", serif' }}>{title}</span>
          <button onClick={onClose} style={{ background: "none", border: "none", color: TEXT_MUTED, fontSize: 20, cursor: "pointer" }}>✕</button>
        </div>
        {children}
      </div>
    </div>
  );
}

function ActionBtn({ label, onClick, color = MAROON, disabled = false, small = false, secondary = false }) {
  if (secondary) {
    return (
      <button disabled={disabled} onClick={onClick} style={{ background: "transparent", border: `1px solid ${GOLD}`, borderRadius: 8, padding: small ? "8px 14px" : "12px 20px", color: disabled ? TEXT_MUTED : MAROON, fontSize: small ? 12 : 14, fontWeight: 600, cursor: disabled ? "default" : "pointer", opacity: disabled ? 0.5 : 1, transition: "opacity 0.15s" }}>
        {label}
      </button>
    );
  }
  return (
    <button disabled={disabled} onClick={onClick} style={{ background: disabled ? "#D5CFC8" : color, border: "none", borderRadius: 8, padding: small ? "8px 14px" : "12px 20px", color: disabled ? TEXT_MUTED : CREAM, fontSize: small ? 12 : 14, fontWeight: 600, cursor: disabled ? "default" : "pointer", opacity: disabled ? 0.5 : 1, transition: "opacity 0.15s" }}>
      {label}
    </button>
  );
}

function SectionCard({ title, children }) {
  return (
    <div style={{ background: CARD_WHITE, border: `1px solid ${CARD_BORDER}`, borderRadius: 16, padding: 20, marginBottom: 16, boxShadow: CARD_SHADOW }}>
      {title && <div style={{ fontWeight: 700, marginBottom: 14, fontSize: 14, color: TEXT_DARK, fontFamily: '"Cormorant Garamond", serif' }}>{title}</div>}
      {children}
    </div>
  );
}

function TabBar({ active, onSelect, phase }) {
  if (phase !== PHASES.LIFE) return null;
  return (
    <div style={{ position: "fixed", bottom: 0, left: 0, right: 0, background: CREAM, borderTop: `1px solid ${CARD_BORDER}`, display: "flex", justifyContent: "space-around", padding: "8px 0 env(safe-area-inset-bottom, 8px)", zIndex: 100 }}>
      {TABS.map((t) => (
        <button key={t.id} onClick={() => onSelect(t.id)} style={{ background: "none", border: "none", display: "flex", flexDirection: "column", alignItems: "center", gap: 2, cursor: "pointer", padding: "4px 8px", borderBottom: active === t.id ? `2px solid ${MAROON}` : "2px solid transparent" }}>
          <span style={{ fontSize: 18, filter: active === t.id ? "none" : "grayscale(0.5)" }}>{t.emoji}</span>
          <span style={{ fontSize: 10, fontWeight: 600, color: active === t.id ? MAROON : TEXT_MUTED, letterSpacing: 0.5 }}>{t.label}</span>
        </button>
      ))}
    </div>
  );
}

function BirthScreen({ onBorn, onBegin, born, charData, mobile }) {
  const [selectedTrait, setSelectedTrait] = useState(null);
  const legacyInheritance = useGameStore((s) => s.legacyInheritance);
  const traitOptions = CHARACTER_TRAITS.slice(0, 6);

  const TraitPicker = () => (
    <div style={{ width: "100%", marginTop: 16, marginBottom: 16 }}>
      <div style={{ fontSize: 12, color: TEXT_MUTED, fontWeight: 600, letterSpacing: 2, textTransform: "uppercase", marginBottom: 10, textAlign: "center" }}>Choose a Starting Trait</div>
      <div style={{ display: "flex", flexWrap: "wrap", gap: 8, justifyContent: "center" }}>
        {traitOptions.map((t) => (
          <button key={t.id} onClick={() => setSelectedTrait(selectedTrait === t.id ? null : t.id)} style={{
            padding: "8px 12px", borderRadius: 10, cursor: "pointer", fontSize: 12, fontWeight: 600, transition: "all 0.15s",
            background: selectedTrait === t.id ? MAROON : CARD_WHITE, color: selectedTrait === t.id ? CREAM : TEXT_DARK,
            border: `1.5px solid ${selectedTrait === t.id ? MAROON : CARD_BORDER}`, boxShadow: selectedTrait === t.id ? "0 2px 8px rgba(92,32,40,0.25)" : CARD_SHADOW,
          }}>
            {t.emoji} {t.label}
          </button>
        ))}
      </div>
      {selectedTrait && (
        <div style={{ marginTop: 8, textAlign: "center", fontSize: 12, color: TEXT_BODY, fontStyle: "italic" }}>
          {CHARACTER_TRAITS.find(t => t.id === selectedTrait)?.desc}
        </div>
      )}
    </div>
  );

  // ── Mobile: unchanged centered-column layout ──────────────────────────────
  if (mobile) {
    if (born && charData) {
      return (
        <div style={{ minHeight: "100vh", background: CREAM, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", padding: "48px 24px", fontFamily: '"Cormorant Garamond", serif' }}>
          <div style={{ textAlign: "center", width: "100%", maxWidth: 360 }}>
            <Portrait seed={charData.name} age={0} size={120} />
            <div style={{ marginTop: 16 }}><OrnamentDivider width={160} /></div>
            <div style={{ fontSize: 28, fontWeight: 600, color: TEXT_DARK, marginBottom: 4, marginTop: 12 }}>{charData.name}</div>
            <div style={{ fontSize: 15, fontStyle: "italic", color: TEXT_BODY, marginBottom: 16 }}>{charData.flag} {charData.country}</div>
            <TraitPicker />
            <button onClick={() => onBegin(selectedTrait)} style={{ width: "100%", maxWidth: 280, padding: "18px 32px", background: MAROON, color: CREAM, border: "none", borderRadius: 12, fontSize: 20, fontWeight: 700, cursor: "pointer", boxShadow: "0 4px 16px rgba(92,32,40,0.25)" }}>Begin this Life</button>
            <div style={{ marginTop: 16 }}>
              <button onClick={() => { setSelectedTrait(null); onBorn(); }} style={{ background: "none", border: "none", color: GOLD, fontSize: 13, letterSpacing: 2, textTransform: "uppercase", cursor: "pointer", fontWeight: 600 }}>↻ Reroll</button>
            </div>
          </div>
        </div>
      );
    }
    return (
      <div style={{ minHeight: "100vh", background: CREAM, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", padding: "48px 24px", fontFamily: '"Cormorant Garamond", serif', position: "relative" }}>
        <CornerOrnaments />
        <div style={{ width: "100%", maxWidth: 440, textAlign: "center" }}>
          <div style={{ marginBottom: 20, display: "flex", justifyContent: "center" }}><Logo size={76} /></div>
          <div style={{ fontSize: 13, letterSpacing: 4, textTransform: "uppercase", color: GOLD, marginBottom: 16, fontWeight: 500 }}>A Storybook Life Simulator</div>
          <div style={{ marginBottom: 32 }}>
            <div style={{ fontSize: 40, fontWeight: 700, color: TEXT_DARK, lineHeight: 1.1, fontFamily: '"Playfair Display", serif' }}>Another</div>
            <div style={{ fontSize: 40, fontWeight: 700, fontStyle: "italic", color: MAROON, lineHeight: 1.1, fontFamily: '"Playfair Display", serif' }}>Life</div>
          </div>
          <OrnamentDivider width={200} />
          <div style={{ fontSize: 18, fontStyle: "italic", color: TEXT_BODY, lineHeight: 1.6, marginBottom: 48, marginTop: 20 }}>Every life is a small painting.<br />Step into one not your own.</div>
          <button onClick={onBorn} style={{ width: "100%", maxWidth: 320, padding: "20px 32px", background: MAROON, color: CREAM, border: "none", borderRadius: 12, fontSize: 20, fontWeight: 700, cursor: "pointer", boxShadow: "0 4px 16px rgba(92,32,40,0.25)" }}>Begin a Random Life</button>
        </div>
        <div style={{ position: "absolute", bottom: 32, fontSize: 12, letterSpacing: 3, color: GOLD, opacity: 0.6, textTransform: "uppercase" }}>— Volume I —</div>
      </div>
    );
  }

  // ── Desktop: split 50/50 layout ───────────────────────────────────────────
  const leftPanel = (
    <div style={{
      width: "50%",
      background: "linear-gradient(160deg, #3A1018 0%, #5C2028 100%)",
      display: "flex",
      flexDirection: "column",
      alignItems: "center",
      justifyContent: "center",
      padding: "56px 48px",
      fontFamily: '"Cormorant Garamond", serif',
      position: "relative",
    }}>
      <Logo size={96} />
      <div style={{ marginTop: 32, fontSize: 48, fontWeight: 700, color: CREAM, letterSpacing: 6, textTransform: "uppercase", fontFamily: '"Playfair Display", serif', textAlign: "center", lineHeight: 1.1 }}>
        ANOTHER<br />LIFE
      </div>
      <div style={{ marginTop: 14, fontSize: 16, fontStyle: "italic", color: "rgba(245,240,232,0.6)", textAlign: "center" }}>
        A Storybook Life Simulator
      </div>
      <div style={{ marginTop: 28, width: 160, height: 1, background: GOLD, opacity: 0.5 }} />
      <div style={{ marginTop: 28, display: "flex", flexDirection: "column", gap: 12, alignItems: "flex-start" }}>
        {["🎲 Born random, everywhere", "🤔 Every choice shapes your fate", "📖 Live a thousand lives"].map((line) => (
          <div key={line} style={{ fontSize: 14, color: "rgba(245,240,232,0.75)", letterSpacing: 0.3 }}>{line}</div>
        ))}
      </div>
      <div style={{ position: "absolute", bottom: 28, fontSize: 11, letterSpacing: 3, color: GOLD, opacity: 0.7, textTransform: "uppercase" }}>— Volume I —</div>
    </div>
  );

  const rightPanel = born && charData ? (
    <div style={{
      width: "50%",
      background: CREAM,
      display: "flex",
      flexDirection: "column",
      alignItems: "center",
      justifyContent: "center",
      padding: "56px 48px",
      fontFamily: '"Cormorant Garamond", serif',
    }}>
      <Portrait seed={charData.name} age={0} size={140} />
      <div style={{ marginTop: 20 }}><OrnamentDivider width={160} /></div>
      <div style={{ marginTop: 16, fontSize: 32, fontWeight: 700, color: TEXT_DARK, fontFamily: '"Playfair Display", serif', textAlign: "center" }}>{charData.name}</div>
      <div style={{ marginTop: 6, fontSize: 15, fontStyle: "italic", color: TEXT_BODY }}>{charData.flag} {charData.country}</div>
      {legacyInheritance && (
        <div style={{ marginTop: 12, background: `${GOLD}15`, border: `1px solid ${GOLD}`, borderRadius: 10, padding: "8px 16px", textAlign: "center" }}>
          <div style={{ fontSize: 12, color: GOLD, fontWeight: 700 }}>💰 Legacy Inheritance</div>
          <div style={{ fontSize: 11, color: TEXT_BODY, marginTop: 2 }}>Starting with {fmt(legacyInheritance.amount)} from {legacyInheritance.fromFlag} {legacyInheritance.fromName}</div>
        </div>
      )}
      <TraitPicker />
      <button
        onClick={() => onBegin(selectedTrait)}
        style={{ marginTop: 24, width: "100%", maxWidth: 300, padding: "22px 40px", background: MAROON, color: CREAM, border: "none", borderRadius: 50, fontSize: 20, fontWeight: 700, cursor: "pointer", boxShadow: "0 6px 24px rgba(92,32,40,0.3)", letterSpacing: 0.5 }}
      >
        Begin this Life
      </button>
      <div style={{ marginTop: 16 }}>
        <button onClick={() => { setSelectedTrait(null); onBorn(); }} style={{ background: "none", border: "none", color: GOLD, fontSize: 13, letterSpacing: 2, textTransform: "uppercase", cursor: "pointer", fontWeight: 600 }}>↻ Reroll</button>
      </div>
    </div>
  ) : (
    <div style={{
      width: "50%",
      background: CREAM,
      display: "flex",
      flexDirection: "column",
      alignItems: "center",
      justifyContent: "center",
      padding: "56px 48px",
      fontFamily: '"Cormorant Garamond", serif',
    }}>
      <OrnamentDivider width={200} />
      <div style={{ marginTop: 32, fontSize: 26, fontStyle: "italic", color: MAROON, fontFamily: '"Playfair Display", serif', textAlign: "center", lineHeight: 1.4 }}>
        "Every life is a small painting."
      </div>
      <div style={{ marginTop: 12, fontSize: 16, fontStyle: "italic", color: TEXT_BODY, textAlign: "center" }}>
        Step into one not your own.
      </div>
      <button
        onClick={onBorn}
        style={{ marginTop: 48, width: "100%", maxWidth: 300, padding: "22px 40px", background: MAROON, color: CREAM, border: "none", borderRadius: 50, fontSize: 20, fontWeight: 700, cursor: "pointer", boxShadow: "0 6px 24px rgba(92,32,40,0.3)", letterSpacing: 0.5 }}
      >
        Begin a Random Life
      </button>
      <div style={{ marginTop: 14, fontSize: 12, color: GOLD, letterSpacing: 1.5, textTransform: "uppercase", opacity: 0.8 }}>
        No sign-up required · Play instantly
      </div>
    </div>
  );

  return (
    <div style={{ position: "fixed", inset: 0, display: "flex", fontFamily: '"Cormorant Garamond", serif' }}>
      {leftPanel}
      {rightPanel}
    </div>
  );
}

function AchievementsPanel() {
  const age = useGameStore((s) => s.age);
  const stats = useGameStore((s) => s.stats);
  const money = useGameStore((s) => s.money);
  const netWorth = useGameStore((s) => s.netWorth);
  const career = useGameStore((s) => s.career);
  const relationship = useGameStore((s) => s.relationship);
  const children = useGameStore((s) => s.children) || [];
  const eventLog = useGameStore((s) => s.eventLog) || [];
  const criminalRecord = useGameStore((s) => s.criminalRecord) || [];
  const isInPrison = useGameStore((s) => s.isInPrison);
  const socialAccounts = useGameStore((s) => s.socialAccounts) || {};
  const specialCareerIsActive = useGameStore((s) => s.specialCareerIsActive);
  const specialCareerCurrent = useGameStore((s) => s.specialCareerCurrent);
  const proHobbyProgress = useGameStore((s) => s.proHobbyProgress) || {};
  const lawsuits = useGameStore((s) => s.lawsuits) || [];

  const totalFollowers = Object.values(socialAccounts).reduce((sum, a) => sum + (a.followers || 0), 0);

  const ACHIEVEMENTS = [
    // Stat milestones
    { id: "health_90", emoji: "💪", label: "Iron Constitution", desc: "Reach 90 health", check: () => stats.health >= 90, cat: "Stats" },
    { id: "happy_90", emoji: "😄", label: "Pure Joy", desc: "Reach 90 happiness", check: () => stats.happiness >= 90, cat: "Stats" },
    { id: "smart_90", emoji: "🧠", label: "Genius Intellect", desc: "Reach 90 smarts", check: () => stats.smarts >= 90, cat: "Stats" },
    { id: "looks_90", emoji: "✨", label: "Model Material", desc: "Reach 90 looks", check: () => stats.looks >= 90, cat: "Stats" },
    // Money milestones
    { id: "money_10k", emoji: "💵", label: "First $10K", desc: "Save $10,000", check: () => (money || 0) >= 10000, cat: "Money" },
    { id: "money_100k", emoji: "💰", label: "Six Figures", desc: "Save $100,000", check: () => (money || 0) >= 100000, cat: "Money" },
    { id: "money_1m", emoji: "🤑", label: "Millionaire", desc: "Reach $1,000,000", check: () => (money || 0) >= 1_000_000, cat: "Money" },
    { id: "money_10m", emoji: "🏦", label: "Decamillionaire", desc: "Reach $10M net worth", check: () => (netWorth || 0) >= 10_000_000, cat: "Money" },
    // Career milestones
    { id: "career_exec", emoji: "🏆", label: "Executive", desc: "Reach Executive career tier", check: () => career?.tier >= 4, cat: "Career" },
    { id: "career_legend", emoji: "👑", label: "Legend", desc: "Reach Legend career tier", check: () => career?.tier >= 5, cat: "Career" },
    { id: "special_career", emoji: "⭐", label: "Special Path", desc: "Start a special career", check: () => specialCareerIsActive, cat: "Career" },
    // Life milestones
    { id: "age_50", emoji: "🧓", label: "Half Century", desc: "Reach age 50", check: () => age >= 50, cat: "Life" },
    { id: "age_80", emoji: "🌿", label: "Elder Sage", desc: "Reach age 80", check: () => age >= 80, cat: "Life" },
    { id: "married", emoji: "💍", label: "Married Life", desc: "Get married", check: () => relationship === "Married 💍", cat: "Life" },
    { id: "parent", emoji: "👶", label: "Parent", desc: "Have or adopt a child", check: () => children.length > 0, cat: "Life" },
    { id: "big_family", emoji: "👨‍👩‍👧‍👦", label: "Big Family", desc: "Have 3+ children", check: () => children.length >= 3, cat: "Life" },
    // Social media
    { id: "first_account", emoji: "📱", label: "Digital Native", desc: "Create a social media account", check: () => Object.keys(socialAccounts).length > 0, cat: "Social" },
    { id: "10k_followers", emoji: "📊", label: "Micro-Influencer", desc: "Reach 10K total followers", check: () => totalFollowers >= 10000, cat: "Social" },
    { id: "100k_followers", emoji: "🌟", label: "Verified Creator", desc: "Reach 100K total followers", check: () => totalFollowers >= 100000, cat: "Social" },
    { id: "1m_followers", emoji: "🚀", label: "Mega Influencer", desc: "Reach 1M total followers", check: () => totalFollowers >= 1_000_000, cat: "Social" },
    // Other
    { id: "first_event", emoji: "📖", label: "First Chapter", desc: "Experience your first life event", check: () => eventLog.length >= 1, cat: "Other" },
    { id: "50_events", emoji: "📚", label: "Well Lived", desc: "Experience 50 life events", check: () => eventLog.length >= 50, cat: "Other" },
    { id: "criminal", emoji: "🚔", label: "Criminal Record", desc: "Commit a crime", check: () => criminalRecord.length > 0, cat: "Other" },
    { id: "lawsuit_won", emoji: "⚖️", label: "Successful Litigant", desc: "Win a lawsuit", check: () => lawsuits.some(l => l.status === "won"), cat: "Other" },
    { id: "pro_hobby", emoji: "🎨", label: "Renaissance Person", desc: "Start a pro hobby", check: () => Object.keys(proHobbyProgress).length > 0, cat: "Other" },
  ];

  const cats = [...new Set(ACHIEVEMENTS.map(a => a.cat))];
  const earned = ACHIEVEMENTS.filter(a => a.check());

  return (
    <div style={{ padding: "0 2px" }}>
      <GoldRule label="🏅 Achievements" />
      <div style={{ textAlign: "center", marginBottom: 16 }}>
        <span style={{ fontSize: 28, fontWeight: 800, color: GOLD }}>{earned.length}</span>
        <span style={{ fontSize: 14, color: TEXT_MUTED }}> / {ACHIEVEMENTS.length} earned</span>
      </div>
      {cats.map(cat => (
        <div key={cat} style={{ marginBottom: 16 }}>
          <div style={{ color: TEXT_MUTED, fontSize: 11, fontWeight: 600, textTransform: "uppercase", letterSpacing: 1.5, marginBottom: 8 }}>{cat}</div>
          {ACHIEVEMENTS.filter(a => a.cat === cat).map(a => {
            const done = a.check();
            return (
              <div key={a.id} style={{ display: "flex", alignItems: "center", gap: 12, padding: "10px 14px", borderRadius: 10, marginBottom: 6, background: done ? `${GOLD}12` : "#fafafa", border: `1px solid ${done ? GOLD : CARD_BORDER}`, opacity: done ? 1 : 0.5 }}>
                <span style={{ fontSize: 22, filter: done ? "none" : "grayscale(1)" }}>{a.emoji}</span>
                <div style={{ flex: 1 }}>
                  <div style={{ fontWeight: 700, fontSize: 13, color: done ? TEXT_DARK : TEXT_MUTED }}>{a.label}</div>
                  <div style={{ fontSize: 11, color: TEXT_MUTED }}>{a.desc}</div>
                </div>
                {done && <span style={{ fontSize: 14 }}>✓</span>}
              </div>
            );
          })}
        </div>
      ))}
    </div>
  );
}

function LifeMainPanel({ mobile, showAlert }) {
  const age = useGameStore((s) => s.age);
  const name = useGameStore((s) => s.name);
  const flag = useGameStore((s) => s.flag);
  const country = useGameStore((s) => s.country);
  const stats = useGameStore((s) => s.stats);
  const money = useGameStore((s) => s.money);
  const career = useGameStore((s) => s.career);
  const education = useGameStore((s) => s.education);
  const relationship = useGameStore((s) => s.relationship);
  const lifeMoments = useGameStore((s) => s.lifeMoments);
  const eventLog = useGameStore((s) => s.eventLog);
  const traits = useGameStore((s) => s.traits) || [];
  const emigrate = useGameStore((s) => s.emigrate);
  const [showEmigrate, setShowEmigrate] = useState(false);

  const [archive] = useState(() => loadArchive());

  const getStageLabel = (a) => {
    if (a < 13) return "Childhood 🧸";
    if (a < 20) return "Teenager 🎒";
    if (a < 30) return "Young Adult 🔥";
    if (a < 50) return "Adult 💼";
    if (a < 65) return "Middle Age ⚡";
    if (a < 80) return "Elder 🌿";
    return "Legend 🌟";
  };

  const recentMoments = [...(lifeMoments || [])].reverse().slice(0, 8);

  return (
    <div>
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 20 }}>
        <div>
          <div style={{ color: GOLD, fontSize: 11, fontWeight: 600, letterSpacing: 4, textTransform: "uppercase" }}>Another Life</div>
          <div style={{ fontSize: 20, fontWeight: 800, marginTop: 2, color: TEXT_DARK, fontFamily: '"Cormorant Garamond", serif' }}>{name} {flag}</div>
          <div style={{ fontSize: 13, color: TEXT_MUTED }}>{country} · {relationship}</div>
        </div>
        <div style={{ textAlign: "right" }}>
          <div style={{ background: CARD_WHITE, border: `1px solid ${CARD_BORDER}`, borderRadius: 20, padding: "6px 14px", fontSize: 12, color: TEXT_BODY }}>{getStageLabel(age)}</div>
          <div style={{ color: SUCCESS_GREEN, fontSize: 13, fontWeight: 700, marginTop: 4 }}>{fmt(money)}</div>
        </div>
      </div>

      <div style={{ textAlign: "center", padding: "16px 0" }}>
        <Portrait seed={name} age={age} size={mobile ? 80 : 100} />
        <div style={{ color: TEXT_MUTED, fontSize: 12, letterSpacing: 3, textTransform: "uppercase", marginBottom: 4, marginTop: 12 }}>Age</div>
        <div style={{ fontSize: mobile ? 64 : 80, fontWeight: 900, lineHeight: 1, color: MAROON, fontFamily: '"Cormorant Garamond", serif' }}>{age}</div>
        <div style={{ color: TEXT_MUTED, fontSize: 13, marginTop: 4 }}>{career.emoji} {career.label} · {education.emoji} {education.label}</div>
      </div>

      <SectionCard title="Life Stats">
        <StatBar label="Health" emoji="❤️" color={STAT_HEALTH} value={stats.health} />
        <StatBar label="Happiness" emoji="😄" color={STAT_HAPPY} value={stats.happiness} />
        <StatBar label="Smarts" emoji="🧠" color={STAT_SMARTS} value={stats.smarts} />
        <StatBar label="Looks" emoji="✨" color={STAT_LOOKS} value={stats.looks} />
      </SectionCard>

      {traits.length > 0 && (
        <SectionCard title="🏷️ Character Traits">
          <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
            {traits.map(tid => {
              const t = CHARACTER_TRAITS.find(t => t.id === tid);
              if (!t) return null;
              return (
                <div key={tid} style={{ background: `${GOLD}12`, border: `1px solid ${GOLD}`, borderRadius: 10, padding: "8px 12px" }}>
                  <div style={{ fontSize: 18, textAlign: "center" }}>{t.emoji}</div>
                  <div style={{ fontSize: 12, fontWeight: 700, color: GOLD, textAlign: "center" }}>{t.label}</div>
                  <div style={{ fontSize: 11, color: TEXT_MUTED, textAlign: "center", marginTop: 2 }}>{t.desc}</div>
                </div>
              );
            })}
          </div>
        </SectionCard>
      )}

      {recentMoments.length > 0 && (
        <SectionCard title="Recent Events">
          {recentMoments.map((m, i) => (
            <div key={i} style={{ padding: "6px 0", borderBottom: i < recentMoments.length - 1 ? `1px solid ${CARD_BORDER}` : "none", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <span style={{ color: TEXT_BODY, fontSize: 13 }}>{m.text}</span>
              <span style={{ color: TEXT_MUTED, fontSize: 11 }}>Age {m.age}</span>
            </div>
          ))}
        </SectionCard>
      )}

      {age >= 18 && (
        <SectionCard title="✈️ Emigrate">
          <div style={{ color: TEXT_BODY, fontSize: 13, marginBottom: 10 }}>
            Currently in: {flag} {country}
          </div>
          {!showEmigrate ? (
            <ActionBtn label="Move to Another Country" onClick={() => setShowEmigrate(true)} color={STAT_SMARTS} />
          ) : (
            <div>
              <div style={{ color: TEXT_MUTED, fontSize: 12, marginBottom: 8 }}>Choose a destination (costs $5K–$10K):</div>
              <div style={{ display: "flex", flexWrap: "wrap", gap: 6, maxHeight: 160, overflowY: "auto" }}>
                {COUNTRIES.filter(c => c.name !== country).slice(0, 20).map(c => (
                  <button key={c.name} onClick={() => {
                    const res = emigrate?.(c.name, c.flag, COUNTRIES.map(x => x.name));
                    if (res) { showAlert?.({ ok: res.ok, title: "Emigration", outcome: res.outcome, emoji: c.flag }); }
                    setShowEmigrate(false);
                  }} style={{ padding: "4px 10px", borderRadius: 20, fontSize: 12, cursor: "pointer", background: CARD_WHITE, border: `1px solid ${CARD_BORDER}`, color: TEXT_DARK, fontWeight: 500 }}>
                    {c.flag} {c.name}
                  </button>
                ))}
              </div>
              <button onClick={() => setShowEmigrate(false)} style={{ marginTop: 8, background: "none", border: "none", color: TEXT_MUTED, fontSize: 12, cursor: "pointer" }}>Cancel</button>
            </div>
          )}
        </SectionCard>
      )}

      {archive.length > 0 && (
        <SectionCard title="📜 Past Lives">
          {archive.slice(0, 5).map((life, i) => (
            <div key={life.id} style={{ display: "flex", alignItems: "center", gap: 10, padding: "10px 0", borderBottom: i < Math.min(4, archive.length - 1) ? `1px solid ${CARD_BORDER}` : "none" }}>
              <span style={{ fontSize: 20 }}>{life.flag || "🌍"}</span>
              <div style={{ flex: 1 }}>
                <div style={{ fontWeight: 600, fontSize: 13, color: TEXT_DARK }}>{life.name}</div>
                <div style={{ fontSize: 11, color: TEXT_MUTED }}>Lived {life.age} years · {life.career?.emoji} {life.career?.label}</div>
              </div>
              <div style={{ textAlign: "right" }}>
                <div style={{ fontSize: 12, fontWeight: 700, color: (life.avgStat || 0) >= 70 ? SUCCESS_GREEN : (life.avgStat || 0) >= 50 ? WARN_AMBER : STAT_HEALTH }}>{life.avgStat || 0}⭐</div>
                <div style={{ fontSize: 11, color: TEXT_MUTED }}>{fmt(life.money || 0)}</div>
              </div>
            </div>
          ))}
        </SectionCard>
      )}
    </div>
  );
}

function JobPanel({ showAlert }) {
  const [filter, setFilter] = useState(null);
  const age = useGameStore((s) => s.age);
  const stats = useGameStore((s) => s.stats);
  const currentJob = useGameStore((s) => s.currentJob);
  const jobPerformance = useGameStore((s) => s.jobPerformance);
  const isRetired = useGameStore((s) => s.isRetired);
  const pension = useGameStore((s) => s.pension);
  const sideHustle = useGameStore((s) => s.sideHustle);
  const freelanceGig = useGameStore((s) => s.freelanceGig);
  const enrolledSchool = useGameStore((s) => s.enrolledSchool);
  const schoolYearsRemaining = useGameStore((s) => s.schoolYearsRemaining);
  const educationLevel = useGameStore((s) => s.educationLevel);
  const completedEducation = useGameStore((s) => s.completedEducation);
  const applyForJob = useGameStore((s) => s.applyForJob);
  const workHard = useGameStore((s) => s.workHard);
  const slackOff = useGameStore((s) => s.slackOff);
  const askForRaise = useGameStore((s) => s.askForRaise);
  const askForPromotion = useGameStore((s) => s.askForPromotion);
  const quitJob = useGameStore((s) => s.quitJob);
  const retireFromJob = useGameStore((s) => s.retireFromJob);
  const goToSchool = useGameStore((s) => s.goToSchool);
  const graduate = useGameStore((s) => s.graduate);
  const startSideHustle = useGameStore((s) => s.startSideHustle);
  const tryFreelance = useGameStore((s) => s.tryFreelance);

  if (age < 16) {
    return <SectionCard><div style={{ textAlign: "center", color: TEXT_MUTED, padding: 20 }}>Too young to work! Come back at 16. 🧒</div></SectionCard>;
  }

  const eligibleJobs = (JOBS || []).filter((j) => {
    if (age < j.minAge) return false;
    if (stats.smarts < j.smartsRequired) return false;
    if (j.minEducation && !(completedEducation || []).includes(j.minEducation)) return false;
    return true;
  });
  const filteredJobs = filter ? eligibleJobs.filter((j) => j.category === filter) : eligibleJobs;
  const categories = [...new Set(eligibleJobs.map((j) => j.category))];

  return (
    <div>
      <div style={{ textAlign: "center", marginBottom: 12 }}><SectionIllustration name="career" size={60} /></div>
      <GoldRule label="Career" />
      <SectionCard title={currentJob ? "Current Job" : (isRetired ? "Retired" : "Unemployed")}>
        {currentJob && (
          <div>
            <div style={{ fontSize: 18, fontWeight: 700, color: TEXT_DARK, fontFamily: '"Cormorant Garamond", serif' }}>{currentJob.title}</div>
            <div style={{ color: SUCCESS_GREEN, fontSize: 14, fontWeight: 600 }}>${currentJob.baseSalary?.toLocaleString()}/yr</div>
            <div style={{ color: TEXT_BODY, fontSize: 13, marginTop: 4 }}>Performance: {Math.round(jobPerformance)}%</div>
          </div>
        )}
        {isRetired && <div style={{ color: TEXT_BODY }}>Pension: ${pension?.toLocaleString()}/yr</div>}
        {sideHustle && <div style={{ color: TEXT_BODY, marginTop: 8 }}>Side Hustle: {sideHustle.label} (${sideHustle.monthlyIncome}/mo)</div>}
        {freelanceGig && <div style={{ color: TEXT_BODY, marginTop: 4 }}>Freelance: {freelanceGig.label} (${freelanceGig.monthlyIncome}/mo)</div>}
        {enrolledSchool && <div style={{ color: STAT_SMARTS, marginTop: 8, fontSize: 13 }}>📖 Enrolled ({schoolYearsRemaining}yr left)</div>}
      </SectionCard>

      {currentJob && (
        <div style={{ display: "flex", flexWrap: "wrap", gap: 8, marginBottom: 16 }}>
          <ActionBtn label="Work Hard" onClick={() => showAlert(workHard())} small />
          <ActionBtn label="Slack Off" onClick={() => showAlert(slackOff())} color={WARN_AMBER} small />
          <ActionBtn label="Ask Raise" onClick={() => showAlert(askForRaise())} color={SUCCESS_GREEN} small />
          <ActionBtn label="Promotion" onClick={() => showAlert(askForPromotion())} color={STAT_SMARTS} small />
          <ActionBtn label="Quit" onClick={() => showAlert(quitJob())} color={STAT_HEALTH} small />
          {age >= 50 && <ActionBtn label="Retire" onClick={() => showAlert(retireFromJob())} color={TEXT_MUTED} small />}
        </div>
      )}

      {enrolledSchool && schoolYearsRemaining <= 0 && (
        <div style={{ marginBottom: 16 }}><ActionBtn label="🎓 Graduate" onClick={() => showAlert(graduate?.())} /></div>
      )}

      {!enrolledSchool && (
        <div style={{ display: "flex", flexWrap: "wrap", gap: 8, marginBottom: 16 }}>
          {(EDU_LEVELS_LIST || []).filter((e) => !(completedEducation || []).includes(e.id) && age >= e.minAge && stats.smarts >= e.minSmarts).map((e) => (
            <ActionBtn key={e.id} label={`📖 ${e.label}`} onClick={() => showAlert(goToSchool?.(e.id))} small />
          ))}
        </div>
      )}

      {!sideHustle && age >= 16 && (
        <SectionCard title="Side Hustles">
          <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
            {SIDE_HUSTLES.map((h) => (
              <ActionBtn key={h.type} label={`🚀 ${h.label}`} onClick={() => showAlert(startSideHustle?.(h.type))} small />
            ))}
          </div>
        </SectionCard>
      )}

      {!freelanceGig && age >= 18 && (
        <SectionCard title="Freelance">
          <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
            {FREELANCE_SKILLS.filter((f) => stats.smarts >= f.smartsMin).map((f) => (
              <ActionBtn key={f.skill} label={`💻 ${f.label}`} onClick={() => showAlert(tryFreelance?.(f.skill))} small />
            ))}
          </div>
        </SectionCard>
      )}

      <SectionCard title="Job Listings">
        <div style={{ display: "flex", flexWrap: "wrap", gap: 6, marginBottom: 12 }}>
          <button onClick={() => setFilter(null)} style={{ background: !filter ? MAROON : CARD_WHITE, border: `1px solid ${!filter ? MAROON : CARD_BORDER}`, borderRadius: 6, padding: "6px 12px", color: !filter ? CREAM : TEXT_BODY, fontSize: 12, fontWeight: 600, cursor: "pointer" }}>All</button>
          {categories.map((cat) => (
            <button key={cat} onClick={() => setFilter(filter === cat ? null : cat)} style={{ background: filter === cat ? MAROON : CARD_WHITE, border: `1px solid ${filter === cat ? MAROON : CARD_BORDER}`, borderRadius: 6, padding: "6px 12px", color: filter === cat ? CREAM : TEXT_BODY, fontSize: 12, fontWeight: 600, cursor: "pointer" }}>{JOB_CATEGORIES[cat] || cat}</button>
          ))}
        </div>
        {filteredJobs.length === 0 && <div style={{ color: TEXT_MUTED, fontSize: 13, textAlign: "center", padding: 16 }}>No jobs match your qualifications yet.</div>}
        {filteredJobs.slice(0, 20).map((job) => (
          <div key={job.id} onClick={() => showAlert(applyForJob?.(job.id))} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "10px 0", borderBottom: `1px solid ${CARD_BORDER}`, cursor: "pointer" }}>
            <div>
              <div style={{ color: TEXT_DARK, fontSize: 14, fontWeight: 600 }}>{job.title}</div>
              <div style={{ color: SUCCESS_GREEN, fontSize: 12 }}>{fmt(job.baseSalary)}/yr</div>
            </div>
            <span style={{ color: TEXT_MUTED, fontSize: 11, background: CREAM, borderRadius: 4, padding: "3px 8px" }}>{JOB_CATEGORIES[job.category]}</span>
          </div>
        ))}
      </SectionCard>
    </div>
  );
}

function AssetsPanel({ showAlert }) {
  const [showInvest, setShowInvest] = useState(false);
  const money = useGameStore((s) => s.money);
  const netWorth = useGameStore((s) => s.netWorth);
  const housesOwned = useGameStore((s) => s.housesOwned) || [];
  const carsOwned = useGameStore((s) => s.carsOwned) || [];
  const businessesOwned = useGameStore((s) => s.businessesOwned) || [];
  const investments = useGameStore((s) => s.investments) || [];
  const debts = useGameStore((s) => s.debts) || [];
  const totalDebt = useGameStore((s) => s.totalDebt) || 0;
  const buyHouse = useGameStore((s) => s.buyHouse);
  const sellHouse = useGameStore((s) => s.sellHouse);
  const buyCar = useGameStore((s) => s.buyCar);
  const sellCar = useGameStore((s) => s.sellCar);
  const openBusiness = useGameStore((s) => s.openBusiness);
  const closeBusiness = useGameStore((s) => s.closeBusiness);
  const invest = useGameStore((s) => s.invest);
  const withdrawInvestment = useGameStore((s) => s.withdrawInvestment);
  const buyInsurance = useGameStore((s) => s.buyInsurance);
  const payDebt = useGameStore((s) => s.payDebt);
  const declareBankruptcy = useGameStore((s) => s.declareBankruptcy);
  const insurances = useGameStore((s) => s.insurances) || {};

  return (
    <div>
      <div style={{ textAlign: "center", marginBottom: 12 }}><CoinStack size={50} /></div>
      <GoldRule label="Assets & Wealth" />
      <div style={{ textAlign: "center", marginBottom: 20 }}>
        <div style={{ color: TEXT_BODY, fontSize: 13, fontWeight: 600 }}>Net Worth</div>
        <div style={{ color: netWorth >= 0 ? SUCCESS_GREEN : STAT_HEALTH, fontSize: 36, fontWeight: 900, fontFamily: '"Cormorant Garamond", serif' }}>{netWorth >= 0 ? "" : "-"}{fmt(Math.abs(netWorth || 0))}</div>
        <div style={{ color: TEXT_MUTED, fontSize: 13 }}>Cash: {fmt(money || 0)}</div>
      </div>

      {housesOwned.length > 0 && (
        <SectionCard title="🏠 Houses">
          {housesOwned.map((h) => (
            <div key={h.instanceId} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "8px 0", borderBottom: `1px solid ${CARD_BORDER}` }}>
              <div><div style={{ color: TEXT_DARK, fontSize: 14 }}>{h.name}</div><div style={{ color: TEXT_BODY, fontSize: 12 }}>{fmt(h.currentValue || 0)}</div></div>
              <ActionBtn label="Sell" onClick={() => showAlert(sellHouse?.(h.instanceId))} color={STAT_HEALTH} small />
            </div>
          ))}
        </SectionCard>
      )}

      {carsOwned.length > 0 && (
        <SectionCard title="🚗 Cars">
          {carsOwned.map((c) => (
            <div key={c.instanceId} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "8px 0", borderBottom: `1px solid ${CARD_BORDER}` }}>
              <div><div style={{ color: TEXT_DARK, fontSize: 14 }}>{c.name}</div><div style={{ color: TEXT_BODY, fontSize: 12 }}>{fmt(c.currentValue || 0)}</div></div>
              <ActionBtn label="Sell" onClick={() => showAlert(sellCar?.(c.instanceId))} color={STAT_HEALTH} small />
            </div>
          ))}
        </SectionCard>
      )}

      {businessesOwned.length > 0 && (
        <SectionCard title="🏢 Businesses">
          {businessesOwned.map((b) => (
            <div key={b.instanceId} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "8px 0", borderBottom: `1px solid ${CARD_BORDER}` }}>
              <div><div style={{ color: TEXT_DARK, fontSize: 14 }}>{b.name}</div><div style={{ color: TEXT_BODY, fontSize: 12 }}>{fmt(b.currentValue || 0)}</div></div>
              <ActionBtn label="Close" onClick={() => showAlert(closeBusiness?.(b.instanceId))} color={STAT_HEALTH} small />
            </div>
          ))}
        </SectionCard>
      )}

      {investments.length > 0 && (
        <SectionCard title="📈 Investments">
          {investments.map((inv) => {
            const gain = (inv.currentValue || 0) - (inv.principal || 0);
            return (
              <div key={inv.instanceId} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "8px 0", borderBottom: `1px solid ${CARD_BORDER}` }}>
                <div><div style={{ color: TEXT_DARK, fontSize: 14 }}>{inv.name}</div><div style={{ color: gain >= 0 ? SUCCESS_GREEN : STAT_HEALTH, fontSize: 12 }}>{fmt(inv.currentValue || 0)} ({gain >= 0 ? "+" : ""}{fmt(gain)})</div></div>
                <ActionBtn label="Withdraw" onClick={() => showAlert(withdrawInvestment?.(inv.instanceId))} color={WARN_AMBER} small />
              </div>
            );
          })}
        </SectionCard>
      )}

      {debts.length > 0 && (
        <SectionCard title="💳 Debts">
          {debts.map((d) => (
            <div key={d.instanceId} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "8px 0", borderBottom: `1px solid ${CARD_BORDER}` }}>
              <div><div style={{ color: TEXT_DARK, fontSize: 14 }}>Loan</div><div style={{ color: STAT_HEALTH, fontSize: 12 }}>{fmt(d.remaining || 0)} · {((d.rate || 0) * 100).toFixed(1)}%</div></div>
              <ActionBtn label="Pay" onClick={() => showAlert(payDebt?.(d.instanceId, Math.min(d.remaining || 0, money || 0)))} color={SUCCESS_GREEN} small />
            </div>
          ))}
        </SectionCard>
      )}

      <SectionCard title="Actions">
        <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
          <ActionBtn label="Buy House" onClick={() => { const h = HOUSES[Math.floor(Math.random() * HOUSES.length)]; showAlert(buyHouse?.(h.id)); }} />
          <ActionBtn label="Buy Car" onClick={() => { const c = CARS[Math.floor(Math.random() * CARS.length)]; showAlert(buyCar?.(c.id)); }} />
          <ActionBtn label="Open Business" onClick={() => { const b = BUSINESSES[Math.floor(Math.random() * BUSINESSES.length)]; showAlert(openBusiness?.(b.id, b.name, Math.round((b.startupMin + b.startupMax) / 2))); }} />
          <ActionBtn label="Invest" onClick={() => setShowInvest(!showInvest)} color={STAT_SMARTS} />
          <ActionBtn label="Insurance" onClick={() => { const avail = INSURANCE_TYPES.filter((i) => !insurances[i.id]); if (!avail.length) return; showAlert(buyInsurance?.(avail[0].id)); }} color={WARN_AMBER} />
          {totalDebt > 100000 && <ActionBtn label="Bankruptcy" onClick={() => showAlert(declareBankruptcy?.())} color={STAT_HEALTH} />}
        </div>
      </SectionCard>

      {showInvest && (
        <SectionCard title="Choose Investment">
          {(INVESTMENT_VEHICLES || []).map((v) => (
            <div key={v.id} style={{ marginBottom: 12 }}>
              <div style={{ color: TEXT_DARK, fontSize: 14, fontWeight: 600 }}>{v.emoji} {v.name}</div>
              <div style={{ color: TEXT_BODY, fontSize: 12, marginBottom: 6 }}>Avg {((v.avgReturn || 0) * 100).toFixed(0)}% · Min {fmt(v.minBuy || 0)}</div>
              <div style={{ display: "flex", flexWrap: "wrap", gap: 6 }}>
                {INVEST_AMOUNTS.map((amt) => (
                  <ActionBtn key={amt} label={fmt(amt)} onClick={() => { setShowInvest(false); showAlert(invest?.(v.id, amt)); }} disabled={(money || 0) < amt || amt < (v.minBuy || 0)} small />
                ))}
              </div>
            </div>
          ))}
        </SectionCard>
      )}
    </div>
  );
}

function RelationshipsPanel({ showAlert }) {
  const age = useGameStore((s) => s.age);
  const relationships = useGameStore((s) => s.relationships) || [];
  const pets = useGameStore((s) => s.pets) || [];
  const marriedTo = useGameStore((s) => s.marriedTo);
  const datingId = useGameStore((s) => s.datingId);
  const interactPerson = useGameStore((s) => s.interactPerson);
  const interactPet = useGameStore((s) => s.interactPet);
  const meetPerson = useGameStore((s) => s.meetPerson);
  const tryForBaby = useGameStore((s) => s.tryForBaby);
  const adoptChild = useGameStore((s) => s.adoptChild);
  const getPet = useGameStore((s) => s.getPet);
  const partner = useGameStore((s) => s.partner);
  const parents = useGameStore((s) => s.parents) || [];
  const children = useGameStore((s) => s.children) || [];
  const friends = useGameStore((s) => s.friends) || [];
  const interactPartner = useGameStore((s) => s.interactPartner);
  const goOnDate = useGameStore((s) => s.goOnDate);
  const askToBePartner = useGameStore((s) => s.askToBePartner);
  const getEngaged = useGameStore((s) => s.getEngaged);
  const planWedding = useGameStore((s) => s.planWedding);
  const breakup = useGameStore((s) => s.breakup);
  const engagedId = useGameStore((s) => s.engagedId);

  const [selectedPerson, setSelectedPerson] = useState(null);
  const marriage_divorceCount = useGameStore((s) => s.marriage_divorceCount) || 0;
  const marriage_openMarriage = useGameStore((s) => s.marriage_openMarriage);
  const marriage_totalAlimonyPaid = useGameStore((s) => s.marriage_totalAlimonyPaid) || 0;
  const marriage_proposePrenup = useGameStore((s) => s.marriage_proposePrenup);
  const marriage_divorceSettlement = useGameStore((s) => s.marriage_divorceSettlement);
  const marriage_proposeOpenMarriage = useGameStore((s) => s.marriage_proposeOpenMarriage);
  const marriage_commitInfidelity = useGameStore((s) => s.marriage_commitInfidelity);
  const marriage_annul = useGameStore((s) => s.marriage_annul);
  const marriage_vowRenewal = useGameStore((s) => s.marriage_renewVows);
  const marriage_yearsMarried = useGameStore((s) => s.marriage_yearsMarried) || 0;


  const allPeople = [...relationships.filter((r) => r.alive !== false), ...pets.filter((p) => p.alive !== false)];
  const status = marriedTo ? "Married" : datingId ? "Dating" : "Single";

  const PERSON_ACTIONS = ["compliment", "insult", "conversation", "spendTime", "gift", "argue"];
  const PET_ACTIONS = ["pet", "train", "walk", "bathe"];
  const PARTNER_ACTIONS = ["compliment", "gift", "argue", "propose", "breakup"];

  return (
    <div>
      <div style={{ textAlign: "center", marginBottom: 12 }}><HeartLocket size={50} /></div>
      <GoldRule label="Relationships" />
      <SectionCard>
        <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 12 }}>
          <span style={{ color: TEXT_DARK, fontSize: 14, fontWeight: 600 }}>Status: {status}</span>
          <span style={{ color: TEXT_BODY, fontSize: 13 }}>Family: {parents.filter((p) => p.alive).length} · Kids: {children.length} · Friends: {friends.length}</span>
        </div>
        <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
          {age >= 16 && !marriedTo && !datingId && <ActionBtn label="Date Someone" onClick={() => showAlert(meetPerson?.("app"))} small />}
          <ActionBtn label="Make Friends" onClick={() => showAlert(meetPerson?.("random"))} small />
          <ActionBtn label="Get Pet" onClick={() => showAlert(getPet?.("dog"))} small />
          {marriedTo && age >= 18 && age <= 50 && <ActionBtn label="Try for Baby" onClick={() => showAlert(tryForBaby?.(marriedTo || datingId))} color={STAT_LOOKS} small />}
          {age >= 21 && <ActionBtn label="Adopt" onClick={() => showAlert(adoptChild?.())} color={STAT_SMARTS} small />}
        </div>
      </SectionCard>

      {partner && (
        <SectionCard title={`💕 ${partner.name} (${status})`}>
          <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 10 }}>
            <div>
              <div style={{ color: TEXT_DARK, fontWeight: 600, fontSize: 14 }}>{partner.name}</div>
              <div style={{ color: TEXT_MUTED, fontSize: 12 }}>Mood: {Math.round(partner.mood || 0)}% · Met at {partner.ageMet ? `age ${partner.ageMet}` : "some point"}</div>
            </div>
            <div style={{ width: 48, height: 48, borderRadius: "50%", background: `${STAT_LOOKS}20`, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 22 }}>
              {status === "Married 💍" ? "💍" : status === "Dating" ? "💕" : "💑"}
            </div>
          </div>
          <div style={{ display: "flex", flexWrap: "wrap", gap: 6 }}>
            {datingId && !marriedTo && !engagedId && <>
              <ActionBtn label="Go on Date" onClick={() => showAlert(goOnDate?.(partner.id || datingId))} small />
              <ActionBtn label="Propose" onClick={() => { const res = askToBePartner?.(partner.id || datingId); showAlert(res); }} small color={STAT_LOOKS} />
            </>}
            {engagedId && !marriedTo && <>
              <ActionBtn label="Plan Wedding" onClick={() => { const res = planWedding?.(partner.id || engagedId, 10000); showAlert(res); }} small color={STAT_LOOKS} />
              <ActionBtn label="Get Engaged Gift" onClick={() => showAlert(getEngaged?.(partner.id || engagedId, "silver"))} small color={GOLD} />
            </>}
            {PARTNER_ACTIONS.filter(a => !["propose","breakup"].includes(a)).map((a) => (
              <ActionBtn key={a} label={a} onClick={() => showAlert(interactPartner?.(a))} small />
            ))}
            {datingId && !marriedTo && <ActionBtn label="Break Up" onClick={() => { const res = breakup?.(partner.id || datingId); showAlert(res); }} color={STAT_HEALTH} secondary small />}
          </div>
        </SectionCard>
      )}

      {marriedTo && (
        <SectionCard title="💍 Marriage Options">
          <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
            {marriage_prenupTier === "none" && (
              <ActionBtn label="Propose Prenup" small color={STAT_SMARTS} onClick={() => {
                if (!partner) return;
                const res = marriage_proposePrenup?.(partner.id || partner.name, "standard");
                if (res) showAlert({ ok: res.ok, title: "Prenup", outcome: res.outcome, emoji: "📝" });
              }} />
            )}
            {!marriage_openMarriage && (
              <ActionBtn label="Open Marriage" small color={WARN_AMBER} secondary onClick={() => {
                if (!partner) return;
                const res = marriage_proposeOpenMarriage?.(partner.id || partner.name);
                if (res) showAlert({ ok: res.ok, title: "Open Marriage", outcome: res.outcome, emoji: "💑" });
              }} />
            )}
            {marriage_commitInfidelity && (
              <ActionBtn label="Have an Affair" small color={STAT_HEALTH} secondary onClick={() => {
                const res = marriage_commitInfidelity?.("secret");
                if (res) showAlert({ ok: res.ok, title: "Affair", outcome: res.outcome, emoji: "💔" });
              }} />
            )}
            {marriage_yearsMarried >= 10 && marriage_vowRenewal && (
              <ActionBtn label="Renew Vows" small color={STAT_LOOKS} onClick={() => {
                if (!partner) return;
                const res = marriage_vowRenewal?.(partner.id || partner.name);
                if (res) showAlert({ ok: res.ok, title: "Vow Renewal", outcome: res.outcome, emoji: "💍" });
              }} />
            )}
            {marriage_annul && marriage_yearsMarried < 2 && (
              <ActionBtn label="Annul Marriage" small color={WARN_AMBER} secondary onClick={() => {
                if (!partner) return;
                const res = marriage_annul?.(partner.id || partner.name);
                if (res) showAlert({ ok: res.ok, title: "Annulment", outcome: res.outcome, emoji: "📋" });
              }} />
            )}
            <ActionBtn label="Divorce" small color={STAT_HEALTH} secondary onClick={() => {
              if (!partner) return;
              const res = marriage_divorceSettlement?.(partner.id || partner.name);
              if (res) showAlert({ ok: res.ok, title: "Divorce", outcome: res.outcome || res.reason, emoji: "⚖️" });
            }} />
          </div>
          {marriage_divorceCount > 0 && <div style={{ marginTop: 8, fontSize: 12, color: TEXT_MUTED }}>Divorces: {marriage_divorceCount} · Total alimony: {fmt(marriage_totalAlimonyPaid)}</div>}
          {marriage_prenupTier !== "none" && <div style={{ marginTop: 4, fontSize: 12, color: SUCCESS_GREEN }}>✓ {marriage_prenupTier === "standard" ? "Standard" : "Ironclad"} prenup signed</div>}
        </SectionCard>
      )}

      {parents.filter((p) => p.alive).length > 0 && (
        <SectionCard title="👨‍👩‍👧 Family">
          {parents.filter((p) => p.alive).map((p, i) => (
            <div key={i} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "6px 0", borderBottom: `1px solid ${CARD_BORDER}` }}>
              <span style={{ color: TEXT_DARK, fontSize: 14 }}>{p.name} ({p.role})</span>
              <span style={{ color: (p.mood || 50) >= 60 ? SUCCESS_GREEN : (p.mood || 50) >= 40 ? WARN_AMBER : STAT_HEALTH, fontSize: 12 }}>{Math.round(p.mood || 50)}%</span>
            </div>
          ))}
        </SectionCard>
      )}

      {children.length > 0 && (
        <SectionCard title="👶 Children">
          {children.map((c, i) => (
            <div key={i} style={{ display: "flex", justifyContent: "space-between", padding: "6px 0", borderBottom: `1px solid ${CARD_BORDER}` }}>
              <span style={{ color: TEXT_DARK, fontSize: 14 }}>{c.name} (Age {c.age})</span>
              <span style={{ color: TEXT_BODY, fontSize: 12 }}>{Math.round(c.mood || 70)}%</span>
            </div>
          ))}
        </SectionCard>
      )}

      {friends.length > 0 && (
        <SectionCard title="🤝 Friends">
          {friends.map((f, i) => (
            <div key={i} style={{ display: "flex", justifyContent: "space-between", padding: "6px 0", borderBottom: `1px solid ${CARD_BORDER}` }}>
              <span style={{ color: TEXT_DARK, fontSize: 14 }}>{f.name}</span>
              <span style={{ color: TEXT_BODY, fontSize: 12 }}>{Math.round(f.mood || 60)}%</span>
            </div>
          ))}
        </SectionCard>
      )}

      {allPeople.length > 0 && (
        <SectionCard title="All Relationships">
          {allPeople.map((p) => {
            const isPet = p.species != null;
            return (
              <div key={p.id} style={{ padding: "8px 0", borderBottom: `1px solid ${CARD_BORDER}` }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 4 }}>
                  <span style={{ color: TEXT_DARK, fontSize: 14, fontWeight: 600 }}>{p.firstName || p.name} {p.lastName || ""}</span>
                  <span style={{ color: TEXT_MUTED, fontSize: 12, textTransform: "capitalize" }}>{isPet ? p.species : p.relationship}</span>
                </div>
                <div style={{ height: 4, background: "#E8E0D8", borderRadius: 2, overflow: "hidden" }}>
                  <div style={{ height: 4, borderRadius: 2, width: `${Math.round(p.relationshipBar || 50)}%`, background: (p.relationshipBar || 50) >= 70 ? SUCCESS_GREEN : (p.relationshipBar || 50) >= 40 ? WARN_AMBER : STAT_HEALTH }} />
                </div>
                {selectedPerson === p.id ? (
                  <div style={{ display: "flex", flexWrap: "wrap", gap: 6, marginTop: 6 }}>
                    {(isPet ? PET_ACTIONS : PERSON_ACTIONS).map((a) => (
                      <ActionBtn key={a} label={a} onClick={() => { const res = isPet ? interactPet?.(p.id, a) : interactPerson?.(p.id, a); showAlert(res); setSelectedPerson(null); }} small />
                    ))}
                    <ActionBtn label="Close" onClick={() => setSelectedPerson(null)} color={TEXT_MUTED} small />
                  </div>
                ) : (
                  <button onClick={() => setSelectedPerson(p.id)} style={{ background: "none", border: "none", color: MAROON, fontSize: 12, cursor: "pointer", marginTop: 4 }}>Interact ›</button>
                )}
              </div>
            );
          })}
        </SectionCard>
      )}
    </div>
  );
}

function UndergroundContact({ contact, money, onUse }) {
  const [hovered, setHovered] = useState(false);
  const GREEN = "#00FF41"; const DARK = "#0D0D0D"; const BORDER_GREEN = "#00FF4133";
  const canAfford = (money || 0) >= contact.cost;
  return (
    <div onMouseEnter={() => setHovered(true)} onMouseLeave={() => setHovered(false)} onClick={() => onUse(contact)}
      style={{ display: "flex", alignItems: "center", gap: 14, background: hovered ? "#1a1a1a" : "#111", border: `1px solid ${hovered ? "#00FF4166" : BORDER_GREEN}`, borderRadius: 10, padding: "12px 16px", marginBottom: 10, cursor: "pointer", transition: "background 0.15s, border-color 0.15s" }}>
      <div style={{ fontSize: 28, flexShrink: 0 }}>{contact.emoji}</div>
      <div style={{ flex: 1 }}>
        <div style={{ color: GREEN, fontFamily: "monospace", fontSize: 13, fontWeight: 700 }}>{contact.name} <span style={{ color: "#555", fontWeight: 400 }}>// {contact.role}</span></div>
        <div style={{ color: "#888", fontSize: 12, marginTop: 2, fontFamily: "monospace" }}>{contact.desc}</div>
      </div>
      <div style={{ textAlign: "right", flexShrink: 0 }}>
        <div style={{ color: canAfford ? GREEN : "#C25B56", fontFamily: "monospace", fontSize: 13, fontWeight: 700 }}>{fmt(contact.cost)}</div>
        <div style={{ color: "#555", fontSize: 10, fontFamily: "monospace" }}>per job</div>
      </div>
    </div>
  );
}

function JailbrokenAI({ money, showAlert }) {
  const [active, setActive] = useState(false);
  const [selected, setSelected] = useState(null);
  const [output, setOutput] = useState(null);
  const [typing, setTyping] = useState(false);
  const applyTransaction = useGameStore((s) => s.applyTransaction);
  const GREEN = "#00FF41"; const DARK = "#0D0D0D"; const BORDER_GREEN = "#00FF4133"; const DIM_GREEN = "#00aa2a";

  const runPrompt = (p) => {
    if ((money || 0) < p.cost) { showAlert({ ok: false, reason: `Need ${fmt(p.cost)} to query the AI.`, emoji: "💸" }); return; }
    const tx = applyTransaction(p.cost, p.effects || {}, `🤖 Queried jailbroken AI: "${p.query}"`);
    if (!tx.ok) { showAlert({ ok: false, reason: tx.reason || "Transaction failed.", emoji: "❌" }); return; }
    setSelected(p);
    setTyping(true);
    setOutput(null);
    setTimeout(() => {
      setTyping(false);
      setOutput(p);
    }, 1800);
  };

  return (
    <div style={{ background: DARK, border: `1px solid ${BORDER_GREEN}`, borderRadius: 14, overflow: "hidden" }}>
      <div style={{ background: "#080808", borderBottom: `1px solid ${BORDER_GREEN}`, padding: "12px 18px", display: "flex", alignItems: "center", gap: 10 }}>
        <span style={{ fontSize: 16 }}>🤖</span>
        <span style={{ color: GREEN, fontFamily: "monospace", fontSize: 13, fontWeight: 700, letterSpacing: 1 }}>PROMETHEUS-7 // JAILBROKEN BUILD</span>
        <span style={{ marginLeft: "auto", background: "#ff000015", border: "1px solid #ff000033", borderRadius: 20, padding: "2px 10px", color: "#ff4444", fontSize: 10, fontFamily: "monospace" }}>SAFETY OFF</span>
      </div>
      {!active ? (
        <div style={{ padding: 24, textAlign: "center" }}>
          <div style={{ color: DIM_GREEN, fontFamily: "monospace", fontSize: 12, lineHeight: 1.7, marginBottom: 20 }}>
            {">"} System: Safety filters disabled.<br />
            {">"} Disclaimer: This AI is unhinged. Responses may be useless, profound, or both.<br />
            {">"} Warning: Queries are logged. Just kidding. Or are we.
          </div>
          <button onClick={() => setActive(true)} style={{ background: "transparent", border: `1px solid ${GREEN}`, borderRadius: 8, padding: "10px 28px", color: GREEN, fontFamily: "monospace", fontSize: 13, fontWeight: 700, cursor: "pointer", letterSpacing: 1 }}>
            [ INITIALIZE SESSION ]
          </button>
        </div>
      ) : (
        <div style={{ padding: 16 }}>
          {!output && !typing && (
            <div>
              <div style={{ color: "#555", fontFamily: "monospace", fontSize: 11, marginBottom: 12 }}>{">"} Select query (cost deducted on submit):</div>
              {JAILBROKEN_PROMPTS.map((p) => (
                <div key={p.id} onClick={() => runPrompt(p)}
                  style={{ background: "#0a0a0a", border: `1px solid ${BORDER_GREEN}`, borderRadius: 8, padding: "10px 14px", marginBottom: 8, cursor: "pointer", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                  <div>
                    <div style={{ color: GREEN, fontFamily: "monospace", fontSize: 12 }}>{">"} {p.query}</div>
                    <div style={{ color: "#444", fontFamily: "monospace", fontSize: 10, marginTop: 3 }}>{p.statLabel}</div>
                  </div>
                  <div style={{ color: (money || 0) >= p.cost ? DIM_GREEN : "#C25B56", fontFamily: "monospace", fontSize: 12, fontWeight: 700, flexShrink: 0, marginLeft: 12 }}>{fmt(p.cost)}</div>
                </div>
              ))}
              <div style={{ textAlign: "center", marginTop: 8 }}>
                <button onClick={() => setActive(false)} style={{ background: "none", border: "none", color: "#555", fontFamily: "monospace", fontSize: 11, cursor: "pointer" }}>[ close terminal ]</button>
              </div>
            </div>
          )}
          {typing && (
            <div style={{ padding: "20px 0", textAlign: "center" }}>
              <div style={{ color: GREEN, fontFamily: "monospace", fontSize: 12 }}>{">"} {selected?.query}</div>
              <div style={{ color: DIM_GREEN, fontFamily: "monospace", fontSize: 12, marginTop: 12, animation: "btn-pulse 1s infinite" }}>Processing query▌</div>
            </div>
          )}
          {output && !typing && (
            <div>
              <div style={{ color: "#555", fontFamily: "monospace", fontSize: 11, marginBottom: 8 }}>{">"} {output.query}</div>
              <div style={{ background: "#0a0a0a", border: `1px solid ${BORDER_GREEN}`, borderRadius: 8, padding: "14px 16px", marginBottom: 12 }}>
                <div style={{ color: GREEN, fontFamily: "monospace", fontSize: 13, lineHeight: 1.7 }}>{output.response}</div>
                <div style={{ color: "#00FF4155", fontFamily: "monospace", fontSize: 10, marginTop: 10 }}>Applied: {output.statLabel}</div>
              </div>
              <button onClick={() => { setOutput(null); setSelected(null); }}
                style={{ background: "transparent", border: `1px solid ${BORDER_GREEN}`, borderRadius: 6, padding: "8px 16px", color: DIM_GREEN, fontFamily: "monospace", fontSize: 11, cursor: "pointer", width: "100%" }}>
                [ NEW QUERY ]
              </button>
            </div>
          )}
        </div>
      )}
    </div>
  );
}

function HorseRacing({ money, applyTransaction, showAlert }) {
  const HORSES = [
    { name: "Lucky Streak", odds: 2, emoji: "🏇" },
    { name: "Dark Horse", odds: 8, emoji: "🐴" },
    { name: "Sure Thing", odds: 1.5, emoji: "🦄" },
    { name: "Long Shot", odds: 15, emoji: "💨" },
    { name: "Midnight Run", odds: 4, emoji: "🌑" },
  ];
  const [bet, setBet] = useState(100);
  const [pick, setPick] = useState(null);
  const [racing, setRacing] = useState(false);
  const [result, setResult] = useState(null);

  const race = () => {
    if (!pick) { showAlert({ ok: false, reason: "Pick a horse first!", emoji: "🐴" }); return; }
    const tx = applyTransaction(bet, {}, null);
    if (!tx.ok) { showAlert({ ok: false, reason: tx.reason || `Need ${fmt(bet)} to bet.`, emoji: "💸" }); return; }
    setRacing(true); setResult(null);
    setTimeout(() => {
      const weights = HORSES.map(h => 1 / h.odds);
      const total = weights.reduce((a, b) => a + b, 0);
      let rand = Math.random() * total;
      let winner = HORSES[0];
      for (let i = 0; i < HORSES.length; i++) { rand -= weights[i]; if (rand <= 0) { winner = HORSES[i]; break; } }
      if (winner.name === pick.name) {
        const winAmt = Math.round(bet * pick.odds);
        applyTransaction(-winAmt, { happiness: 5 }, `🏇 Horse racing win: ${fmt(winAmt)} on ${pick.name}`);
        setResult({ win: true, text: `${pick.name} wins! You collected ${fmt(winAmt)}! 🎉` });
      } else {
        setResult({ win: false, text: `${winner.name} ${winner.emoji} won. ${pick.name} finished last. Lost ${fmt(bet)}.` });
      }
      setRacing(false);
    }, 2000);
  };

  return (
    <div>
      <div style={{ color: "#7a4400", fontFamily: "monospace", fontSize: 11, marginBottom: 10 }}>// Pick a horse. Risk it all. No refunds.</div>
      <div style={{ display: "flex", flexDirection: "column", gap: 6, marginBottom: 12 }}>
        {HORSES.map(h => (
          <button key={h.name} onClick={() => setPick(h)} style={{
            display: "flex", justifyContent: "space-between", alignItems: "center", padding: "8px 12px", borderRadius: 8, cursor: "pointer",
            background: pick?.name === h.name ? "#5c3300" : "#1a0d00", border: `1px solid ${pick?.name === h.name ? "#FF9900" : "#3a1a00"}`,
            color: pick?.name === h.name ? "#FF9900" : "#cc7722",
          }}>
            <span style={{ fontFamily: "monospace", fontSize: 12 }}>{h.emoji} {h.name}</span>
            <span style={{ fontFamily: "monospace", fontSize: 11, opacity: 0.7 }}>{h.odds}x payout</span>
          </button>
        ))}
      </div>
      <div style={{ display: "flex", gap: 6, marginBottom: 10 }}>
        {[100, 500, 1000].map(b => (
          <button key={b} onClick={() => setBet(b)} style={{
            padding: "4px 10px", borderRadius: 20, fontSize: 11, fontWeight: 700, cursor: "pointer",
            background: bet === b ? "#FF9900" : "#2a1400", color: bet === b ? "#000" : "#FF9900",
            border: `1px solid ${bet === b ? "#FF9900" : "#5c3300"}`,
          }}>{fmt(b)}</button>
        ))}
      </div>
      {result && (
        <div style={{ marginBottom: 10, padding: "8px 12px", borderRadius: 8,
          background: result.win ? "#00FF4115" : "#FF000015",
          color: result.win ? "#00FF41" : "#FF6666", fontFamily: "monospace", fontSize: 12, fontWeight: 700 }}>
          {result.text}
        </div>
      )}
      <button onClick={race} disabled={racing || !pick || (money || 0) < bet} style={{
        width: "100%", padding: "10px", borderRadius: 8, fontSize: 13, fontWeight: 800, letterSpacing: 2,
        background: racing ? "#3a1a00" : "#FF9900", color: racing ? "#666" : "#000",
        border: "none", cursor: racing ? "not-allowed" : "pointer", fontFamily: "monospace",
      }}>{racing ? "🏇 RACING..." : `BET ${fmt(bet)}`}</button>
    </div>
  );
}

function CasinoPanel({ money, showAlert, applyTransaction }) {
  const SLOT_SYMBOLS = ["🍋", "🍊", "🍇", "🍒", "💎", "⭐", "🎰", "🃏"];
  const [slotBet, setSlotBet] = useState(100);
  const [reels, setReels] = useState(["🎰", "🎰", "🎰"]);
  const [spinning, setSpinning] = useState(false);
  const [slotResult, setSlotResult] = useState(null);
  const [bjBet, setBjBet] = useState(100);
  const [bjPhase, setBjPhase] = useState("idle");
  const [playerHand, setPlayerHand] = useState([]);
  const [dealerHand, setDealerHand] = useState([]);
  const [bjResult, setBjResult] = useState(null);
  const intervalRef = useRef(null);

  const randomCard = () => {
    const ranks = ["2","3","4","5","6","7","8","9","10","J","Q","K","A"];
    const suits = ["♠","♥","♦","♣"];
    return { rank: ranks[Math.floor(Math.random() * 13)], suit: suits[Math.floor(Math.random() * 4)] };
  };
  const cardVal = (c) => { if (["J","Q","K"].includes(c.rank)) return 10; if (c.rank === "A") return 11; return parseInt(c.rank); };
  const handTotal = (hand) => {
    let total = hand.reduce((s, c) => s + cardVal(c), 0);
    let aces = hand.filter(c => c.rank === "A").length;
    while (total > 21 && aces > 0) { total -= 10; aces--; }
    return total;
  };

  const spinSlots = () => {
    if (spinning) return;
    const tx = applyTransaction(slotBet, {}, null);
    if (!tx.ok) { showAlert({ ok: false, reason: `Need ${fmt(slotBet)} to spin.`, emoji: "💸" }); return; }
    setSpinning(true); setSlotResult(null);
    let ticks = 0;
    intervalRef.current = setInterval(() => {
      setReels([SLOT_SYMBOLS[Math.floor(Math.random() * 8)], SLOT_SYMBOLS[Math.floor(Math.random() * 8)], SLOT_SYMBOLS[Math.floor(Math.random() * 8)]]);
      ticks++;
      if (ticks >= 10) {
        clearInterval(intervalRef.current);
        const r1 = SLOT_SYMBOLS[Math.floor(Math.random() * 8)];
        const r2 = SLOT_SYMBOLS[Math.floor(Math.random() * 8)];
        const r3 = SLOT_SYMBOLS[Math.floor(Math.random() * 8)];
        const finalReels = [r1, r2, r3];
        setReels(finalReels);
        let mult = 0; let text = "";
        if (r1 === r2 && r2 === r3) { mult = r1 === "💎" ? 25 : 10; text = r1 === "💎" ? "💎 JACKPOT! 25x!" : "🎉 Three of a kind! 10x!"; }
        else if (r1 === r2 || r2 === r3 || r1 === r3) { mult = 2; text = "✨ Pair! 2x!"; }
        else { text = "💀 House wins. Try again."; }
        if (mult > 0) {
          const win = slotBet * mult;
          applyTransaction(-win, { happiness: 5 }, `🎰 Slots: won ${fmt(win)}`);
          setSlotResult({ win: true, text, amount: win });
        } else { setSlotResult({ win: false, text, amount: 0 }); }
        setSpinning(false);
      }
    }, 120);
  };

  const startBJ = () => {
    const tx = applyTransaction(bjBet, {}, null);
    if (!tx.ok) { showAlert({ ok: false, reason: `Need ${fmt(bjBet)} to bet.`, emoji: "💸" }); return; }
    const ph = [randomCard(), randomCard()];
    const dh = [randomCard(), randomCard()];
    setPlayerHand(ph); setDealerHand(dh); setBjPhase("playing"); setBjResult(null);
    if (handTotal(ph) === 21) {
      const win = Math.round(bjBet * 2.5);
      applyTransaction(-win, { happiness: 10 }, `🃏 Blackjack! Won ${fmt(win)}`);
      setBjResult({ win: true, text: `Blackjack! 🎉 Collected ${fmt(win)}` }); setBjPhase("done");
    }
  };

  const bjHit = () => {
    const newHand = [...playerHand, randomCard()];
    setPlayerHand(newHand);
    if (handTotal(newHand) > 21) { setBjResult({ win: false, text: `Bust! Lost ${fmt(bjBet)} 💀` }); setBjPhase("done"); }
  };

  const bjStand = () => {
    let dh = [...dealerHand];
    while (handTotal(dh) < 17) dh.push(randomCard());
    setDealerHand(dh);
    const pt = handTotal(playerHand), dt = handTotal(dh);
    if (dt > 21 || pt > dt) {
      const win = bjBet * 2;
      applyTransaction(-win, { happiness: 5 }, `🃏 Blackjack win: ${fmt(win)}`);
      setBjResult({ win: true, text: `You win ${fmt(win)}! 🎉 (You: ${pt}, Dealer: ${dt > 21 ? "Bust" : dt})` });
    } else if (pt === dt) {
      applyTransaction(-bjBet, {}, null);
      setBjResult({ win: true, text: `Push — bet returned. (Both: ${pt})` });
    } else { setBjResult({ win: false, text: `Dealer wins. Lost ${fmt(bjBet)}. (You: ${pt}, Dealer: ${dt})` }); }
    setBjPhase("done");
  };

  const renderCard = (card, hidden) => (
    <div key={`${card.rank}${card.suit}${Math.random()}`} style={{
      width: 38, height: 54, background: hidden ? "#1a1a2e" : "#fff", borderRadius: 5,
      border: "1px solid #333", display: "flex", alignItems: "center", justifyContent: "center",
      fontSize: hidden ? 20 : 12, color: ["♥","♦"].includes(card.suit) ? "#e74c3c" : "#111",
      fontWeight: 700, flexShrink: 0, boxShadow: "0 1px 4px rgba(0,0,0,0.3)",
    }}>
      {hidden ? "🂠" : `${card.rank}${card.suit}`}
    </div>
  );

  const GREEN = "#00FF41"; const DKGREEN = "#0D2B1A"; const BORDER_G = "#1a5c33";
  return (
    <div style={{ padding: "0 2px" }}>
      <GoldRule label="🎰 Casino" />

      {/* Slot Machine */}
      <div style={{ background: "#0D0D0D", borderRadius: 14, padding: 18, marginBottom: 14, border: "1px solid #2a2a2a" }}>
        <div style={{ color: "#FFD700", fontFamily: "monospace", fontWeight: 700, fontSize: 13, marginBottom: 12, letterSpacing: 2 }}>🎰 SLOT MACHINE</div>
        <div style={{ display: "flex", gap: 8, justifyContent: "center", marginBottom: 14 }}>
          {reels.map((r, i) => (
            <div key={i} style={{ width: 68, height: 68, background: "#111", border: "2px solid #333", borderRadius: 10, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 34, boxShadow: "inset 0 2px 8px rgba(0,0,0,0.5)" }}>
              {r}
            </div>
          ))}
        </div>
        <div style={{ display: "flex", gap: 6, justifyContent: "center", marginBottom: 12 }}>
          {[100, 500, 1000, 5000].map(b => (
            <button key={b} onClick={() => setSlotBet(b)} style={{ padding: "4px 10px", borderRadius: 20, fontSize: 11, fontWeight: 700, cursor: "pointer", background: slotBet === b ? "#FFD700" : "#222", color: slotBet === b ? "#000" : "#888", border: `1px solid ${slotBet === b ? "#FFD700" : "#444"}` }}>{fmt(b)}</button>
          ))}
        </div>
        {slotResult && (
          <div style={{ textAlign: "center", marginBottom: 10, padding: "8px", borderRadius: 8, background: slotResult.win ? "#00FF4115" : "#FF000015", color: slotResult.win ? GREEN : "#FF6666", fontFamily: "monospace", fontWeight: 700, fontSize: 13 }}>{slotResult.text}</div>
        )}
        <button onClick={spinSlots} disabled={spinning || (money || 0) < slotBet} style={{ width: "100%", padding: "12px", borderRadius: 8, fontSize: 14, fontWeight: 800, letterSpacing: 2, background: spinning ? "#222" : "#FFD700", color: spinning ? "#555" : "#000", border: "none", cursor: spinning ? "not-allowed" : "pointer" }}>
          {spinning ? "⠋ SPINNING..." : `SPIN — ${fmt(slotBet)}`}
        </button>
      </div>

      {/* Blackjack */}
      <div style={{ background: DKGREEN, borderRadius: 14, padding: 18, marginBottom: 14, border: `1px solid ${BORDER_G}` }}>
        <div style={{ color: GREEN, fontFamily: "monospace", fontWeight: 700, fontSize: 13, marginBottom: 12, letterSpacing: 2 }}>🃏 BLACKJACK</div>
        {bjPhase === "idle" && (
          <>
            <div style={{ color: "#4a8a5a", fontFamily: "monospace", fontSize: 11, marginBottom: 10 }}>// Beat the dealer. Get closer to 21 without busting.</div>
            <div style={{ display: "flex", gap: 6, justifyContent: "center", marginBottom: 12 }}>
              {[100, 500, 1000, 5000].map(b => (
                <button key={b} onClick={() => setBjBet(b)} style={{ padding: "4px 10px", borderRadius: 20, fontSize: 11, fontWeight: 700, cursor: "pointer", background: bjBet === b ? GREEN : "#0a1a10", color: bjBet === b ? "#000" : GREEN, border: `1px solid ${bjBet === b ? GREEN : BORDER_G}` }}>{fmt(b)}</button>
              ))}
            </div>
            <button onClick={startBJ} disabled={(money || 0) < bjBet} style={{ width: "100%", padding: "12px", borderRadius: 8, fontSize: 14, fontWeight: 800, letterSpacing: 2, background: GREEN, color: "#000", border: "none", cursor: "pointer", fontFamily: "monospace" }}>DEAL — {fmt(bjBet)}</button>
          </>
        )}
        {(bjPhase === "playing" || bjPhase === "done") && (
          <>
            <div style={{ marginBottom: 10 }}>
              <div style={{ color: "#4a8a5a", fontFamily: "monospace", fontSize: 11, marginBottom: 6 }}>DEALER: {bjPhase === "done" ? handTotal(dealerHand) : "?"}</div>
              <div style={{ display: "flex", gap: 4, flexWrap: "wrap" }}>
                {dealerHand.map((c, i) => (bjPhase === "playing" && i === 1) ? renderCard(c, true) : renderCard(c))}
              </div>
            </div>
            <div style={{ marginBottom: 12 }}>
              <div style={{ color: "#FFD700", fontFamily: "monospace", fontSize: 11, marginBottom: 6 }}>YOU: {handTotal(playerHand)}</div>
              <div style={{ display: "flex", gap: 4, flexWrap: "wrap" }}>{playerHand.map(c => renderCard(c))}</div>
            </div>
            {bjPhase === "playing" && !bjResult && (
              <div style={{ display: "flex", gap: 8 }}>
                <button onClick={bjHit} style={{ flex: 1, padding: "10px", borderRadius: 8, background: GREEN, color: "#000", border: "none", cursor: "pointer", fontWeight: 800, fontFamily: "monospace" }}>HIT</button>
                <button onClick={bjStand} style={{ flex: 1, padding: "10px", borderRadius: 8, background: "#FF6600", color: "#fff", border: "none", cursor: "pointer", fontWeight: 800, fontFamily: "monospace" }}>STAND</button>
              </div>
            )}
            {bjResult && (
              <div style={{ textAlign: "center" }}>
                <div style={{ padding: "10px", borderRadius: 8, marginBottom: 10, background: bjResult.win ? "#00FF4115" : "#FF000015", color: bjResult.win ? GREEN : "#FF6666", fontFamily: "monospace", fontWeight: 700, fontSize: 13 }}>{bjResult.text}</div>
                <button onClick={() => { setBjPhase("idle"); setPlayerHand([]); setDealerHand([]); setBjResult(null); }} style={{ padding: "10px 24px", borderRadius: 8, background: "#0a1a10", color: GREEN, border: `1px solid ${BORDER_G}`, cursor: "pointer", fontFamily: "monospace", fontWeight: 700 }}>NEW HAND</button>
              </div>
            )}
          </>
        )}
      </div>

      {/* Horse Racing */}
      <div style={{ background: "#1a0d00", borderRadius: 14, padding: 18, border: "1px solid #5c3300" }}>
        <div style={{ color: "#FF9900", fontFamily: "monospace", fontWeight: 700, fontSize: 13, marginBottom: 8, letterSpacing: 2 }}>🏇 HORSE RACING</div>
        <HorseRacing money={money} applyTransaction={applyTransaction} showAlert={showAlert} />
      </div>
    </div>
  );
}

function SocialMediaPanel({ age, showAlert }) {
  const socialAccounts = useGameStore((s) => s.socialAccounts) || {};
  const createSocialAccount = useGameStore((s) => s.createSocialAccount);
  const postContent = useGameStore((s) => s.postContent);
  const monetizeAccount = useGameStore((s) => s.monetizeAccount);
  const [activePlatform, setActivePlatform] = useState(null);

  const PLATFORMS_UI = [
    { id: "instagram", label: "Instagram", emoji: "📸", minAge: 13, desc: "Photos & reels. Great for looks-based fame." },
    { id: "tiktok", label: "TikTok", emoji: "🎵", minAge: 13, desc: "Short videos. Viral potential is huge." },
    { id: "twitter", label: "Twitter", emoji: "🐦", minAge: 13, desc: "Hot takes & discourse. Smarts matter here." },
    { id: "youtube", label: "YouTube", emoji: "▶️", minAge: 13, desc: "Long-form. Monetizable. Best long-term earner." },
    { id: "twitch", label: "Twitch", emoji: "🟣", minAge: 13, desc: "Livestreaming. Subscribers pay monthly." },
    { id: "facebook", label: "Facebook", emoji: "📘", minAge: 13, desc: "For boomers. Still has 3 billion users." },
    { id: "onlyfans", label: "OnlyFans", emoji: "🔥", minAge: 18, desc: "Adult content. Looks 80+ required. Highest CPM." },
  ];

  const fmtFollowers = (n) => n >= 1_000_000 ? (n/1_000_000).toFixed(1)+"M" : n >= 1000 ? (n/1000).toFixed(1)+"K" : String(n);

  const handleCreate = (pid) => {
    const res = createSocialAccount(pid);
    showAlert({ ok: res.ok, title: res.title, outcome: res.outcome || res.reason, emoji: res.emoji });
  };

  const handlePost = (pid) => {
    const res = postContent(pid);
    showAlert({ ok: res.ok, title: res.title, outcome: res.outcome || res.reason, emoji: res.emoji });
  };

  return (
    <div style={{ padding: "0 2px" }}>
      <GoldRule label="📱 Social Media" />
      <div style={{ color: TEXT_MUTED, fontSize: 12, marginBottom: 14, textAlign: "center" }}>Build your following. Go viral. Monetize or implode.</div>

      {PLATFORMS_UI.map((p) => {
        const acct = socialAccounts[p.id];
        const tooYoung = age < p.minAge;
        const isActive = activePlatform === p.id;
        return (
          <div key={p.id} style={{ background: CARD_WHITE, border: `1px solid ${isActive ? GOLD : CARD_BORDER}`, borderRadius: 14, padding: 14, marginBottom: 10, boxShadow: CARD_SHADOW }}>
            <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: acct ? 10 : 0 }}
              onClick={() => setActivePlatform(isActive ? null : p.id)} >
              <span style={{ fontSize: 24 }}>{p.emoji}</span>
              <div style={{ flex: 1 }}>
                <div style={{ fontWeight: 700, fontSize: 14, color: TEXT_DARK }}>{p.label}</div>
                <div style={{ fontSize: 11, color: TEXT_MUTED }}>{p.desc}</div>
              </div>
              {acct ? (
                <div style={{ textAlign: "right" }}>
                  <div style={{ fontSize: 15, fontWeight: 800, color: MAROON }}>{fmtFollowers(acct.followers)}</div>
                  <div style={{ fontSize: 10, color: TEXT_MUTED }}>followers</div>
                </div>
              ) : (
                <div style={{ fontSize: 11, color: tooYoung ? TEXT_MUTED : GOLD, fontWeight: 600 }}>
                  {tooYoung ? `Age ${p.minAge}+` : "Join →"}
                </div>
              )}
            </div>

            {acct && (
              <div style={{ display: "flex", gap: 8, marginTop: 4, flexWrap: "wrap" }}>
                <button onClick={() => handlePost(p.id)} style={{
                  flex: 1, padding: "8px", borderRadius: 8, fontSize: 12, fontWeight: 700, minWidth: 80,
                  background: acct.suspended ? "#f5f5f5" : MAROON, color: acct.suspended ? TEXT_MUTED : CREAM,
                  border: "none", cursor: acct.suspended ? "not-allowed" : "pointer",
                }}>
                  {acct.suspended ? "🚫 Suspended" : "📤 Post"}
                </button>
                {acct.verified && <span style={{ padding: "8px 10px", background: "#e8f4fd", borderRadius: 8, fontSize: 11, color: STAT_SMARTS, fontWeight: 600 }}>✓ Verified</span>}
                {!acct.monetized && ["youtube", "twitch", "onlyfans"].includes(p.id) && acct.followers >= 1000 && (
                  <button onClick={() => {
                    const res = monetizeAccount?.(p.id, 9.99);
                    if (res) showAlert({ ok: res.ok, title: p.label, outcome: res.outcome, emoji: "💰" });
                  }} style={{ padding: "8px 10px", borderRadius: 8, fontSize: 11, fontWeight: 700, background: SUCCESS_GREEN, color: "#fff", border: "none", cursor: "pointer" }}>
                    💰 Monetize
                  </button>
                )}
                {acct.monetized && <span style={{ padding: "8px 10px", background: `${SUCCESS_GREEN}20`, borderRadius: 8, fontSize: 11, color: SUCCESS_GREEN, fontWeight: 600 }}>💰 Earning</span>}
              </div>
            )}

            {!acct && !tooYoung && (
              <button onClick={() => handleCreate(p.id)} style={{
                width: "100%", marginTop: 8, padding: "8px", borderRadius: 8, fontSize: 12, fontWeight: 700,
                background: GOLD, color: "#fff", border: "none", cursor: "pointer",
              }}>+ Create Account</button>
            )}
          </div>
        );
      })}
    </div>
  );
}

function SpecialCareersPanel({ age, stats, money, showAlert }) {
  const specialCareerCurrent = useGameStore((s) => s.specialCareerCurrent);
  const specialCareerRank = useGameStore((s) => s.specialCareerRank) || 0;
  const specialCareerYears = useGameStore((s) => s.specialCareerYears) || 0;
  const specialCareerReputation = useGameStore((s) => s.specialCareerReputation) || 0;
  const specialCareerHeat = useGameStore((s) => s.specialCareerHeat) || 0;
  const specialCareerIsActive = useGameStore((s) => s.specialCareerIsActive);
  const joinSpecialCareer = useGameStore((s) => s.joinSpecialCareer);
  const specialCareerDoMission = useGameStore((s) => s.specialCareerDoMission);
  const specialCareerQuit = useGameStore((s) => s.specialCareerQuit);

  const CAREERS_UI = [
    { id: "astronaut", title: "Astronaut", emoji: "🚀", minAge: 22, smarts: 80, capital: 0, looksReq: 0, desc: "Train, launch, and explore space. Prestige career.", risk: "Low" },
    { id: "spy", title: "Secret Agent", emoji: "🕵️", minAge: 18, smarts: 50, capital: 1000000, looksReq: 0, desc: "Run a spy agency with a cover business. High income.", risk: "Moderate" },
    { id: "hitman", title: "Hitman", emoji: "🔫", minAge: 18, smarts: 0, capital: 0, looksReq: 0, desc: "Contract kills for the underworld. Extreme risk.", risk: "Extreme" },
    { id: "influencer", title: "Influencer", emoji: "📱", minAge: 13, smarts: 0, capital: 0, looksReq: 60, desc: "Build a following. Brand deals. Fame machine.", risk: "None" },
    { id: "streamer", title: "Streamer", emoji: "🎮", minAge: 13, smarts: 0, capital: 0, looksReq: 0, desc: "Live on Twitch or YouTube Gaming. Subscriber income.", risk: "None" },
    { id: "onlyfans_creator", title: "OnlyFans Creator", emoji: "🔥", minAge: 18, smarts: 0, capital: 0, looksReq: 80, desc: "Exclusive content. Highest CPM in the game.", risk: "None" },
    { id: "mob_boss", title: "Mob Boss", emoji: "🤵", minAge: 25, smarts: 60, capital: 500000, looksReq: 0, desc: "Build a criminal syndicate. Extortion. Power.", risk: "Extreme" },
    { id: "drug_kingpin", title: "Drug Kingpin", emoji: "💊", minAge: 18, smarts: 0, capital: 100000, looksReq: 0, desc: "Build a cartel. Massive income. Massive heat.", risk: "Extreme" },
    { id: "cult_leader", title: "Cult Leader", emoji: "🧿", minAge: 25, smarts: 70, capital: 0, looksReq: 0, desc: "Start a commune. Recruit followers. Collect tithes.", risk: "Moderate" },
    { id: "casino_owner", title: "Casino Owner", emoji: "🎰", minAge: 30, smarts: 60, capital: 5000000, looksReq: 0, desc: "Own the house. The house always wins.", risk: "Low" },
    { id: "street_hustler", title: "Street Hustler", emoji: "💵", minAge: 13, smarts: 0, capital: 0, looksReq: 0, desc: "Scams, hustle, and grift. Low risk, low income.", risk: "Low" },
    { id: "podcast_host", title: "Podcast Host", emoji: "🎙️", minAge: 18, smarts: 50, capital: 0, looksReq: 0, desc: "Talk into a mic. Build an audience. Land sponsors.", risk: "None" },
  ];

  const canJoin = (c) => {
    if (age < c.minAge) return `Age ${c.minAge}+ required`;
    if (stats.smarts < c.smarts) return `Need ${c.smarts} smarts`;
    if (stats.looks < c.looksReq) return `Need ${c.looksReq} looks`;
    if ((money || 0) < c.capital) return `Need ${fmt(c.capital)} capital`;
    return null;
  };

  const riskColor = (r) => ({ None: SUCCESS_GREEN, Low: STAT_SMARTS, Moderate: WARN_AMBER, Extreme: STAT_HEALTH }[r] || TEXT_MUTED);

  if (specialCareerIsActive && specialCareerCurrent) {
    const cur = CAREERS_UI.find(c => c.id === specialCareerCurrent.id) || { emoji: "⭐", title: specialCareerCurrent.title || "Special Career" };
    const ranks = specialCareerCurrent.ranks || ["Rank 1"];
    const rankLabel = ranks[Math.min(specialCareerRank, ranks.length - 1)];
    const salary = specialCareerCurrent.rankSalaries?.[Math.min(specialCareerRank, ranks.length - 1)] || 0;
    return (
      <div style={{ padding: "0 2px" }}>
        <GoldRule label={`${cur.emoji} ${cur.title}`} />
        <div style={{ background: CARD_WHITE, border: `1px solid ${CARD_BORDER}`, borderRadius: 16, padding: 20, marginBottom: 12, boxShadow: CARD_SHADOW }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 16 }}>
            <div>
              <div style={{ fontSize: 28 }}>{cur.emoji}</div>
              <div style={{ fontWeight: 800, fontSize: 16, color: TEXT_DARK, marginTop: 4 }}>{rankLabel}</div>
              <div style={{ fontSize: 12, color: TEXT_MUTED }}>Year {specialCareerYears} · {fmt(salary)}/yr</div>
            </div>
            <div style={{ textAlign: "right" }}>
              <div style={{ fontSize: 12, color: TEXT_MUTED, marginBottom: 4 }}>Reputation</div>
              <div style={{ fontWeight: 700, color: GOLD, fontSize: 16 }}>{specialCareerReputation}/100</div>
              {specialCareerHeat > 0 && <div style={{ fontSize: 11, color: STAT_HEALTH, marginTop: 4 }}>🔥 Heat: {specialCareerHeat}</div>}
            </div>
          </div>
          <div style={{ display: "flex", gap: 8 }}>
            <button onClick={() => {
              const res = specialCareerDoMission();
              showAlert({ ok: res.ok, title: res.title || cur.title, outcome: res.outcome || res.reason, emoji: cur.emoji });
            }} style={{ flex: 2, padding: "12px", borderRadius: 10, background: MAROON, color: CREAM, border: "none", cursor: "pointer", fontWeight: 700, fontSize: 13 }}>
              ⚡ Do Mission
            </button>
            <button onClick={() => {
              const res = specialCareerQuit();
              showAlert({ ok: res.ok, title: "Quit", outcome: res.outcome || res.reason, emoji: "👋" });
            }} style={{ flex: 1, padding: "12px", borderRadius: 10, background: CARD_WHITE, color: TEXT_MUTED, border: `1px solid ${CARD_BORDER}`, cursor: "pointer", fontSize: 12 }}>
              Quit
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div style={{ padding: "0 2px" }}>
      <GoldRule label="⭐ Special Careers" />
      <div style={{ color: TEXT_MUTED, fontSize: 12, marginBottom: 14, textAlign: "center" }}>Careers outside the normal system. High risk, high reward.</div>
      {CAREERS_UI.map((c) => {
        const block = canJoin(c);
        return (
          <div key={c.id} style={{ background: CARD_WHITE, border: `1px solid ${CARD_BORDER}`, borderRadius: 14, padding: 14, marginBottom: 10, boxShadow: CARD_SHADOW }}>
            <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 8 }}>
              <span style={{ fontSize: 24 }}>{c.emoji}</span>
              <div style={{ flex: 1 }}>
                <div style={{ fontWeight: 700, color: TEXT_DARK, fontSize: 13 }}>{c.title}</div>
                <div style={{ fontSize: 11, color: TEXT_MUTED }}>{c.desc}</div>
              </div>
              <span style={{ fontSize: 10, fontWeight: 700, color: riskColor(c.risk), background: `${riskColor(c.risk)}18`, padding: "2px 8px", borderRadius: 20 }}>{c.risk} risk</span>
            </div>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 6 }}>
              <div style={{ fontSize: 11, color: TEXT_MUTED }}>
                {c.minAge > 0 && <span style={{ marginRight: 8 }}>Age {c.minAge}+</span>}
                {c.smarts > 0 && <span style={{ marginRight: 8 }}>🧠{c.smarts}+</span>}
                {c.looksReq > 0 && <span style={{ marginRight: 8 }}>✨{c.looksReq}+</span>}
                {c.capital > 0 && <span>{fmt(c.capital)}</span>}
              </div>
              <button onClick={() => {
                const res = joinSpecialCareer(c.id);
                showAlert({ ok: res.ok, title: c.title, outcome: res.outcome || res.reason, emoji: c.emoji });
              }} disabled={!!block} style={{
                padding: "8px 16px", borderRadius: 8, fontSize: 12, fontWeight: 700, border: "none", cursor: block ? "not-allowed" : "pointer",
                background: block ? "#f5f5f5" : GOLD, color: block ? TEXT_MUTED : "#fff",
              }}>
                {block || "Join →"}
              </button>
            </div>
          </div>
        );
      })}
    </div>
  );
}

const PRO_HOBBIES_UI = [
  { id: "pro_chess", label: "Chess", emoji: "♟️", minAge: 6, desc: "Train to become a grandmaster. Smarts-based.", lessonCost: 30 },
  { id: "pro_art", label: "Art", emoji: "🎨", minAge: 8, desc: "Sell paintings and build a gallery reputation.", lessonCost: 45 },
  { id: "pro_writing", label: "Writing", emoji: "✍️", minAge: 12, desc: "Write novels. Get published. Become a bestseller.", lessonCost: 0 },
  { id: "pro_music", label: "Music", emoji: "🎵", minAge: 6, desc: "Master an instrument. Get signed. Go on tour.", lessonCost: 60 },
  { id: "pro_film", label: "Filmmaking", emoji: "🎬", minAge: 16, desc: "Indie films to Hollywood. Win awards.", lessonCost: 80 },
  { id: "pro_podcast", label: "Podcasting", emoji: "🎙️", minAge: 18, desc: "Build an audience. Land sponsors. Go viral.", lessonCost: 0 },
  { id: "pro_photo", label: "Photography", emoji: "📸", minAge: 14, desc: "Sell prints and land magazine covers.", lessonCost: 50 },
  { id: "pro_collecting", label: "Collecting", emoji: "🏛️", minAge: 18, desc: "Rare items. Auctions. Museum-quality pieces.", lessonCost: 0 },
];

function HobbiesProPanel({ age, money, showAlert }) {
  const proHobbyProgress = useGameStore((s) => s.proHobbyProgress) || {};
  const proHobbyFame = useGameStore((s) => s.proHobbyFame) || 0;
  const proHobbyAnnualIncome = useGameStore((s) => s.proHobbyAnnualIncome) || 0;
  const startProHobby = useGameStore((s) => s.startProHobby);
  const practiceProHobby = useGameStore((s) => s.practiceProHobby);
  const enterProHobbyEvent = useGameStore((s) => s.enterProHobbyEvent);

  const activeHobbies = PRO_HOBBIES_UI.filter(h => proHobbyProgress[h.id]);
  const availableHobbies = PRO_HOBBIES_UI.filter(h => !proHobbyProgress[h.id] && age >= h.minAge);

  const handle = (fn, ...args) => {
    if (!fn) return;
    const res = fn(...args);
    if (res) showAlert({ ok: res.ok, title: res.title, outcome: res.outcome || res.reason, emoji: res.emoji });
  };

  return (
    <div style={{ padding: "0 2px" }}>
      <GoldRule label="🎨 Pro Hobbies" />
      {proHobbyAnnualIncome > 0 && (
        <div style={{ background: `${SUCCESS_GREEN}15`, border: `1px solid ${SUCCESS_GREEN}`, borderRadius: 10, padding: "8px 14px", marginBottom: 12, display: "flex", justifyContent: "space-between" }}>
          <span style={{ fontSize: 12, color: SUCCESS_GREEN, fontWeight: 600 }}>💰 Annual Hobby Income</span>
          <span style={{ fontSize: 12, color: SUCCESS_GREEN, fontWeight: 700 }}>{fmt(proHobbyAnnualIncome)}/yr</span>
        </div>
      )}
      {activeHobbies.length > 0 && (
        <div style={{ marginBottom: 16 }}>
          {activeHobbies.map(h => {
            const p = proHobbyProgress[h.id];
            return (
              <div key={h.id} style={{ background: CARD_WHITE, border: `1px solid ${CARD_BORDER}`, borderRadius: 14, padding: 14, marginBottom: 10, boxShadow: CARD_SHADOW }}>
                <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 10 }}>
                  <span style={{ fontSize: 24 }}>{h.emoji}</span>
                  <div style={{ flex: 1 }}>
                    <div style={{ fontWeight: 700, color: TEXT_DARK, fontSize: 13 }}>{h.label}</div>
                    <div style={{ fontSize: 11, color: TEXT_MUTED }}>Skill: {p.skill}% · Wins: {p.wins}</div>
                  </div>
                  <div style={{ textAlign: "right" }}>
                    <div style={{ width: 60, height: 5, background: CARD_BORDER, borderRadius: 3, overflow: "hidden" }}>
                      <div style={{ width: `${p.skill}%`, height: "100%", background: GOLD, borderRadius: 3 }} />
                    </div>
                  </div>
                </div>
                <div style={{ display: "flex", gap: 6 }}>
                  <button onClick={() => handle(practiceProHobby, h.id)} style={{ flex: 1, padding: "8px", borderRadius: 8, background: MAROON, color: CREAM, border: "none", cursor: "pointer", fontWeight: 600, fontSize: 12 }}>
                    Practice {h.lessonCost > 0 ? `(-$${h.lessonCost})` : "(Free)"}
                  </button>
                  {enterProHobbyEvent && <button onClick={() => handle(enterProHobbyEvent, h.id)} style={{ flex: 1, padding: "8px", borderRadius: 8, background: STAT_SMARTS, color: CREAM, border: "none", cursor: "pointer", fontWeight: 600, fontSize: 12 }}>
                    Enter Event
                  </button>}
                </div>
              </div>
            );
          })}
        </div>
      )}
      {availableHobbies.length > 0 && (
        <>
          <div style={{ color: TEXT_MUTED, fontSize: 12, marginBottom: 10, fontWeight: 600, textTransform: "uppercase", letterSpacing: 1 }}>Start New Hobby</div>
          {availableHobbies.map(h => (
            <div key={h.id} style={{ background: CARD_WHITE, border: `1px solid ${CARD_BORDER}`, borderRadius: 14, padding: 12, marginBottom: 8, boxShadow: CARD_SHADOW, display: "flex", alignItems: "center", gap: 10 }}>
              <span style={{ fontSize: 22 }}>{h.emoji}</span>
              <div style={{ flex: 1 }}>
                <div style={{ fontWeight: 600, color: TEXT_DARK, fontSize: 13 }}>{h.label}</div>
                <div style={{ fontSize: 11, color: TEXT_MUTED }}>{h.desc}</div>
              </div>
              <button onClick={() => handle(startProHobby, h.id)} style={{ padding: "8px 14px", borderRadius: 8, background: GOLD, color: "#fff", border: "none", cursor: "pointer", fontWeight: 600, fontSize: 12 }}>Start</button>
            </div>
          ))}
        </>
      )}
      {activeHobbies.length === 0 && availableHobbies.length === 0 && (
        <div style={{ textAlign: "center", padding: 32, color: TEXT_MUTED, fontSize: 13 }}>No hobbies available at your age yet.</div>
      )}
    </div>
  );
}

function LawsuitsPanel({ age, money, showAlert }) {
  const lawsuits = useGameStore((s) => s.lawsuits) || [];
  const fileLawsuit = useGameStore((s) => s.fileLawsuit);
  const [showFileSuit, setShowFileSuit] = useState(false);
  const [selectedType, setSelectedType] = useState(null);
  const [lawyerTier, setLawyerTier] = useState(2);

  const LAWSUIT_TYPES_UI = [
    { id: "personal_injury", name: "Personal Injury", emoji: "🤕", desc: "Someone caused you physical harm.", baseStrength: 0.6 },
    { id: "wrongful_termination", name: "Wrongful Termination", emoji: "📋", desc: "Your employer fired you illegally.", baseStrength: 0.55 },
    { id: "breach_of_contract", name: "Breach of Contract", emoji: "📝", desc: "Someone broke an agreement with you.", baseStrength: 0.65 },
    { id: "defamation", name: "Defamation", emoji: "📰", desc: "Someone spread lies about you publicly.", baseStrength: 0.45 },
    { id: "discrimination", name: "Discrimination", emoji: "⚖️", desc: "You were treated unfairly due to who you are.", baseStrength: 0.5 },
    { id: "medical_malpractice", name: "Medical Malpractice", emoji: "🏥", desc: "A doctor's negligence harmed you.", baseStrength: 0.5 },
  ];

  const LAWYER_TIERS_UI = [
    { tier: 1, label: "Public Defender", cost: "Free", desc: "Whatever you get" },
    { tier: 2, label: "Standard Lawyer", cost: "$5K–$15K", desc: "Decent odds" },
    { tier: 3, label: "Senior Counsel", cost: "$20K–$50K", desc: "Strong case" },
    { tier: 4, label: "Elite Firm", cost: "$75K+", desc: "Best in the business" },
  ];

  const handleFile = () => {
    if (!selectedType || !fileLawsuit) return;
    const res = fileLawsuit({ typeId: selectedType, targetName: "Defendant", lawyerTier, damageTier: "moderate" });
    showAlert({ ok: res.ok, title: res.title || "Lawsuit", outcome: res.outcome || res.reason, emoji: "⚖️" });
    setShowFileSuit(false);
    setSelectedType(null);
  };

  const wonSuits = lawsuits.filter(l => l.status === "won").length;
  const lostSuits = lawsuits.filter(l => l.status === "lost").length;

  return (
    <div style={{ padding: "0 2px" }}>
      <GoldRule label="⚖️ Lawsuits" />
      {lawsuits.length > 0 && (
        <div style={{ background: CARD_WHITE, border: `1px solid ${CARD_BORDER}`, borderRadius: 12, padding: 14, marginBottom: 12, display: "flex", gap: 16, boxShadow: CARD_SHADOW }}>
          <div style={{ textAlign: "center", flex: 1 }}>
            <div style={{ fontSize: 18, fontWeight: 800, color: SUCCESS_GREEN }}>{wonSuits}</div>
            <div style={{ fontSize: 11, color: TEXT_MUTED }}>Won</div>
          </div>
          <div style={{ textAlign: "center", flex: 1 }}>
            <div style={{ fontSize: 18, fontWeight: 800, color: STAT_HEALTH }}>{lostSuits}</div>
            <div style={{ fontSize: 11, color: TEXT_MUTED }}>Lost</div>
          </div>
          <div style={{ textAlign: "center", flex: 1 }}>
            <div style={{ fontSize: 18, fontWeight: 800, color: TEXT_DARK }}>{lawsuits.length}</div>
            <div style={{ fontSize: 11, color: TEXT_MUTED }}>Total</div>
          </div>
        </div>
      )}
      {age >= 18 && !showFileSuit && (
        <button onClick={() => setShowFileSuit(true)} style={{ width: "100%", padding: "12px", borderRadius: 10, background: MAROON, color: CREAM, border: "none", cursor: "pointer", fontWeight: 700, fontSize: 14, marginBottom: 12 }}>
          ⚖️ File a Lawsuit
        </button>
      )}
      {showFileSuit && (
        <div style={{ background: CARD_WHITE, border: `1px solid ${CARD_BORDER}`, borderRadius: 14, padding: 16, marginBottom: 12, boxShadow: CARD_SHADOW }}>
          <div style={{ fontWeight: 700, fontSize: 14, color: TEXT_DARK, marginBottom: 10 }}>Choose Lawsuit Type</div>
          {LAWSUIT_TYPES_UI.map(t => (
            <button key={t.id} onClick={() => setSelectedType(t.id === selectedType ? null : t.id)} style={{
              width: "100%", textAlign: "left", padding: "10px 12px", borderRadius: 8, marginBottom: 6, cursor: "pointer",
              background: selectedType === t.id ? `${MAROON}15` : "#fafafa", border: `1px solid ${selectedType === t.id ? MAROON : CARD_BORDER}`,
            }}>
              <span style={{ fontSize: 13, fontWeight: 600, color: TEXT_DARK }}>{t.emoji} {t.name}</span>
              <div style={{ fontSize: 11, color: TEXT_MUTED }}>{t.desc}</div>
            </button>
          ))}
          <div style={{ fontWeight: 700, fontSize: 13, color: TEXT_DARK, marginTop: 12, marginBottom: 8 }}>Choose Lawyer</div>
          <div style={{ display: "flex", gap: 6, flexWrap: "wrap", marginBottom: 12 }}>
            {LAWYER_TIERS_UI.map(l => (
              <button key={l.tier} onClick={() => setLawyerTier(l.tier)} style={{
                padding: "6px 10px", borderRadius: 8, fontSize: 11, fontWeight: 600, cursor: "pointer",
                background: lawyerTier === l.tier ? STAT_SMARTS : "#fafafa", color: lawyerTier === l.tier ? "#fff" : TEXT_DARK,
                border: `1px solid ${lawyerTier === l.tier ? STAT_SMARTS : CARD_BORDER}`,
              }}>{l.label}</button>
            ))}
          </div>
          <div style={{ display: "flex", gap: 8 }}>
            <button onClick={handleFile} disabled={!selectedType} style={{ flex: 2, padding: "10px", borderRadius: 8, background: selectedType ? MAROON : "#ddd", color: selectedType ? CREAM : TEXT_MUTED, border: "none", cursor: selectedType ? "pointer" : "not-allowed", fontWeight: 700 }}>File Lawsuit</button>
            <button onClick={() => setShowFileSuit(false)} style={{ flex: 1, padding: "10px", borderRadius: 8, background: "#fafafa", color: TEXT_MUTED, border: `1px solid ${CARD_BORDER}`, cursor: "pointer" }}>Cancel</button>
          </div>
        </div>
      )}
      {lawsuits.length > 0 && (
        <div>
          <div style={{ color: TEXT_MUTED, fontSize: 12, fontWeight: 600, marginBottom: 8, textTransform: "uppercase", letterSpacing: 1 }}>Case History</div>
          {[...lawsuits].reverse().slice(0, 8).map(l => (
            <div key={l.id} style={{ background: CARD_WHITE, border: `1px solid ${CARD_BORDER}`, borderRadius: 10, padding: 10, marginBottom: 6, display: "flex", alignItems: "center", gap: 10 }}>
              <span style={{ fontSize: 20 }}>{l.status === "won" ? "✅" : "❌"}</span>
              <div style={{ flex: 1 }}>
                <div style={{ fontSize: 12, fontWeight: 600, color: TEXT_DARK }}>{l.typeName || l.typeId}</div>
                <div style={{ fontSize: 11, color: TEXT_MUTED }}>Age {l.filedAge} · {l.lawyerLabel || "Lawyer"}</div>
              </div>
              {l.outcomeAmount !== 0 && (
                <span style={{ fontSize: 12, fontWeight: 700, color: l.status === "won" ? SUCCESS_GREEN : STAT_HEALTH }}>
                  {l.status === "won" ? "+" : "-"}{fmt(Math.abs(l.outcomeAmount || 0))}
                </span>
              )}
            </div>
          ))}
        </div>
      )}
      {age < 18 && <div style={{ textAlign: "center", padding: 32, color: TEXT_MUTED, fontSize: 13 }}>Must be 18 to file lawsuits.</div>}
    </div>
  );
}

function ActivitiesPanel({ showAlert }) {
  const [sub, setSub] = useState("activities_main");
  const age = useGameStore((s) => s.age);
  const stats = useGameStore((s) => s.stats);
  const money = useGameStore((s) => s.money);
  const applyTransaction = useGameStore((s) => s.applyTransaction);
  const hobbies = useGameStore((s) => s.hobbies) || [];
  const drivingLicense = useGameStore((s) => s.drivingLicense);
  const doMindBodyActivity = useGameStore((s) => s.doMindBodyActivity);
  const doNightlife = useGameStore((s) => s.doNightlife);
  const takeVacation = useGameStore((s) => s.takeVacation);
  const getPlasticSurgery = useGameStore((s) => s.getPlasticSurgery);
  const pickHobby = useGameStore((s) => s.pickHobby);
  const takeSubstance = useGameStore((s) => s.takeSubstance);
  const buyLotteryTicket = useGameStore((s) => s.buyLotteryTicket);
  const getDriversLicense = useGameStore((s) => s.getDriversLicense);
  const doActivity = useGameStore((s) => s.doActivity);

  const karma = useGameStore((s) => s.karma);
  const notoriety = useGameStore((s) => s.notoriety);
  const wantedLevel = useGameStore((s) => s.wantedLevel);
  const criminalRecord = useGameStore((s) => s.criminalRecord) || [];
  const isInPrison = useGameStore((s) => s.isInPrison);
  const prisonSentence = useGameStore((s) => s.prisonSentence);
  const yearsServed = useGameStore((s) => s.yearsServed);
  const prisonGang = useGameStore((s) => s.prisonGang);
  const commitCrime = useGameStore((s) => s.commitCrime);
  const escapePrison = useGameStore((s) => s.escapePrison);
  const joinGang = useGameStore((s) => s.joinGang);
  const leaveGang = useGameStore((s) => s.leaveGang);
  const startRiot = useGameStore((s) => s.startRiot);

  const eduDeepCurrentSchool = useGameStore((s) => s.eduDeepCurrentSchool);
  const eduDeepGrades = useGameStore((s) => s.eduDeepGrades) ?? 70;
  const eduDeepDegreeHighest = useGameStore((s) => s.eduDeepDegreeHighest) ?? "none";
  const eduDeepDroppedOut = useGameStore((s) => s.eduDeepDroppedOut);
  const eduDeepHasGed = useGameStore((s) => s.eduDeepHasGed);
  const completedEducation = useGameStore((s) => s.completedEducation) || [];
  const eduStudyHarder = useGameStore((s) => s.eduStudyHarder);
  const eduDropOut = useGameStore((s) => s.eduDropOut);
  const eduApplyUniversity = useGameStore((s) => s.eduApplyUniversity);
  const eduApplyGraduateSchool = useGameStore((s) => s.eduApplyGraduateSchool);
  const eduApplyCommunityCollege = useGameStore((s) => s.eduApplyCommunityCollege);
  const eduGetGed = useGameStore((s) => s.eduGetGed);

  const fame = useGameStore((s) => s.fame) || 0;
  const fameTier = useGameStore((s) => s.fameTier);
  const activeScandals = useGameStore((s) => s.activeScandals) || [];
  const doCommercial = useGameStore((s) => s.doCommercial);
  const doCharity = useGameStore((s) => s.doCharity);
  const doTalkShow = useGameStore((s) => s.doTalkShow);
  const postOnSocialMedia = useGameStore((s) => s.postOnSocialMedia);
  const handleScandal = useGameStore((s) => s.handleScandal);
  const retireFromPublicLife = useGameStore((s) => s.retireFromPublicLife);

  const politicalOffice = useGameStore((s) => s.politicalOffice);
  const party = useGameStore((s) => s.party);
  const approvalRating = useGameStore((s) => s.approvalRating);
  const isImpeached = useGameStore((s) => s.isImpeached);
  const runForOffice = useGameStore((s) => s.runForOffice);
  const holdRally = useGameStore((s) => s.holdRally);
  const giveSpeech = useGameStore((s) => s.giveSpeech);
  const reviewLaw = useGameStore((s) => s.reviewLaw);
  const resignOffice = useGameStore((s) => s.resignOffice);

  const mafiaFamily = useGameStore((s) => s.mafiaFamily);
  const mafiaRank = useGameStore((s) => s.mafiaRank);
  const mafiaStanding = useGameStore((s) => s.mafiaStanding) ?? 0;
  const mafiaJoinFamily = useGameStore((s) => s.mafiaJoinFamily);
  const mafiaLeaveFamily = useGameStore((s) => s.mafiaLeaveFamily);
  const mafiaDoExtortion = useGameStore((s) => s.mafiaDoExtortion);
  const mafiaDoHit = useGameStore((s) => s.mafiaDoHit);
  const mafiaCheckPromotion = useGameStore((s) => s.mafiaCheckPromotion);

  const royalTitle = useGameStore((s) => s.royalTitle);
  const respect = useGameStore((s) => s.respect);
  const isMonarch = useGameStore((s) => s.isMonarch);
  const isExiled = useGameStore((s) => s.isExiled);
  const hasAbdicated = useGameStore((s) => s.hasAbdicated);
  const publicService = useGameStore((s) => s.publicService);
  const executeSubject = useGameStore((s) => s.executeSubject);
  const abdicate = useGameStore((s) => s.abdicate);
  const gender = useGameStore((s) => s.gender);

  const sportsCareer = useGameStore((s) => s.sportsCareer);
  const joinSchoolTeam = useGameStore((s) => s.joinSchoolTeam);
  const requestTryout = useGameStore((s) => s.requestTryout);
  const trainSkill = useGameStore((s) => s.trainSkill);
  const retireFromSports = useGameStore((s) => s.retireFromSports);

  const renderSubNav = () => (
    <div style={{ display: "flex", flexWrap: "wrap", gap: 6, marginBottom: 16 }}>
      {ACTIVITY_SUBS.map((s) => (
        <button key={s.id} onClick={() => setSub(s.id)} style={{ background: sub === s.id ? MAROON : CARD_WHITE, border: `1px solid ${sub === s.id ? MAROON : CARD_BORDER}`, borderRadius: 8, padding: "8px 14px", color: sub === s.id ? CREAM : TEXT_BODY, fontSize: 12, fontWeight: 600, cursor: "pointer" }}>{s.label}</button>
      ))}
    </div>
  );

  const renderActivitiesMain = () => (
    <div>
      <SectionCard title="Mind & Body">
        <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
          {(MIND_BODY_ACTIVITIES || []).filter((a) => age >= (a.minAge || 0)).map((a) => (
            <ActionBtn key={a.id} label={`${a.emoji} ${a.label}`} onClick={() => showAlert(doMindBodyActivity?.(a.id))} small />
          ))}
          <ActionBtn label="🏋️ Gym" onClick={() => showAlert(doActivity?.("gym"))} small />
          <ActionBtn label="📚 Library" onClick={() => showAlert(doActivity?.("library"))} small />
          <ActionBtn label="🩺 Doctor" onClick={() => showAlert(doActivity?.("doctor"))} small />
          <ActionBtn label="💆 Spa" onClick={() => showAlert(doActivity?.("spa"))} small />
          <ActionBtn label="🧘 Meditate" onClick={() => showAlert(doActivity?.("meditate"))} small />
        </div>
      </SectionCard>
      {age >= 14 && (
        <SectionCard title="Nightlife">
          <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
            {(NIGHTLIFE || []).filter((a) => age >= (a.minAge || 0)).map((a) => (
              <ActionBtn key={a.id} label={`${a.emoji} ${a.label}`} onClick={() => showAlert(doNightlife?.(a.id))} small />
            ))}
            <ActionBtn label="🎉 Party" onClick={() => showAlert(doActivity?.("party"))} small />
          </div>
        </SectionCard>
      )}
      {age >= 18 && (
        <SectionCard title="Vacations">
          <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
            {(VACATIONS || []).slice(0, 8).map((v) => (
              <ActionBtn key={v.city} label={`${v.emoji} ${v.city}`} onClick={() => showAlert(takeVacation?.(v.city, 7))} small />
            ))}
          </div>
        </SectionCard>
      )}
      {age >= 18 && (
        <SectionCard title="Plastic Surgery">
          <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
            {(PLASTIC_SURGERY || []).map((p) => (
              <ActionBtn key={p.id} label={`💉 ${p.label}`} onClick={() => showAlert(getPlasticSurgery?.(p.id))} small />
            ))}
          </div>
        </SectionCard>
      )}
      <SectionCard title="Hobbies">
        <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
          {(HOBBIES || []).map((h) => {
            const active = hobbies.some((ho) => ho.id === h.id);
            return <ActionBtn key={h.id} label={`${h.emoji} ${h.label}${active ? " ✓" : ""}`} onClick={() => showAlert(pickHobby?.(h.id))} disabled={active} small />;
          })}
        </div>
      </SectionCard>
      <SectionCard title="Substances">
        <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
          {SUBSTANCES_LIST.filter((s) => age >= s.minAge).map((s) => (
            <ActionBtn key={s.type} label={`${s.label} §${s.cost}`} onClick={() => showAlert(takeSubstance?.(s.type))} color={WARN_AMBER} small />
          ))}
        </div>
      </SectionCard>
      <SectionCard title="Other">
        <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
          {age >= 18 && [1, 5, 10].map((n) => (
            <ActionBtn key={n} label={`🎟️ ${n} Lottery`} onClick={() => showAlert(buyLotteryTicket?.(n))} small />
          ))}
          {!drivingLicense && age >= 16 && <ActionBtn label="🚗 Driving Test" onClick={() => showAlert(getDriversLicense?.())} small />}
          {drivingLicense && <span style={{ color: SUCCESS_GREEN, fontSize: 13, padding: 8 }}>🚗 Licensed ✓</span>}
        </div>
      </SectionCard>
    </div>
  );

  const renderCrime = () => {
    if (age < 8) return <SectionCard><div style={{ color: TEXT_MUTED, textAlign: "center", padding: 20 }}>Too young for crime! 🧒</div></SectionCard>;
    if (isInPrison) {
      return (
        <div>
          <SectionCard title="🔒 PRISON">
            <div style={{ display: "flex", gap: 16, marginBottom: 12 }}>
              <div style={{ textAlign: "center" }}><div style={{ color: TEXT_DARK, fontSize: 20, fontWeight: 800 }}>{prisonSentence}y</div><div style={{ color: TEXT_MUTED, fontSize: 11 }}>Sentence</div></div>
              <div style={{ textAlign: "center" }}><div style={{ color: TEXT_DARK, fontSize: 20, fontWeight: 800 }}>{yearsServed}y</div><div style={{ color: TEXT_MUTED, fontSize: 11 }}>Served</div></div>
              <div style={{ textAlign: "center" }}><div style={{ color: TEXT_DARK, fontSize: 20, fontWeight: 800 }}>{Math.max(0, prisonSentence - yearsServed)}y</div><div style={{ color: TEXT_MUTED, fontSize: 11 }}>Left</div></div>
            </div>
            <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
              {(ESCAPE_METHODS || []).map((m) => (
                <ActionBtn key={m.id} label={m.name} onClick={() => showAlert(escapePrison?.(m.id))} color={STAT_HEALTH} small />
              ))}
              <ActionBtn label="Start Riot" onClick={() => showAlert(startRiot?.())} color={WARN_AMBER} small />
            </div>
          </SectionCard>
          <SectionCard title="Gangs">
            {prisonGang ? (
              <div>
                <div style={{ color: TEXT_DARK, marginBottom: 8 }}>Member of: {prisonGang.name}</div>
                <ActionBtn label="Leave Gang" onClick={() => showAlert(leaveGang?.())} color={TEXT_MUTED} small />
              </div>
            ) : (
              <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
                {(GANGS || []).map((g) => (
                  <ActionBtn key={g.id} label={g.name} onClick={() => showAlert(joinGang?.(g.id))} small />
                ))}
              </div>
            )}
          </SectionCard>
        </div>
      );
    }
    const availableCrimes = (CRIMES || []).filter((c) => age >= c.minAge);
    return (
      <div>
        <SectionCard title="🚨 Criminal Profile">
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10, marginBottom: 12 }}>
            {[
              { label: "Karma", value: karma, color: karma > 0 ? SUCCESS_GREEN : STAT_HEALTH, desc: karma > 0 ? "Good standing" : "Bad actor" },
              { label: "Notoriety", value: notoriety, color: notoriety > 50 ? STAT_HEALTH : WARN_AMBER, desc: "Street reputation" },
              { label: "Wanted Level", value: `${wantedLevel}/5`, color: wantedLevel > 3 ? STAT_HEALTH : wantedLevel > 1 ? WARN_AMBER : SUCCESS_GREEN, desc: wantedLevel > 3 ? "Major threat" : wantedLevel > 0 ? "Under watch" : "Clean" },
              { label: "Criminal Record", value: criminalRecord.length, color: criminalRecord.length > 3 ? STAT_HEALTH : TEXT_DARK, desc: `${criminalRecord.length} offence${criminalRecord.length !== 1 ? "s" : ""}` },
            ].map(item => (
              <div key={item.label} style={{ background: CREAM, border: `1px solid ${CARD_BORDER}`, borderRadius: 10, padding: "10px 12px" }}>
                <div style={{ fontSize: 10, color: TEXT_MUTED, textTransform: "uppercase", letterSpacing: 1, marginBottom: 4 }}>{item.label}</div>
                <div style={{ fontSize: 18, fontWeight: 800, color: item.color }}>{item.value}</div>
                <div style={{ fontSize: 10, color: TEXT_MUTED }}>{item.desc}</div>
              </div>
            ))}
          </div>
        </SectionCard>
        <SectionCard title="Crimes">
          {availableCrimes.map((crime) => (
            <div key={crime.id} style={{ padding: "10px 0", borderBottom: `1px solid ${CARD_BORDER}`, cursor: "pointer", display: "flex", justifyContent: "space-between", alignItems: "center" }}
              onClick={() => showAlert(commitCrime?.(crime.id))}>
              <div>
                <div style={{ color: TEXT_DARK, fontSize: 14, fontWeight: 600 }}>{crime.name}</div>
                <div style={{ color: TEXT_MUTED, fontSize: 11, marginTop: 2 }}>Risk: {crime.successChance > 0.7 ? "Low" : crime.successChance > 0.4 ? "Medium" : "High"}</div>
              </div>
              <div style={{ textAlign: "right" }}>
                <div style={{ color: SUCCESS_GREEN, fontWeight: 700, fontSize: 13 }}>${crime.lootRange[0].toLocaleString()}–${crime.lootRange[1].toLocaleString()}</div>
                <div style={{ fontSize: 10, color: TEXT_MUTED }}>potential loot</div>
              </div>
            </div>
          ))}
        </SectionCard>
      </div>
    );
  };

  const renderEducation = () => {
    if (age < 6) return <SectionCard><div style={{ color: TEXT_MUTED, textAlign: "center", padding: 20 }}>School starts at age 6!</div></SectionCard>;
    const isEnrolled = !!eduDeepCurrentSchool;
    return (
      <div>
        <SectionCard title="Education">
          <div style={{ color: TEXT_DARK, marginBottom: 8 }}>{isEnrolled ? `Grades: ${Math.round(eduDeepGrades)}%` : "Not enrolled"}</div>
          {eduDeepDegreeHighest !== "none" && <div style={{ color: TEXT_BODY, fontSize: 13, marginBottom: 8 }}>Highest: {eduDeepDegreeHighest?.replace(/_/g, " ")}</div>}
          <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
            {isEnrolled && <ActionBtn label="Study Harder" onClick={() => showAlert(eduStudyHarder?.())} small />}
            {isEnrolled && <ActionBtn label="Drop Out" onClick={() => showAlert(eduDropOut?.())} color={STAT_HEALTH} small />}
            {!isEnrolled && (eduDeepDroppedOut || false) && !eduDeepHasGed && eduDeepDegreeHighest === "none" && <ActionBtn label="Get GED" onClick={() => showAlert(eduGetGed?.())} small />}
            {!isEnrolled && <ActionBtn label="Community College" onClick={() => showAlert(eduApplyCommunityCollege?.())} small />}
            {!isEnrolled && <ActionBtn label="University" onClick={() => showAlert(eduApplyUniversity?.((MAJORS || [])[0]?.id))} small />}
            {!isEnrolled && ["bachelors", "masters"].includes(eduDeepDegreeHighest) && GRAD_TYPES.map((g) => (
              <ActionBtn key={g.id} label={g.label} onClick={() => showAlert(eduApplyGraduateSchool?.(g.id))} small />
            ))}
          </div>
        </SectionCard>
      </div>
    );
  };

  const renderFame = () => {
    const tierData = (FAME_TIERS || []).find((t) => t.id === fameTier) || { label: "Unknown", emoji: "⭐" };
    if (fame === 0) return <SectionCard><div style={{ color: TEXT_MUTED, textAlign: "center", padding: 20 }}>⭐ Build fame through career, social media, or special talents.</div></SectionCard>;
    const eligibleDeals = (BRAND_DEALS || []).filter((d) => fame >= d.minFame);
    return (
      <div>
        <SectionCard>
          <div style={{ textAlign: "center", marginBottom: 16 }}>
            <div style={{ fontSize: 48, fontWeight: 900, color: GOLD, fontFamily: '"Cormorant Garamond", serif' }}>{fame}</div>
            <div style={{ color: TEXT_DARK, fontWeight: 700 }}>{tierData.emoji} {tierData.label}</div>
          </div>
          <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
            <ActionBtn label="Charity $1K" onClick={() => showAlert(doCharity?.(1000))} small />
            <ActionBtn label="Talk Show" onClick={() => showAlert(doTalkShow?.())} small />
            <ActionBtn label="Post IG" onClick={() => showAlert(postOnSocialMedia?.("instagram"))} small />
            <ActionBtn label="Post TikTok" onClick={() => showAlert(postOnSocialMedia?.("tiktok"))} small />
            <ActionBtn label="Retire" onClick={() => showAlert(retireFromPublicLife?.())} color={STAT_HEALTH} small />
          </div>
        </SectionCard>
        {eligibleDeals.length > 0 && (
          <SectionCard title="Brand Deals">
            {eligibleDeals.map((d) => (
              <div key={d.id} onClick={() => showAlert(doCommercial?.(d.id))} style={{ display: "flex", justifyContent: "space-between", padding: "8px 0", borderBottom: `1px solid ${CARD_BORDER}`, cursor: "pointer" }}>
                <span style={{ color: TEXT_DARK, fontSize: 14 }}>{d.emoji} {d.label}</span>
                <span style={{ color: GOLD, fontWeight: 700, fontSize: 14 }}>{fmt(d.basePay)}</span>
              </div>
            ))}
          </SectionCard>
        )}
        {activeScandals.length > 0 && (
          <SectionCard title="⚠️ Scandals">
            {activeScandals.map((s) => (
              <div key={s.id} style={{ marginBottom: 8 }}>
                <div style={{ color: STAT_HEALTH, fontSize: 13, marginBottom: 4 }}>{s.type}</div>
                <div style={{ display: "flex", gap: 6 }}>
                  {["apologize", "deny", "ignore"].map((r) => (
                    <ActionBtn key={r} label={r} onClick={() => showAlert(handleScandal?.(s.id, r))} small />
                  ))}
                </div>
              </div>
            ))}
          </SectionCard>
        )}
      </div>
    );
  };

  const renderPolitics = () => {
    const eligibleOffices = (OFFICES || []).filter((o) => age >= o.minAge);
    return (
      <div>
        {politicalOffice ? (
          <SectionCard title={`🏛️ ${politicalOffice.title}`}>
            {party && <div style={{ color: MAROON, fontSize: 13, marginBottom: 8 }}>{(PARTIES || []).find((p) => p.id === party)?.label || party} Party</div>}
            <div style={{ color: TEXT_BODY, fontSize: 13, marginBottom: 12 }}>Approval: {Math.round(approvalRating || 0)}%</div>
            <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
              <ActionBtn label="Rally" onClick={() => showAlert(holdRally?.("energetic", 5000))} small />
              <ActionBtn label="Speech" onClick={() => showAlert(giveSpeech?.("brag", "economy", "television"))} small />
              <ActionBtn label="Review Law" onClick={() => showAlert(reviewLaw?.("pass"))} small />
              <ActionBtn label="Resign" onClick={() => showAlert(resignOffice?.())} color={STAT_HEALTH} small />
            </div>
          </SectionCard>
        ) : (
          <SectionCard title="Run for Office">
            {isImpeached ? (
              <div style={{ color: STAT_HEALTH, fontSize: 13 }}>You were impeached and cannot run again.</div>
            ) : eligibleOffices.length === 0 ? (
              <div style={{ color: TEXT_MUTED, fontSize: 13 }}>Build education to enter politics. Unlocks at 25.</div>
            ) : (
              eligibleOffices.map((o) => (
                <div key={o.id} onClick={() => showAlert(runForOffice?.(o.id, null, o.issues?.[0], o.minBudget))} style={{ display: "flex", justifyContent: "space-between", padding: "10px 0", borderBottom: `1px solid ${CARD_BORDER}`, cursor: "pointer" }}>
                  <div><div style={{ color: TEXT_DARK, fontSize: 14, fontWeight: 600 }}>{o.title}</div><div style={{ color: TEXT_BODY, fontSize: 12 }}>Age {o.minAge}+ · Budget {fmt(o.minBudget)}</div></div>
                  <span style={{ color: SUCCESS_GREEN, fontSize: 13 }}>{fmt(o.salary)}/yr</span>
                </div>
              ))
            )}
          </SectionCard>
        )}
      </div>
    );
  };

  const renderMafia = () => {
    const familyObj = (MAFIA_FAMILIES || []).find((f) => f.id === mafiaFamily);
    const rankObj = (MAFIA_RANKS || []).find((r) => r.id === mafiaRank);
    if (mafiaFamily) {
      return (
        <SectionCard title={`🔫 ${familyObj?.name || "Family"}`}>
          <div style={{ color: TEXT_BODY, fontSize: 13, marginBottom: 12 }}>{rankObj?.name || "Associate"} · Standing: {mafiaStanding}</div>
          <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
            <ActionBtn label="Extortion" onClick={() => showAlert(mafiaDoExtortion?.("shakedown"))} small />
            <ActionBtn label="Hit" onClick={() => showAlert(mafiaDoHit?.("do_it"))} small />
            <ActionBtn label="Promote" onClick={() => showAlert(mafiaCheckPromotion?.())} small />
            <ActionBtn label="Leave" onClick={() => showAlert(mafiaLeaveFamily?.())} color={STAT_HEALTH} small />
          </div>
        </SectionCard>
      );
    }
    if (age < 18) return <SectionCard><div style={{ color: TEXT_MUTED, textAlign: "center", padding: 20 }}>The underworld doesn't recruit kids. Age 18+, 5+ crimes.</div></SectionCard>;
    return (
      <SectionCard title="Join a Family">
        {(MAFIA_FAMILIES || []).map((f) => (
          <div key={f.id} onClick={() => showAlert(mafiaJoinFamily?.(f.id))} style={{ padding: "10px 0", borderBottom: `1px solid ${CARD_BORDER}`, cursor: "pointer" }}>
            <div style={{ color: TEXT_DARK, fontSize: 14, fontWeight: 600 }}>{f.name}</div>
            <div style={{ color: TEXT_BODY, fontSize: 12 }}>{f.region}</div>
          </div>
        ))}
      </SectionCard>
    );
  };

  const renderRoyalty = () => {
    const isRoyal = !!royalTitle && !isExiled && !hasAbdicated;
    const titleDef = royalTitle ? (ROYAL_TITLES || []).find((t) => t.id === royalTitle) : null;
    const displayTitle = titleDef ? (gender === "female" ? titleDef.labelFemale : titleDef.label) : null;
    if (!isRoyal) return <SectionCard><div style={{ color: TEXT_MUTED, textAlign: "center", padding: 20 }}>👑 You are not of royal blood. Try being born in a monarchy country.</div></SectionCard>;
    return (
      <SectionCard title={`👑 ${displayTitle}`}>
        <div style={{ color: TEXT_BODY, fontSize: 13, marginBottom: 12 }}>Popularity: {Math.round(respect || 0)}%{isMonarch ? ` · Monarch` : ""}</div>
        <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
          <ActionBtn label="Public Service" onClick={() => showAlert(publicService?.())} small />
          {isMonarch && <ActionBtn label="Execute" onClick={() => showAlert(executeSubject?.("a subject"))} color={STAT_HEALTH} small />}
          {age >= 18 && <ActionBtn label="Abdicate" onClick={() => showAlert(abdicate?.())} color={TEXT_MUTED} small />}
        </div>
      </SectionCard>
    );
  };

  const renderSports = () => {
    const active = sportsCareer && !sportsCareer.retired;
    if (age < 12) return <SectionCard><div style={{ color: TEXT_MUTED, textAlign: "center", padding: 20 }}>Join a school team at age 12!</div></SectionCard>;
    if (active) {
      const sport = (SPORTS_LIST || []).find((s) => s.id === sportsCareer.sport);
      return (
        <SectionCard title={`${sport?.emoji || "⚽"} ${sport?.label || "Sport"}`}>
          <div style={{ color: TEXT_BODY, fontSize: 13, marginBottom: 8 }}>Greatness: {sportsCareer.greatness} · Fitness: {sportsCareer.fitness} · Seasons: {sportsCareer.seasonsPlayed}</div>
          {sportsCareer.salary > 0 && <div style={{ color: SUCCESS_GREEN, fontSize: 14, fontWeight: 600, marginBottom: 8 }}>{fmt(sportsCareer.salary)}/yr</div>}
          <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
            {Object.entries(sportsCareer.skills || {}).map(([skill, level]) => (
              <ActionBtn key={skill} label={`Train ${skill} (${level})`} onClick={() => showAlert(trainSkill?.(skill))} small />
            ))}
            <ActionBtn label="Retire" onClick={() => showAlert(retireFromSports?.())} color={STAT_HEALTH} small />
          </div>
        </SectionCard>
      );
    }
    return (
      <SectionCard title="Available Sports">
        <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
          {(SPORTS_LIST || []).map((sport) => (
            <ActionBtn key={sport.id} label={`${sport.emoji} ${sport.label}`} onClick={() => showAlert(joinSchoolTeam?.(sport.id))} small />
          ))}
        </div>
      </SectionCard>
    );
  };

  const renderUnderground = () => {
    const DARK = "#0D0D0D";
    const GREEN = "#00FF41";
    const DIM_GREEN = "#00aa2a";
    const PANEL = "#111111";
    const BORDER_GREEN = "#00FF4133";

    return (
      <div>
        {/* ── SECRET MESSAGING ── */}
        <div style={{ background: DARK, border: `1px solid ${BORDER_GREEN}`, borderRadius: 14, marginBottom: 16, overflow: "hidden" }}>
          <div style={{ background: "#0a0a0a", borderBottom: `1px solid ${BORDER_GREEN}`, padding: "12px 18px", display: "flex", alignItems: "center", gap: 10 }}>
            <span style={{ fontSize: 16 }}>📡</span>
            <span style={{ color: GREEN, fontFamily: "'SF Mono', 'Fira Code', monospace", fontSize: 13, fontWeight: 700, letterSpacing: 1 }}>SHADOWNET // SECURE MESSAGING v3.1</span>
            <span style={{ marginLeft: "auto", background: "#00FF4122", border: `1px solid ${BORDER_GREEN}`, borderRadius: 20, padding: "2px 10px", color: DIM_GREEN, fontSize: 10, fontFamily: "monospace" }}>ENCRYPTED</span>
          </div>
          <div style={{ padding: 18 }}>
            <div style={{ color: "#666", fontFamily: "monospace", fontSize: 11, marginBottom: 14 }}>// Select contact. All transactions untraceable. We assume no responsibility for outcomes.</div>
            {DARKWEB_CONTACTS.map((c) => (
              <UndergroundContact key={c.id} contact={c} money={money} onUse={(contact) => {
                if ((money || 0) < contact.cost) { showAlert({ ok: false, reason: `Need ${fmt(contact.cost)} to hire ${contact.name}.`, emoji: "💸" }); return; }
                const statMap = { ghost_fix: {}, oracle_info: { smarts: 3 }, viper_hack: { smarts: 5 }, duchess_dirt: { happiness: 8 }, reaper_clean: { happiness: 5 } };
                const effects = statMap[contact.action] || {};
                const tx = applyTransaction(contact.cost, effects, `${contact.emoji} Hired ${contact.name} (${contact.role})`);
                if (!tx.ok) { showAlert({ ok: false, reason: tx.reason || "Transaction failed.", emoji: "❌" }); return; }
                const outcomes = {
                  ghost_fix: `The problem has been handled. You're ${fmt(contact.cost)} lighter and sleeping better. No questions asked.`,
                  oracle_info: (() => { const tips = ["Your boss is skimming the books", "The DA is on someone's payroll", "Your neighbour runs a numbers racket", "There's a body under the old mill"]; return `"${tips[Math.floor(Math.random() * tips.length)]}." Whether you act on it is your business.`; })(),
                  viper_hack: (() => { const targets = ["competitor's database", "city traffic cams", "your ex's email", "the casino's RNG seed"]; return `Viper breached the ${targets[Math.floor(Math.random() * targets.length)]}. Data delivered. She recommends you don't ask how.`; })(),
                  duchess_dirt: (() => { const names = ["the Mayor", "your landlord", "the police chief", "a senator"]; return `You now have compromising photos of ${names[Math.floor(Math.random() * names.length)]}. Use them wisely — or don't. The Duchess doesn't judge.`; })(),
                  reaper_clean: "The Reaper has wiped your criminal record. Officially, you're a saint. Unofficially — we both know better.",
                };
                showAlert({ ok: true, title: `${contact.emoji} ${contact.name}`, outcome: outcomes[contact.action] || "Transaction complete.", emoji: contact.emoji });
              }} />
            ))}
          </div>
        </div>

        {/* ── JAILBROKEN AI ── */}
        <JailbrokenAI money={money} showAlert={showAlert} />
      </div>
    );
  };

  return (
    <div>
      <div style={{ textAlign: "center", marginBottom: 12 }}><SectionIllustration name="activities" size={60} /></div>
      <GoldRule label="Activities" />
      {renderSubNav()}
      {sub === "activities_main" && renderActivitiesMain()}
      {sub === "crime" && renderCrime()}
      {sub === "education" && renderEducation()}
      {sub === "fame" && renderFame()}
      {sub === "politics" && renderPolitics()}
      {sub === "mafia" && renderMafia()}
      {sub === "royalty" && renderRoyalty()}
      {sub === "sports" && renderSports()}
      {sub === "underground" && renderUnderground()}
      {sub === "casino" && <CasinoPanel money={money} showAlert={showAlert} applyTransaction={applyTransaction} />}
      {sub === "social_media" && <SocialMediaPanel age={age} showAlert={showAlert} />}
      {sub === "special_careers" && <SpecialCareersPanel age={age} stats={stats} money={money} showAlert={showAlert} />}
      {sub === "hobbies_pro" && <HobbiesProPanel age={age} money={money} showAlert={showAlert} />}
      {sub === "lawsuits" && <LawsuitsPanel age={age} money={money} showAlert={showAlert} />}
    </div>
  );
}

function EventScreen({ onContinue, wide = false }) {
  const pendingEvent = useGameStore((s) => s.pendingEvent);
  const age = useGameStore((s) => s.age);
  const resolveEvent = useGameStore((s) => s.resolveEvent);
  const isAlive = useGameStore((s) => s.isAlive);
  const [phase, setPhase] = useState("question");
  const [selectedIdx, setSelectedIdx] = useState(null);
  const [choiceData, setChoiceData] = useState(null);
  const [died, setDied] = useState(false);
  const [hoveredIdx, setHoveredIdx] = useState(null);

  if (!pendingEvent && phase === "question") return null;
  const ev = pendingEvent || {};
  const choiceColors = [MAROON, STAT_SMARTS, STAT_HEALTH, SUCCESS_GREEN];

  const headerGradient =
    age < 13
      ? "linear-gradient(135deg, #5B7FA6, #4a6a8f)"
      : age < 20
      ? "linear-gradient(135deg, #B07A8A, #9a6575)"
      : age < 40
      ? "linear-gradient(135deg, #5C2028, #7a2a34)"
      : age < 60
      ? "linear-gradient(135deg, #4A4540, #3a3530)"
      : "linear-gradient(135deg, #6B8F5E, #5a7a4e)";

  const handleChoice = (i) => {
    const choice = ev.choices[i];
    setSelectedIdx(i);
    setChoiceData(choice);
    const result = resolveEvent(i);
    setDied(result?.died || false);
    setPhase("outcome");
  };

  const handleContinue = () => {
    setPhase("question");
    setSelectedIdx(null);
    setChoiceData(null);
    setHoveredIdx(null);
    onContinue(died);
  };

  useEffect(() => {
    if (!wide) return;
    const handler = (e) => {
      if (phase !== "question" || !ev.choices) return;
      const num =
        e.code === "Digit1" || e.code === "Numpad1"
          ? 0
          : e.code === "Digit2" || e.code === "Numpad2"
          ? 1
          : e.code === "Digit3" || e.code === "Numpad3"
          ? 2
          : e.code === "Digit4" || e.code === "Numpad4"
          ? 3
          : -1;
      if (num >= 0 && num < ev.choices.length) {
        handleChoice(num);
      }
    };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, [phase, ev.choices, wide]);

  // Mobile layout — identical to original
  if (!wide) {
    return (
      <div style={{ width: "100%", maxWidth: 520 }}>
        <EventScene
          kind={
            age < 13
              ? "school"
              : age < 20
              ? "blossom"
              : age < 40
              ? "garden"
              : age < 60
              ? "work"
              : "elder"
          }
          width={320}
          height={80}
        />
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 12,
            marginBottom: 20,
            marginTop: 16,
          }}
        >
          <span style={{ fontSize: 28 }}>{ev.emoji}</span>
          <div>
            <div
              style={{
                color: TEXT_MUTED,
                fontSize: 11,
                fontWeight: 600,
                letterSpacing: 3,
                textTransform: "uppercase",
              }}
            >
              Age {age} · Life Event
            </div>
            <div
              style={{
                fontSize: 20,
                fontWeight: 800,
                color: TEXT_DARK,
                marginTop: 2,
                fontFamily: '"Cormorant Garamond", serif',
              }}
            >
              {ev.title}
            </div>
          </div>
        </div>

        <SectionCard>
          <div style={{ color: TEXT_BODY, fontSize: 15, lineHeight: 1.65 }}>
            {ev.description}
          </div>
        </SectionCard>

        {phase === "question" && ev.choices && (
          <div>
            <div
              style={{
                color: TEXT_MUTED,
                fontSize: 12,
                fontWeight: 600,
                letterSpacing: 2,
                textTransform: "uppercase",
                marginBottom: 14,
              }}
            >
              What do you do?
            </div>
            {ev.choices.map((c, i) => (
              <div
                key={i}
                onClick={() => handleChoice(i)}
                style={{
                  background: CARD_WHITE,
                  border: `1px solid ${CARD_BORDER}`,
                  borderRadius: 14,
                  padding: 18,
                  marginBottom: 12,
                  cursor: "pointer",
                  display: "flex",
                  alignItems: "flex-start",
                  gap: 14,
                  boxShadow: CARD_SHADOW,
                }}
              >
                <div
                  style={{
                    width: 32,
                    height: 32,
                    borderRadius: 16,
                    flexShrink: 0,
                    background: `${choiceColors[i % 4]}18`,
                    border: `1px solid ${choiceColors[i % 4]}`,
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
                    style={{
                      fontWeight: 600,
                      fontSize: 15,
                      color: TEXT_DARK,
                      marginBottom: 8,
                    }}
                  >
                    {c.text}
                  </div>
                  <div style={{ display: "flex", flexWrap: "wrap", gap: 6 }}>
                    {Object.entries(c.effects || {}).map(([k, v]) => (
                      <EffectPill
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
        )}

        {phase === "outcome" && choiceData && (
          <div>
            <div
              style={{
                background: died
                  ? "rgba(194,91,86,0.08)"
                  : "rgba(107,143,94,0.08)",
                border: `1px solid ${died ? "rgba(194,91,86,0.3)" : "rgba(107,143,94,0.3)"}`,
                borderRadius: 16,
                padding: 20,
                marginBottom: 16,
              }}
            >
              <div
                style={{
                  color: TEXT_BODY,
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
                  color: TEXT_DARK,
                  marginBottom: 14,
                }}
              >
                {choiceData.outcome || choiceData.text}
              </div>
              <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
                {Object.entries(choiceData.effects || {}).map(([k, v]) => (
                  <EffectPill
                    key={k}
                    label={`${k} ${v > 0 ? "+" : ""}${v}`}
                    positive={v > 0}
                  />
                ))}
              </div>
            </div>
            <button
              onClick={handleContinue}
              style={{
                width: "100%",
                background: died ? STAT_HEALTH : MAROON,
                border: "none",
                borderRadius: 50,
                padding: "16px 48px",
                color: CREAM,
                fontSize: 16,
                fontWeight: 700,
                cursor: "pointer",
                boxShadow: `0 4px 16px rgba(92,32,40,0.25)`,
              }}
            >
              {died ? "💀 View Life Recap" : "Continue Life →"}
            </button>
          </div>
        )}
      </div>
    );
  }

  // Desktop layout — dramatic popup card
  return (
    <div
      style={{
        background: CARD_WHITE,
        borderRadius: 20,
        maxWidth: 600,
        width: "100%",
        overflow: "hidden",
        boxShadow: "0 24px 80px rgba(20,5,5,0.5)",
      }}
    >
      {/* Header */}
      <div
        style={{
          background: headerGradient,
          padding: 28,
          display: "flex",
          alignItems: "center",
          gap: 20,
        }}
      >
        <span style={{ fontSize: 56, lineHeight: 1, flexShrink: 0 }}>
          {ev.emoji}
        </span>
        <div>
          <div
            style={{
              color: "rgba(255,255,255,0.65)",
              fontSize: 11,
              fontWeight: 600,
              letterSpacing: 3,
              textTransform: "uppercase",
              marginBottom: 6,
            }}
          >
            Age {age} · Life Event
          </div>
          <div
            style={{
              fontSize: 24,
              fontWeight: 800,
              color: CREAM,
              fontFamily: '"Cormorant Garamond", serif',
              lineHeight: 1.2,
            }}
          >
            {ev.title}
          </div>
        </div>
      </div>

      {/* Body */}
      <div style={{ padding: 24 }}>
        <div
          style={{
            color: TEXT_BODY,
            fontSize: 16,
            lineHeight: 1.7,
            marginBottom: 24,
          }}
        >
          {ev.description}
        </div>

        {phase === "question" && ev.choices && (
          <div>
            <div
              style={{
                display: "flex",
                alignItems: "baseline",
                gap: 16,
                marginBottom: 16,
              }}
            >
              <div
                style={{
                  color: TEXT_MUTED,
                  fontSize: 12,
                  fontWeight: 600,
                  letterSpacing: 2,
                  textTransform: "uppercase",
                }}
              >
                What do you do?
              </div>
              <div style={{ color: TEXT_MUTED, fontSize: 11, opacity: 0.7 }}>
                Press 1 / 2 / 3{ev.choices.length > 3 ? " / 4" : ""}
              </div>
            </div>
            {ev.choices.map((c, i) => {
              const color = choiceColors[i % 4];
              const isHovered = hoveredIdx === i;
              return (
                <div
                  key={i}
                  onClick={() => handleChoice(i)}
                  onMouseEnter={() => setHoveredIdx(i)}
                  onMouseLeave={() => setHoveredIdx(null)}
                  style={{
                    background: CARD_WHITE,
                    border: `${isHovered ? 1 : 1}px solid ${isHovered ? color : CARD_BORDER}`,
                    borderLeft: `${isHovered ? 3 : 1}px solid ${isHovered ? color : CARD_BORDER}`,
                    borderRadius: 14,
                    padding: 18,
                    marginBottom: 12,
                    cursor: "pointer",
                    display: "flex",
                    alignItems: "flex-start",
                    gap: 16,
                    boxShadow: isHovered
                      ? `0 4px 16px ${color}22`
                      : CARD_SHADOW,
                    transition: "border-color 0.15s, box-shadow 0.15s",
                  }}
                >
                  <div
                    style={{
                      width: 36,
                      height: 36,
                      borderRadius: 18,
                      flexShrink: 0,
                      background: `${color}18`,
                      border: `1px solid ${color}`,
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      color,
                      fontWeight: 800,
                      fontSize: 14,
                    }}
                  >
                    {String.fromCharCode(65 + i)}
                  </div>
                  <div style={{ flex: 1 }}>
                    <div
                      style={{
                        fontWeight: 700,
                        fontSize: 16,
                        color: TEXT_DARK,
                        marginBottom: 10,
                      }}
                    >
                      {c.text}
                    </div>
                    <div style={{ display: "flex", flexWrap: "wrap", gap: 6 }}>
                      {Object.entries(c.effects || {}).map(([k, v]) => (
                        <EffectPill
                          key={k}
                          label={`${k} ${v > 0 ? "+" : ""}${v}`}
                          positive={v > 0}
                        />
                      ))}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}

        {phase === "outcome" && choiceData && (
          <div>
            <div
              style={{
                background: died
                  ? "rgba(194,91,86,0.08)"
                  : "rgba(107,143,94,0.08)",
                border: `1px solid ${died ? "rgba(194,91,86,0.3)" : "rgba(107,143,94,0.3)"}`,
                borderRadius: 16,
                padding: 20,
                marginBottom: 20,
              }}
            >
              <div
                style={{
                  color: TEXT_BODY,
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
                  fontSize: 16,
                  lineHeight: 1.7,
                  color: TEXT_DARK,
                  marginBottom: 14,
                }}
              >
                {choiceData.outcome || choiceData.text}
              </div>
              <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
                {Object.entries(choiceData.effects || {}).map(([k, v]) => (
                  <EffectPill
                    key={k}
                    label={`${k} ${v > 0 ? "+" : ""}${v}`}
                    positive={v > 0}
                  />
                ))}
              </div>
            </div>
            <button
              onClick={handleContinue}
              style={{
                width: "100%",
                background: GOLD,
                border: "none",
                borderRadius: 50,
                padding: "16px 48px",
                color: MAROON,
                fontSize: 16,
                fontWeight: 700,
                cursor: "pointer",
                boxShadow: `0 4px 16px rgba(184,160,112,0.35)`,
              }}
            >
              {died ? "💀 View Life Recap" : "Continue Life →"}
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

function DeathScreen({ onViewRecap, mobile }) {
  const name = useGameStore((s) => s.name);
  const age = useGameStore((s) => s.age);
  const flag = useGameStore((s) => s.flag);
  const country = useGameStore((s) => s.country);
  const causeOfDeath = useGameStore((s) => s.causeOfDeath);
  const stats = useGameStore((s) => s.stats);

  const avgStat = Math.round((stats.health + stats.happiness + stats.smarts + stats.looks) / 4);
  const lifeRating = avgStat >= 80 ? "⭐⭐⭐⭐⭐ Legendary" : avgStat >= 65 ? "⭐⭐⭐⭐ Great Life" : avgStat >= 50 ? "⭐⭐⭐ Decent Life" : avgStat >= 35 ? "⭐⭐ Rough Life" : "⭐ Brutal Life";

  return (
    <div style={{ textAlign: "center", padding: "40px 20px", width: "100%", maxWidth: 440, position: "relative" }}>
      <CornerOrnaments />
      <Tombstone size={mobile ? 120 : 160} />
      <div style={{ marginTop: 24 }}><OrnamentDivider width={160} /></div>
      <div style={{ color: TEXT_MUTED, fontSize: 12, letterSpacing: 4, textTransform: "uppercase", marginBottom: 8, marginTop: 16 }}>Rest in Peace</div>
      <div style={{ fontSize: mobile ? 28 : 36, fontWeight: 900, color: TEXT_DARK, marginBottom: 4, fontFamily: '"Cormorant Garamond", serif' }}>{name}</div>
      <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 8, marginBottom: 12 }}>
        <span style={{ fontSize: 20 }}>{flag}</span>
        <span style={{ color: TEXT_BODY, fontSize: 16 }}>{country}</span>
      </div>
      <DiamondDivider />
      <div style={{ display: "inline-flex", alignItems: "center", gap: 12, marginBottom: 16, background: CARD_WHITE, border: `1px solid ${CARD_BORDER}`, borderRadius: 30, padding: "10px 24px", boxShadow: CARD_SHADOW }}>
        <span style={{ fontWeight: 600, fontSize: 16, color: TEXT_DARK }}>Lived {age} years</span>
        <span style={{ width: 1, height: 16, background: CARD_BORDER, display: "inline-block" }} />
        <span style={{ fontWeight: 600, fontSize: 16, color: TEXT_DARK }}>{lifeRating}</span>
      </div>
      <div style={{ color: TEXT_MUTED, fontSize: 14, marginBottom: 32 }}>Departed {causeOfDeath}.</div>
      <button onClick={onViewRecap} style={{ background: MAROON, border: "none", borderRadius: 50, padding: "16px 48px", color: CREAM, fontSize: 16, fontWeight: 700, cursor: "pointer", boxShadow: "0 4px 16px rgba(92,32,40,0.25)" }}>🏆 View Life Recap</button>
    </div>
  );
}

function RecapScreen({ onPlayAgain, mobile }) {
  const name = useGameStore((s) => s.name);
  const age = useGameStore((s) => s.age);
  const flag = useGameStore((s) => s.flag);
  const country = useGameStore((s) => s.country);
  const stats = useGameStore((s) => s.stats);
  const money = useGameStore((s) => s.money);
  const career = useGameStore((s) => s.career);
  const relationship = useGameStore((s) => s.relationship);
  const eventLog = useGameStore((s) => s.eventLog) || [];
  const causeOfDeath = useGameStore((s) => s.causeOfDeath);
  const choiceCount = useGameStore((s) => s.choiceCount);
  const wealth = useGameStore((s) => s.wealth);
  const traits = useGameStore((s) => s.traits) || [];
  const children = useGameStore((s) => s.children) || [];
  const lifeMoments = useGameStore((s) => s.lifeMoments) || [];
  const socialAccounts = useGameStore((s) => s.socialAccounts) || {};
  const specialCareerCurrent = useGameStore((s) => s.specialCareerCurrent);
  const specialCareerIsActive = useGameStore((s) => s.specialCareerIsActive);
  const [copied, setCopied] = useState(false);

  const totalFollowers = Object.values(socialAccounts).reduce((sum, a) => sum + (a.followers || 0), 0);
  const legacyAmount = money >= 50000 ? Math.min(Math.round(money * (money >= 5_000_000 ? 0.15 : money >= 1_000_000 ? 0.10 : money >= 100000 ? 0.05 : 0.02)), 500000) : 0;

  const avgStat = Math.round((stats.health + stats.happiness + stats.smarts + stats.looks) / 4);
  const verdict = avgStat >= 80 ? { label: "Legendary Life", color: STAT_SMARTS, emoji: "🌟" } : avgStat >= 65 ? { label: "Great Life", color: SUCCESS_GREEN, emoji: "⭐" } : avgStat >= 50 ? { label: "Decent Life", color: MAROON, emoji: "✨" } : avgStat >= 35 ? { label: "Rough Life", color: WARN_AMBER, emoji: "⚡" } : { label: "Brutal Life", color: STAT_HEALTH, emoji: "💀" };

  return (
    <div style={{ width: "100%", maxWidth: 560, position: "relative" }}>
      <CornerOrnaments />
      <div style={{ textAlign: "center", marginBottom: 16 }}><OpenBook size={mobile ? 120 : 140} /></div>
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 24, flexWrap: "wrap", gap: 12, paddingTop: 8 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
          <span style={{ fontSize: 28 }}>🏆</span>
          <div>
            <div style={{ color: TEXT_MUTED, fontSize: 11, fontWeight: 600, letterSpacing: 3, textTransform: "uppercase" }}>Life Recap</div>
            <div style={{ fontSize: 22, fontWeight: 800, color: TEXT_DARK, fontFamily: '"Cormorant Garamond", serif' }}>{name} {flag}</div>
          </div>
        </div>
        <div style={{ background: `${verdict.color}18`, border: `1px solid ${verdict.color}`, borderRadius: 20, padding: "6px 14px", fontSize: 12, color: verdict.color, fontWeight: 700 }}>{verdict.emoji} {verdict.label}</div>
      </div>

      <SectionCard title="Life Stats at Death">
        <StatBar label="Health" emoji="❤️" color={STAT_HEALTH} value={stats.health} />
        <StatBar label="Happiness" emoji="😄" color={STAT_HAPPY} value={stats.happiness} />
        <StatBar label="Smarts" emoji="🧠" color={STAT_SMARTS} value={stats.smarts} />
        <StatBar label="Looks" emoji="✨" color={STAT_LOOKS} value={stats.looks} />
      </SectionCard>

      <div style={{ background: CARD_WHITE, border: `1px solid ${CARD_BORDER}`, borderRadius: 16, padding: 20, marginBottom: 16, display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12, boxShadow: CARD_SHADOW }}>
        {[
          { label: "Age at Death", value: `${age} years`, color: MAROON },
          { label: "Country", value: `${flag} ${country}`, color: STAT_SMARTS },
          { label: "Career", value: `${career.emoji} ${career.label}`, color: STAT_SMARTS },
          { label: "Relationship", value: relationship, color: STAT_LOOKS },
          { label: "Wealth", value: fmt(money || 0), color: SUCCESS_GREEN },
          { label: "Events Lived", value: `${eventLog.length}`, color: STAT_HEALTH },
          { label: "Choices Made", value: `${choiceCount}`, color: SUCCESS_GREEN },
          { label: "Cause of Death", value: causeOfDeath, color: WARN_AMBER },
          { label: "Overall Score", value: `${avgStat}/100`, color: verdict.color },
        ].map((item) => (
          <div key={item.label} style={{ background: CREAM, border: `1px solid ${CARD_BORDER}`, borderRadius: 12, padding: 14 }}>
            <div style={{ color: TEXT_MUTED, fontSize: 11, marginBottom: 4 }}>{item.label}</div>
            <div style={{ color: item.color, fontSize: 13, fontWeight: 700 }}>{item.value}</div>
          </div>
        ))}
      </div>

      {eventLog.length > 0 && (
        <SectionCard title="Full Life Story">
          {eventLog.map((entry, i) => (
            <div key={i} style={{ marginBottom: 12, paddingBottom: 12, borderBottom: i < eventLog.length - 1 ? `1px solid ${CARD_BORDER}` : "none" }}>
              <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 4 }}>
                <span>{entry.emoji}</span>
                <span style={{ fontWeight: 700, fontSize: 13, flex: 1, color: TEXT_DARK }}>{entry.title}</span>
                <span style={{ background: CREAM, borderRadius: 10, padding: "2px 8px", fontSize: 11, color: TEXT_MUTED }}>Age {entry.age}</span>
              </div>
              <div style={{ color: TEXT_BODY, fontSize: 12, paddingLeft: 24 }}>— {entry.choice}</div>
              <div style={{ color: TEXT_MUTED, fontSize: 12, paddingLeft: 24, marginTop: 2, fontStyle: "italic" }}>{entry.outcome}</div>
            </div>
          ))}
        </SectionCard>
      )}

      {/* Life Ribbon */}
      {(() => {
        const ribbons = [
          { check: () => money >= 20_000_000, name: "Loaded", emoji: "🤑", desc: "Died with over $20 million" },
          { check: () => age >= 100, name: "Centenarian", emoji: "🦔", desc: "Lived to 100+ years" },
          { check: () => money >= 2_500_000, name: "Rich", emoji: "💰", desc: "Died with $2.5M+" },
          { check: () => stats.smarts >= 90 && age >= 60, name: "Genius", emoji: "🧠", desc: "Extraordinary intellect through life" },
          { check: () => stats.health >= 90 && age >= 80, name: "Immortal", emoji: "💪", desc: "Stayed healthy into old age" },
          { check: () => stats.happiness >= 90 && age >= 50, name: "Joyful", emoji: "😄", desc: "Spent life in pure happiness" },
          { check: () => stats.looks >= 90, name: "Gorgeous", emoji: "✨", desc: "Looks that never faded" },
          { check: () => career?.tier >= 5, name: "Legend", emoji: "👑", desc: "Reached the pinnacle of their career" },
          { check: () => relationship === "Married 💍" && age >= 70, name: "True Love", emoji: "💑", desc: "Stayed married till the very end" },
          { check: () => age >= 80 && avgStat >= 70, name: "Graceful", emoji: "🌿", desc: "Long life with high wellbeing" },
          { check: () => avgStat >= 80, name: "Legendary Life", emoji: "🌟", desc: "Exceptional across all areas" },
          { check: () => avgStat >= 65, name: "Great Life", emoji: "⭐", desc: "Above average in everything" },
          { check: () => avgStat >= 45, name: "Decent Life", emoji: "🍀", desc: "More good days than bad" },
          { check: () => age < 30, name: "Gone Too Soon", emoji: "🕊️", desc: "Died young" },
          { check: () => true, name: "Wasteful", emoji: "🗑️", desc: "Could have done better — but didn't" },
        ];
        const earned = ribbons.find(r => r.check());
        if (!earned) return null;
        return (
          <div style={{ background: `${GOLD}15`, border: `1px solid ${GOLD}`, borderRadius: 16, padding: 20, marginBottom: 16, textAlign: "center" }}>
            <div style={{ color: TEXT_MUTED, fontSize: 11, fontWeight: 600, letterSpacing: 3, textTransform: "uppercase", marginBottom: 8 }}>Life Ribbon</div>
            <div style={{ fontSize: 48, marginBottom: 6 }}>{earned.emoji}</div>
            <div style={{ fontSize: 20, fontWeight: 800, color: GOLD, fontFamily: '"Cormorant Garamond", serif', marginBottom: 4 }}>{earned.name}</div>
            <div style={{ color: TEXT_MUTED, fontSize: 13 }}>{earned.desc}</div>
          </div>
        );
      })()}

      {/* Special career achievement */}
      {specialCareerIsActive && specialCareerCurrent && (
        <div style={{ background: `${WARN_AMBER}12`, border: `1px solid ${WARN_AMBER}`, borderRadius: 14, padding: 16, marginBottom: 14, textAlign: "center" }}>
          <div style={{ fontSize: 28 }}>{specialCareerCurrent.emoji}</div>
          <div style={{ fontWeight: 700, fontSize: 15, color: WARN_AMBER, fontFamily: '"Cormorant Garamond", serif' }}>{specialCareerCurrent.title}</div>
          <div style={{ fontSize: 12, color: TEXT_MUTED, marginTop: 4 }}>Special career pursued this life</div>
        </div>
      )}

      {/* Social media legacy */}
      {totalFollowers >= 10000 && (
        <div style={{ background: `${STAT_LOOKS}12`, border: `1px solid ${STAT_LOOKS}`, borderRadius: 14, padding: 14, marginBottom: 14, display: "flex", alignItems: "center", gap: 12 }}>
          <span style={{ fontSize: 28 }}>📱</span>
          <div>
            <div style={{ fontWeight: 700, fontSize: 14, color: STAT_LOOKS }}>Social Media Legacy</div>
            <div style={{ fontSize: 12, color: TEXT_MUTED }}>
              {totalFollowers >= 1_000_000 ? `${(totalFollowers/1_000_000).toFixed(1)}M` : `${(totalFollowers/1000).toFixed(1)}K`} total followers across {Object.keys(socialAccounts).length} platforms
            </div>
          </div>
        </div>
      )}

      {/* Legacy inheritance preview */}
      {legacyAmount > 0 && (
        <div style={{ background: `${GOLD}12`, border: `1px solid ${GOLD}`, borderRadius: 14, padding: 16, marginBottom: 14, textAlign: "center" }}>
          <div style={{ color: GOLD, fontWeight: 700, fontSize: 14, marginBottom: 4 }}>💰 Legacy Left Behind</div>
          <div style={{ fontSize: 22, fontWeight: 800, color: TEXT_DARK, fontFamily: '"Cormorant Garamond", serif' }}>{fmt(legacyAmount)}</div>
          <div style={{ fontSize: 12, color: TEXT_MUTED, marginTop: 4 }}>Your next character inherits this as starting wealth</div>
        </div>
      )}

      <div style={{ textAlign: "center", paddingBottom: 32 }}>
        <button onClick={onPlayAgain} style={{ width: "100%", background: MAROON, border: "none", borderRadius: 50, padding: "16px 48px", color: CREAM, fontSize: 17, fontWeight: 700, cursor: "pointer", boxShadow: "0 4px 16px rgba(92,32,40,0.25)", marginBottom: 12 }}>🔁 Start Another Life</button>
        <button onClick={() => {
          const traitStr = traits.length > 0 ? ` [${traits.map(tid => { const t = CHARACTER_TRAITS.find(t => t.id === tid); return t ? `${t.emoji}${t.label}` : tid; }).join(", ")}]` : "";
          const verdictStr = avgStat >= 80 ? "🌟 Legendary" : avgStat >= 65 ? "⭐ Great Life" : avgStat >= 50 ? "✨ Decent Life" : avgStat >= 35 ? "⚡ Rough Life" : "💀 Brutal Life";
          const text = `I just lived another life on anotherlife.tech\n\n${name} ${flag} · ${country}${traitStr}\nLived to ${age} · ${verdictStr}\n💰 ${fmt(money)} · ${career.emoji} ${career.label}\n${choiceCount} choices · ${eventLog.length} events lived\nCause of death: ${causeOfDeath}\n\nPlay yours → anotherlife.tech`;
          navigator.clipboard?.writeText(text).then(() => { setCopied(true); setTimeout(() => setCopied(false), 2500); });
        }} style={{ width: "100%", background: "transparent", border: `1.5px solid ${GOLD}`, borderRadius: 50, padding: "12px 32px", color: GOLD, fontSize: 14, fontWeight: 600, cursor: "pointer", marginBottom: 8 }}>
          {copied ? "✓ Copied to clipboard!" : "📋 Share this Life"}
        </button>
        <div style={{ color: TEXT_MUTED, fontSize: 12, marginTop: 4 }}>A new soul. A new story. Every time.</div>
      </div>
    </div>
  );
}

function CharacterSidebar({ tab, onSelect, onSave, onLoad }) {
  const age = useGameStore((s) => s.age);
  const name = useGameStore((s) => s.name);
  const flag = useGameStore((s) => s.flag);
  const country = useGameStore((s) => s.country);
  const stats = useGameStore((s) => s.stats);
  const money = useGameStore((s) => s.money);
  const netWorth = useGameStore((s) => s.netWorth);
  const relationship = useGameStore((s) => s.relationship);
  const traits = useGameStore((s) => s.traits) || [];
  const godModeEnabled = useGameStore((s) => s.godModeEnabled);
  const enableGodMode = useGameStore((s) => s.enableGodMode);
  const godModeEditStat = useGameStore((s) => s.godModeEditStat);
  const applyTransactionGod = useGameStore((s) => s.applyTransaction);
  const [portraitClicks, setPortraitClicks] = useState(0);
  const [showGodMode, setShowGodMode] = useState(false);
  const [hoveredTab, setHoveredTab] = useState(null);
  const HEADER_DARK = "#3A1018";
  return (
    <div style={{ display: "flex", flexDirection: "column", height: "100%" }}>
      {/* Dark maroon header with logo + portrait */}
      <div style={{ background: HEADER_DARK, margin: "-16px -12px 12px -12px", padding: "14px 16px 20px 16px", textAlign: "center" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 14 }}>
          <Logo size={32} />
          <span style={{ fontSize: 15, fontWeight: 800, color: CREAM, fontFamily: '"Cormorant Garamond", serif', letterSpacing: "0.04em" }}>Another Life</span>
        </div>
        <div style={{ display: "flex", justifyContent: "center", marginBottom: 10 }}>
          <div onClick={() => {
            const newCount = portraitClicks + 1;
            setPortraitClicks(newCount);
            if (newCount >= 5 && !godModeEnabled) { enableGodMode?.(); setShowGodMode(true); }
            if (newCount >= 5 && godModeEnabled) setShowGodMode(!showGodMode);
          }} style={{ cursor: "pointer" }}>
            <Portrait seed={name} age={age} size={80} />
          </div>
        </div>
        <div style={{ fontSize: 18, fontWeight: 800, color: CREAM, fontFamily: '"Cormorant Garamond", serif', lineHeight: 1.2 }}>{name} {flag}</div>
        <div style={{ fontSize: 12, color: "rgba(245,240,232,0.65)", marginTop: 3, marginBottom: 8 }}>{country} · {relationship}</div>
        <div style={{ display: "inline-block", background: "rgba(184,160,112,0.25)", border: `1px solid rgba(184,160,112,0.45)`, borderRadius: 20, padding: "3px 12px", fontSize: 11, color: GOLD, fontWeight: 600 }}>{stageLabel(age)} · Age {age}</div>
      </div>

      {/* Compact stat bars */}
      <div style={{ background: "rgba(0,0,0,0.03)", borderRadius: 12, padding: "12px 16px", marginBottom: 10 }}>
        {[
          { label: "Health", emoji: "❤️", color: STAT_HEALTH, value: stats.health },
          { label: "Happiness", emoji: "😄", color: STAT_HAPPY, value: stats.happiness },
          { label: "Smarts", emoji: "🧠", color: STAT_SMARTS, value: stats.smarts },
          { label: "Looks", emoji: "✨", color: STAT_LOOKS, value: stats.looks },
        ].map(({ label, emoji, color, value }) => (
          <div key={label} style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 8, lastChild: { marginBottom: 0 } }}>
            <span style={{ fontSize: 13, width: 18, textAlign: "center", flexShrink: 0 }}>{emoji}</span>
            <span style={{ fontSize: 11, color: TEXT_MUTED, width: 60, flexShrink: 0 }}>{label}</span>
            <div style={{ flex: 1, background: "rgba(0,0,0,0.08)", borderRadius: 3, height: 5, overflow: "hidden" }}>
              <div style={{ width: `${Math.min(100, Math.max(0, value ?? 0))}%`, height: "100%", background: color, borderRadius: 3, transition: "width 0.3s ease" }} />
            </div>
            <span style={{ fontSize: 11, color: TEXT_BODY, fontWeight: 700, width: 24, textAlign: "right", flexShrink: 0 }}>{Math.round(value ?? 0)}</span>
          </div>
        ))}
      </div>

      {/* Traits */}
      {traits.length > 0 && (
        <div style={{ display: "flex", flexWrap: "wrap", gap: 5, marginBottom: 10, paddingLeft: 4 }}>
          {traits.map(tid => {
            const t = CHARACTER_TRAITS.find(t => t.id === tid);
            if (!t) return null;
            return <span key={tid} title={t.desc} style={{ background: `${GOLD}20`, border: `1px solid ${GOLD}55`, borderRadius: 20, padding: "2px 8px", fontSize: 10, color: GOLD, fontWeight: 600 }}>{t.emoji} {t.label}</span>;
          })}
        </div>
      )}

      {/* Money row */}
      <div style={{ background: "rgba(92,32,40,0.05)", borderRadius: 10, padding: "10px 16px", marginBottom: 12, display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <div>
          <div style={{ color: TEXT_MUTED, fontSize: 10, fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.05em", marginBottom: 2 }}>Cash</div>
          <div style={{ color: SUCCESS_GREEN, fontSize: 15, fontWeight: 800 }}>{fmt(money || 0)}</div>
        </div>
        <div style={{ textAlign: "right" }}>
          <div style={{ color: TEXT_MUTED, fontSize: 10, fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.05em", marginBottom: 2 }}>Net Worth</div>
          <div style={{ color: (netWorth || 0) >= 0 ? TEXT_DARK : STAT_HEALTH, fontSize: 15, fontWeight: 800 }}>{(netWorth || 0) < 0 ? "-" : ""}{fmt(Math.abs(netWorth || 0))}</div>
        </div>
      </div>

      {/* Tab nav — game menu feel */}
      <nav style={{ display: "flex", flexDirection: "column", gap: 1, marginBottom: 12, flex: 1 }}>
        {TABS.map((t) => {
          const isActive = tab === t.id;
          const isHovered = hoveredTab === t.id && !isActive;
          return (
            <button
              key={t.id}
              onClick={() => onSelect(t.id)}
              onMouseEnter={() => setHoveredTab(t.id)}
              onMouseLeave={() => setHoveredTab(null)}
              style={{
                display: "flex",
                alignItems: "center",
                gap: 10,
                background: isActive ? MAROON : isHovered ? "rgba(92,32,40,0.06)" : "transparent",
                border: "none",
                borderLeft: isActive ? `3px solid ${GOLD}` : "3px solid transparent",
                borderRadius: 0,
                padding: "10px 14px",
                color: isActive ? CREAM : isHovered ? TEXT_DARK : TEXT_BODY,
                fontSize: 14,
                fontWeight: isActive ? 700 : 500,
                cursor: "pointer",
                textAlign: "left",
                width: "100%",
                transition: "background 0.12s, color 0.12s",
              }}
            >
              <span style={{ fontSize: 16, flexShrink: 0 }}>{t.emoji}</span>
              <span>{t.label}</span>
            </button>
          );
        })}
      </nav>

      {/* God Mode Panel */}
      {godModeEnabled && showGodMode && (
        <div style={{ background: "#0D0D0D", border: "1px solid #FFD700", borderRadius: 12, padding: 12, marginBottom: 8 }}>
          <div style={{ color: "#FFD700", fontFamily: "monospace", fontSize: 11, fontWeight: 700, marginBottom: 10, letterSpacing: 2 }}>⚡ GOD MODE</div>
          {[
            { key: "health", emoji: "❤️", color: STAT_HEALTH },
            { key: "happiness", emoji: "😄", color: STAT_HAPPY },
            { key: "smarts", emoji: "🧠", color: STAT_SMARTS },
            { key: "looks", emoji: "✨", color: STAT_LOOKS },
          ].map(({ key, emoji, color }) => (
            <div key={key} style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 6 }}>
              <span style={{ fontSize: 12, width: 16 }}>{emoji}</span>
              <input type="range" min="0" max="100" value={stats[key] || 0}
                onChange={(e) => godModeEditStat?.(key, parseInt(e.target.value))}
                style={{ flex: 1, accentColor: color, height: 4 }} />
              <span style={{ fontSize: 11, color: "#FFD700", fontFamily: "monospace", width: 24, textAlign: "right" }}>{Math.round(stats[key] || 0)}</span>
            </div>
          ))}
          <div style={{ marginTop: 8, display: "flex", gap: 6 }}>
            {[1000, 10000, 100000].map(amt => (
              <button key={amt} onClick={() => applyTransactionGod?.(-amt, {}, `⚡ God Mode: +${fmt(amt)}`)} style={{ flex: 1, padding: "4px", borderRadius: 6, fontSize: 10, fontWeight: 700, background: "#FFD70020", color: "#FFD700", border: "1px solid #FFD700", cursor: "pointer" }}>
                +{fmt(amt)}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Save/Load pinned to bottom */}
      <div style={{ display: "flex", gap: 8, marginTop: "auto", paddingTop: 8 }}>
        <button
          onClick={onSave}
          style={{ flex: 1, background: "transparent", border: `1px solid ${CARD_BORDER}`, borderRadius: 20, padding: "7px 10px", color: TEXT_MUTED, fontSize: 11, fontWeight: 600, cursor: "pointer", letterSpacing: "0.02em" }}
        >
          💾 Save
        </button>
        <button
          onClick={onLoad}
          style={{ flex: 1, background: "transparent", border: `1px solid ${CARD_BORDER}`, borderRadius: 20, padding: "7px 10px", color: TEXT_MUTED, fontSize: 11, fontWeight: 600, cursor: "pointer", letterSpacing: "0.02em" }}
        >
          📂 Load
        </button>
      </div>
    </div>
  );
}

function LifeLog({ limit = 60 }) {
  const lifeMoments = useGameStore((s) => s.lifeMoments) || [];
  const moments = [...lifeMoments].reverse().slice(0, limit);

  // Group consecutive moments by age, preserving reversed (newest-first) order
  const groups = [];
  moments.forEach((m) => {
    if (groups.length === 0 || groups[groups.length - 1].age !== m.age) {
      groups.push({ age: m.age, entries: [m] });
    } else {
      groups[groups.length - 1].entries.push(m);
    }
  });

  return (
    <div style={{ borderRadius: 14, overflow: "hidden", background: CARD_WHITE, boxShadow: CARD_SHADOW }}>
      {/* Header */}
      <div style={{ background: "#3A1018", padding: "14px 16px", display: "flex", alignItems: "center", justifyContent: "space-between" }}>
        <span style={{ color: CREAM, fontSize: 15, fontFamily: "Georgia, serif", fontWeight: 600, letterSpacing: "0.01em" }}>
          📖 Life Story
        </span>
        {moments.length > 0 && (
          <span style={{ background: "rgba(255,255,255,0.15)", color: CREAM, fontSize: 11, fontWeight: 600, padding: "2px 8px", borderRadius: 20, letterSpacing: "0.03em" }}>
            {moments.length} {moments.length === 1 ? "entry" : "entries"}
          </span>
        )}
      </div>

      {/* Body */}
      <div style={{ padding: "12px 14px" }}>
        {moments.length === 0 ? (
          /* Empty state */
          <div style={{ textAlign: "center", padding: "32px 16px" }}>
            <div style={{ fontSize: 36, marginBottom: 12 }}>🪶</div>
            <div style={{ color: TEXT_BODY, fontSize: 14, fontFamily: "Georgia, serif", fontStyle: "italic", marginBottom: 6 }}>
              Your story begins now.
            </div>
            <div style={{ color: TEXT_MUTED, fontSize: 12 }}>
              Age up to write the first chapter.
            </div>
          </div>
        ) : (
          groups.map((group, gi) => (
            <div key={group.age} style={{ marginBottom: gi < groups.length - 1 ? 14 : 0 }}>
              {/* Age divider label */}
              <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 8 }}>
                <div style={{ flex: 1, height: 1, background: CARD_BORDER }} />
                <span style={{ color: GOLD, fontSize: 11, fontWeight: 700, letterSpacing: 2, whiteSpace: "nowrap" }}>
                  AGE {group.age}
                </span>
                <div style={{ flex: 1, height: 1, background: CARD_BORDER }} />
              </div>
              {/* Entries */}
              <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
                {group.entries.map((m, ei) => (
                  <div key={ei} style={{ display: "flex", alignItems: "flex-start", gap: 8 }}>
                    <div style={{ width: 6, height: 6, borderRadius: "50%", background: MAROON, flexShrink: 0, marginTop: 5 }} />
                    <span style={{ fontSize: 13, color: TEXT_BODY, lineHeight: 1.45 }}>{m.text}</span>
                  </div>
                ))}
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}

function AgeHero({ onAgeUp }) {
  const age = useGameStore((s) => s.age);
  const career = useGameStore((s) => s.career);
  const education = useGameStore((s) => s.education);
  const stats = useGameStore((s) => s.stats);
  const batchAgeUp = useGameStore((s) => s.batchAgeUp);

  const prevStatsRef = useRef(null);
  const [deltas, setDeltas] = useState([]);
  const [ageFlash, setAgeFlash] = useState(false);
  const [btnHover, setBtnHover] = useState(false);

  useEffect(() => {
    if (prevStatsRef.current === null) {
      prevStatsRef.current = stats;
      return;
    }
    const prev = prevStatsRef.current;
    const statMeta = [
      { key: "health", emoji: "❤️", color: STAT_HEALTH },
      { key: "happiness", emoji: "😄", color: STAT_HAPPY },
      { key: "smarts", emoji: "🧠", color: STAT_SMARTS },
      { key: "looks",  emoji: "✨", color: STAT_LOOKS  },
    ];
    const newDeltas = [];
    for (const { key, emoji, color } of statMeta) {
      const d = (stats[key] ?? 0) - (prev[key] ?? 0);
      if (d !== 0) newDeltas.push({ key, emoji, delta: d, color });
    }
    prevStatsRef.current = stats;
    if (newDeltas.length > 0) {
      setDeltas(newDeltas);
      setTimeout(() => setDeltas([]), 1800);
    }
    setAgeFlash(true);
    setTimeout(() => setAgeFlash(false), 300);
  }, [age]);

  return (
    <div style={{ marginBottom: 0 }}>
      {/* Dark HUD band */}
      <div style={{
        background: "linear-gradient(135deg, #3A1018 0%, #5C2028 100%)",
        padding: "18px 28px",
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        gap: 16,
        position: "relative",
        overflow: "hidden",
      }}>
        {/* Left: stage + age */}
        <div style={{ flex: "0 0 auto" }}>
          <div style={{ color: GOLD, fontSize: 10, fontWeight: 700, letterSpacing: 3, textTransform: "uppercase", marginBottom: 2 }}>
            {stageLabel(age)}
          </div>
          <div style={{
            fontSize: 64,
            fontWeight: 900,
            lineHeight: 1,
            color: CREAM,
            fontFamily: '"Cormorant Garamond", serif',
            transform: ageFlash ? "scale(1.15)" : "scale(1)",
            transition: "transform 300ms cubic-bezier(0.34,1.56,0.64,1)",
            display: "inline-block",
          }}>
            Age {age}
          </div>
        </div>

        {/* Center: delta pills */}
        <div style={{
          flex: 1,
          display: "flex",
          flexWrap: "wrap",
          gap: 6,
          justifyContent: "center",
          alignItems: "center",
          minHeight: 32,
        }}>
          {deltas.map(({ key, emoji, delta, color }) => (
            <span key={key} style={{
              display: "inline-flex",
              alignItems: "center",
              gap: 3,
              background: delta > 0 ? "rgba(107,143,94,0.25)" : "rgba(194,91,86,0.25)",
              border: `1px solid ${delta > 0 ? "rgba(107,143,94,0.5)" : "rgba(194,91,86,0.5)"}`,
              color: delta > 0 ? "#8FC47D" : "#E07070",
              borderRadius: 20,
              padding: "3px 10px",
              fontSize: 12,
              fontWeight: 700,
              animation: "delta-fade 1.8s ease forwards",
              whiteSpace: "nowrap",
            }}>
              {delta > 0 ? "+" : ""}{delta} {emoji}
            </span>
          ))}
        </div>

        {/* Right: Age +1 button */}
        <div style={{ flex: "0 0 auto", display: "flex", flexDirection: "column", alignItems: "center", gap: 4 }}>
          <button
            onClick={onAgeUp}
            onMouseEnter={() => setBtnHover(true)}
            onMouseLeave={() => setBtnHover(false)}
            style={{
              background: btnHover ? "#CEB882" : GOLD,
              border: "none",
              borderRadius: 50,
              padding: "20px 48px",
              color: MAROON,
              fontSize: 20,
              fontWeight: 800,
              cursor: "pointer",
              letterSpacing: 0.5,
              boxShadow: btnHover
                ? "0 6px 24px rgba(184,160,112,0.45)"
                : "0 4px 16px rgba(184,160,112,0.3)",
              transition: "background 150ms ease, box-shadow 150ms ease",
              whiteSpace: "nowrap",
            }}
          >
            ⚡ Age +1
          </button>
          <span style={{ fontSize: 10, color: "rgba(245,240,232,0.4)", letterSpacing: 0.5 }}>
            or press Space
          </span>
          <div style={{ display: "flex", gap: 6, marginTop: 6 }}>
            {[5, 10].map(n => (
              <button key={n} onClick={() => {
                if (batchAgeUp) {
                  // batchAgeUp uses store's timeMultiplier setting
                  for (let i = 0; i < n; i++) onAgeUp();
                } else {
                  for (let i = 0; i < n; i++) onAgeUp();
                }
              }} style={{ padding: "4px 10px", borderRadius: 20, fontSize: 10, fontWeight: 700, background: "rgba(255,255,255,0.1)", color: "rgba(245,240,232,0.7)", border: "1px solid rgba(255,255,255,0.2)", cursor: "pointer" }}>
                {n}x
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Life context strip */}
      <div style={{
        background: "rgba(92,32,40,0.06)",
        padding: "6px 28px",
        fontSize: 12,
        color: TEXT_MUTED,
        letterSpacing: 0.2,
        marginBottom: 0,
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
      }}>
        <span>{career.emoji} {career.label} · {education.emoji} {education.label}</span>
        <span style={{ fontSize: 11, fontStyle: "italic", opacity: 0.7 }}>
          {[
            "Every choice matters.", "You only get one shot.", "The story continues...",
            "Fortune favors the bold.", "What will you do next?", "Time waits for no one.",
            "Make it count.", "Live without regret.", "Your legacy is being written.",
            "Another year wiser.", "The world is watching.", "What happens next?",
          ][age % 12]}
        </span>
      </div>
    </div>
  );
}

function LifeDashboard() {
  const career = useGameStore((s) => s.career);
  const education = useGameStore((s) => s.education);
  const relationship = useGameStore((s) => s.relationship);
  const currentJob = useGameStore((s) => s.currentJob);
  const children = useGameStore((s) => s.children) || [];
  const partner = useGameStore((s) => s.partner);
  const money = useGameStore((s) => s.money);
  const netWorth = useGameStore((s) => s.netWorth);
  const age = useGameStore((s) => s.age);
  const stats = useGameStore((s) => s.stats);
  const eventLog = useGameStore((s) => s.eventLog) || [];
  const socialAccounts = useGameStore((s) => s.socialAccounts) || {};
  const specialCareerCurrent = useGameStore((s) => s.specialCareerCurrent);
  const specialCareerIsActive = useGameStore((s) => s.specialCareerIsActive);
  const specialCareerRank = useGameStore((s) => s.specialCareerRank) || 0;
  const lawsuits = useGameStore((s) => s.lawsuits) || [];
  const proHobbyProgress = useGameStore((s) => s.proHobbyProgress) || {};

  const totalFollowers = Object.values(socialAccounts).reduce((sum, a) => sum + (a.followers || 0), 0);
  const activeHobbies = Object.keys(proHobbyProgress).length;

  const cards = [
    {
      label: "Career",
      emoji: currentJob ? "💼" : career.emoji,
      value: currentJob ? currentJob.title : career.label,
      detail: currentJob && currentJob.baseSalary ? `${fmt(currentJob.baseSalary)}/yr` : null,
      color: STAT_SMARTS,
    },
    {
      label: "Education",
      emoji: education.emoji,
      value: education.label,
      detail: null,
      color: STAT_HAPPY,
    },
    {
      label: "Relationship",
      emoji: "❤️",
      value: partner ? partner.name : (relationship || "Single"),
      detail: null,
      color: STAT_LOOKS,
    },
    {
      label: "Family",
      emoji: "👨‍👩‍👧",
      value: `${children.length} ${children.length === 1 ? "child" : "children"}`,
      detail: null,
      color: SUCCESS_GREEN,
    },
    {
      label: "Finances",
      emoji: "💰",
      value: money < 0 ? `-$${fmt(Math.abs(money))}` : `$${fmt(money)}`,
      detail: netWorth != null ? `Net worth: $${fmt(netWorth)}` : null,
      color: money < 0 ? STAT_HEALTH : SUCCESS_GREEN,
    },
    {
      label: "Events",
      emoji: "📖",
      value: `${eventLog.length} ${eventLog.length === 1 ? "event" : "events"}`,
      detail: "life experiences",
      color: STAT_SMARTS,
    },
    ...(totalFollowers > 0 ? [{ label: "Social", emoji: "📱", value: totalFollowers >= 1_000_000 ? `${(totalFollowers/1_000_000).toFixed(1)}M followers` : totalFollowers >= 1000 ? `${(totalFollowers/1000).toFixed(1)}K followers` : `${totalFollowers} followers`, detail: `${Object.keys(socialAccounts).length} platforms`, color: STAT_LOOKS }] : []),
    ...(specialCareerIsActive && specialCareerCurrent ? [{ label: "Special Career", emoji: specialCareerCurrent.emoji || "⭐", value: `${specialCareerCurrent.title}`, detail: specialCareerCurrent.ranks?.[specialCareerRank] || "Active", color: WARN_AMBER }] : []),
    ...(lawsuits.length > 0 ? [{ label: "Lawsuits", emoji: "⚖️", value: `${lawsuits.filter(l=>l.status==="won").length}W / ${lawsuits.filter(l=>l.status==="lost").length}L`, detail: `${lawsuits.length} total cases`, color: STAT_SMARTS }] : []),
    ...(activeHobbies > 0 ? [{ label: "Hobbies", emoji: "🎨", value: `${activeHobbies} pro ${activeHobbies === 1 ? "hobby" : "hobbies"}`, detail: "actively practicing", color: SUCCESS_GREEN }] : []),
  ];

  const FLAVOR = [
    "Every year writes a new page.",
    "The story continues...",
    "Life unfolds one year at a time.",
    "Fortune favors the bold.",
    "Your choices define you.",
    "Another year older, another year wiser.",
  ];

  let banner;
  if (stats && stats.health < 30) {
    banner = "⚠️ Your health is dangerously low. Take care of yourself.";
  } else if (stats && stats.happiness < 25) {
    banner = "😢 You seem deeply unhappy. Something needs to change.";
  } else if (money < 0) {
    banner = "💸 You're in debt. Watch your spending.";
  } else {
    banner = FLAVOR[age % 6];
  }

  return (
    <div style={{ marginBottom: 16 }}>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12, marginBottom: 16 }}>
        {cards.map((c) => (
          <div
            key={c.label}
            style={{
              background: CARD_WHITE,
              border: `1px solid ${CARD_BORDER}`,
              borderLeft: `3px solid ${c.color}`,
              borderRadius: 16,
              padding: 18,
              boxShadow: "0 2px 12px rgba(90,60,40,0.06)",
            }}
          >
            <div style={{ fontSize: 10, letterSpacing: 1.5, textTransform: "uppercase", color: TEXT_MUTED, marginBottom: 6 }}>
              {c.emoji} {c.label}
            </div>
            <div style={{ fontSize: 18, fontWeight: 800, color: c.color, fontFamily: '"Cormorant Garamond", serif', lineHeight: 1.2 }}>
              {c.value}
            </div>
            {c.detail && (
              <div style={{ fontSize: 12, color: TEXT_MUTED, marginTop: 4 }}>{c.detail}</div>
            )}
          </div>
        ))}
      </div>
      <div
        style={{
          background: "rgba(184,160,112,0.08)",
          border: "1px solid rgba(184,160,112,0.25)",
          borderRadius: 12,
          padding: "10px 16px",
          fontSize: 13,
          color: TEXT_BODY,
          fontStyle: "italic",
          marginBottom: 16,
        }}
      >
        {banner}
      </div>
    </div>
  );
}

export default function AnotherLife() {
  const mobile = useIsMobile();
  const wide = useIsWide();
  const [phase, setPhase] = useState(PHASES.BIRTH);
  const [tab, setTab] = useState("life");
  const [born, setBorn] = useState(false);
  const [alert, setAlert] = useState(null);

  const startNewGame = useGameStore((s) => s.startNewGame);
  const ageUp = useGameStore((s) => s.ageUp);
  const isAlive = useGameStore((s) => s.isAlive);
  const pendingEvent = useGameStore((s) => s.pendingEvent);
  const name = useGameStore((s) => s.name);
  const country = useGameStore((s) => s.country);
  const flag = useGameStore((s) => s.flag);
  const hydrate = useGameStore((s) => s.hydrate);
  const syncToCloud = useGameStore((s) => s.syncToCloud);
  const loadFromCloud = useGameStore((s) => s.loadFromCloud);
  const hydrated = useGameStore((s) => s.hydrated);
  const resetLife = useGameStore((s) => s.resetLife);

  useEffect(() => { hydrate(); }, []);

  // Auto-dismiss the notification toast (death is handled separately).
  useEffect(() => {
    if (!alert) return;
    const t = setTimeout(() => setAlert(null), 2600);
    return () => clearTimeout(t);
  }, [alert]);

  useEffect(() => {
    if (hydrated && name && isAlive) {
      setPhase(PHASES.LIFE);
      setBorn(true);
    }
  }, [hydrated, name, isAlive]);

  // Keyboard shortcut: Space to age up on desktop.
  useEffect(() => {
    if (!wide) return;
    const handleKey = (e) => {
      if (phase !== PHASES.LIFE) return;
      if (e.code === "Space" && e.target === document.body) {
        e.preventDefault();
        handleAgeUp();
      }
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [wide, phase]);

  // Lock body scroll on desktop so columns scroll independently.
  useEffect(() => {
    if (wide) {
      document.documentElement.style.overflow = "hidden";
      document.documentElement.style.height = "100%";
      document.body.style.overflow = "hidden";
      document.body.style.height = "100%";
    } else {
      document.documentElement.style.overflow = "";
      document.documentElement.style.height = "";
      document.body.style.overflow = "";
      document.body.style.height = "";
    }
    return () => {
      document.documentElement.style.overflow = "";
      document.documentElement.style.height = "";
      document.body.style.overflow = "";
      document.body.style.height = "";
    };
  }, [wide]);

  const showAlert = useCallback((result) => {
    if (!result) return;
    const title = result.title || (result.ok ? "Success" : result.reason ? "Cannot" : "Result");
    const msg = result.outcome || result.reason || "";
    setAlert({ title, msg, emoji: result.emoji });
    if (result.died) {
      setTimeout(() => { setAlert(null); setPhase(PHASES.DEATH); }, 1500);
    }
  }, []);

  const applyStartingTraits = useGameStore((s) => s.applyStartingTraits);
  const handleBorn = () => { startNewGame(); setBorn(true); };
  const handleBegin = (traitId) => {
    if (traitId) applyStartingTraits([traitId]);
    setPhase(PHASES.LIFE);
    setTab("life");
  };
  const handleAgeUp = () => {
    const result = ageUp();
    if (!result) return;
    if (result.died) { setPhase(PHASES.DEATH); }
    else if (result.hasEvent) { setPhase(PHASES.EVENT); }
  };
  const handleEventContinue = (died) => {
    if (died) { setPhase(PHASES.DEATH); } else { setPhase(PHASES.LIFE); }
  };
  const handleViewRecap = () => setPhase(PHASES.RECAP);
  const handlePlayAgain = () => { resetLife(); setBorn(false); setPhase(PHASES.BIRTH); setTab("life"); };
  const handleSave = async () => {
    const ok = await syncToCloud();
    if (ok) { setAlert({ title: "Saved", msg: "Game saved to cloud! ✅", emoji: "💾" }); }
    else { setAlert({ title: "Saved Locally", msg: "Saved on this device. Cloud sync unavailable.", emoji: "💾" }); }
  };
  const handleLoad = async () => {
    const loaded = await loadFromCloud();
    if (loaded) { setPhase(PHASES.LIFE); setBorn(true); setAlert({ title: "Loaded", msg: "Game loaded from cloud! ✅", emoji: "📂" }); }
    else { setAlert({ title: "No Save", msg: "No cloud save found.", emoji: "❌" }); }
  };

  // Alert toast position: bottom-center on desktop, top-center on mobile.
  const alertStyle = wide
    ? { position: "fixed", bottom: 48, left: "50%", transform: "translateX(-50%)", zIndex: 2000, background: CARD_WHITE, border: `1px solid ${CARD_BORDER}`, borderRadius: 12, padding: "12px 20px", maxWidth: 340, textAlign: "center", boxShadow: "0 8px 32px rgba(90,60,40,0.12)", cursor: "pointer" }
    : { position: "fixed", top: 20, left: "50%", transform: "translateX(-50%)", zIndex: 2000, background: CARD_WHITE, border: `1px solid ${CARD_BORDER}`, borderRadius: 12, padding: "12px 20px", maxWidth: 340, textAlign: "center", boxShadow: "0 8px 32px rgba(90,60,40,0.12)", cursor: "pointer" };

  // ── DESKTOP FULL-SCREEN LAYOUT ───────────────────────────────────────────
  if (wide) {
    return (
      <div style={{ width: "100vw", height: "100vh", overflow: "hidden", background: CREAM, fontFamily: '-apple-system, "SF Pro Text", system-ui, sans-serif', color: TEXT_DARK, display: "flex", flexDirection: "column" }}>
        <style>{`
          @import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,400;0,600;0,700;1,400&family=Playfair+Display:ital,wght@0,700;1,700&display=swap');
          @keyframes fade-up { from { opacity:0; transform:translateY(20px); } to { opacity:1; transform:translateY(0); } }
          @keyframes btn-pulse { 0%,100% { box-shadow:0 4px 16px rgba(92,32,40,0.25); } 50% { box-shadow:0 4px 28px rgba(92,32,40,0.4); } }
          @keyframes stat-flash { 0% { background: transparent; } 30% { background: rgba(92,32,40,0.12); } 100% { background: transparent; } }
          @keyframes delta-fade { 0% { opacity:0; transform:translateY(-6px) scale(0.9); } 15% { opacity:1; transform:translateY(0) scale(1); } 75% { opacity:1; } 100% { opacity:0; transform:translateY(4px); } }
          * { box-sizing: border-box; }
          body { margin: 0; background: ${CREAM}; }
        `}</style>

        {alert && (
          <div style={alertStyle} onClick={() => setAlert(null)}>
            <div style={{ fontSize: 14, fontWeight: 700, color: TEXT_DARK, marginBottom: 4 }}>{alert.emoji} {alert.title}</div>
            <div style={{ fontSize: 13, color: TEXT_BODY }}>{alert.msg}</div>
          </div>
        )}

        {/* EVENT overlay — fixed on top of columns, columns dim underneath */}
        {phase === PHASES.EVENT && (
          <div style={{ position: "fixed", inset: 0, zIndex: 500, display: "flex", alignItems: "center", justifyContent: "center" }}>
            <div style={{ position: "absolute", inset: 0, background: "rgba(30,15,10,0.55)", backdropFilter: "blur(2px)" }} />
            <div style={{ position: "relative", zIndex: 1, width: "100%", maxWidth: 520, padding: "0 16px" }}>
              <EventScreen onContinue={handleEventContinue} wide={wide} />
            </div>
          </div>
        )}

        {phase === PHASES.BIRTH && (
          <div style={{ flex: 1, display: "flex", alignItems: "center", justifyContent: "center" }}>
            <BirthScreen onBorn={handleBorn} onBegin={handleBegin} born={born} charData={born ? { name, country, flag } : null} mobile={false} />
          </div>
        )}

        {(phase === PHASES.LIFE || phase === PHASES.EVENT) && (
          <div style={{ flex: 1, display: "grid", gridTemplateColumns: "260px 1fr 320px", height: "100vh", overflow: "hidden" }}>
            {/* Left sidebar */}
            <div className="game-col" style={{ height: "100vh", overflowY: "auto", borderRight: `1px solid ${CARD_BORDER}`, background: CARD_WHITE }}>
              <div style={{ padding: "16px 12px" }}>
                <CharacterSidebar tab={tab} onSelect={setTab} onSave={handleSave} onLoad={handleLoad} />
              </div>
            </div>

            {/* Center panel */}
            <div className="game-col" style={{ height: "100vh", overflowY: "auto", padding: "20px 20px 32px" }}>
              <AgeHero onAgeUp={handleAgeUp} />
              {tab === "life" && <LifeDashboard />}
              {tab === "job" && <JobPanel showAlert={showAlert} />}
              {tab === "assets" && <AssetsPanel showAlert={showAlert} />}
              {tab === "relationships" && <RelationshipsPanel showAlert={showAlert} />}
              {tab === "activities" && <ActivitiesPanel showAlert={showAlert} />}
              {tab === "achievements" && <AchievementsPanel />}
              <div style={{ textAlign: "center", marginTop: 16, paddingBottom: 8 }}>
                <span style={{ fontSize: 11, color: TEXT_BODY, opacity: 0.45, letterSpacing: "0.05em" }}>Press Space to age</span>
              </div>
            </div>

            {/* Right log */}
            <div className="game-col" style={{ height: "100vh", overflowY: "auto", borderLeft: `1px solid ${CARD_BORDER}`, background: CARD_WHITE }}>
              <div style={{ padding: "16px 12px" }}>
                <LifeLog />
              </div>
            </div>
          </div>
        )}

        {phase === PHASES.DEATH && (
          <div style={{ flex: 1, display: "flex", alignItems: "center", justifyContent: "center" }}>
            <DeathScreen onViewRecap={handleViewRecap} mobile={false} />
          </div>
        )}

        {phase === PHASES.RECAP && (
          <div style={{ flex: 1, overflowY: "auto" }}>
            <RecapScreen onPlayAgain={handlePlayAgain} mobile={false} />
          </div>
        )}
      </div>
    );
  }

  // ── MOBILE LAYOUT (unchanged) ────────────────────────────────────────────
  const containerStyle = {
    minHeight: "100vh",
    background: CREAM,
    fontFamily: '-apple-system, "SF Pro Text", system-ui, sans-serif',
    color: TEXT_DARK,
    display: "flex",
    justifyContent: "center",
    alignItems: "flex-start",
    padding: phase === PHASES.BIRTH ? 0 : "24px 16px",
    paddingBottom: phase === PHASES.LIFE ? 80 : 24,
  };

  return (
    <div style={containerStyle}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,400;0,600;0,700;1,400&family=Playfair+Display:ital,wght@0,700;1,700&display=swap');
        @keyframes fade-up { from { opacity:0; transform:translateY(20px); } to { opacity:1; transform:translateY(0); } }
        @keyframes btn-pulse { 0%,100% { box-shadow:0 4px 16px rgba(92,32,40,0.25); } 50% { box-shadow:0 4px 28px rgba(92,32,40,0.4); } }
        @keyframes stat-flash { 0% { background: transparent; } 30% { background: rgba(92,32,40,0.12); } 100% { background: transparent; } }
        @keyframes delta-fade { 0% { opacity:0; transform:translateY(-6px) scale(0.9); } 15% { opacity:1; transform:translateY(0) scale(1); } 75% { opacity:1; } 100% { opacity:0; transform:translateY(4px); } }
        * { box-sizing: border-box; }
        body { margin: 0; background: ${CREAM}; }
      `}</style>

      {alert && (
        <div style={alertStyle} onClick={() => setAlert(null)}>
          <div style={{ fontSize: 14, fontWeight: 700, color: TEXT_DARK, marginBottom: 4 }}>{alert.emoji} {alert.title}</div>
          <div style={{ fontSize: 13, color: TEXT_BODY }}>{alert.msg}</div>
        </div>
      )}

      {phase === PHASES.BIRTH && (
        <BirthScreen onBorn={handleBorn} onBegin={handleBegin} born={born} charData={born ? { name, country, flag } : null} mobile={mobile} />
      )}

      {phase === PHASES.LIFE && (
        <div style={{ width: "100%", maxWidth: 520 }}>
          {tab === "achievements" && <AchievementsPanel />}
          {tab === "life" && (
            <div>
              <LifeMainPanel mobile={mobile} showAlert={showAlert} />
              <div style={{ textAlign: "center", margin: "24px 0" }}>
                <button onClick={handleAgeUp} style={{ background: MAROON, border: "none", borderRadius: 50, padding: mobile ? "14px 32px" : "16px 48px", color: CREAM, fontSize: mobile ? 16 : 20, fontWeight: 700, cursor: "pointer", boxShadow: "0 4px 16px rgba(92,32,40,0.25)", animation: "btn-pulse 2s infinite" }}>⚡ Age +1</button>
              </div>
              <div style={{ display: "flex", gap: 8, justifyContent: "center", marginBottom: 24 }}>
                <button onClick={handleSave} style={{ background: CARD_WHITE, border: `1px solid ${CARD_BORDER}`, borderRadius: 10, padding: "8px 16px", color: TEXT_BODY, fontSize: 12, fontWeight: 600, cursor: "pointer" }}>💾 Save</button>
                <button onClick={handleLoad} style={{ background: CARD_WHITE, border: `1px solid ${CARD_BORDER}`, borderRadius: 10, padding: "8px 16px", color: TEXT_BODY, fontSize: 12, fontWeight: 600, cursor: "pointer" }}>📂 Load</button>
              </div>
            </div>
          )}
          {tab === "job" && <JobPanel showAlert={showAlert} />}
          {tab === "assets" && <AssetsPanel showAlert={showAlert} />}
          {tab === "relationships" && <RelationshipsPanel showAlert={showAlert} />}
          {tab === "activities" && <ActivitiesPanel showAlert={showAlert} />}
          {tab === "achievements" && <AchievementsPanel />}
        </div>
      )}

      {phase === PHASES.EVENT && (
        <div style={{ width: "100%", maxWidth: 520 }}>
          <EventScreen onContinue={handleEventContinue} wide={false} />
        </div>
      )}

      {phase === PHASES.DEATH && (
        <div style={{ display: "flex", alignItems: "center", justifyContent: "center", minHeight: "100vh", width: "100%" }}>
          <DeathScreen onViewRecap={handleViewRecap} mobile={mobile} />
        </div>
      )}

      {phase === PHASES.RECAP && (
        <RecapScreen onPlayAgain={handlePlayAgain} mobile={mobile} />
      )}

      <TabBar active={tab} onSelect={setTab} phase={phase} />
    </div>
  );
}
