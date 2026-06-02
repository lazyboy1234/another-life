// Vector illustrations ported from mobile (react-native-svg → HTML SVG)

const GOLD = "#B8A070";
const GOLD_DEEP = "#8A7040";
const INK_SOFT = "#4A4540";
const INK_MUTED = "#8A8070";
const MAROON = "#5C2028";
const CREAM = "#F5F0E8";

export function OrnamentDivider({ width = 200 }) {
  return (
    <svg width={width} height={20} viewBox="0 0 200 20" fill="none" style={{ display: "block", margin: "0 auto" }}>
      <path d="M10 10 L80 10" stroke={GOLD_DEEP} strokeWidth={0.8} strokeLinecap="round" />
      <path d="M120 10 L190 10" stroke={GOLD_DEEP} strokeWidth={0.8} strokeLinecap="round" />
      <g fill={GOLD_DEEP}>
        <circle cx="100" cy="10" r="2.5" />
        <path d="M100 4 Q95 7 90 10 Q95 13 100 16 Q105 13 110 10 Q105 7 100 4Z" opacity="0.65" />
      </g>
      <circle cx="82" cy="10" r="1.4" fill={GOLD_DEEP} />
      <circle cx="118" cy="10" r="1.4" fill={GOLD_DEEP} />
    </svg>
  );
}

export function CornerOrnaments() {
  return (
    <>
      <svg style={{ position: "absolute", top: 16, left: 16 }} width="32" height="32" viewBox="0 0 32 32" fill="none">
        <path d="M2 2 L24 2 M2 2 L2 24" stroke={GOLD_DEEP} strokeWidth="1" />
        <path d="M2 8 L16 8 M8 2 L8 16" stroke={GOLD_DEEP} strokeWidth="0.6" opacity="0.6" />
        <circle cx="8" cy="8" r="2" fill={GOLD_DEEP} opacity="0.8" />
        <path d="M4 4 L6 2 L8 4 L6 6 Z" fill={GOLD_DEEP} opacity="0.4" />
      </svg>
      <svg style={{ position: "absolute", top: 16, right: 16, transform: "scaleX(-1)" }} width="32" height="32" viewBox="0 0 32 32" fill="none">
        <path d="M2 2 L24 2 M2 2 L2 24" stroke={GOLD_DEEP} strokeWidth="1" />
        <path d="M2 8 L16 8 M8 2 L8 16" stroke={GOLD_DEEP} strokeWidth="0.6" opacity="0.6" />
        <circle cx="8" cy="8" r="2" fill={GOLD_DEEP} opacity="0.8" />
        <path d="M4 4 L6 2 L8 4 L6 6 Z" fill={GOLD_DEEP} opacity="0.4" />
      </svg>
      <svg style={{ position: "absolute", bottom: 16, left: 16, transform: "scaleY(-1)" }} width="32" height="32" viewBox="0 0 32 32" fill="none">
        <path d="M2 2 L24 2 M2 2 L2 24" stroke={GOLD_DEEP} strokeWidth="1" />
        <path d="M2 8 L16 8 M8 2 L8 16" stroke={GOLD_DEEP} strokeWidth="0.6" opacity="0.6" />
        <circle cx="8" cy="8" r="2" fill={GOLD_DEEP} opacity="0.8" />
      </svg>
      <svg style={{ position: "absolute", bottom: 16, right: 16, transform: "scale(-1,-1)" }} width="32" height="32" viewBox="0 0 32 32" fill="none">
        <path d="M2 2 L24 2 M2 2 L2 24" stroke={GOLD_DEEP} strokeWidth="1" />
        <path d="M2 8 L16 8 M8 2 L8 16" stroke={GOLD_DEEP} strokeWidth="0.6" opacity="0.6" />
        <circle cx="8" cy="8" r="2" fill={GOLD_DEEP} opacity="0.8" />
      </svg>
    </>
  );
}

function hash(s) {
  let h = 2166136261;
  for (let i = 0; i < String(s).length; i++) {
    h = (h ^ String(s).charCodeAt(i)) * 16777619 >>> 0;
  }
  return h;
}
function rnd(seed, salt = 0) {
  const x = Math.sin((seed + salt) * 9999) * 10000;
  return x - Math.floor(x);
}

