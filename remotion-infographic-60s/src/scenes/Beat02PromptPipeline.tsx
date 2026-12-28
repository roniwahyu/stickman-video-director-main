import React from "react";
import { Easing, Img, interpolate, staticFile, useCurrentFrame } from "remotion";
import {
  GeminiSparkStar,
  ObsidianEnergyGrid,
  PromptPillBadge,
} from "../components/CyberInfographicPrimitives";
import { FONT_DISPLAY, FONT_MONO, FONT_SANS } from "../fonts";

const PROMPT_TEXT = "Animasikan infografis ini 60 detik, excited motion graphics, rame!";

const SKILL_CARDS = [
  {
    id: "gemini-api",
    title: "GEMINI VISION",
    accent: "#FF3456",
    border: "#FF8A9E",
    tag: "STEP 01 // PARSE",
    metric: "14 ELEMENTS EXTRACTED",
    delay: 88,
  },
  {
    id: "remotion",
    title: "REMOTION TSX",
    accent: "#4299FF",
    border: "#7CC4FF",
    tag: "STEP 02 // SPRINGS",
    metric: "1,800 FRAMES @ 30FPS",
    delay: 112,
  },
  {
    id: "hyperframes",
    title: "HYPERFRAMES",
    accent: "#B8FF28",
    border: "#2EE58B",
    tag: "STEP 03 // GSAP",
    metric: "6 COMPOSITIONS SYNCED",
    delay: 136,
  },
];

