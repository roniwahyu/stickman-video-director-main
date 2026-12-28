import React from "react";
import { Easing, Interactive, interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { AnimatedTerminal, BlueprintGrid, StepTag } from "../components/MotionPrimitives";
import { FONT_MONO, FONT_SANS } from "../fonts";

const BadgeRow: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const items = [
    { label: "Node.js 20+", status: "Siap", delay: 68, color: "#15803D" },
    { label: "FFmpeg 9.1", status: "Aktif", delay: 80, color: "#2346E6" },
    { label: "React + TypeScript", status: "Terpasang", delay: 92, color: "#D9482B" },
  ];

  return (
    <div style={{ display: "flex", gap: 24, marginTop: 42 }}>
      {items.map((item) => {
        const s = interpolate(frame, [item.delay, item.delay + 0.6 * fps], [0, 1], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
          easing: Easing.spring({ damping: 14 }),
        });
        return (
          <div
            key={item.label}
            style={{
              flex: 1,
              backgroundColor: "#FFFFFF",
              border: "2px solid #DCD7CD",
              borderRadius: 18,
              padding: "24px 28px",
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              opacity: Math.min(1, s * 1.4),
              scale: String(0.86 + s * 0.14),
            }}
          >
            <span
              style={{
                fontFamily: FONT_MONO,
                fontSize: 26,
                fontWeight: 700,
                color: "#14171C",
              }}
            >
              {item.label}
            </span>
            <span
              style={{
                fontFamily: FONT_SANS,
                fontSize: 22,
                fontWeight: 700,
                color: "#FFFFFF",
                backgroundColor: item.color,
                padding: "6px 16px",
                borderRadius: 99,
              }}
            >
              {item.status}
            </span>
          </div>
        );
      })}
    </div>
  );
};

const Scene01Inner: React.FC<{
  readonly title: string;
  readonly subtitle: string;
}> = ({ title, subtitle }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const titleOp = interpolate(frame, [6, 0.7 * fps], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.bezier(0.16, 1, 0.3, 1),
  });
  const titleY = interpolate(frame, [6, 0.7 * fps], [36, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.bezier(0.16, 1, 0.3, 1),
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
          <StepTag stepNumber="01" label="Instalasi Proyek Lokal" accentColor="#2346E6" />
          <h1
            style={{
              margin: "26px 0 0 0",
              fontFamily: FONT_SANS,
              fontSize: 88,
              fontWeight: 800,
              lineHeight: 1.06,
              letterSpacing: "-0.03em",
              color: "#14171C",
              opacity: titleOp,
              translate: `0px ${titleY}px`,
            }}
          >
            {title}
          </h1>
          <p
            style={{
              margin: "20px 0 0 0",
              fontFamily: FONT_SANS,
              fontSize: 40,
              fontWeight: 500,
              color: "#4B5360",
              opacity: titleOp,
            }}
          >
            {subtitle}
          </p>
        </div>

        <div>
          <AnimatedTerminal
            title="powershell — lokal"
            command="npx create-video@latest --blank my-video"
            outputLines={[
              "✓ Scaffold template Remotion + TypeScript",
              "✓ Install dependencies (remotion, @remotion/cli, react)",
              "✓ Siap dijalankan: cd my-video && npm run dev",
            ]}
            startFrame={16}
            typeFrames={42}
          />
          <BadgeRow />
        </div>
      </div>
    </>
  );
};

export const Scene01Install = Interactive.create({
  Component: Scene01Inner,
  layout: "absolute-fill",
  schema: {
    ...Interactive.backgroundSchema,
    title: {
      type: "string",
      default: "Mulai Remotion di Lokal",
      description: "Judul Bab 1",
    },
    subtitle: {
      type: "string",
      default: "Cukup satu perintah CLI untuk membuat proyek video berbasis React.",
      description: "Subjudul Bab 1",
    },
  },
});
