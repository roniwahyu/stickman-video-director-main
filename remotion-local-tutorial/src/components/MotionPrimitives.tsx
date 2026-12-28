import React from "react";
import { Easing, interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { FONT_MONO, FONT_SANS } from "../fonts";

export const BlueprintGrid: React.FC = () => {
  return (
    <svg
      width={1920}
      height={1080}
      viewBox="0 0 1920 1080"
      style={{ position: "absolute", inset: 0, pointerEvents: "none" }}
    >
      <defs>
        <pattern
          id="remotion-grid"
          width="80"
          height="80"
          patternUnits="userSpaceOnUse"
        >
          <path
            d="M 80 0 L 0 0 0 80"
            fill="none"
            stroke="#E3DFD6"
            strokeWidth="1.5"
          />
        </pattern>
      </defs>
      <rect width="1920" height="1080" fill="#F5F3EE" />
      <rect width="1920" height="1080" fill="url(#remotion-grid)" />
    </svg>
  );
};

export const AnimatedTerminal: React.FC<{
  readonly title: string;
  readonly command: string;
  readonly outputLines: readonly string[];
  readonly startFrame?: number;
  readonly typeFrames?: number;
}> = ({ title, command, outputLines, startFrame = 12, typeFrames = 42 }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const localFrame = Math.max(0, frame - startFrame);
  const charsShown = Math.floor(
    interpolate(localFrame, [0, typeFrames], [0, command.length], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    }),
  );
  const typedText = command.slice(0, charsShown);
  const cursorVisible = Math.floor(frame / (fps * 0.4)) % 2 === 0;

  return (
    <div
      style={{
        backgroundColor: "#141821",
        borderRadius: 20,
        border: "2px solid #262D3D",
        boxShadow: "0 24px 60px rgba(20, 23, 28, 0.16)",
        overflow: "hidden",
        width: "100%",
      }}
    >
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          padding: "18px 26px",
          backgroundColor: "#1C2230",
          borderBottom: "1px solid #2A3244",
        }}
      >
        <div style={{ display: "flex", gap: 10 }}>
          <div
            style={{
              width: 14,
              height: 14,
              borderRadius: 99,
              backgroundColor: "#D9482B",
            }}
          />
          <div
            style={{
              width: 14,
              height: 14,
              borderRadius: 99,
              backgroundColor: "#E5A93B",
            }}
          />
          <div
            style={{
              width: 14,
              height: 14,
              borderRadius: 99,
              backgroundColor: "#26A269",
            }}
          />
        </div>
        <div
          style={{
            fontFamily: FONT_MONO,
            fontSize: 22,
            color: "#9AA5B8",
          }}
        >
          {title}
        </div>
        <div style={{ width: 62 }} />
      </div>

      <div
        style={{
          padding: "32px 34px",
          fontFamily: FONT_MONO,
          fontSize: 30,
          lineHeight: 1.55,
          color: "#F3F5F8",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", flexWrap: "wrap" }}>
          <span style={{ color: "#68D391", marginRight: 14, fontWeight: 700 }}>
            $
          </span>
          <span>{typedText}</span>
          <span
            style={{
              display: "inline-block",
              width: 14,
              height: 32,
              marginLeft: 4,
              backgroundColor: "#5B7CFA",
              opacity: cursorVisible ? 1 : 0,
            }}
          />
        </div>

        <div style={{ marginTop: 24, display: "flex", flexDirection: "column", gap: 10 }}>
          {outputLines.map((line, index) => {
            const lineStart = startFrame + typeFrames + 8 + index * 10;
            const lineOpacity = interpolate(
              frame,
              [lineStart, lineStart + 10],
              [0, 1],
              {
                extrapolateLeft: "clamp",
                extrapolateRight: "clamp",
                easing: Easing.bezier(0.16, 1, 0.3, 1),
              },
            );
            const lineY = interpolate(frame, [lineStart, lineStart + 10], [14, 0], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
              easing: Easing.bezier(0.16, 1, 0.3, 1),
            });
            return (
              <div
                key={line}
                style={{
                  opacity: lineOpacity,
                  translate: `0px ${lineY}px`,
                  fontSize: 25,
                  color: line.startsWith("✓") ? "#68D391" : "#B5C0D4",
                }}
              >
                {line}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export const StepTag: React.FC<{
  readonly stepNumber: string;
  readonly label: string;
  readonly accentColor?: string;
}> = ({ stepNumber, label, accentColor = "#2346E6" }) => {
  const frame = useCurrentFrame();
  const progress = interpolate(frame, [0, 18], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.bezier(0.16, 1, 0.3, 1),
  });

  return (
    <div
      style={{
        display: "inline-flex",
        alignItems: "center",
        gap: 14,
        opacity: progress,
        translate: `${(1 - progress) * -24}px 0px`,
      }}
    >
      <div
        style={{
          backgroundColor: accentColor,
          color: "#FFFFFF",
          fontFamily: FONT_MONO,
          fontSize: 24,
          fontWeight: 700,
          padding: "8px 16px",
          borderRadius: 10,
        }}
      >
        {stepNumber}
      </div>
      <div
        style={{
          fontFamily: FONT_SANS,
          fontSize: 26,
          fontWeight: 700,
          letterSpacing: "0.04em",
          textTransform: "uppercase",
          color: "#3F4754",
        }}
      >
        {label}
      </div>
    </div>
  );
};
