import React from "react";
import { Easing, interpolate, useCurrentFrame } from "remotion";
import { GeminiSparkStar, ObsidianEnergyGrid } from "../components/CyberInfographicPrimitives";
import { FONT_DISPLAY, FONT_MONO, FONT_SANS } from "../fonts";

const CHECK_GATES = [
  { num: "01", label: "ZERO FRAME DROPS", x: 100, y: 260, delay: 42 },
  { num: "02", label: "1920x1080 LOCKED", x: 100, y: 495, delay: 72 },
  { num: "03", label: "SPRING PHYSICS OK", x: 100, y: 730, delay: 102 },
  { num: "04", label: "CIRCUIT SYNC PASS", x: 1290, y: 260, delay: 132 },
  { num: "05", label: "SAFE MARGINS OK", x: 1290, y: 495, delay: 162 },
  { num: "06", label: "DUAL ENGINE READY", x: 1290, y: 730, delay: 192 },
];

export const Beat04QualityGate: React.FC = () => {
  const frame = useCurrentFrame();

  const passedCount = CHECK_GATES.filter((g) => frame >= g.delay + 12).length;
  const allPassed = passedCount === 6;

  const badgePop = interpolate(frame, [205, 228], [1, 1.1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.spring({ damping: 9 }),
  });

  const pulseWave = ((Math.max(0, frame - 60) % 54) / 54);

  return (
    <div style={{ position: "absolute", inset: 0, overflow: "hidden", backgroundColor: "#080D12" }}>
      <ObsidianEnergyGrid glowX={960} glowY={580} />

      {/* Circuit beams firing from 6 cards into center Gemini Star */}
      <svg
        width={1920}
        height={1080}
        viewBox="0 0 1920 1080"
        style={{ position: "absolute", inset: 0, pointerEvents: "none" }}
      >
        {CHECK_GATES.map((gate, i) => {
          const isLeft = i < 3;
          const startX = isLeft ? gate.x + 530 : gate.x;
          const startY = gate.y + 78;
          const draw = interpolate(frame, [gate.delay, gate.delay + 30], [100, 0], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
            easing: Easing.bezier(0.16, 1, 0.3, 1),
          });
          const packetX = interpolate(pulseWave, [0, 1], [startX, 960]);
          const packetY = interpolate(pulseWave, [0, 1], [startY, 615]);

          return (
            <g key={gate.num}>
              <path
                d={`M ${startX} ${startY} L 960 615`}
                fill="none"
                stroke="#2EE58B"
                strokeWidth="4"
                pathLength={100}
                strokeDasharray="100 100"
                strokeDashoffset={draw}
                opacity={0.75}
              />
              {frame >= gate.delay + 20 ? (
                <circle cx={packetX} cy={packetY} r="7" fill="#B8FF28" />
              ) : null}
            </g>
          );
        })}
      </svg>

      {/* Top Hero Counter Badge */}
      <div
        style={{
          position: "absolute",
          left: 100,
          right: 100,
          top: 85,
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
        }}
      >
        <div style={{ fontFamily: FONT_DISPLAY, fontSize: 82, fontWeight: 700, color: "#FFFFFF" }}>
          AUTOMATED <span style={{ color: "#B8FF28" }}>QUALITY GATE</span>
        </div>

        <div
          style={{
            backgroundColor: allPassed ? "rgba(46, 229, 139, 0.18)" : "rgba(18, 28, 38, 0.92)",
            border: `3.5px solid ${allPassed ? "#B8FF28" : "#4299FF"}`,
            borderRadius: 22,
            padding: "16px 38px",
            display: "flex",
            alignItems: "center",
            gap: 20,
            scale: String(allPassed ? badgePop : 1),
            boxShadow: allPassed ? "0 0 42px rgba(184, 255, 40, 0.45)" : "none",
          }}
        >
          <span style={{ fontFamily: FONT_MONO, fontSize: 56, fontWeight: 700, color: "#FFFFFF" }}>
            {passedCount}/6
          </span>
          <span
            style={{
              fontFamily: FONT_SANS,
              fontSize: 40,
              fontWeight: 800,
              color: allPassed ? "#B8FF28" : "#7CC4FF",
            }}
          >
            {allPassed ? "PASS" : "CHECKING"}
          </span>
        </div>
      </div>

      {/* Central Pulsing Gemini Spark Star */}
      <div
        style={{
          position: "absolute",
          left: 730,
          top: 385,
        }}
      >
        <GeminiSparkStar size={460} spinRings pulseScale />
      </div>

      {/* 6 Cascading Check Cards */}
      {CHECK_GATES.map((gate) => {
        const cardIn = interpolate(frame, [gate.delay, gate.delay + 24], [0, 1], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
          easing: Easing.spring({ damping: 11 }),
        });
        const active = frame >= gate.delay + 12;

        return (
          <div
            key={gate.num}
            style={{
              position: "absolute",
              left: gate.x,
              top: gate.y,
              width: 530,
              height: 156,
              backgroundColor: "rgba(16, 26, 36, 0.94)",
              border: `3px solid ${active ? "#B8FF28" : "#32495C"}`,
              borderRadius: 22,
              padding: "22px 28px",
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              opacity: cardIn,
              scale: String(0.84 + cardIn * 0.16),
              boxShadow: active ? "0 14px 36px rgba(46, 229, 139, 0.22)" : "none",
            }}
          >
            <div>
              <div style={{ fontFamily: FONT_MONO, fontSize: 22, fontWeight: 700, color: "#2EE58B" }}>
                GATE {gate.num}
              </div>
              <div style={{ fontFamily: FONT_DISPLAY, fontSize: 44, fontWeight: 700, color: "#FFFFFF" }}>
                {gate.label}
              </div>
            </div>

            <div
              style={{
                width: 56,
                height: 56,
                borderRadius: 999,
                backgroundColor: active ? "#B8FF28" : "#182633",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <svg width="32" height="32" viewBox="0 0 24 24">
                <path
                  d="M 5 13 L 10 18 L 19 7"
                  fill="none"
                  stroke="#080D12"
                  strokeWidth="3.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </div>
          </div>
        );
      })}
    </div>
  );
};
