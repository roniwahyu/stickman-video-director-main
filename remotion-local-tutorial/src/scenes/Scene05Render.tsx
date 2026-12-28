import React from "react";
import { Easing, Interactive, interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { AnimatedTerminal, BlueprintGrid, StepTag } from "../components/MotionPrimitives";
import { FONT_MONO, FONT_SANS } from "../fonts";

const PipelineFlow: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const stages = [
    { label: "React TSX", sub: "Setiap frame", delay: 14, color: "#2346E6" },
    { label: "Headless Chrome", sub: "Render DOM/SVG", delay: 28, color: "#7C3AED" },
    { label: "FFmpeg 9.1", sub: "Encode H.264", delay: 42, color: "#D9482B" },
    { label: "out/video.mp4", sub: "Siap Publish", delay: 56, color: "#15803D" },
  ];

  const barPct = interpolate(frame, [45, 45 + 2.2 * fps], [0, 100], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.bezier(0.16, 1, 0.3, 1),
  });

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 30 }}>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 24 }}>
        {stages.map((st) => {
          const s = interpolate(frame, [st.delay, st.delay + 16], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
            easing: Easing.spring({ damping: 16 }),
          });
          return (
            <div
              key={st.label}
              style={{
                backgroundColor: "#FFFFFF",
                border: `2px solid ${st.color}`,
                borderRadius: 18,
                padding: "26px 24px",
                opacity: Math.min(1, s * 1.4),
                scale: String(0.85 + s * 0.15),
              }}
            >
              <div
                style={{
                  fontFamily: FONT_MONO,
                  fontSize: 28,
                  fontWeight: 700,
                  color: st.color,
                }}
              >
                {st.label}
              </div>
              <div
                style={{
                  marginTop: 8,
                  fontFamily: FONT_SANS,
                  fontSize: 26,
                  color: "#4B5360",
                }}
              >
                {st.sub}
              </div>
            </div>
          );
        })}
      </div>

      <div
        style={{
          backgroundColor: "#FFFFFF",
          border: "2px solid #DCD7CD",
          borderRadius: 16,
          padding: "22px 28px",
        }}
      >
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            fontFamily: FONT_MONO,
            fontSize: 26,
            fontWeight: 700,
            color: "#14171C",
            marginBottom: 14,
          }}
        >
          <span>Progress Render Lokal</span>
          <span style={{ color: "#15803D" }}>{Math.round(barPct)}%</span>
        </div>
        <div
          style={{
            height: 20,
            borderRadius: 99,
            backgroundColor: "#E5E0D6",
            overflow: "hidden",
          }}
        >
          <div
            style={{
              height: "100%",
              width: `${barPct}%`,
              backgroundColor: "#15803D",
              borderRadius: 99,
            }}
          />
        </div>
      </div>
    </div>
  );
};

const Scene05Inner: React.FC<{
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
          <StepTag stepNumber="05" label="Ekspor MP4 & Still PNG" accentColor="#D9482B" />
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

        <AnimatedTerminal
          title="render lokal"
          command="npx remotion render RemotionLocalTutorial out/video.mp4"
          outputLines={[
            "✓ Still PNG slide: npx remotion still Slide01-Cover out/slide01.png",
            "✓ Encode 750 frames → 1920x1080 @ 30fps (MP4)",
          ]}
          startFrame={10}
          typeFrames={34}
        />

        <PipelineFlow />
      </div>
    </>
  );
};

export const Scene05Render = Interactive.create({
  Component: Scene05Inner,
  layout: "absolute-fill",
  schema: {
    ...Interactive.backgroundSchema,
    title: {
      type: "string",
      default: "Render Lokal ke MP4 & Slide",
      description: "Judul Bab 5",
    },
  },
});
