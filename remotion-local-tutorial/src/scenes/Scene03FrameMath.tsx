import React from "react";
import { Easing, Interactive, interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { BlueprintGrid, StepTag } from "../components/MotionPrimitives";
import { FONT_MONO, FONT_SANS } from "../fonts";

const CurveVisualizer: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const cycleFrame = interpolate(frame, [20, 20 + 4.5 * fps], [0, 90], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const progress = interpolate(cycleFrame, [0, 90], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.bezier(0.16, 1, 0.3, 1),
  });

  const boxX = interpolate(progress, [0, 1], [0, 560]);
  const boxScale = 0.8 + progress * 0.35;

  const dotX = 60 + (cycleFrame / 90) * 620;
  const dotY = 300 - progress * 220;

  return (
    <div
      style={{
        display: "grid",
        gridTemplateColumns: "1fr 1fr",
        gap: 36,
        alignItems: "stretch",
      }}
    >
      <div
        style={{
          backgroundColor: "#141821",
          borderRadius: 20,
          padding: "36px 38px",
          border: "2px solid #262D3D",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
        }}
      >
        <div>
          <div
            style={{
              fontFamily: FONT_MONO,
              fontSize: 24,
              color: "#8E9AAF",
              marginBottom: 18,
            }}
          >
            Animasi deterministik — Tanpa CSS transition
          </div>
          <pre
            style={{
              margin: 0,
              fontFamily: FONT_MONO,
              fontSize: 27,
              lineHeight: 1.6,
              color: "#E6EDF7",
              whiteSpace: "pre-wrap",
            }}
          >
            {`const frame = useCurrentFrame();
const { fps } = useVideoConfig();

const progress = interpolate(
  frame,
  [0, 3 * fps],
  [0, 1],
  { easing: Easing.bezier(0.16, 1, 0.3, 1) }
);`}
          </pre>
        </div>

        <div
          style={{
            marginTop: 28,
            display: "flex",
            gap: 20,
          }}
        >
          <div
            style={{
              flex: 1,
              backgroundColor: "#1E2534",
              borderRadius: 14,
              padding: "18px 24px",
            }}
          >
            <div style={{ fontFamily: FONT_MONO, fontSize: 20, color: "#9AA5B8" }}>
              frame
            </div>
            <div style={{ fontFamily: FONT_MONO, fontSize: 44, fontWeight: 700, color: "#68D391" }}>
              {Math.round(cycleFrame)}
            </div>
          </div>
          <div
            style={{
              flex: 1,
              backgroundColor: "#1E2534",
              borderRadius: 14,
              padding: "18px 24px",
            }}
          >
            <div style={{ fontFamily: FONT_MONO, fontSize: 20, color: "#9AA5B8" }}>
              progress
            </div>
            <div style={{ fontFamily: FONT_MONO, fontSize: 44, fontWeight: 700, color: "#5B7CFA" }}>
              {progress.toFixed(2)}
            </div>
          </div>
        </div>
      </div>

      <div
        style={{
          backgroundColor: "#FFFFFF",
          borderRadius: 20,
          border: "2px solid #DCD7CD",
          padding: "32px 36px",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
        }}
      >
        <div
          style={{
            fontFamily: FONT_SANS,
            fontSize: 30,
            fontWeight: 700,
            color: "#14171C",
          }}
        >
          Kurva Easing & Target Motion Langsung
        </div>

        <svg width="740" height="340" viewBox="0 0 740 340">
          <line x1="60" y1="300" x2="680" y2="300" stroke="#CBD5E1" strokeWidth="3" />
          <line x1="60" y1="60" x2="60" y2="300" stroke="#CBD5E1" strokeWidth="3" />
          <path
            d="M 60 300 C 140 90, 260 80, 680 80"
            fill="none"
            stroke="#2346E6"
            strokeWidth="6"
          />
          <line
            x1={dotX}
            y1="60"
            x2={dotX}
            y2="300"
            stroke="#D9482B"
            strokeWidth="3"
            strokeDasharray="8 8"
          />
          <circle cx={dotX} cy={dotY} r="14" fill="#D9482B" />
        </svg>

        <div
          style={{
            height: 110,
            backgroundColor: "#F5F3EE",
            borderRadius: 16,
            padding: "16px 24px",
            display: "flex",
            alignItems: "center",
          }}
        >
          <div
            style={{
              width: 76,
              height: 76,
              borderRadius: 18,
              backgroundColor: "#2346E6",
              translate: `${boxX}px 0px`,
              scale: String(boxScale),
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              color: "#FFFFFF",
              fontFamily: FONT_MONO,
              fontSize: 22,
              fontWeight: 700,
            }}
          >
            UI
          </div>
        </div>
      </div>
    </div>
  );
};

const Scene03Inner: React.FC<{
  readonly title: string;
}> = ({ title }) => {
  const frame = useCurrentFrame();
  const op = interpolate(frame, [4, 18], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <>
      <BlueprintGrid />
      <div
        style={{
          position: "relative",
          width: "100%",
          height: "100%",
          padding: "88px 96px",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
        }}
      >
        <div>
          <StepTag stepNumber="03" label="Logika Motion Graphics" accentColor="#2346E6" />
          <h1
            style={{
              margin: "24px 0 0 0",
              fontFamily: FONT_SANS,
              fontSize: 84,
              fontWeight: 800,
              letterSpacing: "-0.03em",
              color: "#14171C",
              opacity: op,
            }}
          >
            {title}
          </h1>
        </div>

        <CurveVisualizer />
      </div>
    </>
  );
};

export const Scene03FrameMath = Interactive.create({
  Component: Scene03Inner,
  layout: "absolute-fill",
  schema: {
    ...Interactive.backgroundSchema,
    title: {
      type: "string",
      default: "Frame-Driven Motion dengan interpolate()",
      description: "Judul Bab 3",
    },
  },
});