export function Portrait({ seed = "luna", age = 8, size = 168 }) {
  const h = hash(String(seed));
  const skinTones = ["#F0CFA9", "#E0B080", "#9C6840", "#F4D8B5", "#C68A5C"];
  const hairColors = ["#2A1810", "#4A2818", "#7C4A22", "#B8854A", "#D9A86B", "#5C1E12"];
  const bgColors = ["#3A2E22", "#1F2E2A", "#2E1F2E", "#2A2218", "#1F2A36"];

  const skin = skinTones[Math.floor(rnd(h, 1) * skinTones.length)];
  const hairColor = hairColors[Math.floor(rnd(h, 2) * hairColors.length)];
  const bg = bgColors[Math.floor(rnd(h, 3) * bgColors.length)];
  const eyeColor = ["#4A3520", "#2E4A6E", "#3E5E3A", "#5C2A1A"][Math.floor(rnd(h, 7) * 4)];

  const baby = age <= 2;
  const elder = age > 50;
  const headY = baby ? 88 : 78;
  const headR = baby ? 56 : 50;

  return (
    <svg width={size} height={size * 1.2} viewBox="0 0 200 240" style={{ display: "block", margin: "0 auto", borderRadius: 6, border: `3px solid ${GOLD_DEEP}`, boxShadow: "0 8px 24px rgba(60,30,10,0.35)" }}>
      <defs>
        <radialGradient id={`bgGrad-${h}`} cx="50%" cy="40%" r="70%">
          <stop offset="0%" stopColor={bg} stopOpacity="0.8" />
          <stop offset="100%" stopColor="#0a0805" />
        </radialGradient>
      </defs>
      <rect width="200" height="240" fill={`url(#bgGrad-${h})`} />
      {!baby && <ellipse cx="100" cy={195} rx={55} ry={45} fill={elder ? "#D4A574" : "#4A3520"} />}
      <circle cx="100" cy={headY} r={headR} fill={skin} />
      {!baby && <path d={`M${100 - headR + 5} ${headY - 10} Q100 ${headY - headR - 15} ${100 + headR - 5} ${headY - 10}`} fill={hairColor} />}
      {baby && (
        <g>
          <circle cx="88" cy={headY - 20} r="4" fill={hairColor} opacity="0.6" />
          <circle cx="100" cy={headY - 24} r="5" fill={hairColor} opacity="0.7" />
          <circle cx="112" cy={headY - 20} r="4" fill={hairColor} opacity="0.6" />
        </g>
      )}
      <circle cx="88" cy={headY - 4} r={baby ? 6 : 5} fill="white" />
      <circle cx="112" cy={headY - 4} r={baby ? 6 : 5} fill="white" />
      <circle cx="88" cy={headY - 4} r={baby ? 3.5 : 3} fill={eyeColor} />
      <circle cx="112" cy={headY - 4} r={baby ? 3.5 : 3} fill={eyeColor} />
      <circle cx="78" cy={headY + 8} r="8" fill="#E8A090" opacity="0.25" />
      <circle cx="122" cy={headY + 8} r="8" fill="#E8A090" opacity="0.25" />
      <path d={`M92 ${headY + 16} Q100 ${headY + 22} 108 ${headY + 16}`} stroke={INK_SOFT} strokeWidth="1.5" fill="none" />
      {elder && (
        <g stroke={INK_MUTED} strokeWidth="0.5" opacity="0.4">
          <path d={`M82 ${headY - 14} Q88 ${headY - 16} 94 ${headY - 14}`} fill="none" />
          <path d={`M106 ${headY - 14} Q112 ${headY - 16} 118 ${headY - 14}`} fill="none" />
        </g>
      )}
    </svg>
  );
}

export function EventScene({ kind = "garden", width = 300, height = 120 }) {
  const scenes = {
    garden: { sky: "#8BA888", ground: "#5C7A55", accent: "#D4B070" },
    harbor: { sky: "#6B8CA8", ground: "#2E4870", accent: "#D4B070" },
    market: { sky: "#C9986A", ground: "#8A6328", accent: "#F4D88A" },
    school: { sky: "#A8B8C8", ground: "#4A5568", accent: "#D4B070" },
    love: { sky: "#C88A8A", ground: "#6E1F2A", accent: "#F4D88A" },
    work: { sky: "#8A9AAA", ground: "#3A4A5A", accent: "#D4B070" },
    cafe: { sky: "#C9B89A", ground: "#6E5A3A", accent: "#F4D88A" },
    mountain: { sky: "#7A9AAA", ground: "#4A6A5A", accent: "#D4B070" },
    wealth: { sky: "#2A2218", ground: "#1A1208", accent: "#D4B070" },
    born: { sky: "#F4E6C0", ground: "#E8DCC4", accent: "#D4B070" },
    blossom: { sky: "#C8A8B8", ground: "#8A6878", accent: "#F4D88A" },
    elder: { sky: "#A89888", ground: "#6E5A4A", accent: "#D4B070" },
  };
  const s = scenes[kind] || scenes.garden;
  return (
    <svg width={width} height={height} viewBox={`0 0 ${width} ${height}`} style={{ display: "block", margin: "0 auto", borderRadius: 8 }}>
      <rect width={width} height={height * 0.6} fill={s.sky} />
      <rect y={height * 0.6} width={width} height={height * 0.4} fill={s.ground} />
      <circle cx={width * 0.8} cy={height * 0.25} r={12} fill={s.accent} opacity="0.6" />
      <path d={`M0 ${height * 0.55} Q${width * 0.3} ${height * 0.45} ${width * 0.5} ${height * 0.58} Q${width * 0.7} ${height * 0.65} ${width} ${height * 0.55}`} fill={s.ground} opacity="0.7" />
    </svg>
  );
}