export const Beat02PromptPipeline: React.FC = () => {
  const frame = useCurrentFrame();

  const headerIn = interpolate(frame, [0, 26], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.spring({ damping: 12 }),
  });

  const typedChars = Math.floor(
    interpolate(frame, [16, 78], [0, PROMPT_TEXT.length], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    })
  );
  const visiblePrompt = PROMPT_TEXT.slice(0, typedChars);
  const cursorVisible = Math.floor(frame / 8) % 2 === 0;

  const traceDraw = interpolate(frame, [72, 130], [100, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.bezier(0.16, 1, 0.3, 1),
  });

  const packetProgress = ((Math.max(0, frame - 90) % 48) / 48);
  const packetY = interpolate(packetProgress, [0, 1], [440, 560]);

  return (
    <div style={{ position: "absolute", inset: 0, overflow: "hidden", backgroundColor: "#080D12" }}>
      <ObsidianEnergyGrid glowX={960} glowY={520} />

      {/* Background rotating Gemini Star watermark */}
      <div
        style={{
          position: "absolute",
          right: -90,
          top: -80,
          opacity: 0.25,
        }}
      >
        <GeminiSparkStar size={440} spinRings pulseScale={false} />
      </div>

      {/* Circuit Split Bus SVG */}
      <svg
        width={1920}
        height={1080}
        viewBox="0 0 1920 1080"
        style={{ position: "absolute", inset: 0, pointerEvents: "none" }}
      >
        <path
          d="M 960 440 L 960 510 L 360 510 L 360 585"
          fill="none"
          stroke="#FF3456"
          strokeWidth="5"
          pathLength={100}
          strokeDasharray="100 100"
          strokeDashoffset={traceDraw}
        />
        <path
          d="M 960 440 L 960 585"
          fill="none"
          stroke="#4299FF"
          strokeWidth="5"
          pathLength={100}
          strokeDasharray="100 100"
          strokeDashoffset={traceDraw}
        />
        <path
          d="M 960 440 L 960 510 L 1560 510 L 1560 585"
          fill="none"
          stroke="#B8FF28"
          strokeWidth="5"
          pathLength={100}
          strokeDasharray="100 100"
          strokeDashoffset={traceDraw}
        />
        {frame > 90 ? (
          <>
            <circle cx={960 - packetProgress * 600} cy={510} r="9" fill="#FF3456" stroke="#FFFFFF" strokeWidth="3" />
            <circle cx={960} cy={packetY} r="9" fill="#4299FF" stroke="#FFFFFF" strokeWidth="3" />
            <circle cx={960 + packetProgress * 600} cy={510} r="9" fill="#B8FF28" stroke="#FFFFFF" strokeWidth="3" />
          </>
        ) : null}
      </svg>

      {/* Top Title Row */}
      <div
        style={{
          position: "absolute",
          left: 100,
          right: 100,
          top: 90,
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          opacity: headerIn,
          translate: `0px ${(1 - headerIn) * -30}px`,
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
          <PromptPillBadge text="1 PROMPT -> 3 SKILLS" tiltDeg={-2} />
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 12,
              backgroundColor: "rgba(16, 26, 36, 0.94)",
              border: "2.5px solid #4299FF",
              borderRadius: 999,
              padding: "10px 22px 10px 12px",
            }}
          >
            <div
              style={{
                width: 44,
                height: 44,
                borderRadius: 12,
                backgroundColor: "#FFFFFF",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                padding: 5,
              }}
            >
              <Img
                src={staticFile("antigravity-logo.png")}
                style={{ width: "100%", height: "100%", objectFit: "contain" }}
              />
            </div>
            <span style={{ fontFamily: FONT_MONO, fontSize: 24, fontWeight: 700, color: "#7CC4FF" }}>
              ANTIGRAVITY LOKAL
            </span>
          </div>
        </div>
        <div
          style={{
            fontFamily: FONT_DISPLAY,
            fontSize: 80,
            fontWeight: 700,
            color: "#FFFFFF",
            letterSpacing: "0.02em",
          }}
        >
          MULTI-SKILL <span style={{ color: "#B8FF28" }}>PIPELINE</span>
        </div>
      </div>

      {/* Live Prompt Input Terminal */}
      <div
        style={{
          position: "absolute",
          left: 140,
          right: 140,
          top: 245,
          height: 195,
          backgroundColor: "rgba(14, 23, 32, 0.94)",
          border: "3px solid #FF3456",
          borderRadius: 24,
          padding: "28px 40px",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          boxShadow: "0 20px 55px rgba(255, 52, 86, 0.25)",
        }}
      >
        <div style={{ maxWidth: 1320 }}>
          <div
            style={{
              fontFamily: FONT_MONO,
              fontSize: 22,
              fontWeight: 700,
              color: "#FF8A9E",
              marginBottom: 12,
              letterSpacing: "0.08em",
            }}
          >
            USER PROMPT + INFOGRAPHIC.JPG
          </div>
          <div
            style={{
              fontFamily: FONT_SANS,
              fontSize: 40,
              fontWeight: 700,
              color: "#FFFFFF",
              lineHeight: 1.25,
            }}
          >
            &ldquo;{visiblePrompt}
            <span style={{ opacity: cursorVisible ? 1 : 0, color: "#B8FF28" }}>|</span>&rdquo;
          </div>
        </div>

        <div
          style={{
            backgroundColor: frame > 75 ? "#B8FF28" : "#FF3456",
            color: frame > 75 ? "#080D12" : "#FFFFFF",
            borderRadius: 18,
            padding: "22px 34px",
            fontFamily: FONT_DISPLAY,
            fontSize: 42,
            fontWeight: 700,
            letterSpacing: "0.04em",
            scale: String(frame > 75 && frame < 95 ? 1.12 : 1),
          }}
        >
          {frame > 75 ? "ACTIVE!" : "RUN"}
        </div>
      </div>

      {/* 3 Skill Engine Cards */}
      <div
        style={{
          position: "absolute",
          left: 100,
          right: 100,
          top: 585,
          display: "flex",
          gap: 36,
        }}
      >
        {SKILL_CARDS.map((card, index) => {
          const cardIn = interpolate(frame, [card.delay, card.delay + 28], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
            easing: Easing.spring({ damping: 11 }),
          });
          const barFill = interpolate(frame, [card.delay + 18, card.delay + 95], [12, 100], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
            easing: Easing.bezier(0.16, 1, 0.3, 1),
          });
          const bob = Math.sin(frame * 0.14 + index * 1.4) * 6;

          return (
            <div
              key={card.id}
              style={{
                flex: 1,
                backgroundColor: "rgba(16, 26, 36, 0.94)",
                border: `3px solid ${card.accent}`,
                borderRadius: 24,
                padding: "32px 34px",
                opacity: cardIn,
                scale: String(0.84 + cardIn * 0.16),
                translate: `0px ${(1 - cardIn) * 60 + bob}px`,
                boxShadow: `0 18px 45px rgba(0, 0, 0, 0.55)`,
              }}
            >
              <div
                style={{
                  fontFamily: FONT_MONO,
                  fontSize: 22,
                  fontWeight: 700,
                  color: card.border,
                  marginBottom: 10,
                }}
              >
                {card.tag}
              </div>
              <div
                style={{
                  fontFamily: FONT_DISPLAY,
                  fontSize: 64,
                  fontWeight: 700,
                  color: "#FFFFFF",
                  lineHeight: 1,
                  marginBottom: 16,
                }}
              >
                {card.title}
              </div>
              <div
                style={{
                  fontFamily: FONT_SANS,
                  fontSize: 26,
                  fontWeight: 700,
                  color: card.accent,
                  marginBottom: 24,
                }}
              >
                {card.metric}
              </div>

              {/* Animated progress track */}
              <div
                style={{
                  height: 18,
                  borderRadius: 999,
                  backgroundColor: "#0B131B",
                  overflow: "hidden",
                  border: "1.5px solid #263B4D",
                }}
              >
                <div
                  style={{
                    width: `${barFill}%`,
                    height: "100%",
                    backgroundColor: card.accent,
                    borderRadius: 999,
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
