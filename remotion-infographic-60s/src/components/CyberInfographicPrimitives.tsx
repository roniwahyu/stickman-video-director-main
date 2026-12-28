import React from "react";
import { Easing, interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { FONT_DISPLAY, FONT_MONO, FONT_SANS } from "../fonts";

const PARTICLES = [
  { x: 140, y: 180, r: 4, c: "#B8FF28", speed: 0.14, phase: 0.2 },
  { x: 340, y: 920, r: 3, c: "#4299FF", speed: 0.18, phase: 1.1 },
  { x: 620, y: 140, r: 5, c: "#FF3B5C", speed: 0.12, phase: 2.3 },
  { x: 880, y: 860, r: 4, c: "#B8FF28", speed: 0.16, phase: 0.8 },
  { x: 1120, y: 160, r: 4, c: "#4299FF", speed: 0.15, phase: 1.7 },
  { x: 1260, y: 910, r: 5, c: "#2EE58B", speed: 0.13, phase: 2.9 },
  { x: 1480, y: 130, r: 3, c: "#FFC233", speed: 0.19, phase: 0.4 },
  { x: 1740, y: 260, r: 5, c: "#B8FF28", speed: 0.14, phase: 1.5 },
  { x: 1790, y: 780, r: 4, c: "#4299FF", speed: 0.17, phase: 2.1 },
  { x: 1580, y: 940, r: 4, c: "#FF3B5C", speed: 0.11, phase: 3.1 },
  { x: 980, y: 280, r: 3, c: "#2EE58B", speed: 0.21, phase: 0.6 },
  { x: 520, y: 690, r: 4, c: "#FFC233", speed: 0.13, phase: 2.5 },
];

export const ObsidianEnergyGrid: React.FC<{
  readonly glowX?: number;
  readonly glowY?: number;
}> = ({ glowX = 1420, glowY = 540 }) => {
  const frame = useCurrentFrame();
  const gridDriftX = (frame * 1.1) % 72;
  const gridDriftY = (frame * 0.6) % 72;
  const pulse = 0.85 + Math.sin(frame * 0.12) * 0.15;

  return (
    <div style={{ position: "absolute", inset: 0, overflow: "hidden", backgroundColor: "#080D12" }}>
      <svg width={1920} height={1080} viewBox="0 0 1920 1080" style={{ position: "absolute", inset: 0 }}>
        <defs>
          <pattern
            id="cyber-grid"
            width="72"
            height="72"
            patternUnits="userSpaceOnUse"
            patternTransform={`translate(${gridDriftX} ${gridDriftY})`}
          >
            <path d="M 72 0 L 0 0 0 72" fill="none" stroke="#14222D" strokeWidth="1.5" />
          </pattern>
          <radialGradient id="hero-glow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#2EE58B" stopOpacity={0.28 * pulse} />
            <stop offset="45%" stopColor="#4299FF" stopOpacity={0.14 * pulse} />
            <stop offset="100%" stopColor="#080D12" stopOpacity="0" />
          </radialGradient>
          <radialGradient id="pink-glow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#FF3B5C" stopOpacity="0.16" />
            <stop offset="100%" stopColor="#080D12" stopOpacity="0" />
          </radialGradient>
        </defs>
        <rect width="1920" height="1080" fill="#080D12" />
        <rect width="1920" height="1080" fill="url(#cyber-grid)" />
        <circle cx={glowX} cy={glowY} r={540} fill="url(#hero-glow)" />
        <circle cx={380} cy={380} r={420} fill="url(#pink-glow)" />
        {PARTICLES.map((p) => {
          const dy = Math.sin(frame * p.speed + p.phase) * 18;
          const op = 0.35 + Math.abs(Math.sin(frame * p.speed * 1.4 + p.phase)) * 0.65;
          return (
            <circle
              key={`${p.x}-${p.y}`}
              cx={p.x}
              cy={p.y + dy}
              r={p.r}
              fill={p.c}
              opacity={op}
            />
          );
        })}
      </svg>
    </div>
  );
};

const cubicBezier = (t: number, p0: number, p1: number, p2: number, p3: number): number => {
  const u = 1 - t;
  return u * u * u * p0 + 3 * u * u * t * p1 + 3 * u * t * t * p2 + t * t * t * p3;
};

export const GeminiSparkStar: React.FC<{
  readonly size?: number;
  readonly spinRings?: boolean;
  readonly pulseScale?: boolean;
}> = ({ size = 480, spinRings = true, pulseScale = true }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const beat = pulseScale ? 1 + Math.sin((frame / fps) * Math.PI * 2.2) * 0.045 : 1;
  const ringA = spinRings ? (frame * 2.6) % 360 : 0;
  const ringB = spinRings ? (-frame * 1.9) % 360 : 0;
  const sparkOpacity = 0.45 + Math.abs(Math.sin(frame * 0.25)) * 0.55;

  return (
    <div
      style={{
        position: "relative",
        width: size,
        height: size,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        scale: String(beat),
      }}
    >
      <svg
        width={size * 1.35}
        height={size * 1.35}
        viewBox="0 0 600 600"
        style={{ position: "absolute", overflow: "visible" }}
      >
        <defs>
          <clipPath id="star-shape-clip">
            <path d="M 300 56 C 324 220, 380 276, 544 300 C 380 324, 324 380, 300 544 C 276 380, 220 324, 56 300 C 220 276, 276 220, 300 56 Z" />
          </clipPath>
          <radialGradient id="star-top-coral" cx="50%" cy="16%" r="54%">
            <stop offset="0%" stopColor="#FF4F5A" stopOpacity="1" />
            <stop offset="70%" stopColor="#FF525A" stopOpacity="0.45" />
            <stop offset="100%" stopColor="#FF525A" stopOpacity="0" />
          </radialGradient>
          <radialGradient id="star-left-gold" cx="15%" cy="50%" r="52%">
            <stop offset="0%" stopColor="#FFC22B" stopOpacity="1" />
            <stop offset="65%" stopColor="#FFB020" stopOpacity="0.55" />
            <stop offset="100%" stopColor="#FFC22B" stopOpacity="0" />
          </radialGradient>
          <radialGradient id="star-right-blue" cx="85%" cy="50%" r="54%">
            <stop offset="0%" stopColor="#3B93FF" stopOpacity="1" />
            <stop offset="65%" stopColor="#4299FF" stopOpacity="0.65" />
            <stop offset="100%" stopColor="#4299FF" stopOpacity="0" />
          </radialGradient>
          <radialGradient id="star-bottom-mint" cx="50%" cy="86%" r="54%">
            <stop offset="0%" stopColor="#2EE58B" stopOpacity="1" />
            <stop offset="65%" stopColor="#22D47E" stopOpacity="0.6" />
            <stop offset="100%" stopColor="#2EE58B" stopOpacity="0" />
          </radialGradient>
          <linearGradient id="orbit-lime" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#B8FF28" stopOpacity="0.95" />
            <stop offset="50%" stopColor="#2EE58B" stopOpacity="0.7" />
            <stop offset="100%" stopColor="#4299FF" stopOpacity="0" />
          </linearGradient>
        </defs>

        <g transform={`rotate(${ringA - 28} 300 300)`}>
          <ellipse
            cx="300"
            cy="300"
            rx="255"
            ry="112"
            fill="none"
            stroke="url(#orbit-lime)"
            strokeWidth="7"
            strokeDasharray="340 180 90 120"
            strokeLinecap="round"
          />
        </g>

        <g transform={`rotate(${ringB + 32} 300 300)`}>
          <ellipse
            cx="300"
            cy="300"
            rx="228"
            ry="94"
            fill="none"
            stroke="#4299FF"
            strokeWidth="4"
            strokeOpacity="0.65"
            strokeDasharray="210 240"
            strokeLinecap="round"
          />
        </g>

        <g clipPath="url(#star-shape-clip)">
          <rect x="40" y="40" width="520" height="520" fill="#4D7CFE" />
          <rect x="40" y="40" width="520" height="520" fill="url(#star-right-blue)" />
          <rect x="40" y="40" width="520" height="520" fill="url(#star-bottom-mint)" />
          <rect x="40" y="40" width="520" height="520" fill="url(#star-left-gold)" />
          <rect x="40" y="40" width="520" height="520" fill="url(#star-top-coral)" />
        </g>

        <g opacity={sparkOpacity}>
          <path d="M 145 135 L 152 152 L 169 159 L 152 166 L 145 183 L 138 166 L 121 159 L 138 152 Z" fill="#B8FF28" />
          <path d="M 465 425 L 470 437 L 482 442 L 470 447 L 465 459 L 460 447 L 448 442 L 460 437 Z" fill="#4299FF" />
          <circle cx="468" cy="146" r="5" fill="#FF3B5C" />
          <circle cx="136" cy="444" r="5" fill="#B8FF28" />
        </g>
      </svg>
    </div>
  );
};

export const LightningSparkSVG: React.FC<{
  readonly width?: number;
  readonly height?: number;
}> = ({ width = 120, height = 160 }) => {
  const frame = useCurrentFrame();
  const flicker = frame % 7 < 4 ? 1 : 0.35;
  const shift = (frame % 5) * 1.5;

  return (
    <svg width={width} height={height} viewBox="0 0 120 160" style={{ opacity: flicker, overflow: "visible" }}>
      <path
        d={`M ${58 + shift} 4 L 22 68 L 54 68 L 30 150 L 98 62 L 62 62 Z`}
        fill="#FFFFFF"
        stroke="#B8FF28"
        strokeWidth="4"
      />
    </svg>
  );
};

export const PromptPillBadge: React.FC<{
  readonly text?: string;
  readonly tiltDeg?: number;
}> = ({ text = "1 PROMPT JADI VIDEO", tiltDeg = -3.5 }) => {
  const frame = useCurrentFrame();
  const glow = 18 + Math.sin(frame * 0.25) * 10;

  return (
    <div
      style={{
        display: "inline-flex",
        alignItems: "center",
        gap: 16,
        backgroundColor: "#FF3456",
        border: "3px solid #FF8A9E",
        borderRadius: 999,
        padding: "14px 34px",
        rotate: `${tiltDeg}deg`,
        boxShadow: `0 0 ${glow}px rgba(255, 52, 86, 0.72)`,
      }}
    >
      <svg width="30" height="36" viewBox="0 0 24 30">
        <path d="M13 1L2 16h8l-2 13 14-16h-8z" fill="#FFFFFF" />
      </svg>
      <span
        style={{
          fontFamily: FONT_SANS,
          fontSize: 34,
          fontWeight: 800,
          letterSpacing: "0.04em",
          color: "#FFFFFF",
        }}
      >
        {text}
      </span>
    </div>
  );
};

export const AnimatedEasingMiniCard: React.FC<{
  readonly scale?: number;
  readonly delay?: number;
}> = ({ scale = 1, delay = 0 }) => {
  const frame = useCurrentFrame();
  const local = Math.max(0, frame - delay);
  const draw = interpolate(local, [0, 36], [100, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.bezier(0.16, 1, 0.3, 1),
  });
  const dotMove = interpolate(local, [10, 48], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.bezier(0.16, 1, 0.3, 1),
  });

  return (
    <div
      style={{
        backgroundColor: "rgba(18, 28, 38, 0.9)",
        border: "2px solid #48647A",
        borderRadius: 18,
        padding: "18px 22px",
        scale: String(scale),
        boxShadow: "0 16px 40px rgba(0, 0, 0, 0.45)",
      }}
    >
      <div
        style={{
          fontFamily: FONT_MONO,
          fontSize: 22,
          fontWeight: 700,
          color: "#C4D4E0",
          letterSpacing: "0.06em",
          marginBottom: 8,
        }}
      >
        EASING
      </div>
      <svg width="210" height="125" viewBox="0 0 210 125">
        <line x1="15" y1="108" x2="195" y2="108" stroke="#364B5C" strokeWidth="2" />
        <line x1="15" y1="14" x2="15" y2="108" stroke="#364B5C" strokeWidth="2" />
        <path
          d="M 22 100 C 92 100, 96 22, 186 22"
          fill="none"
          stroke="#B8FF28"
          strokeWidth="6"
          strokeLinecap="round"
          pathLength={100}
          strokeDasharray="100 120"
          strokeDashoffset={draw}
        />
        <circle cx="22" cy="100" r="7" fill="#B8FF28" />
        <circle
          cx={cubicBezier(dotMove, 22, 92, 96, 186)}
          cy={cubicBezier(dotMove, 100, 100, 22, 22)}
          r="9"
          fill="#FFFFFF"
          stroke="#B8FF28"
          strokeWidth="4"
        />
        <circle cx="186" cy="22" r="7" fill="#B8FF28" />
      </svg>
    </div>
  );
};