export function SectionIllustration({ name, size = 80 }) {
  const scenes = {
    career: (
      <g>
        <rect x="15" y="45" width="25" height="20" rx="3" fill="#00bcd4" stroke="#006064" strokeWidth="2" />
        <path d="M22 45 L22 40 Q27.5 35 33 40 L33 45" fill="none" stroke="#006064" strokeWidth="2" />
        <path d="M50 30 L50 65 M44 30 L56 30 M46 38 L54 38" stroke="#00bcd4" strokeWidth="2" fill="none" />
        <path d="M62 70 L62 40 L68 35 L74 40 L74 70 M78 70 L78 50 L82 47 L86 50 L86 70 M58 70 L90 70" fill="#004d40" stroke="#006064" strokeWidth="1.5" />
      </g>
    ),
    crime: (
      <g>
        <g stroke="#ffd700" strokeWidth="2.5" fill="none">
          <path d="M15 25 L15 75 M25 25 L25 75 M35 25 L35 75 M10 25 L40 25 M10 75 L40 75" />
        </g>
        <circle cx="65" cy="45" r="12" fill="#ffd700" />
        <rect x="57" y="50" width="16" height="6" fill="#333" rx="2" />
        <rect x="55" y="65" width="22" height="14" rx="2" fill="#2e7d32" stroke="#1b5e20" strokeWidth="1.5" />
      </g>
    ),
    relationships: (
      <g>
        <circle cx="30" cy="45" r="12" fill="#e91e63" stroke="#880e4f" strokeWidth="2" />
        <circle cx="70" cy="45" r="12" fill="#f06292" stroke="#880e4f" strokeWidth="2" />
        <path d="M45 55 L50 65 L55 55 Q50 45 45 55 Z" fill="#ff1744" />
      </g>
    ),
    activities: (
      <g>
        <rect x="12" y="40" width="20" height="20" rx="3" fill="#9c27b0" stroke="#4a148c" strokeWidth="2" />
        <circle cx="18" cy="46" r="1.5" fill="#fff" />
        <circle cx="22" cy="50" r="1.5" fill="#fff" />
        <circle cx="26" cy="54" r="1.5" fill="#fff" />
        <path d="M75 65 L78 40 L81 40 L84 65 Z" fill="none" stroke="#ce93d8" strokeWidth="2" />
        <path d="M73 65 L86 65" stroke="#ce93d8" strokeWidth="2" />
      </g>
    ),
    wealth: (
      <g>
        <path d="M20 35 Q20 25 30 25 Q40 25 40 35 Q40 45 30 45 Q20 45 20 55 Q20 65 30 65 Q40 65 40 55" fill="none" stroke="#4caf50" strokeWidth="3" />
        <path d="M30 22 L30 68" stroke="#4caf50" strokeWidth="2" />
        <path d="M55 70 L55 45 L75 35 L95 45 L95 70 Z" fill="#388e3c" stroke="#1b5e20" strokeWidth="2" />
        <circle cx="65" cy="80" r="5" fill="#ffd700" stroke="#f9a825" strokeWidth="1.5" />
        <circle cx="75" cy="82" r="5" fill="#ffd700" stroke="#f9a825" strokeWidth="1.5" />
      </g>
    ),
    politics: (
      <g>
        <path d="M30 40 Q50 15 70 40 L70 45 L30 45 Z" fill="#1565c0" stroke="#0d47a1" strokeWidth="2" />
        <rect x="35" y="45" width="5" height="20" fill="#1976d2" />
        <rect x="47" y="45" width="5" height="20" fill="#1976d2" />
        <rect x="59" y="45" width="5" height="20" fill="#1976d2" />
        <rect x="28" y="65" width="44" height="5" fill="#0d47a1" />
        <path d="M78 30 L78 60 M78 30 L92 35 L78 40" fill="#d32f2f" stroke="#b71c1c" strokeWidth="1.5" />
      </g>
    ),
    fame: (
      <g>
        <path d="M50 15 L53 25 L64 25 L55 31 L58 42 L50 36 L42 42 L45 31 L36 25 L47 25 Z" fill="#ff9800" stroke="#e65100" strokeWidth="1.5" />
        <rect x="48" y="50" width="4" height="20" fill="#757575" />
        <circle cx="50" cy="48" r="6" fill="#424242" stroke="#616161" strokeWidth="1.5" />
        <circle cx="25" cy="80" r="3" fill="#ff9800" />
        <circle cx="75" cy="80" r="2.5" fill="#ffb74d" />
      </g>
    ),
    sports: (
      <g>
        <path d="M35 30 L35 55 L30 60 L40 60 Z" fill="#ffeb3b" stroke="#f57f17" strokeWidth="2" />
        <rect x="28" y="22" width="14" height="8" rx="2" fill="#fdd835" stroke="#f57f17" strokeWidth="1.5" />
        <path d="M60 40 Q70 30 80 40 Q80 55 70 60 Q60 55 60 40 Z" fill="#795548" stroke="#4e342e" strokeWidth="2" />
        <path d="M63 42 L77 58 M63 58 L77 42" stroke="#fff" strokeWidth="1.5" />
      </g>
    ),
    royalty: (
      <g>
        <path d="M30 45 L35 25 L40 40 L50 20 L60 40 L65 25 L70 45 Z" fill="#ffd700" stroke="#ff8f00" strokeWidth="2" />
        <rect x="30" y="45" width="40" height="6" rx="2" fill="#ffab00" />
        <rect x="48" y="55" width="4" height="30" fill="#8d6e63" />
        <circle cx="50" cy="53" r="4" fill="#ffd700" />
      </g>
    ),
    education: (
      <g>
        <path d="M25 35 L50 25 L75 35 L50 45 Z" fill="#333" stroke="#111" strokeWidth="1.5" />
        <rect x="45" y="35" width="10" height="4" fill="#333" />
        <path d="M70 37 L70 55" stroke="#ffd700" strokeWidth="1.5" />
        <rect x="20" y="55" width="18" height="22" rx="2" fill="#1565c0" stroke="#0d47a1" strokeWidth="1.5" />
        <rect x="24" y="58" width="18" height="22" rx="2" fill="#1976d2" stroke="#0d47a1" strokeWidth="1.5" />
        <rect x="28" y="61" width="18" height="22" rx="2" fill="#1e88e5" stroke="#0d47a1" strokeWidth="1.5" />
      </g>
    ),
    mafia: (
      <g>
        <path d="M30 50 Q30 35 50 35 Q70 35 70 50 L70 52 L30 52 Z" fill="#212121" stroke="#111" strokeWidth="1.5" />
        <rect x="25" y="52" width="50" height="4" rx="1" fill="#333" />
        <rect x="60" y="60" width="25" height="4" rx="2" fill="#795548" />
        <circle cx="87" cy="62" r="3" fill="#ff6e40" />
        <rect x="15" y="70" width="35" height="16" rx="2" fill="#2e7d32" stroke="#1b5e20" strokeWidth="1.5" />
      </g>
    ),
  };
  const scene = scenes[name];
  return (
    <svg width={size} height={size} viewBox="0 0 100 100" style={{ display: "block" }}>
      <defs>
        <radialGradient id={`secBg-${name}`} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#ffffff" stopOpacity="0.05" />
          <stop offset="100%" stopColor="#000000" stopOpacity="0" />
        </radialGradient>
      </defs>
      <circle cx="50" cy="50" r="50" fill={`url(#secBg-${name})`} />
      {scene || (
        <g>
          <path d="M50 20 L52 28 L60 28 L54 33 L56 40 L50 36 L44 40 L46 33 L40 28 L48 28 Z" fill="#b388ff" />
        </g>
      )}
    </svg>
  );
}

