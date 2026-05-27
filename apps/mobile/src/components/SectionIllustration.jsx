import React from 'react';
import Svg, { Circle, Rect, Path, G, Defs, RadialGradient, Stop } from 'react-native-svg';

const scenes = {
  career: (
    <G>
      <Rect x="15" y="45" width="25" height="20" rx="3" fill="#00bcd4" stroke="#006064" strokeWidth="2" />
      <Path d="M22 45 L22 40 Q27.5 35 33 40 L33 45" fill="none" stroke="#006064" strokeWidth="2" />
      <Path d="M50 30 L50 65 M44 30 L56 30 M46 38 L54 38" stroke="#00bcd4" strokeWidth="2" fill="none" />
      <Path d="M62 70 L62 40 L68 35 L74 40 L74 70 M78 70 L78 50 L82 47 L86 50 L86 70 M58 70 L90 70" fill="#004d40" stroke="#006064" strokeWidth="1.5" />
    </G>
  ),
  crime: (
    <G>
      <G stroke="#ffd700" strokeWidth="2.5" fill="none">
        <Path d="M15 25 L15 75 M25 25 L25 75 M35 25 L35 75 M10 25 L40 25 M10 75 L40 75" />
      </G>
      <Circle cx="65" cy="45" r="12" fill="#ffd700" />
      <Rect x="57" y="50" width="16" height="6" fill="#333" rx="2" />
      <Rect x="55" y="65" width="22" height="14" rx="2" fill="#2e7d32" stroke="#1b5e20" strokeWidth="1.5" />
      <Path d="M60 72 Q66 68 72 72" stroke="#ffd700" strokeWidth="1.5" fill="none" />
    </G>
  ),
  relationships: (
    <G>
      <Circle cx="30" cy="45" r="12" fill="#e91e63" stroke="#880e4f" strokeWidth="2" />
      <Circle cx="70" cy="45" r="12" fill="#f06292" stroke="#880e4f" strokeWidth="2" />
      <Path d="M45 55 L50 65 L55 55 Q50 45 45 55 Z" fill="#ff1744" />
    </G>
  ),
  activities: (
    <G>
      <Rect x="12" y="40" width="20" height="20" rx="3" fill="#9c27b0" stroke="#4a148c" strokeWidth="2" />
      <Circle cx="18" cy="46" r="1.5" fill="#fff" />
      <Circle cx="22" cy="50" r="1.5" fill="#fff" />
      <Circle cx="26" cy="54" r="1.5" fill="#fff" />
      <Rect x="42" y="48" width="20" height="5" rx="2" fill="#7b1fa2" />
      <Circle cx="40" cy="50" r="5" fill="#9c27b0" stroke="#4a148c" strokeWidth="1.5" />
      <Circle cx="64" cy="50" r="5" fill="#9c27b0" stroke="#4a148c" strokeWidth="1.5" />
      <Path d="M75 65 L78 40 L81 40 L84 65 Z" fill="none" stroke="#ce93d8" strokeWidth="2" />
      <Path d="M73 65 L86 65" stroke="#ce93d8" strokeWidth="2" />
    </G>
  ),
  wealth: (
    <G>
      <Path d="M20 35 Q20 25 30 25 Q40 25 40 35 Q40 45 30 45 Q20 45 20 55 Q20 65 30 65 Q40 65 40 55" fill="none" stroke="#4caf50" strokeWidth="3" />
      <Path d="M30 22 L30 68" stroke="#4caf50" strokeWidth="2" />
      <Path d="M55 70 L55 45 L75 35 L95 45 L95 70 Z" fill="#388e3c" stroke="#1b5e20" strokeWidth="2" />
      <Path d="M70 70 L70 55 L80 55 L80 70" fill="#1b5e20" />
      <Circle cx="65" cy="80" r="5" fill="#ffd700" stroke="#f9a825" strokeWidth="1.5" />
      <Circle cx="75" cy="82" r="5" fill="#ffd700" stroke="#f9a825" strokeWidth="1.5" />
    </G>
  ),
  politics: (
    <G>
      <Path d="M30 40 Q50 15 70 40 L70 45 L30 45 Z" fill="#1565c0" stroke="#0d47a1" strokeWidth="2" />
      <Rect x="35" y="45" width="5" height="20" fill="#1976d2" />
      <Rect x="47" y="45" width="5" height="20" fill="#1976d2" />
      <Rect x="59" y="45" width="5" height="20" fill="#1976d2" />
      <Rect x="28" y="65" width="44" height="5" fill="#0d47a1" />
      <Path d="M78 30 L78 60 M78 30 L92 35 L78 40" fill="#d32f2f" stroke="#b71c1c" strokeWidth="1.5" />
    </G>
  ),
  fame: (
    <G>
      <Path d="M50 15 L53 25 L64 25 L55 31 L58 42 L50 36 L42 42 L45 31 L36 25 L47 25 Z" fill="#ff9800" stroke="#e65100" strokeWidth="1.5" />
      <Rect x="48" y="50" width="4" height="20" fill="#757575" />
      <Circle cx="50" cy="48" r="6" fill="#424242" stroke="#616161" strokeWidth="1.5" />
      <Circle cx="25" cy="80" r="3" fill="#ff9800" />
      <Circle cx="35" cy="85" r="2.5" fill="#ffb74d" />
      <Circle cx="65" cy="83" r="3" fill="#ff9800" />
      <Circle cx="75" cy="80" r="2.5" fill="#ffb74d" />
      <Circle cx="50" cy="87" r="2" fill="#ffe0b2" />
    </G>
  ),
  sports: (
    <G>
      <Path d="M35 30 L35 55 L30 60 L40 60 Z" fill="#ffeb3b" stroke="#f57f17" strokeWidth="2" />
      <Rect x="28" y="22" width="14" height="8" rx="2" fill="#fdd835" stroke="#f57f17" strokeWidth="1.5" />
      <Path d="M25 60 L45 60" stroke="#f57f17" strokeWidth="2" />
      <Path d="M60 40 Q70 30 80 40 Q80 55 70 60 Q60 55 60 40 Z" fill="#795548" stroke="#4e342e" strokeWidth="2" />
      <Path d="M63 42 L77 58 M63 58 L77 42" stroke="#fff" strokeWidth="1.5" />
      <Path d="M70 70 L75 70 L75 85 L70 85 Z" fill="#1565c0" />
      <Path d="M68 75 L77 75" stroke="#fff" strokeWidth="2" />
    </G>
  ),
  royalty: (
    <G>
      <Path d="M30 45 L35 25 L40 40 L50 20 L60 40 L65 25 L70 45 Z" fill="#ffd700" stroke="#ff8f00" strokeWidth="2" />
      <Rect x="30" y="45" width="40" height="6" rx="2" fill="#ffab00" />
      <Rect x="48" y="55" width="4" height="30" fill="#8d6e63" />
      <Circle cx="50" cy="53" r="4" fill="#ffd700" />
      <Path d="M15 60 L15 90 L25 90 L25 85 L20 85 L20 60 Z" fill="#5d4037" stroke="#3e2723" strokeWidth="1.5" />
      <Rect x="13" y="58" width="14" height="5" fill="#4e342e" />
    </G>
  ),
  education: (
    <G>
      <Path d="M25 35 L50 25 L75 35 L50 45 Z" fill="#333" stroke="#111" strokeWidth="1.5" />
      <Rect x="45" y="35" width="10" height="4" fill="#333" />
      <Path d="M70 37 L70 55" stroke="#ffd700" strokeWidth="1.5" />
      <Rect x="20" y="55" width="18" height="22" rx="2" fill="#1565c0" stroke="#0d47a1" strokeWidth="1.5" />
      <Rect x="24" y="58" width="18" height="22" rx="2" fill="#1976d2" stroke="#0d47a1" strokeWidth="1.5" />
      <Rect x="28" y="61" width="18" height="22" rx="2" fill="#1e88e5" stroke="#0d47a1" strokeWidth="1.5" />
      <Circle cx="72" cy="72" r="8" fill="#f44336" />
      <Path d="M72 65 L72 72 M70 67 L74 67" stroke="#2e7d32" strokeWidth="1.5" />
    </G>
  ),
  mafia: (
    <G>
      <Path d="M30 50 Q30 35 50 35 Q70 35 70 50 L70 52 L30 52 Z" fill="#212121" stroke="#111" strokeWidth="1.5" />
      <Rect x="25" y="52" width="50" height="4" rx="1" fill="#333" />
      <Rect x="60" y="60" width="25" height="4" rx="2" fill="#795548" />
      <Circle cx="87" cy="62" r="3" fill="#ff6e40" />
      <Rect x="15" y="70" width="35" height="16" rx="2" fill="#2e7d32" stroke="#1b5e20" strokeWidth="1.5" />
      <Circle cx="32" cy="78" r="5" fill="none" stroke="#a5d6a7" strokeWidth="1" />
      <Path d="M29 78 L35 78 M32 75 L32 81" stroke="#a5d6a7" strokeWidth="1" />
    </G>
  ),
};

