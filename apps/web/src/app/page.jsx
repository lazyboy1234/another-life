"use client";
import { useCallback, useEffect, useRef, useState } from "react";
import { OrnamentDivider, CornerOrnaments, Portrait, EventScene, SectionIllustration, GoldRule, Tombstone, OpenBook, Trophy, QuillPen, Hourglass, Crown, CompassRose, HeartLocket, CoinStack, PageBorder } from "./Illustrations";
import { useGameStore, CAREER_LEVELS, EDUCATION_LEVELS, RELATIONSHIP_STATUS } from "./store/gameStore";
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
  if (born && charData) {
    return (
      <div style={{ minHeight: "100vh", background: CREAM, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", padding: "48px 24px", fontFamily: '"Cormorant Garamond", serif' }}>
        <div style={{ textAlign: "center" }}>
          <Portrait seed={charData.name} age={0} size={120} />
          <div style={{ marginTop: 16 }}><OrnamentDivider width={160} /></div>
          <div style={{ fontSize: 28, fontWeight: 600, color: TEXT_DARK, marginBottom: 4, marginTop: 12 }}>{charData.name}</div>
          <div style={{ fontSize: 15, fontStyle: "italic", color: TEXT_BODY, marginBottom: 32 }}>{charData.flag} {charData.country}</div>
          <button onClick={onBegin} style={{ width: "100%", maxWidth: 280, padding: "18px 32px", background: MAROON, color: CREAM, border: "none", borderRadius: 12, fontSize: 20, fontWeight: 700, cursor: "pointer", boxShadow: "0 4px 16px rgba(92,32,40,0.25)" }}>Begin this Life</button>
          <div style={{ marginTop: 16 }}>
            <button onClick={onBorn} style={{ background: "none", border: "none", color: GOLD, fontSize: 13, letterSpacing: 2, textTransform: "uppercase", cursor: "pointer", fontWeight: 600 }}>↻ Reroll</button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div style={{ minHeight: "100vh", background: CREAM, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", padding: "48px 24px", fontFamily: '"Cormorant Garamond", serif', position: "relative" }}>
      <CornerOrnaments />
      <div style={{ width: "100%", maxWidth: 440, textAlign: "center" }}>
        <div style={{ marginBottom: 20, display: "flex", justifyContent: "center" }}><Logo size={mobile ? 76 : 92} /></div>
        <div style={{ fontSize: 13, letterSpacing: 4, textTransform: "uppercase", color: GOLD, marginBottom: 16, fontWeight: 500 }}>A Storybook Life Simulator</div>
        <div style={{ marginBottom: 32 }}>
          <div style={{ fontSize: mobile ? 40 : 56, fontWeight: 700, color: TEXT_DARK, lineHeight: 1.1, fontFamily: '"Playfair Display", serif' }}>Another</div>
          <div style={{ fontSize: mobile ? 40 : 56, fontWeight: 700, fontStyle: "italic", color: MAROON, lineHeight: 1.1, fontFamily: '"Playfair Display", serif' }}>Life</div>
        </div>
        <OrnamentDivider width={200} />
        <div style={{ fontSize: 18, fontStyle: "italic", color: TEXT_BODY, lineHeight: 1.6, marginBottom: 48, marginTop: 20 }}>Every life is a small painting.<br />Step into one not your own.</div>
        <button onClick={onBorn} style={{ width: "100%", maxWidth: 320, padding: "20px 32px", background: MAROON, color: CREAM, border: "none", borderRadius: 12, fontSize: 20, fontWeight: 700, cursor: "pointer", boxShadow: "0 4px 16px rgba(92,32,40,0.25)" }}>Begin a Random Life</button>
      </div>
      <div style={{ position: "absolute", bottom: 32, fontSize: 12, letterSpacing: 3, color: GOLD, opacity: 0.6, textTransform: "uppercase" }}>— Volume I —</div>
    </div>
  );
}

function LifeMainPanel({ mobile }) {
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

  const [selectedPerson, setSelectedPerson] = useState(null);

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
          <div style={{ color: TEXT_BODY, fontSize: 13, marginBottom: 8 }}>Mood: {Math.round(partner.mood || 0)}%</div>
          <div style={{ display: "flex", flexWrap: "wrap", gap: 6 }}>
            {PARTNER_ACTIONS.map((a) => (
              <ActionBtn key={a} label={a} onClick={() => showAlert(interactPartner?.(a))} small />
            ))}
          </div>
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

function ActivitiesPanel({ showAlert }) {
  const [sub, setSub] = useState("activities_main");
  const age = useGameStore((s) => s.age);
  const stats = useGameStore((s) => s.stats);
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
        <SectionCard>
          <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 12 }}>
            <span style={{ color: TEXT_BODY, fontSize: 13 }}>Karma: {karma}</span>
            <span style={{ color: TEXT_BODY, fontSize: 13 }}>Notoriety: {notoriety}</span>
            <span style={{ color: TEXT_BODY, fontSize: 13 }}>Wanted: {wantedLevel}</span>
            <span style={{ color: TEXT_BODY, fontSize: 13 }}>Record: {criminalRecord.length}</span>
          </div>
        </SectionCard>
        <SectionCard title="Crimes">
          {availableCrimes.map((crime) => (
            <div key={crime.id} onClick={() => showAlert(commitCrime?.(crime.id))} style={{ padding: "10px 0", borderBottom: `1px solid ${CARD_BORDER}`, cursor: "pointer" }}>
              <div style={{ color: TEXT_DARK, fontSize: 14, fontWeight: 600 }}>{crime.name}</div>
              <div style={{ color: TEXT_BODY, fontSize: 12 }}>${crime.lootRange[0].toLocaleString()}–${crime.lootRange[1].toLocaleString()}</div>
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
    </div>
  );
}

function EventScreen({ onContinue }) {
  const pendingEvent = useGameStore((s) => s.pendingEvent);
  const age = useGameStore((s) => s.age);
  const resolveEvent = useGameStore((s) => s.resolveEvent);
  const isAlive = useGameStore((s) => s.isAlive);
  const [phase, setPhase] = useState("question");
  const [selectedIdx, setSelectedIdx] = useState(null);
  const [choiceData, setChoiceData] = useState(null);
  const [died, setDied] = useState(false);

  if (!pendingEvent && phase === "question") return null;
  const ev = pendingEvent || {};
  const choiceColors = [MAROON, STAT_SMARTS, STAT_HEALTH, SUCCESS_GREEN];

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
    onContinue(died);
  };

  return (
    <div style={{ width: "100%", maxWidth: 520 }}>
      <EventScene kind={age < 13 ? "school" : age < 20 ? "blossom" : age < 40 ? "garden" : age < 60 ? "work" : "elder"} width={320} height={80} />
      <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 20, marginTop: 16 }}>
        <span style={{ fontSize: 28 }}>{ev.emoji}</span>
        <div>
          <div style={{ color: TEXT_MUTED, fontSize: 11, fontWeight: 600, letterSpacing: 3, textTransform: "uppercase" }}>Age {age} · Life Event</div>
          <div style={{ fontSize: 20, fontWeight: 800, color: TEXT_DARK, marginTop: 2, fontFamily: '"Cormorant Garamond", serif' }}>{ev.title}</div>
        </div>
      </div>

      <SectionCard>
        <div style={{ color: TEXT_BODY, fontSize: 15, lineHeight: 1.65 }}>{ev.description}</div>
      </SectionCard>

      {phase === "question" && ev.choices && (
        <div>
          <div style={{ color: TEXT_MUTED, fontSize: 12, fontWeight: 600, letterSpacing: 2, textTransform: "uppercase", marginBottom: 14 }}>What do you do?</div>
          {ev.choices.map((c, i) => (
            <div key={i} onClick={() => handleChoice(i)} style={{ background: CARD_WHITE, border: `1px solid ${CARD_BORDER}`, borderRadius: 14, padding: 18, marginBottom: 12, cursor: "pointer", display: "flex", alignItems: "flex-start", gap: 14, boxShadow: CARD_SHADOW }}>
              <div style={{ width: 32, height: 32, borderRadius: 16, flexShrink: 0, background: `${choiceColors[i % 4]}18`, border: `1px solid ${choiceColors[i % 4]}`, display: "flex", alignItems: "center", justifyContent: "center", color: choiceColors[i % 4], fontWeight: 800, fontSize: 13 }}>{String.fromCharCode(65 + i)}</div>
              <div style={{ flex: 1 }}>
                <div style={{ fontWeight: 600, fontSize: 15, color: TEXT_DARK, marginBottom: 8 }}>{c.text}</div>
                <div style={{ display: "flex", flexWrap: "wrap", gap: 6 }}>
                  {Object.entries(c.effects || {}).map(([k, v]) => (
                    <EffectPill key={k} label={`${k} ${v > 0 ? "+" : ""}${v}`} positive={v > 0} />
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {phase === "outcome" && choiceData && (
        <div>
          <div style={{ background: died ? "rgba(194,91,86,0.08)" : "rgba(107,143,94,0.08)", border: `1px solid ${died ? "rgba(194,91,86,0.3)" : "rgba(107,143,94,0.3)"}`, borderRadius: 16, padding: 20, marginBottom: 16 }}>
            <div style={{ color: TEXT_BODY, fontSize: 12, fontWeight: 600, letterSpacing: 2, textTransform: "uppercase", marginBottom: 8 }}>{died ? "💀 Fatal Outcome" : "📖 What Happened"}</div>
            <div style={{ fontSize: 15, lineHeight: 1.65, color: TEXT_DARK, marginBottom: 14 }}>{choiceData.outcome || choiceData.text}</div>
            <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
              {Object.entries(choiceData.effects || {}).map(([k, v]) => (
                <EffectPill key={k} label={`${k} ${v > 0 ? "+" : ""}${v}`} positive={v > 0} />
              ))}
            </div>
          </div>
          <button onClick={handleContinue} style={{ width: "100%", background: died ? STAT_HEALTH : MAROON, border: "none", borderRadius: 50, padding: "16px 48px", color: CREAM, fontSize: 16, fontWeight: 700, cursor: "pointer", boxShadow: `0 4px 16px rgba(92,32,40,0.25)` }}>
            {died ? "💀 View Life Recap" : "Continue Life →"}
          </button>
        </div>
      )}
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

      <div style={{ textAlign: "center", paddingBottom: 32 }}>
        <button onClick={onPlayAgain} style={{ width: "100%", background: MAROON, border: "none", borderRadius: 50, padding: "16px 48px", color: CREAM, fontSize: 17, fontWeight: 700, cursor: "pointer", boxShadow: "0 4px 16px rgba(92,32,40,0.25)", marginBottom: 8 }}>🔁 Start Another Life</button>
        <div style={{ color: TEXT_MUTED, fontSize: 12, marginTop: 8 }}>A new soul. A new story. Every time.</div>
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
  return (
    <div>
      <div style={{ background: CARD_WHITE, border: `1px solid ${CARD_BORDER}`, borderRadius: 16, padding: 20, marginBottom: 16, boxShadow: CARD_SHADOW, textAlign: "center" }}>
        <Portrait seed={name} age={age} size={96} />
        <div style={{ fontSize: 20, fontWeight: 800, color: TEXT_DARK, marginTop: 12, fontFamily: '"Cormorant Garamond", serif' }}>{name} {flag}</div>
        <div style={{ fontSize: 13, color: TEXT_MUTED, marginBottom: 10 }}>{country} · {relationship}</div>
        <div style={{ display: "inline-block", background: CREAM, border: `1px solid ${CARD_BORDER}`, borderRadius: 20, padding: "4px 14px", fontSize: 12, color: TEXT_BODY }}>{stageLabel(age)} · Age {age}</div>
      </div>
      <SectionCard title="Life Stats">
        <StatBar label="Health" emoji="❤️" color={STAT_HEALTH} value={stats.health} />
        <StatBar label="Happiness" emoji="😄" color={STAT_HAPPY} value={stats.happiness} />
        <StatBar label="Smarts" emoji="🧠" color={STAT_SMARTS} value={stats.smarts} />
        <StatBar label="Looks" emoji="✨" color={STAT_LOOKS} value={stats.looks} />
      </SectionCard>
      <div style={{ background: CARD_WHITE, border: `1px solid ${CARD_BORDER}`, borderRadius: 16, padding: 16, marginBottom: 16, boxShadow: CARD_SHADOW, display: "flex", justifyContent: "space-between" }}>
        <div><div style={{ color: TEXT_MUTED, fontSize: 11 }}>Cash</div><div style={{ color: SUCCESS_GREEN, fontSize: 16, fontWeight: 800 }}>{fmt(money || 0)}</div></div>
        <div style={{ textAlign: "right" }}><div style={{ color: TEXT_MUTED, fontSize: 11 }}>Net Worth</div><div style={{ color: (netWorth || 0) >= 0 ? TEXT_DARK : STAT_HEALTH, fontSize: 16, fontWeight: 800 }}>{(netWorth || 0) < 0 ? "-" : ""}{fmt(Math.abs(netWorth || 0))}</div></div>
      </div>
      <nav style={{ display: "flex", flexDirection: "column", gap: 6, marginBottom: 16 }}>
        {TABS.map((t) => (
          <button key={t.id} onClick={() => onSelect(t.id)} style={{ display: "flex", alignItems: "center", gap: 12, background: tab === t.id ? MAROON : CARD_WHITE, border: `1px solid ${tab === t.id ? MAROON : CARD_BORDER}`, borderRadius: 12, padding: "12px 16px", color: tab === t.id ? CREAM : TEXT_BODY, fontSize: 14, fontWeight: 600, cursor: "pointer", textAlign: "left", transition: "background 0.15s" }}>
            <span style={{ fontSize: 18 }}>{t.emoji}</span> {t.label}
          </button>
        ))}
      </nav>
      <div style={{ display: "flex", gap: 8 }}>
        <button onClick={onSave} style={{ flex: 1, background: CARD_WHITE, border: `1px solid ${CARD_BORDER}`, borderRadius: 10, padding: "10px", color: TEXT_BODY, fontSize: 12, fontWeight: 600, cursor: "pointer" }}>💾 Save</button>
        <button onClick={onLoad} style={{ flex: 1, background: CARD_WHITE, border: `1px solid ${CARD_BORDER}`, borderRadius: 10, padding: "10px", color: TEXT_BODY, fontSize: 12, fontWeight: 600, cursor: "pointer" }}>📂 Load</button>
      </div>
    </div>
  );
}

function LifeLog({ title = "The Story So Far", limit = 40 }) {
  const lifeMoments = useGameStore((s) => s.lifeMoments) || [];
  const moments = [...lifeMoments].reverse().slice(0, limit);
  return (
    <SectionCard title={title}>
      {moments.length === 0 ? (
        <div style={{ color: TEXT_MUTED, fontSize: 13, textAlign: "center", padding: 16, fontStyle: "italic" }}>Your story begins now. Age up to write the first chapter.</div>
      ) : (
        moments.map((m, i) => (
          <div key={i} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "7px 0", borderBottom: i < moments.length - 1 ? `1px solid ${CARD_BORDER}` : "none" }}>
            <span style={{ color: TEXT_BODY, fontSize: 13 }}>{m.text}</span>
            <span style={{ color: TEXT_MUTED, fontSize: 11, flexShrink: 0, marginLeft: 8 }}>Age {m.age}</span>
          </div>
        ))
      )}
    </SectionCard>
  );
}

function AgeHero({ onAgeUp }) {
  const age = useGameStore((s) => s.age);
  const career = useGameStore((s) => s.career);
  const education = useGameStore((s) => s.education);
  return (
    <div style={{ background: CARD_WHITE, border: `1px solid ${CARD_BORDER}`, borderRadius: 16, padding: "20px 24px", marginBottom: 20, boxShadow: CARD_SHADOW, display: "flex", alignItems: "center", justifyContent: "space-between", gap: 16 }}>
      <div>
        <div style={{ color: GOLD, fontSize: 11, fontWeight: 600, letterSpacing: 3, textTransform: "uppercase" }}>{stageLabel(age)}</div>
        <div style={{ fontSize: 44, fontWeight: 900, lineHeight: 1.05, color: MAROON, fontFamily: '"Cormorant Garamond", serif' }}>Age {age}</div>
        <div style={{ color: TEXT_MUTED, fontSize: 13, marginTop: 4 }}>{career.emoji} {career.label} · {education.emoji} {education.label}</div>
      </div>
      <button onClick={onAgeUp} style={{ background: MAROON, border: "none", borderRadius: 50, padding: "16px 36px", color: CREAM, fontSize: 18, fontWeight: 700, cursor: "pointer", boxShadow: "0 4px 16px rgba(92,32,40,0.25)", animation: "btn-pulse 2s infinite", whiteSpace: "nowrap" }}>⚡ Age +1</button>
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
  const cards = [
    { label: "Career", value: currentJob ? currentJob.title : career.label, emoji: currentJob ? "💼" : career.emoji, color: STAT_SMARTS },
    { label: "Education", value: education.label, emoji: education.emoji, color: STAT_HAPPY },
    { label: "Relationship", value: partner ? partner.name : relationship, emoji: "❤️", color: STAT_LOOKS },
    { label: "Family", value: `${children.length} ${children.length === 1 ? "child" : "children"}`, emoji: "👨‍👩‍👧", color: SUCCESS_GREEN },
  ];
  return (
    <div>
      <GoldRule label="Where Things Stand" />
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12, marginBottom: 16 }}>
        {cards.map((c) => (
          <div key={c.label} style={{ background: CARD_WHITE, border: `1px solid ${CARD_BORDER}`, borderRadius: 14, padding: 16, boxShadow: CARD_SHADOW }}>
            <div style={{ color: TEXT_MUTED, fontSize: 11, letterSpacing: 1, textTransform: "uppercase", marginBottom: 6 }}>{c.emoji} {c.label}</div>
            <div style={{ color: c.color, fontSize: 16, fontWeight: 700 }}>{c.value}</div>
          </div>
        ))}
      </div>
      <div style={{ textAlign: "center", color: TEXT_MUTED, fontSize: 13, fontStyle: "italic", padding: "8px 0" }}>Use the tabs to live your life — or age up to see what fate has written.</div>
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

  useEffect(() => {
    hydrate();
  }, []);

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

  const showAlert = useCallback((result) => {
    if (!result) return;
    const title = result.title || (result.ok ? "Success" : result.reason ? "Cannot" : "Result");
    const msg = result.outcome || result.reason || "";
    setAlert({ title, msg, emoji: result.emoji });
    if (result.died) {
      setTimeout(() => { setAlert(null); setPhase(PHASES.DEATH); }, 1500);
    }
  }, []);

  const handleBorn = () => {
    startNewGame();
    setBorn(true);
  };

  const handleBegin = () => {
    setPhase(PHASES.LIFE);
    setTab("life");
  };

  const handleAgeUp = () => {
    const result = ageUp();
    if (!result) return;
    if (result.died) {
      setPhase(PHASES.DEATH);
    } else if (result.hasEvent) {
      setPhase(PHASES.EVENT);
    }
  };

  const handleEventContinue = (died) => {
    if (died) {
      setPhase(PHASES.DEATH);
    } else {
      setPhase(PHASES.LIFE);
    }
  };

  const handleViewRecap = () => setPhase(PHASES.RECAP);

  const handlePlayAgain = () => {
    resetLife();
    setBorn(false);
    setPhase(PHASES.BIRTH);
    setTab("life");
  };

  const handleSave = async () => {
    const ok = await syncToCloud();
    if (ok) {
      setAlert({ title: "Saved", msg: "Game saved to cloud! ✅", emoji: "💾" });
    } else {
      setAlert({ title: "Saved Locally", msg: "Saved on this device. Cloud sync unavailable.", emoji: "💾" });
    }
  };

  const handleLoad = async () => {
    const loaded = await loadFromCloud();
    if (loaded) {
      setPhase(PHASES.LIFE);
      setBorn(true);
      setAlert({ title: "Loaded", msg: "Game loaded from cloud! ✅", emoji: "📂" });
    } else {
      setAlert({ title: "No Save", msg: "No cloud save found.", emoji: "❌" });
    }
  };

  const containerStyle = {
    minHeight: "100vh",
    background: CREAM,
    fontFamily: '-apple-system, "SF Pro Text", system-ui, sans-serif',
    color: TEXT_DARK,
    display: "flex",
    justifyContent: "center",
    alignItems: "flex-start",
    padding: phase === PHASES.BIRTH ? 0 : "24px 16px",
    paddingBottom: phase === PHASES.LIFE && !wide ? 80 : 24,
  };

  return (
    <div style={containerStyle}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,400;0,600;0,700;1,400&family=Playfair+Display:ital,wght@0,700;1,700&display=swap');
        @keyframes fade-up { from { opacity:0; transform:translateY(20px); } to { opacity:1; transform:translateY(0); } }
        @keyframes btn-pulse { 0%,100% { box-shadow:0 4px 16px rgba(92,32,40,0.25); } 50% { box-shadow:0 4px 28px rgba(92,32,40,0.4); } }
        * { box-sizing: border-box; }
        body { margin: 0; background: ${CREAM}; }
      `}</style>

      {alert && (
        <div style={{ position: "fixed", top: 20, left: "50%", transform: "translateX(-50%)", zIndex: 2000, background: CARD_WHITE, border: `1px solid ${CARD_BORDER}`, borderRadius: 12, padding: "12px 20px", maxWidth: 340, textAlign: "center", boxShadow: "0 8px 32px rgba(90,60,40,0.12)" }} onClick={() => setAlert(null)}>
          <div style={{ fontSize: 14, fontWeight: 700, color: TEXT_DARK, marginBottom: 4 }}>{alert.emoji} {alert.title}</div>
          <div style={{ fontSize: 13, color: TEXT_BODY }}>{alert.msg}</div>
        </div>
      )}

      {phase === PHASES.BIRTH && (
        <BirthScreen onBorn={handleBorn} onBegin={handleBegin} born={born} charData={born ? { name, country, flag } : null} mobile={mobile} />
      )}

      {phase === PHASES.LIFE && wide && (
        <div style={{ width: "100%", maxWidth: 1240, display: "grid", gridTemplateColumns: "300px minmax(0, 1fr) 340px", gap: 24, alignItems: "start" }}>
          <div style={{ position: "sticky", top: 24 }}>
            <CharacterSidebar tab={tab} onSelect={setTab} onSave={handleSave} onLoad={handleLoad} />
          </div>
          <div>
            <AgeHero onAgeUp={handleAgeUp} />
            {tab === "life" && <LifeDashboard />}
            {tab === "job" && <JobPanel showAlert={showAlert} />}
            {tab === "assets" && <AssetsPanel showAlert={showAlert} />}
            {tab === "relationships" && <RelationshipsPanel showAlert={showAlert} />}
            {tab === "activities" && <ActivitiesPanel showAlert={showAlert} />}
          </div>
          <div style={{ position: "sticky", top: 24 }}>
            <LifeLog />
          </div>
        </div>
      )}

      {phase === PHASES.LIFE && !wide && (
        <div style={{ width: "100%", maxWidth: 520 }}>
          {tab === "life" && (
            <div>
              <LifeMainPanel mobile={mobile} />
              <div style={{ textAlign: "center", margin: "24px 0" }}>
                <button onClick={handleAgeUp} style={{ background: MAROON, border: "none", borderRadius: 50, padding: mobile ? "14px 32px" : "16px 48px", color: CREAM, fontSize: mobile ? 16 : 20, fontWeight: 700, cursor: "pointer", boxShadow: "0 4px 16px rgba(92,32,40,0.25)", animation: "btn-pulse 2s infinite" }}>
                  ⚡ Age +1
                </button>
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
        </div>
      )}

      {phase === PHASES.EVENT && (
        <div style={{ width: "100%", maxWidth: 520 }}>
          <EventScreen onContinue={handleEventContinue} />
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

      {!wide && <TabBar active={tab} onSelect={setTab} phase={phase} />}
    </div>
  );
}