export function GoldRule({ label }) {
  return (
    <div style={{ display: "flex", alignItems: "center", gap: 10, margin: "16px 0" }}>
      <div style={{ flex: 1, height: 1, background: GOLD, opacity: 0.5 }} />
      {label && <span style={{ textTransform: "uppercase", letterSpacing: 2.5, fontWeight: 600, fontSize: 10, color: INK_MUTED }}>{label}</span>}
      <div style={{ flex: 1, height: 1, background: GOLD, opacity: 0.5 }} />
    </div>
  );
}

// ─── Tombstone (Death Screen) ────────────────────────────────────────────────

export function Tombstone({ size = 160 }) {
  return (
    <svg width={size} height={size * 1.2} viewBox="0 0 160 192" style={{ display: "block", margin: "0 auto" }}>
      <defs>
        <radialGradient id="tombBg" cx="50%" cy="30%" r="60%">
          <stop offset="0%" stopColor="#2A2218" stopOpacity="0.3" />
          <stop offset="100%" stopColor="#0a0805" stopOpacity="0.6" />
        </radialGradient>
      </defs>
      <rect width="160" height="192" fill="url(#tombBg)" rx="8" />
      {/* Ground */}
      <path d="M0 165 Q40 158 80 162 Q120 166 160 160 L160 192 L0 192 Z" fill="#3A5A30" opacity="0.7" />
      <path d="M0 170 Q50 164 100 168 Q140 172 160 166 L160 192 L0 192 Z" fill="#2A4A20" />
      {/* Tombstone */}
      <path d="M50 165 L50 85 Q50 60 80 60 Q110 60 110 85 L110 165 Z" fill="#8A8070" stroke="#6A6050" strokeWidth="1.5" />
      <path d="M55 165 L55 88 Q55 67 80 67 Q105 67 105 88 L105 165 Z" fill="#9A9080" />
      {/* Cross */}
      <rect x="76" y="78" width="8" height="40" fill={GOLD_DEEP} rx="1" />
      <rect x="66" y="90" width="28" height="8" fill={GOLD_DEEP} rx="1" />
      {/* RIP text */}
      <text x="80" y="140" textAnchor="middle" fill={GOLD_DEEP} fontSize="10" fontFamily="serif" fontStyle="italic">R.I.P.</text>
      {/* Flowers */}
      <circle cx="42" cy="162" r="4" fill="#C88A8A" opacity="0.8" />
      <circle cx="38" cy="158" r="3" fill="#D4A0A0" opacity="0.7" />
      <circle cx="46" cy="158" r="3" fill="#B07070" opacity="0.7" />
      <path d="M42 162 L42 172" stroke="#5A7A50" strokeWidth="1.5" />
      <circle cx="118" cy="160" r="4" fill="#C8A888" opacity="0.8" />
      <circle cx="114" cy="156" r="3" fill="#D4B898" opacity="0.7" />
      <path d="M118 160 L118 170" stroke="#5A7A50" strokeWidth="1.5" />
      {/* Moon */}
      <circle cx="130" cy="30" r="12" fill="#F4E6C0" opacity="0.8" />
      <circle cx="134" cy="28" r="10" fill="#2A2218" opacity="0.6" />
      {/* Stars */}
      <circle cx="30" cy="20" r="1.5" fill="#F4E6C0" opacity="0.6" />
      <circle cx="50" cy="35" r="1" fill="#F4E6C0" opacity="0.4" />
      <circle cx="20" cy="45" r="1.2" fill="#F4E6C0" opacity="0.5" />
      <circle cx="140" cy="50" r="1" fill="#F4E6C0" opacity="0.4" />
    </svg>
  );
}