export default function SectionIllustration({ name, size = 80 }) {
  const scene = scenes[name];
  return (
    <Svg width={size} height={size} viewBox="0 0 100 100">
      <Defs>
        <RadialGradient id="bg" cx="50%" cy="50%" r="50%">
          <Stop offset="0%" stopColor="#ffffff" stopOpacity="0.05" />
          <Stop offset="100%" stopColor="#000000" stopOpacity="0" />
        </RadialGradient>
      </Defs>
      <Circle cx="50" cy="50" r="50" fill="url(#bg)" />
      {scene || (
        <G>
          <Path d="M50 20 L52 28 L60 28 L54 33 L56 40 L50 36 L44 40 L46 33 L40 28 L48 28 Z" fill="#b388ff" />
          <Path d="M30 55 L32 60 L37 60 L33 63 L34 68 L30 65 L26 68 L27 63 L23 60 L28 60 Z" fill="#ce93d8" />
          <Path d="M70 55 L72 60 L77 60 L73 63 L74 68 L70 65 L66 68 L67 63 L63 60 L68 60 Z" fill="#ce93d8" />
          <Path d="M50 70 L51 74 L55 74 L52 76 L53 80 L50 78 L47 80 L48 76 L45 74 L49 74 Z" fill="#e1bee7" />
        </G>
      )}
    </Svg>
  );
}
