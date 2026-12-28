import React from "react";
import { Easing, Interactive, interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { BlueprintGrid, StepTag } from "../components/MotionPrimitives";
import { FONT_MONO, FONT_SANS } from "../fonts";

const StudioMockup: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const windowScale = interpolate(frame, [10, 10 + 0.7 * fps], [0.92, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.bezier(0.16, 1, 0.3, 1),
  });
  const playheadPct = interpolate(frame, [24, 24 + 3.5 * fps], [8, 86], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <div
      style={{
        backgroundColor: "#141821",
        borderRadius: 22,
        border: "2px solid #2A3244",
        boxShadow: "0 28px 70px rgba(20, 23, 28, 0.2)",
        overflow: "hidden",
        scale: String(windowScale),
      }}
    >
      <div
        style={{
          padding: "18px 28px",
          backgroundColor: "#1C2230",
          borderBottom: "1px solid #2A3244",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
        }}
      >
        <div style={{ fontFamily: FONT_MONO, fontSize: 24, color: "#68D391", fontWeight: 700 }}>
          npm run dev → http://localhost:3000
        </div>
        <div style={{ fontFamily: FONT_SANS, fontSize: 22, color: "#9AA5B8" }}>
          Remotion Studio (Hot Reload)
        </div>
      </div>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "340px 1fr 400px",
          height: 410,
          borderBottom: "1px solid #2A3244",
        }}
      >
        <div style={{ padding: 24, borderRight: "1px solid #2A3244" }}>
          <div style={{ fontFamily: FONT_MONO, fontSize: 20, color: "#9AA5B8", marginBottom: 16 }}>
            COMPOSITIONS
          </div>
          {["RemotionLocalTutorial", "Scenes / Scene01", "Scenes / Scene02", "Presentasi / Slide01"].map(
            (name, idx) => (
              <div
                key={name}
                style={{
                  fontFamily: FONT_MONO,
                  fontSize: 21,
                  padding: "12px 14px",
                  borderRadius: 10,
                  marginBottom: 8,
                  backgroundColor: idx === 0 ? "#2346E6" : "transparent",
                  color: idx === 0 ? "#FFFFFF" : "#C4CDDD",
                }}
              >
                {name}
              </div>
            ),
          )}
        </div>

        <div
          style={{
            backgroundColor: "#0E1117",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            padding: 30,
          }}
        >
          <div
            style={{
              width: "86%",
              height: "84%",
              backgroundColor: "#F5F3EE",
              borderRadius: 12,
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              justifyContent: "center",
              gap: 12,
            }}
          >
            <div style={{ fontFamily: FONT_SANS, fontSize: 38, fontWeight: 800, color: "#14171C" }}>
              Live Canvas Preview
            </div>
            <div style={{ fontFamily: FONT_MONO, fontSize: 24, color: "#2346E6" }}>
              1920 × 1080 · 30 fps
            </div>
          </div>
        </div>

        <div style={{ padding: 24, borderLeft: "1px solid #2A3244" }}>
          <div style={{ fontFamily: FONT_MONO, fontSize: 20, color: "#9AA5B8", marginBottom: 16 }}>
            PROPS EDITOR
          </div>
          <div style={{ fontFamily: FONT_MONO, fontSize: 21, color: "#E6EDF7", marginBottom: 12 }}>
            title: &quot;Remotion Lokal&quot;
          </div>
          <div
            style={{
              height: 44,
              backgroundColor: "#1E2534",
              borderRadius: 8,
              border: "1px solid #39445E",
              marginBottom: 18,
            }}
          />
          <div style={{ fontFamily: FONT_MONO, fontSize: 21, color: "#E6EDF7", marginBottom: 12 }}>
            accentColor: #2346E6
          </div>
          <div style={{ width: 60, height: 34, borderRadius: 8, backgroundColor: "#2346E6" }} />
        </div>
      </div>

      <div style={{ padding: "24px 32px", position: "relative", backgroundColor: "#181D27" }}>
        <div style={{ display: "flex", gap: 10 }}>
          {["01 Install", "02 Anatomi", "03 Motion", "04 Studio", "05 Render"].map((track, idx) => (
            <div
              key={track}
              style={{
                flex: 1,
                height: 52,
                borderRadius: 10,
                backgroundColor: idx % 2 === 0 ? "#2346E6" : "#2D3748",
                color: "#FFFFFF",
                fontFamily: FONT_MONO,
                fontSize: 20,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              {track}
            </div>
          ))}
        </div>
        <div
          style={{
            position: "absolute",
            top: 10,
            bottom: 10,
            left: `${playheadPct}%`,
            width: 4,
            backgroundColor: "#D9482B",
          }}
        />
      </div>
    </div>
  );
};

const Scene04Inner: React.FC<{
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
          <StepTag stepNumber="04" label="Pratinjau & Edit Langsung" accentColor="#15803D" />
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

        <StudioMockup />
      </div>
    </>
  );
};

export const Scene04Studio = Interactive.create({
  Component: Scene04Inner,
  layout: "absolute-fill",
  schema: {
    ...Interactive.backgroundSchema,
    title: {
      type: "string",
      default: "Pratinjau Real-Time di Remotion Studio",
      description: "Judul Bab 4",
    },
  },
});