// ─── Open Book (Recap Screen) ────────────────────────────────────────────────

export function OpenBook({ size = 140 }) {
  return (
    <svg width={size} height={size * 0.7} viewBox="0 0 200 140" style={{ display: "block", margin: "0 auto" }}>
      {/* Left page */}
      <path d="M20 20 L95 25 L95 125 L20 120 Z" fill="#FFF8F0" stroke="#C8B898" strokeWidth="1.5" />
      {/* Right page */}
      <path d="M105 25 L180 20 L180 120 L105 125 Z" fill="#FFF8F0" stroke="#C8B898" strokeWidth="1.5" />
      {/* Spine */}
      <path d="M95 25 Q100 20 105 25 L105 125 Q100 130 95 125 Z" fill="#D4C4A8" stroke="#B8A888" strokeWidth="1" />
      {/* Text lines left */}
      <line x1="30" y1="40" x2="85" y2="42" stroke="#C8B898" strokeWidth="1" opacity="0.6" />
      <line x1="30" y1="52" x2="80" y2="54" stroke="#C8B898" strokeWidth="1" opacity="0.5" />
      <line x1="30" y1="64" x2="82" y2="66" stroke="#C8B898" strokeWidth="1" opacity="0.6" />
      <line x1="30" y1="76" x2="75" y2="78" stroke="#C8B898" strokeWidth="1" opacity="0.4" />
      <line x1="30" y1="88" x2="83" y2="90" stroke="#C8B898" strokeWidth="1" opacity="0.5" />
      <line x1="30" y1="100" x2="70" y2="102" stroke="#C8B898" strokeWidth="1" opacity="0.4" />
      {/* Text lines right */}
      <line x1="115" y1="42" x2="170" y2="40" stroke="#C8B898" strokeWidth="1" opacity="0.6" />
      <line x1="115" y1="54" x2="165" y2="52" stroke="#C8B898" strokeWidth="1" opacity="0.5" />
      <line x1="115" y1="66" x2="168" y2="64" stroke="#C8B898" strokeWidth="1" opacity="0.6" />
      <line x1="115" y1="78" x2="160" y2="76" stroke="#C8B898" strokeWidth="1" opacity="0.4" />
      <line x1="115" y1="90" x2="167" y2="88" stroke="#C8B898" strokeWidth="1" opacity="0.5" />
      {/* Bookmark ribbon */}
      <path d="M155 18 L155 45 L160 40 L165 45 L165 18" fill={MAROON} opacity="0.8" />
      {/* Decorative initial */}
      <text x="35" y="42" fill={GOLD_DEEP} fontSize="14" fontFamily="serif" fontWeight="bold" opacity="0.7">T</text>
    </svg>
  );
}

