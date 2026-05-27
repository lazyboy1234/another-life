import React from 'react';
import Svg, { Circle, Rect, Path, Ellipse, G, Polygon, Line } from 'react-native-svg';

export function BabyIllustration({ size = 120 }) {
  return (
    <Svg width={size} height={size} viewBox="0 0 120 120">
      <Ellipse cx="60" cy="70" rx="30" ry="35" fill="#AEE1F9" />
      <Circle cx="60" cy="50" r="25" fill="#FFECD2" />
      <Circle cx="52" cy="46" r="5" fill="#333" />
      <Circle cx="68" cy="46" r="5" fill="#333" />
      <Ellipse cx="60" cy="58" rx="6" ry="4" fill="#FFB6C1" />
    </Svg>
  );
}

export function KidIllustration({ size = 120 }) {
  return (
    <Svg width={size} height={size} viewBox="0 0 120 120">
      <Rect x="45" y="60" width="30" height="40" rx="5" fill="#4CAF50" />
      <Circle cx="60" cy="42" r="20" fill="#FFEB3B" />
      <Path d="M40 30 Q60 15 80 30" fill="#8B4513" />
      <Rect x="70" y="55" width="20" height="25" rx="8" fill="#2196F3" />
      <Path d="M45 95 Q60 105 75 95" fill="none" stroke="#333" strokeWidth="3" />
    </Svg>
  );
}

export function TeenIllustration({ size = 120 }) {
  return (
    <Svg width={size} height={size} viewBox="0 0 120 120">
      <Rect x="40" y="55" width="40" height="45" rx="5" fill="#7C4DFF" />
      <Circle cx="60" cy="40" r="18" fill="#FFECD2" />
      <Ellipse cx="42" cy="38" rx="8" ry="10" fill="#00BCD4" />
      <Ellipse cx="78" cy="38" rx="8" ry="10" fill="#00BCD4" />
      <Rect x="42" y="28" width="36" height="8" rx="4" fill="#333" />
    </Svg>
  );
}

export function AdultIllustration({ size = 120 }) {
  return (
    <Svg width={size} height={size} viewBox="0 0 120 120">
      <Rect x="42" y="55" width="36" height="45" rx="4" fill="#1A237E" />
      <Circle cx="60" cy="38" r="18" fill="#FFECD2" />
      <Rect x="80" y="70" width="15" height="20" rx="3" fill="#795548" />
      <Circle cx="30" cy="80" r="8" fill="#6D4C41" />
      <Rect x="26" y="72" width="8" height="12" fill="#FFF" />
    </Svg>
  );
}

export function ElderIllustration({ size = 120 }) {
  return (
    <Svg width={size} height={size} viewBox="0 0 120 120">
      <Rect x="42" y="55" width="36" height="45" rx="4" fill="#D4A574" />
      <Circle cx="60" cy="38" r="18" fill="#FFECD2" />
      <Rect x="47" y="34" width="10" height="4" rx="2" fill="#FFD700" />
      <Rect x="63" y="34" width="10" height="4" rx="2" fill="#FFD700" />
      <Line x1="85" y1="60" x2="88" y2="100" stroke="#8B4513" strokeWidth="4" />
    </Svg>
  );
}

export function MoneyIllustration({ size = 120 }) {
  return (
    <Svg width={size} height={size} viewBox="0 0 120 120">
      <Rect x="30" y="45" width="50" height="30" rx="3" fill="#4CAF50" />
      <Rect x="35" y="40" width="50" height="30" rx="3" fill="#66BB6A" />
      <Rect x="40" y="35" width="50" height="30" rx="3" fill="#81C784" />
      <Circle cx="65" cy="50" r="10" fill="#FFD700" />
      <Circle cx="80" cy="85" r="12" fill="#FFC107" />
    </Svg>
  );
}

