import React from "react";
import { Easing, interpolate, useCurrentFrame } from "remotion";
import { ObsidianEnergyGrid } from "../components/CyberInfographicPrimitives";
import { FONT_DISPLAY, FONT_MONO, FONT_SANS } from "../fonts";

const RACE_LANES = [
  { label: "LINEAR (KAKU)", color: "#7890A4", mode: "linear", y: 0 },
  { label: "EASE-OUT (BEZIER)", color: "#4299FF", mode: "bezier", y: 1 },
  { label: "SPRING (ENERGETIC!)", color: "#B8FF28", mode: "spring", y: 2 },
];

const bezierPt = (t: number, p0: number, p1: number, p2: number, p3: number): number => {
  const u = 1 - t;
  return u * u * u * p0 + 3 * u * u * t * p1 + 3 * u * t * t * p2 + t * t * t * p3;
};

export const Beat03SpeedEasing: React.FC = () => {
  const frame = useCurrentFrame();

  const headerIn = interpolate(frame, [0, 24], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.spring({ damping: 12 }),
  });

  // Countdown from 1.00s -> 0.25s with pulse wave
  const countdown = interpolate(frame, [18, 92], [1.0, 0.25], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.bezier(0.16, 1, 0.3, 1),
  });
  const dialSweep = interpolate(frame, [18, 92], [440, 110], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.bezier(0.16, 1, 0.3, 1),
  });

  // S-Curve draw
  const curveDraw = interpolate(frame, [32, 115], [100, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.bezier(0.16, 1, 0.3, 1),
  });
  const tracer = interpolate(frame, [45, 130], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.bezier(0.16, 1, 0.3, 1),
  });

  // Looping 90-frame race cycle so lanes bounce repeatedly across 12.5s!
  const cycleFrame = Math.max(0, frame - 110) % 90;

  return (
    <div style={{ position: "absolute", inset: 0, overflow: "hidden", backgroundColor: "#080D12" }}>
      <ObsidianEnergyGrid glowX={520} glowY={440} />

      {/* Top Headline */}
      <div
        style={{
          position: "absolute",
          left: 100,
          right: 100,
          top: 85,
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          opacity: headerIn,
          translate: `0px ${(1 - headerIn) * -30}px`,
        }}
      >
        <div style={{ fontFamily: FONT_DISPLAY, fontSize: 86, fontWeight: 700, color: "#FFFFFF" }}>
          <span style={{ color: "#B8FF28" }}>0.25s</span> SPEED &amp;{" "}
          <span style={{ color: "#4299FF" }}>EASING</span> LAB
        </div>
        <div
          style={{
            backgroundColor: "rgba(184, 255, 40, 0.16)",
            border: "2.5px solid #B8FF28",
            borderRadius: 999,
            padding: "14px 30px",
            fontFamily: FONT_MONO,
            fontSize: 28,
            fontWeight: 700,
            color: "#B8FF28",
          }}
        >
          SNAPPY KINETICS
        </div>
      </div>

      {/* Left Dial Card: 0.25s Stopwatch */}
      <div
        style={{
          position: "absolute",
          left: 100,
          top: 220,
          width: 720,
          height: 410,
          backgroundColor: "rgba(16, 26, 36, 0.94)",
          border: "3px solid #B8FF28",
          borderRadius: 28,
          display: "flex",
          alignItems: "center",
          justifyContent: "space-around",
          padding: "28px 36px",
          boxShadow: "0 20px 55px rgba(184, 255, 40, 0.18)",
        }}
      >
        <svg width="290" height="290" viewBox="0 0 290 290">
          <circle cx="145" cy="145" r="115" fill="none" stroke="#1E3040" strokeWidth="18" />
          <circle
            cx="145"
            cy="145"
            r="115"
            fill="none"
            stroke="#B8FF28"
            strokeWidth="18"
            strokeLinecap="round"
            strokeDasharray="722"
            strokeDashoffset={dialSweep}
            transform="rotate(-90 145 145)"
          />
          <circle cx="145" cy="145" r="88" fill="#0B131B" />
          <text
            x="145"
            y="162"
            textAnchor="middle"
            fill="#FFFFFF"
            fontFamily={FONT_MONO}
            fontSize="56"
            fontWeight="700"
          >
            {countdown.toFixed(2)}s
          </text>
        </svg>

        <div style={{ width: 320 }}>
          <div style={{ fontFamily: FONT_MONO, fontSize: 24, fontWeight: 700, color: "#B8FF28" }}>
            RESPONSE LOCK
          </div>
          <div
            style={{
              fontFamily: FONT_DISPLAY,
              fontSize: 64,
              fontWeight: 700,
              color: "#FFFFFF",
              lineHeight: 1.02,
              marginTop: 8,
            }}
          >
            MICRO-SNAP TIMING
          </div>
          <div
            style={{
              fontFamily: FONT_SANS,
              fontSize: 26,
              fontWeight: 600,
              color: "#9DB5C9",
              marginTop: 14,
            }}
          >
            Zero dead frames. Punchy anticipation &amp; settle.
          </div>
        </div>
      </div>

      {/* Right Graph Card: Enlarged S-Curve EASING */}
      <div
        style={{
          position: "absolute",
          right: 100,
          top: 220,
          width: 960,
          height: 410,
          backgroundColor: "rgba(16, 26, 36, 0.94)",
          border: "3px solid #4299FF",
          borderRadius: 28,
          padding: "28px 40px",
          boxShadow: "0 20px 55px rgba(66, 153, 255, 0.2)",
        }}
      >
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <span style={{ fontFamily: FONT_MONO, fontSize: 30, fontWeight: 700, color: "#FFFFFF" }}>
            EASING // BEZIER(0.16, 1, 0.3, 1)
          </span>
          <span style={{ fontFamily: FONT_MONO, fontSize: 24, fontWeight: 700, color: "#B8FF28" }}>
            ACTIVE CURVE
          </span>
        </div>

        <svg width="880" height="295" viewBox="0 0 880 295" style={{ marginTop: 14 }}>
          <line x1="40" y1="260" x2="840" y2="260" stroke="#2D4356" strokeWidth="3" />
          <line x1="40" y1="20" x2="40" y2="260" stroke="#2D4356" strokeWidth="3" />
          <line x1="60" y1="245" x2="290" y2="245" stroke="#FF3456" strokeWidth="3" strokeDasharray="8 8" />
          <line x1="360" y1="45" x2="820" y2="45" stroke="#4299FF" strokeWidth="3" strokeDasharray="8 8" />
          <path
            d="M 60 245 C 320 245, 340 45, 820 45"
            fill="none"
            stroke="#B8FF28"
            strokeWidth="9"
            strokeLinecap="round"
            pathLength={100}
            strokeDasharray="100 100"
            strokeDashoffset={curveDraw}
          />
          <circle cx="60" cy="245" r="11" fill="#B8FF28" />
          <circle cx="820" cy="45" r="11" fill="#B8FF28" />
          <circle
            cx={bezierPt(tracer, 60, 320, 340, 820)}
            cy={bezierPt(tracer, 245, 245, 45, 45)}
            r="14"
            fill="#FFFFFF"
            stroke="#B8FF28"
            strokeWidth="5"
          />
        </svg>
      </div>

      {/* Bottom 3 Racing Easing Comparison Lanes */}
      <div
        style={{
          position: "absolute",
          left: 100,
          right: 100,
          top: 668,
          display: "flex",
          flexDirection: "column",
          gap: 18,
        }}
      >
        {RACE_LANES.map((lane) => {
          const easingFn =
            lane.mode === "linear"
              ? Easing.linear
              : lane.mode === "bezier"
                ? Easing.bezier(0.16, 1, 0.3, 1)
                : Easing.spring({ damping: 9 });

          const progress = interpolate(cycleFrame, [6, 58], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
            easing: easingFn,
          });
          const blockX = progress * 1160;

          return (
            <div
              key={lane.label}
              style={{
                height: 92,
                backgroundColor: "rgba(14, 22, 30, 0.92)",
                border: `2px solid ${lane.color}`,
                borderRadius: 18,
                padding: "0 28px",
                display: "flex",
                alignItems: "center",
                gap: 28,
              }}
            >
              <div
                style={{
                  width: 390,
                  fontFamily: FONT_MONO,
                  fontSize: 28,
                  fontWeight: 700,
                  color: lane.color,
                }}
              >
                {lane.label}
              </div>
              <div
                style={{
                  flex: 1,
                  height: 54,
                  backgroundColor: "#091017",
                  borderRadius: 12,
                  position: "relative",
                  overflow: "hidden",
                }}
              >
                <div
                  style={{
                    position: "absolute",
                    left: 12,
                    top: 7,
                    width: 96,
                    height: 40,
                    borderRadius: 10,
                    backgroundColor: lane.color,
                    translate: `${blockX}px 0px`,
                  }}
                />
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