// ─── Trophy (Achievements) ───────────────────────────────────────────────────

export function Trophy({ size = 80 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 80 80" style={{ display: "block", margin: "0 auto" }}>
      {/* Cup */}
      <path d="M25 15 L55 15 L52 45 Q50 55 40 55 Q30 55 28 45 Z" fill={GOLD} stroke={GOLD_DEEP} strokeWidth="1.5" />
      {/* Handles */}
      <path d="M25 20 Q15 20 15 30 Q15 38 25 38" fill="none" stroke={GOLD_DEEP} strokeWidth="2" />
      <path d="M55 20 Q65 20 65 30 Q65 38 55 38" fill="none" stroke={GOLD_DEEP} strokeWidth="2" />
      {/* Stem */}
      <rect x="37" y="55" width="6" height="10" fill={GOLD_DEEP} />
      {/* Base */}
      <ellipse cx="40" cy="68" rx="14" ry="4" fill={GOLD_DEEP} />
      <ellipse cx="40" cy="66" rx="12" ry="3" fill={GOLD} />
      {/* Star */}
      <path d="M40 24 L42 30 L48 30 L43 34 L45 40 L40 36 L35 40 L37 34 L32 30 L38 30 Z" fill="#FFF8E0" opacity="0.9" />
      {/* Shine */}
      <path d="M30 20 Q32 18 34 20" stroke="#FFF8E0" strokeWidth="1" fill="none" opacity="0.6" />
    </svg>
  );
}

// ─── Quill Pen (Writing/Events) ──────────────────────────────────────────────

export function QuillPen({ size = 60 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 60 60" style={{ display: "block", margin: "0 auto" }}>
      {/* Feather */}
      <path d="M45 5 Q35 15 30 30 Q28 36 26 40 L28 42 Q32 35 35 25 Q40 12 48 8 Z" fill="#E8DCC4" stroke="#B8A888" strokeWidth="0.8" />
      <path d="M45 5 Q42 10 38 18 Q35 24 32 30" stroke={GOLD_DEEP} strokeWidth="0.5" fill="none" />
      {/* Nib */}
      <path d="M26 40 L24 48 L28 42 Z" fill="#4A3520" />
      <path d="M24 48 L23 52" stroke="#4A3520" strokeWidth="0.8" />
      {/* Ink drops */}
      <circle cx="20" cy="54" r="1.5" fill={MAROON} opacity="0.6" />
      <circle cx="24" cy="56" r="1" fill={MAROON} opacity="0.4" />
    </svg>
  );
}

// ─── Hourglass (Age/Time) ────────────────────────────────────────────────────