export function HeartIllustration({ size = 120 }) {
  return (
    <Svg width={size} height={size} viewBox="0 0 120 120">
      <Path d="M40 55 C40 35 60 30 60 50 C60 30 80 35 80 55 C80 75 60 90 60 90 C60 90 40 75 40 55Z" fill="#FF4081" />
      <Path d="M50 60 C50 42 68 38 68 55 C68 72 50 85 50 85 C50 85 32 72 32 55Z" fill="#E91E63" opacity="0.7" />
      <Circle cx="80" cy="30" r="3" fill="#FFD700" />
      <Circle cx="35" cy="35" r="2" fill="#FFD700" />
      <Circle cx="85" cy="55" r="2" fill="#FFD700" />
    </Svg>
  );
}

export function SchoolIllustration({ size = 120 }) {
  return (
    <Svg width={size} height={size} viewBox="0 0 120 120">
      <Rect x="35" y="60" width="40" height="10" fill="#2196F3" />
      <Rect x="35" y="72" width="40" height="10" fill="#1976D2" />
      <Rect x="35" y="84" width="40" height="10" fill="#0D47A1" />
      <Circle cx="55" cy="48" r="12" fill="#F44336" />
      <Rect x="80" y="50" width="5" height="50" fill="#FFEB3B" />
    </Svg>
  );
}

export function CrimeIllustration({ size = 120 }) {
  return (
    <Svg width={size} height={size} viewBox="0 0 120 120">
      <Circle cx="55" cy="45" r="22" fill="#333" />
      <Rect x="40" y="40" width="30" height="12" rx="6" fill="#FFF" />
      <Circle cx="48" cy="46" r="4" fill="#333" />
      <Circle cx="62" cy="46" r="4" fill="#333" />
      <Path d="M60 70 L45 100 L75 100 Z" fill="#FFD700" />
    </Svg>
  );
}

export function TrophyIllustration({ size = 120 }) {
  return (
    <Svg width={size} height={size} viewBox="0 0 120 120">
      <Path d="M40 40 L45 80 L75 80 L80 40 Z" fill="#FFD700" />
      <Rect x="50" y="80" width="20" height="15" fill="#FFC107" />
      <Rect x="42" y="95" width="36" height="8" rx="3" fill="#C0C0C0" />
      <Polygon points="60,20 64,32 76,32 66,40 70,52 60,44 50,52 54,40 44,32 56,32" fill="#FFD700" />
      <Path d="M35 42 Q25 55 35 68" fill="none" stroke="#FFC107" strokeWidth="4" />
    </Svg>
  );
}

export function PartyIllustration({ size = 120 }) {
  return (
    <Svg width={size} height={size} viewBox="0 0 120 120">
      <Polygon points="60,25 50,65 70,65" fill="#FF4081" />
      <Circle cx="60" cy="22" r="4" fill="#FFEB3B" />
      <Ellipse cx="35" cy="50" rx="10" ry="14" fill="#2196F3" />
      <Line x1="35" y1="36" x2="35" y2="20" stroke="#2196F3" strokeWidth="2" />
      <Circle cx="85" cy="40" r="5" fill="#4CAF50" />
    </Svg>
  );
}

export function SadIllustration({ size = 120 }) {
  return (
    <Svg width={size} height={size} viewBox="0 0 120 120">
      <Ellipse cx="60" cy="45" rx="30" ry="20" fill="#B0BEC5" />
      <Ellipse cx="45" cy="50" rx="12" ry="10" fill="#90A4AE" />
      <Ellipse cx="78" cy="48" rx="10" ry="9" fill="#90A4AE" />
      <Path d="M58 65 Q60 85 62 65" fill="#64B5F6" />
      <Circle cx="60" cy="88" r="5" fill="#42A5F5" />
    </Svg>
  );
}

export function AgeIllustration({ age, size = 120 }) {
  if (age <= 2) return <BabyIllustration size={size} />;
  if (age <= 12) return <KidIllustration size={size} />;
  if (age <= 19) return <TeenIllustration size={size} />;
  if (age <= 64) return <AdultIllustration size={size} />;
  return <ElderIllustration size={size} />;
}
