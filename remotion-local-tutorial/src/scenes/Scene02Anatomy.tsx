import React from "react";
import { Arrow } from "@remotion/shapes";
import { Easing, Interactive, interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { BlueprintGrid, StepTag } from "../components/MotionPrimitives";
import { FONT_MONO, FONT_SANS } from "../fonts";

const TreeCard: React.FC<{
  readonly file: string;
  readonly role: string;
  readonly detail: string;
  readonly delay: number;
  readonly accent: string;
}> = ({ file, role, detail, delay, accent }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const p = interpolate(frame, [delay, delay + 0.55 * fps], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.bezier(0.16, 1, 0.3, 1),
  });

  return (
    <div
      style={{
        backgroundColor: "#FFFFFF",
        border: "2px solid #DCD7CD",
        borderLeft: `10px solid ${accent}`,
        borderRadius: 16,
        padding: "24px 30px",
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        opacity: p,
        translate: `${(1 - p) * -40}px 0px`,
        boxShadow: "0 10px 30px rgba(20, 23, 28, 0.06)",
      }}
    >
      <div>
        <div
          style={{
            fontFamily: FONT_MONO,
            fontSize: 32,
            fontWeight: 700,
            color: "#14171C",
          }}
        >
          {file}
        </div>
        <div
          style={{
            marginTop: 6,
            fontFamily: FONT_SANS,
            fontSize: 28,
            color: "#4B5360",
          }}
        >
          {detail}
        </div>
      </div>
      <div
        style={{
          fontFamily: FONT_MONO,
          fontSize: 22,
          fontWeight: 700,
          color: accent,
          backgroundColor: "#F5F3EE",
          padding: "10px 18px",
          borderRadius: 10,
        }}
      >
        {role}
      </div>
    </div>
  );
};

const CodePreviewPanel: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const p = interpolate(frame, [28, 28 + 0.7 * fps], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.bezier(0.16, 1, 0.3, 1),
  });

  const arrowScale = interpolate(frame, [46, 46 + 0.5 * fps], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.spring({ damping: 16 }),
  });

  return (
    <div style={{ display: "flex", alignItems: "center", gap: 28 }}>
      <div style={{ opacity: arrowScale, scale: String(arrowScale) }}>
        <Arrow length={76} headLength={26} shaftWidth={10} headWidth={28} fill="#D9482B" />
      </div>
      <div
        style={{
          flex: 1,
          backgroundColor: "#141821",
          borderRadius: 20,
          padding: "36px 38px",
          border: "2px solid #262D3D",
          boxShadow: "0 24px 60px rgba(20, 23, 28, 0.16)",
          opacity: p,
          translate: `${(1 - p) * 44}px 0px`,
        }}
      >
        <div
          style={{
            fontFamily: FONT_MONO,
            fontSize: 22,
            color: "#8E9AAF",
            marginBottom: 20,
          }}
        >
          src/Root.tsx — Registrasi Komposisi
        </div>
        <pre
          style={{
            margin: 0,
            fontFamily: FONT_MONO,
            fontSize: 27,
            lineHeight: 1.65,
            color: "#E6EDF7",
            whiteSpace: "pre-wrap",
          }}
        >
          {`<Composition
  id="TutorialVideo"
  component={TutorialVideo}
  durationInFrames={750}
  fps={30}
  width={1920}
  height={1080}
/>`}
        </pre>
      </div>
    </div>
  );
};

const Scene02Inner: React.FC<{
  readonly title: string;
}> = ({ title }) => {
  const frame = useCurrentFrame();
  const titleOp = interpolate(frame, [4, 18], [0, 1], {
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
          <StepTag stepNumber="02" label="Anatomi Proyek" accentColor="#D9482B" />
          <h1
            style={{
              margin: "24px 0 0 0",
              fontFamily: FONT_SANS,
              fontSize: 84,
              fontWeight: 800,
              letterSpacing: "-0.03em",
              color: "#14171C",
              opacity: titleOp,
            }}
          >
            {title}
          </h1>
        </div>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "1.05fr 1fr",
            gap: 36,
            alignItems: "center",
          }}
        >
          <div style={{ display: "flex", flexDirection: "column", gap: 22 }}>
            <TreeCard
              file="src/index.ts"
              role="Entry"
              detail="Mendaftarkan RemotionRoot via registerRoot()"
              delay={14}
              accent="#2346E6"
            />
            <TreeCard
              file="src/Root.tsx"
              role="Registry"
              detail="Mendefinisikan <Composition> & <Still> + resolusi"
              delay={28}
              accent="#D9482B"
            />
            <TreeCard
              file="src/Composition.tsx"
              role="Visual"
              detail="Komponen React per-frame berbasis hook"
              delay={42}
              accent="#15803D"
            />
            <TreeCard
              file="public/"
              role="Assets"
              detail="Aset lokal dipanggil dengan staticFile()"
              delay={56}
              accent="#7C3AED"
            />
          </div>

          <CodePreviewPanel />
        </div>
      </div>
    </>
  );
};

export const Scene02Anatomy = Interactive.create({
  Component: Scene02Inner,
  layout: "absolute-fill",
  schema: {
    ...Interactive.backgroundSchema,
    title: {
      type: "string",
      default: "4 File Utama Remotion",
      description: "Judul Bab 2",
    },
  },
});
