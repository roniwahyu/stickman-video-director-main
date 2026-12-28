import React from "react";
import { Easing, Img, interpolate, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import {
  AnimatedEasingMiniCard,
  GeminiSparkStar,
  InfographicTitleLockup,
  LightningSparkSVG,
  ObsidianEnergyGrid,
  PromptPillBadge,
} from "../components/CyberInfographicPrimitives";
import { FONT_MONO, FONT_SANS } from "../fonts";

export const Beat01HookPoster: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Scanner flash of the original infographic (frames 0..48)
  const sourceScale = interpolate(frame, [0, 32, 48], [0.92, 1.0, 1.14], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.bezier(0.16, 1, 0.3, 1),
  });
  const sourceOpacity = interpolate(frame, [0, 30, 48], [1, 1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const scanY = interpolate(frame, [0, 34], [0, 1080], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Hero elements explode in right as the scan sweeps (frame 24+)
  const pillIn = interpolate(frame, [22, 42], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.spring({ damping: 11 }),
  });
  const titleIn = interpolate(frame, [30, 54], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.spring({ damping: 12 }),
  });
  const starIn = interpolate(frame, [26, 52], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.spring({ damping: 10 }),
  });

  // Staggered 3 HUD badges + circuit wires
  const wireDraw = interpolate(frame, [62, 115], [100, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.bezier(0.16, 1, 0.3, 1),
  });
  const timerValue = interpolate(frame, [70, 120], [0.0, 0.25], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const badge1In = interpolate(frame, [65, 86], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.spring({ damping: 12 }),
  });
  const badge2In = interpolate(frame, [82, 105], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.spring({ damping: 12 }),
  });
  const badge3In = interpolate(frame, [98, 122], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.spring({ damping: 12 }),
  });
  const footerIn = interpolate(frame, [130, 158], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.bezier(0.16, 1, 0.3, 1),
  });

  // Live kinetic micro-shake on poster lockup impact
  const pulse = 1 + Math.sin((frame / fps) * Math.PI * 2.5) * 0.015;
  const packetT = ((frame - 90) % 45) / 45;

  return (
    <div style={{ position: "absolute", inset: 0, overflow: "hidden", backgroundColor: "#080D12" }}>
      <ObsidianEnergyGrid glowX={1380} glowY={520} />

      {/* Animated lime circuit lines behind right-side hero */}
      <svg
        width={1920}
        height={1080}
        viewBox="0 0 1920 1080"
        style={{ position: "absolute", inset: 0, pointerEvents: "none" }}
      >
        {/* 0.25s badge wire */}
        <path
          d="M 1190 325 L 1190 420 L 1265 460"
          fill="none"
          stroke="#B8FF28"
          strokeWidth="3.5"
          pathLength={100}
          strokeDasharray="100 100"
          strokeDashoffset={wireDraw}
        />
        {/* EASING card wire */}
        <path
          d="M 1640 205 L 1490 205 L 1435 280"
          fill="none"
          stroke="#B8FF28"
          strokeWidth="3.5"
          pathLength={100}
          strokeDasharray="100 100"
          strokeDashoffset={wireDraw}
        />
        {/* 6/6 PASS badge wire */}
        <path
          d="M 1690 770 L 1690 845 L 1470 845 L 1410 735"
          fill="none"
          stroke="#B8FF28"
          strokeWidth="3.5"
          pathLength={100}
          strokeDasharray="100 100"
          strokeDashoffset={wireDraw}
        />
        {frame > 95 ? (
          <>
            <circle cx={1190 + packetT * 75} cy={420 + packetT * 40} r="6" fill="#FFFFFF" stroke="#B8FF28" strokeWidth="3" />
            <circle cx={1640 - packetT * 150} cy={205} r="6" fill="#B8FF28" />
            <circle cx={1690 - packetT * 220} cy={845} r="6" fill="#2EE58B" />
          </>
        ) : null}
      </svg>

      {/* Left Poster Lockup */}
      <div
        style={{
          position: "absolute",
          left: 105,
          top: 210,
          width: 960,
        }}
      >
        <div
          style={{
            opacity: pillIn,
            scale: String(0.75 + pillIn * 0.25),
            translate: `0px ${(1 - pillIn) * -35}px`,
            marginBottom: 28,
          }}
        >
          <PromptPillBadge text="1 PROMPT JADI VIDEO" tiltDeg={-3.5} />
        </div>

        <div
          style={{
            position: "relative",
            opacity: titleIn,
            scale: String((0.78 + titleIn * 0.22) * pulse),
            translate: `${(1 - titleIn) * -90}px 0px`,
          }}
        >
          <InfographicTitleLockup scale={1} />
          <div style={{ position: "absolute", left: -44, top: 210 }}>
            <LightningSparkSVG width={92} height={128} />
          </div>
          <div style={{ position: "absolute", left: 790, top: 145, rotate: "16deg" }}>
            <LightningSparkSVG width={110} height={150} />
          </div>
        </div>

        {/* High-energy telemetry sub-banner */}
        <div
          style={{
            marginTop: 48,
            display: "flex",
            alignItems: "center",
            gap: 20,
            opacity: footerIn,
            translate: `0px ${(1 - footerIn) * 30}px`,
          }}
        >
          <div
            style={{
              backgroundColor: "rgba(18, 28, 38, 0.92)",
              border: "2px solid #B8FF28",
              borderRadius: 16,
              padding: "16px 26px",
              display: "flex",
              alignItems: "center",
              gap: 14,
            }}
          >
            <div style={{ width: 14, height: 14, borderRadius: 99, backgroundColor: "#B8FF28" }} />
            <span style={{ fontFamily: FONT_MONO, fontSize: 28, fontWeight: 700, color: "#FFFFFF" }}>
              60s FULL MOTION EDITION
            </span>
          </div>
          <div
            style={{
              backgroundColor: "rgba(66, 153, 255, 0.16)",
              border: "2px solid #4299FF",
              borderRadius: 16,
              padding: "16px 24px",
              fontFamily: FONT_SANS,
              fontSize: 26,
              fontWeight: 700,
              color: "#7CC4FF",
            }}
          >
            REMOTION + HYPERFRAMES
          </div>
        </div>
      </div>

      {/* Right Hero: Gemini Spark Star + 3 HUD Badges */}
      <div
        style={{
          position: "absolute",
          left: 1140,
          top: 285,
          opacity: starIn,
          scale: String(0.4 + starIn * 0.6),
        }}
      >
        <GeminiSparkStar size={490} spinRings pulseScale />
      </div>

      {/* HUD Badge 1: 0.25s */}
      <div
        style={{
          position: "absolute",
          left: 1095,
          top: 255,
          opacity: badge1In,
          scale: String(0.75 + badge1In * 0.25),
          backgroundColor: "rgba(18, 28, 38, 0.92)",
          border: "2px solid #48647A",
          borderRadius: 18,
          padding: "14px 24px",
          display: "flex",
          alignItems: "center",
          gap: 14,
          boxShadow: "0 14px 36px rgba(0,0,0,0.45)",
        }}
      >
        <svg width="36" height="36" viewBox="0 0 36 36">
          <circle cx="18" cy="20" r="12" fill="none" stroke="#B8FF28" strokeWidth="3.2" />
          <line x1="18" y1="20" x2="24" y2="14" stroke="#B8FF28" strokeWidth="3.2" strokeLinecap="round" />
          <line x1="14" y1="5" x2="22" y2="5" stroke="#B8FF28" strokeWidth="3.2" strokeLinecap="round" />
        </svg>
        <span style={{ fontFamily: FONT_MONO, fontSize: 38, fontWeight: 700, color: "#FFFFFF" }}>
          {timerValue.toFixed(2)}s
        </span>
      </div>

      {/* HUD Badge 2: EASING */}
      <div
        style={{
          position: "absolute",
          left: 1525,
          top: 150,
          opacity: badge2In,
          scale: String(0.8 + badge2In * 0.2),
        }}
      >
        <AnimatedEasingMiniCard scale={1.06} delay={80} />
      </div>

      {/* HUD Badge 3: 6/6 PASS */}
      <div
        style={{
          position: "absolute",
          left: 1595,
          top: 660,
          opacity: badge3In,
          scale: String(0.75 + badge3In * 0.25),
          backgroundColor: "rgba(18, 28, 38, 0.94)",
          border: "2.5px solid #2EE58B",
          borderRadius: 18,
          padding: "18px 28px",
          textAlign: "center",
          boxShadow: "0 14px 36px rgba(0,0,0,0.5)",
        }}
      >
        <div style={{ fontFamily: FONT_MONO, fontSize: 44, fontWeight: 700, color: "#FFFFFF", lineHeight: 1 }}>
          6/6
        </div>
        <div style={{ fontFamily: FONT_SANS, fontSize: 28, fontWeight: 800, color: "#B8FF28", marginTop: 4 }}>
          PASS
        </div>
      </div>

      {/* Opening Source Infographic Scan Overlay (frames 0..48) */}
      {sourceOpacity > 0.01 ? (
        <div
          style={{
            position: "absolute",
            inset: 0,
            opacity: sourceOpacity,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            backgroundColor: "#080D12",
          }}
        >
          <div
            style={{
              width: 1720,
              height: 968,
              borderRadius: 24,
              overflow: "hidden",
              border: "3px solid #B8FF28",
              scale: String(sourceScale),
              position: "relative",
              boxShadow: "0 0 60px rgba(184, 255, 40, 0.45)",
            }}
          >
            <Img
              src={staticFile("infographic.jpg")}
              style={{ width: "100%", height: "100%", objectFit: "cover" }}
            />
            <div
              style={{
                position: "absolute",
                left: 0,
                right: 0,
                top: scanY,
                height: 10,
                backgroundColor: "#B8FF28",
                boxShadow: "0 0 32px #B8FF28, 0 0 64px #2EE58B",
              }}
            />
            <div
              style={{
                position: "absolute",
                right: 36,
                top: 32,
                backgroundColor: "rgba(8, 13, 18, 0.88)",
                border: "2px solid #B8FF28",
                borderRadius: 12,
                padding: "10px 20px",
                fontFamily: FONT_MONO,
                fontSize: 26,
                fontWeight: 700,
                color: "#B8FF28",
              }}
            >
              ANALYZING INFOGRAPHIC...
            </div>
          </div>
        </div>
      ) : null}
    </div>
  );
};