export function Hourglass({ size = 60 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 60 80" style={{ display: "block", margin: "0 auto" }}>
      {/* Frame top */}
      <rect x="15" y="5" width="30" height="4" rx="2" fill={GOLD_DEEP} />
      {/* Frame bottom */}
      <rect x="15" y="71" width="30" height="4" rx="2" fill={GOLD_DEEP} />
      {/* Glass top */}
      <path d="M18 9 L18 30 Q18 40 30 40 Q42 40 42 30 L42 9 Z" fill="none" stroke={GOLD} strokeWidth="1.5" />
      {/* Glass bottom */}
      <path d="M18 71 L18 50 Q18 40 30 40 Q42 40 42 50 L42 71 Z" fill="none" stroke={GOLD} strokeWidth="1.5" />
      {/* Sand top */}
      <path d="M22 12 L22 26 Q22 34 30 36 Q38 34 38 26 L38 12 Z" fill="#D4B070" opacity="0.4" />
      {/* Sand bottom */}
      <path d="M22 68 L22 58 Q22 50 30 48 Q38 50 38 58 L38 68 Z" fill="#D4B070" opacity="0.7" />
      {/* Sand stream */}
      <line x1="30" y1="36" x2="30" y2="48" stroke="#D4B070" strokeWidth="1.5" opacity="0.6" />
      {/* Decorative dots */}
      <circle cx="15" cy="40" r="1.5" fill={GOLD_DEEP} opacity="0.5" />
      <circle cx="45" cy="40" r="1.5" fill={GOLD_DEEP} opacity="0.5" />
    </svg>
  );
}

// ─── Scroll (Event Banner) ───────────────────────────────────────────────────

export function Scroll({ size = 200, children }) {
  return (
    <div style={{ position: "relative", display: "inline-block" }}>
      <svg width={size} height={size * 0.4} viewBox="0 0 200 80" style={{ display: "block" }}>
        {/* Scroll body */}
        <path d="M15 15 L185 15 L185 65 L15 65 Z" fill="#FFF8F0" stroke="#C8B898" strokeWidth="1" />
        {/* Top curl */}
        <path d="M10 15 Q10 5 20 5 L180 5 Q190 5 190 15" fill="none" stroke="#C8B898" strokeWidth="1.5" />
        <ellipse cx="10" cy="15" rx="5" ry="8" fill="#E8DCC4" stroke="#C8B898" strokeWidth="1" />
        <ellipse cx="190" cy="15" rx="5" ry="8" fill="#E8DCC4" stroke="#C8B898" strokeWidth="1" />
        {/* Bottom curl */}
        <path d="M10 65 Q10 75 20 75 L180 75 Q190 75 190 65" fill="none" stroke="#C8B898" strokeWidth="1.5" />
        <ellipse cx="10" cy="65" rx="5" ry="8" fill="#E8DCC4" stroke="#C8B898" strokeWidth="1" />
        <ellipse cx="190" cy="65" rx="5" ry="8" fill="#E8DCC4" stroke="#C8B898" strokeWidth="1" />
      </svg>
    </div>
  );
}

// ─── Crown (Royalty/Achievement) ─────────────────────────────────────────────

export function Crown({ size = 60 }) {
  return (
    <svg width={size} height={size * 0.7} viewBox="0 0 60 42" style={{ display: "block", margin: "0 auto" }}>
      <path d="M8 30 L12 10 L20 22 L30 5 L40 22 L48 10 L52 30 Z" fill={GOLD} stroke={GOLD_DEEP} strokeWidth="1.5" />
      <rect x="8" y="30" width="44" height="6" rx="2" fill={GOLD_DEEP} />
      <circle cx="12" cy="10" r="2.5" fill="#FFF8E0" />
      <circle cx="30" cy="5" r="3" fill="#FFF8E0" />
      <circle cx="48" cy="10" r="2.5" fill="#FFF8E0" />
      <circle cx="20" cy="34" r="2" fill={MAROON} opacity="0.8" />
      <circle cx="30" cy="34" r="2.5" fill="#2E4A6E" opacity="0.8" />
      <circle cx="40" cy="34" r="2" fill={MAROON} opacity="0.8" />
    </svg>
  );
}

// ─── Compass Rose (Life Direction) ───────────────────────────────────────────