export const InfographicTitleLockup: React.FC<{
  readonly scale?: number;
}> = ({ scale = 1 }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const slam = interpolate(frame, [6, 6 + 0.45 * fps], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.spring({ damping: 12 }),
  });

  const shakeX = frame >= 10 && frame <= 18 ? Math.sin(frame * 4.5) * 6 : 0;
  const shakeY = frame >= 10 && frame <= 18 ? Math.cos(frame * 5.2) * 5 : 0;

  return (
    <div
      style={{
        rotate: "-4deg",
        scale: String((0.86 + slam * 0.14) * scale),
        translate: `${shakeX}px ${shakeY}px`,
      }}
    >
      <div
        style={{
          fontFamily: FONT_DISPLAY,
          fontSize: 132,
          fontWeight: 700,
          lineHeight: 0.96,
          letterSpacing: "0.01em",
          textShadow: "0 14px 36px rgba(0, 0, 0, 0.75)",
        }}
      >
        <span style={{ color: "#FFFFFF" }}>GEMINI + </span>
        <span style={{ color: "#B8FF28" }}>SKILLS</span>
      </div>
      <div
        style={{
          fontFamily: FONT_DISPLAY,
          fontSize: 176,
          fontWeight: 700,
          lineHeight: 0.92,
          color: "#B8FF28",
          letterSpacing: "0.01em",
          textShadow: "0 16px 42px rgba(0, 0, 0, 0.8), 0 0 32px rgba(184, 255, 40, 0.35)",
        }}
      >
        AUTO PRO!
      </div>
    </div>
  );
};
