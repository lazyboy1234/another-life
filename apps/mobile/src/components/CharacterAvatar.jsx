import React from 'react';
import Svg, { Defs, LinearGradient, Stop, Circle, Ellipse, Path, Rect, G } from 'react-native-svg';

function getStage(age) {
  if (age <= 2) return 'baby';
  if (age <= 12) return 'kid';
  if (age <= 19) return 'teen';
  if (age <= 64) return 'adult';
  return 'elder';
}

function getBorderColor(stage) {
  if (stage === 'baby' || stage === 'kid') return '#00E5FF';
  if (stage === 'teen' || stage === 'adult') return '#9C27B0';
  return '#FFD700';
}

function getHairColor(stage) {
  if (stage === 'elder') return '#FFFFFF';
  if (stage === 'adult') return '#1A1A1A';
  if (stage === 'teen') return '#2C2C2C';
  return '#000000';
}

function getMouthPath(mood, cx, cy) {
  if (mood >= 70) return `M ${cx - 5} ${cy} Q ${cx} ${cy + 5} ${cx + 5} ${cy}`;
  if (mood < 40) return `M ${cx - 5} ${cy + 3} Q ${cx} ${cy - 2} ${cx + 5} ${cy + 3}`;
  return `M ${cx - 4} ${cy + 1} L ${cx + 4} ${cy + 1}`;
}

export default function CharacterAvatar({ age, gender, mood = 50, size = 120 }) {
  const stage = getStage(age);
  const borderColor = getBorderColor(stage);
  const hairColor = getHairColor(stage);
  const cx = 60;
  const cy = 60;
  const skin = '#F5DEB3';

  // Proportions per stage
  const headR = stage === 'baby' ? 22 : stage === 'kid' ? 18 : stage === 'teen' ? 16 : stage === 'adult' ? 15 : 14;
  const headY = stage === 'baby' ? 38 : stage === 'kid' ? 36 : 34;
  const bodyY = headY + headR + 4;
  const bodyW = stage === 'baby' ? 14 : stage === 'kid' ? 16 : stage === 'teen' ? 18 : 20;
  const bodyH = stage === 'baby' ? 16 : stage === 'kid' ? 22 : stage === 'teen' ? 28 : stage === 'adult' ? 30 : 28;

  const eyeY = headY - 2;
  const eyeSpacing = stage === 'baby' ? 6 : 5;
  const eyeR = stage === 'baby' ? 2.5 : 2;
  const mouthY = headY + (stage === 'baby' ? 6 : 5);

  // Gender-aware jaw
  const jawRx = gender === 'female' ? headR - 2 : headR;
  const jawRy = gender === 'female' ? headR + 1 : headR;

  return (
    <Svg width={size} height={size} viewBox="0 0 120 120">
      <Defs>
        <LinearGradient id="bg" x1="0%" y1="0%" x2="100%" y2="100%">
          <Stop offset="0%" stopColor="#1F2937" />
          <Stop offset="100%" stopColor="#111827" />
        </LinearGradient>
      </Defs>

      {/* Background */}
      <Circle cx={cx} cy={cy} r={56} fill="url(#bg)" />

      {/* Glowing border */}
      <Circle cx={cx} cy={cy} r={56} fill="none" stroke={borderColor} strokeWidth={2} opacity={0.8} />

      {/* Body/torso */}
      <Ellipse cx={cx} cy={bodyY + bodyH / 2} rx={bodyW / 2} ry={bodyH / 2} fill={stage === 'elder' ? '#4A4A4A' : '#374151'} />

      {/* Head */}
      <Ellipse cx={cx} cy={headY} rx={jawRx} ry={jawRy} fill={skin} />

      {/* Hair */}
      {stage === 'baby' ? (
        <Path d={`M ${cx - 10} ${headY - headR + 4} Q ${cx} ${headY - headR - 6} ${cx + 10} ${headY - headR + 4}`} fill={hairColor} />
      ) : gender === 'female' ? (
        <G>
          <Path d={`M ${cx - headR + 2} ${headY - 4} Q ${cx} ${headY - headR - 8} ${cx + headR - 2} ${headY - 4}`} fill={hairColor} />
          <Path d={`M ${cx - headR + 1} ${headY - 2} Q ${cx - headR - 3} ${headY + 10} ${cx - headR + 2} ${headY + headR}`} fill={hairColor} strokeWidth={0} />
          <Path d={`M ${cx + headR - 1} ${headY - 2} Q ${cx + headR + 3} ${headY + 10} ${cx + headR - 2} ${headY + headR}`} fill={hairColor} strokeWidth={0} />
        </G>
      ) : gender === 'male' ? (
        <Path d={`M ${cx - headR + 1} ${headY - 2} Q ${cx} ${headY - headR - 6} ${cx + headR - 1} ${headY - 2} L ${cx + headR - 3} ${headY - 6} Q ${cx} ${headY - headR - 3} ${cx - headR + 3} ${headY - 6} Z`} fill={hairColor} />
      ) : (
        <Path d={`M ${cx - headR + 3} ${headY - 3} Q ${cx} ${headY - headR - 5} ${cx + headR - 3} ${headY - 3}`} fill={hairColor} />
      )}

      {/* Elder wrinkles */}
      {stage === 'elder' && (
        <G>
          <Path d={`M ${cx - 6} ${headY + 2} Q ${cx - 4} ${headY + 1} ${cx - 2} ${headY + 2}`} stroke="#C4A882" strokeWidth={0.5} fill="none" />
          <Path d={`M ${cx + 2} ${headY + 2} Q ${cx + 4} ${headY + 1} ${cx + 6} ${headY + 2}`} stroke="#C4A882" strokeWidth={0.5} fill="none" />
          <Path d={`M ${cx - 8} ${headY - 6} L ${cx - 5} ${headY - 7}`} stroke="#C4A882" strokeWidth={0.4} fill="none" />
          <Path d={`M ${cx + 5} ${headY - 7} L ${cx + 8} ${headY - 6}`} stroke="#C4A882" strokeWidth={0.4} fill="none" />
        </G>
      )}

      {/* Eyes */}
      <Circle cx={cx - eyeSpacing} cy={eyeY} r={eyeR} fill="#000000" />
      <Circle cx={cx + eyeSpacing} cy={eyeY} r={eyeR} fill="#000000" />

      {/* Mouth */}
      <Path d={getMouthPath(mood, cx, mouthY)} stroke="#000000" strokeWidth={1.5} fill="none" strokeLinecap="round" />
    </Svg>
  );
}