export function CompassRose({ size = 80 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 80 80" style={{ display: "block", margin: "0 auto" }}>
      <circle cx="40" cy="40" r="35" fill="none" stroke={GOLD} strokeWidth="1" opacity="0.5" />
      <circle cx="40" cy="40" r="28" fill="none" stroke={GOLD_DEEP} strokeWidth="0.5" opacity="0.3" />
      {/* N */}
      <path d="M40 8 L44 25 L40 20 L36 25 Z" fill={MAROON} />
      {/* S */}
      <path d="M40 72 L44 55 L40 60 L36 55 Z" fill={GOLD_DEEP} opacity="0.6" />
      {/* E */}
      <path d="M72 40 L55 44 L60 40 L55 36 Z" fill={GOLD_DEEP} opacity="0.6" />
      {/* W */}
      <path d="M8 40 L25 44 L20 40 L25 36 Z" fill={GOLD_DEEP} opacity="0.6" />
      {/* Center */}
      <circle cx="40" cy="40" r="4" fill={GOLD_DEEP} />
      <circle cx="40" cy="40" r="2" fill={GOLD} />
      {/* Tick marks */}
      <line x1="40" y1="6" x2="40" y2="10" stroke={GOLD_DEEP} strokeWidth="1" />
      <line x1="40" y1="70" x2="40" y2="74" stroke={GOLD_DEEP} strokeWidth="1" />
      <line x1="6" y1="40" x2="10" y2="40" stroke={GOLD_DEEP} strokeWidth="1" />
      <line x1="70" y1="40" x2="74" y2="40" stroke={GOLD_DEEP} strokeWidth="1" />
    </svg>
  );
}

// ─── Heart Locket (Relationships) ────────────────────────────────────────────

export function HeartLocket({ size = 60 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 60 60" style={{ display: "block", margin: "0 auto" }}>
      {/* Chain */}
      <path d="M20 5 Q30 0 40 5" fill="none" stroke={GOLD} strokeWidth="1.5" />
      {/* Heart shape */}
      <path d="M30 52 Q10 35 10 22 Q10 12 20 12 Q30 12 30 22 Q30 12 40 12 Q50 12 50 22 Q50 35 30 52 Z" fill={MAROON} stroke={GOLD_DEEP} strokeWidth="1.5" />
      {/* Inner detail */}
      <path d="M30 45 Q18 33 18 24 Q18 18 24 18 Q30 18 30 24 Q30 18 36 18 Q42 18 42 24 Q42 33 30 45 Z" fill="none" stroke={GOLD} strokeWidth="0.8" opacity="0.5" />
      {/* Keyhole */}
      <circle cx="30" cy="28" r="3" fill={GOLD_DEEP} opacity="0.6" />
      <rect x="29" y="30" width="2" height="6" fill={GOLD_DEEP} opacity="0.6" />
    </svg>
  );
}

// ─── Coin Stack (Wealth) ─────────────────────────────────────────────────────

export function CoinStack({ size = 60 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 60 60" style={{ display: "block", margin: "0 auto" }}>
      {/* Stack */}
      <ellipse cx="30" cy="50" rx="16" ry="5" fill={GOLD_DEEP} />
      <rect x="14" y="45" width="32" height="5" fill={GOLD} />
      <ellipse cx="30" cy="45" rx="16" ry="5" fill={GOLD} stroke={GOLD_DEEP} strokeWidth="0.8" />
      <rect x="14" y="38" width="32" height="7" fill={GOLD} />
      <ellipse cx="30" cy="38" rx="16" ry="5" fill="#D4C070" stroke={GOLD_DEEP} strokeWidth="0.8" />
      <rect x="14" y="31" width="32" height="7" fill="#D4C070" />
      <ellipse cx="30" cy="31" rx="16" ry="5" fill="#E4D080" stroke={GOLD_DEEP} strokeWidth="0.8" />
      {/* Top coin detail */}
      <circle cx="30" cy="31" r="8" fill="none" stroke={GOLD_DEEP} strokeWidth="0.8" />
      <text x="30" y="34" textAnchor="middle" fill={GOLD_DEEP} fontSize="8" fontFamily="serif" fontWeight="bold">§</text>
      {/* Floating coin */}
      <ellipse cx="42" cy="18" rx="8" ry="3" fill={GOLD} stroke={GOLD_DEEP} strokeWidth="0.8" transform="rotate(-15 42 18)" />
    </svg>
  );
}

// ─── Decorative Page Border ──────────────────────────────────────────────────

export function PageBorder({ width = "100%", height = 8 }) {
  return (
    <svg width={width} height={height} viewBox="0 0 400 8" preserveAspectRatio="none" style={{ display: "block", width: "100%" }}>
      <path d="M0 4 Q25 0 50 4 Q75 8 100 4 Q125 0 150 4 Q175 8 200 4 Q225 0 250 4 Q275 8 300 4 Q325 0 350 4 Q375 8 400 4" fill="none" stroke={GOLD} strokeWidth="1" opacity="0.4" />
      <circle cx="0" cy="4" r="2" fill={GOLD_DEEP} opacity="0.5" />
      <circle cx="200" cy="4" r="2.5" fill={GOLD_DEEP} opacity="0.6" />
      <circle cx="400" cy="4" r="2" fill={GOLD_DEEP} opacity="0.5" />
    </svg>
  );
}
