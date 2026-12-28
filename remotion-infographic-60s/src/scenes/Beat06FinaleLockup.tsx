import React from "react";
import { Easing, Img, interpolate, staticFile, useCurrentFrame } from "remotion";
import {
  AnimatedEasingMiniCard,
  GeminiSparkStar,
  InfographicTitleLockup,
  LightningSparkSVG,
  ObsidianEnergyGrid,
  PromptPillBadge,
} from "../components/CyberInfographicPrimitives";
import { FONT_MONO, FONT_SANS } from "../fonts";

export const Beat06FinaleLockup: React.FC = () => {
  const frame = useCurrentFrame();

  const slamIn = interpolate(frame, [0, 34], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.spring({ damping: 11 }),
  });
  const wiresDraw = interpolate(frame, [24, 72], [100, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.bezier(0.16, 1, 0.3, 1),
  });
  const badgesIn = interpolate(frame, [32, 66], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.spring({ damping: 12 }),
  });
  const pipIn = interpolate(frame, [60, 96], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.spring({ damping: 12 }),
  });

  const ringRadius = interpolate(frame % 60, [0, 60], [180, 620]);
  const ringOpacity = interpolate(frame % 60, [0, 60], [0.55, 0]);

  return (
    <div style={{ position: "absolute", inset: 0, overflow: "hidden", backgroundColor: "#080D12" }}>
      <ObsidianEnergyGrid glowX={1380} glowY={520} />

      {/* Shockwave rings + glowing circuit wires */}
      <svg
        width={1920}
        height={1080}
        viewBox="0 0 1920 1080"
        style={{ position: "absolute", inset: 0, pointerEvents: "none" }}
      >
        <circle
          cx="1385"
          cy="525"
          r={ringRadius}
          fill="none"
          stroke="#B8FF28"
          strokeWidth="4"
          opacity={ringOpacity}
        />
        <path
          d="M 1185 320 L 1185 415 L 1260 455"
          fill="none"
          stroke="#B8FF28"
          strokeWidth="3.5"
          pathLength={100}
          strokeDasharray="100 100"
          strokeDashoffset={wiresDraw}
        />
        <path
          d="M 1640 205 L 1490 205 L 1435 280"
          fill="none"
          stroke="#B8FF28"
          strokeWidth="3.5"
          pathLength={100}
          strokeDasharray="100 100"
          strokeDashoffset={wiresDraw}
        />
        <path
          d="M 1690 770 L 1690 845 L 1470 845 L 1410 735"
          fill="none"
          stroke="#B8FF28"
          strokeWidth="3.5"
          pathLength={100}
          strokeDasharray="100 100"
          strokeDashoffset={wiresDraw}
        />
      </svg>

      {/* Left Climax Lockup */}
      <div
        style={{
          position: "absolute",
          left: 105,
          top: 200,
          width: 960,
          opacity: slamIn,
          scale: String(0.8 + slamIn * 0.2),
        }}
      >
        <div style={{ marginBottom: 28 }}>
          <PromptPillBadge text="1 PROMPT JADI VIDEO" tiltDeg={-3.5} />
        </div>

        <div style={{ position: "relative" }}>
          <InfographicTitleLockup scale={1} />
          <div style={{ position: "absolute", left: -44, top: 210 }}>
            <LightningSparkSVG width={92} height={128} />
          </div>
          <div style={{ position: "absolute", left: 790, top: 145, rotate: "16deg" }}>
            <LightningSparkSVG width={110} height={150} />
          </div>
        </div>

        {/* Bottom Climax Pill Strip */}
        <div
          style={{
            marginTop: 46,
            display: "flex",
            gap: 18,
            alignItems: "center",
            opacity: badgesIn,
          }}
        >
          <div
            style={{
              backgroundColor: "#B8FF28",
              color: "#080D12",
              borderRadius: 16,
              padding: "16px 30px",
              fontFamily: FONT_SANS,
              fontSize: 30,
              fontWeight: 800,
            }}
          >
            60s REMOTION EDITION
          </div>
          <div
            style={{
              backgroundColor: "rgba(18, 28, 38, 0.92)",
              border: "2.5px solid #2EE58B",
              borderRadius: 16,
              padding: "16px 26px",
              fontFamily: FONT_MONO,
              fontSize: 28,
              fontWeight: 700,
              color: "#FFFFFF",
            }}
          >
            ALL SYSTEMS PASS
          </div>
        </div>
      </div>

      {/* Right Star + 3 Hero HUD Badges */}
      <div
        style={{
          position: "absolute",
          left: 1140,
          top: 280,
          opacity: slamIn,
          scale: String(0.65 + slamIn * 0.35),
        }}
      >
        <GeminiSparkStar size={490} spinRings pulseScale />
      </div>

      <div
        style={{
          position: "absolute",
          left: 1095,
          top: 255,
          opacity: badgesIn,
          scale: String(0.8 + badgesIn * 0.2),
          backgroundColor: "rgba(18, 28, 38, 0.92)",
          border: "2px solid #48647A",
          borderRadius: 18,
          padding: "14px 24px",
          display: "flex",
          alignItems: "center",
          gap: 14,
        }}
      >
        <svg width="34" height="34" viewBox="0 0 36 36">
          <circle cx="18" cy="20" r="12" fill="none" stroke="#B8FF28" strokeWidth="3.2" />
          <line x1="18" y1="20" x2="24" y2="14" stroke="#B8FF28" strokeWidth="3.2" strokeLinecap="round" />
        </svg>
        <span style={{ fontFamily: FONT_MONO, fontSize: 38, fontWeight: 700, color: "#FFFFFF" }}>
          0.25s
        </span>
      </div>

      <div style={{ position: "absolute", left: 1525, top: 150, opacity: badgesIn }}>
        <AnimatedEasingMiniCard scale={1.06} delay={25} />
      </div>

      <div
        style={{
          position: "absolute",
          left: 1595,
          top: 660,
          opacity: badgesIn,
          backgroundColor: "rgba(18, 28, 38, 0.94)",
          border: "2.5px solid #2EE58B",
          borderRadius: 18,
          padding: "18px 28px",
          textAlign: "center",
        }}
      >
        <div style={{ fontFamily: FONT_MONO, fontSize: 44, fontWeight: 700, color: "#FFFFFF", lineHeight: 1 }}>
          6/6
        </div>
        <div style={{ fontFamily: FONT_SANS, fontSize: 28, fontWeight: 800, color: "#B8FF28", marginTop: 4 }}>
          PASS
        </div>
      </div>

      {/* Original Infographic & Antigravity Local Proof Cards */}
      <div
        style={{
          position: "absolute",
          left: 105,
          bottom: 72,
          display: "flex",
          gap: 20,
          alignItems: "center",
          opacity: pipIn,
          translate: `0px ${(1 - pipIn) * 35}px`,
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 16,
            backgroundColor: "rgba(14, 22, 30, 0.94)",
            border: "2px solid #4299FF",
            borderRadius: 18,
            padding: "10px 20px 10px 10px",
          }}
        >
          <div style={{ width: 156, height: 88, borderRadius: 10, overflow: "hidden", border: "2px solid #B8FF28" }}>
            <Img
              src={staticFile("infographic.jpg")}
              style={{ width: "100%", height: "100%", objectFit: "cover" }}
            />
          </div>
          <div>
            <div style={{ fontFamily: FONT_MONO, fontSize: 18, fontWeight: 700, color: "#7CC4FF" }}>
              SOURCE IMAGE
            </div>
            <div style={{ fontFamily: FONT_SANS, fontSize: 22, fontWeight: 800, color: "#FFFFFF" }}>
              60s VIDEO PRO
            </div>
          </div>
        </div>

        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 14,
            backgroundColor: "rgba(14, 22, 30, 0.94)",
            border: "2px solid #B8FF28",
            borderRadius: 18,
            padding: "12px 22px 12px 14px",
          }}
        >
          <div
            style={{
              width: 58,
              height: 58,
              borderRadius: 14,
              backgroundColor: "#FFFFFF",
              padding: 7,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <Img
              src={staticFile("antigravity-logo.png")}
              style={{ width: "100%", height: "100%", objectFit: "contain" }}
            />
          </div>
          <div>
            <div style={{ fontFamily: FONT_MONO, fontSize: 18, fontWeight: 700, color: "#B8FF28" }}>
              RUNS LOCALLY IN
            </div>
            <div style={{ fontFamily: FONT_SANS, fontSize: 22, fontWeight: 800, color: "#FFFFFF" }}>
              ANTIGRAVITY IDE
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
