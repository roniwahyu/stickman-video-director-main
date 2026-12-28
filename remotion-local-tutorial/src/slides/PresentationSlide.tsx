import React from "react";
import { Interactive } from "remotion";
import { BlueprintGrid } from "../components/MotionPrimitives";
import { FONT_MONO, FONT_SANS } from "../fonts";

type SlideProps = {
  readonly slideNumber: string;
  readonly tag: string;
  readonly headline: string;
  readonly subtitle: string;
  readonly points: readonly string[];
  readonly codeSnippet: string;
  readonly accentColor: string;
};

const PresentationSlideInner: React.FC<SlideProps> = ({
  slideNumber,
  tag,
  headline,
  subtitle,
  points,
  codeSnippet,
  accentColor,
}) => {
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
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
            <span
              style={{
                backgroundColor: accentColor,
                color: "#FFFFFF",
                fontFamily: FONT_MONO,
                fontSize: 24,
                fontWeight: 700,
                padding: "8px 18px",
                borderRadius: 10,
              }}
            >
              {slideNumber}
            </span>
            <span
              style={{
                fontFamily: FONT_SANS,
                fontSize: 26,
                fontWeight: 700,
                letterSpacing: "0.04em",
                textTransform: "uppercase",
                color: "#3F4754",
              }}
            >
              {tag}
            </span>
          </div>
          <div
            style={{
              fontFamily: FONT_MONO,
              fontSize: 24,
              color: "#5C6573",
            }}
          >
            Remotion Lokal · 1920×1080
          </div>
        </div>

        <div>
          <h1
            style={{
              margin: 0,
              fontFamily: FONT_SANS,
              fontSize: 88,
              fontWeight: 800,
              lineHeight: 1.08,
              letterSpacing: "-0.03em",
              color: "#14171C",
            }}
          >
            {headline}
          </h1>
          <p
            style={{
              margin: "22px 0 0 0",
              fontFamily: FONT_SANS,
              fontSize: 40,
              fontWeight: 500,
              lineHeight: 1.35,
              color: "#4B5360",
              maxWidth: 1450,
            }}
          >
            {subtitle}
          </p>
        </div>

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
              backgroundColor: "#FFFFFF",
              border: "2px solid #DCD7CD",
              borderTop: `10px solid ${accentColor}`,
              borderRadius: 20,
              padding: "36px 40px",
              display: "flex",
              flexDirection: "column",
              justifyContent: "center",
              gap: 20,
            }}
          >
            {points.map((point) => (
              <div
                key={point}
                style={{
                  display: "flex",
                  alignItems: "flex-start",
                  gap: 16,
                  fontFamily: FONT_SANS,
                  fontSize: 32,
                  fontWeight: 600,
                  lineHeight: 1.35,
                  color: "#14171C",
                }}
              >
                <span style={{ color: accentColor, fontWeight: 800 }}>▸</span>
                <span>{point}</span>
              </div>
            ))}
          </div>

          <div
            style={{
              backgroundColor: "#141821",
              borderRadius: 20,
              border: "2px solid #262D3D",
              padding: "36px 40px",
              display: "flex",
              flexDirection: "column",
              justifyContent: "center",
            }}
          >
            <div
              style={{
                fontFamily: FONT_MONO,
                fontSize: 22,
                color: "#8E9AAF",
                marginBottom: 16,
              }}
            >
              Perintah & Cuplikan Kode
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
              {codeSnippet}
            </pre>
          </div>
        </div>
      </div>
    </>
  );
};

export const PresentationSlide = Interactive.create({
  Component: PresentationSlideInner,
  layout: "absolute-fill",
  schema: {
    ...Interactive.backgroundSchema,
    slideNumber: { type: "string", default: "01 / 06", description: "Nomor Slide" },
    tag: { type: "string", default: "Panduan Lokal", description: "Kategori Slide" },
    headline: { type: "string", default: "Judul Slide", description: "Judul Utama" },
    subtitle: { type: "string", default: "Ringkasan materi", description: "Subjudul" },
    accentColor: { type: "color", default: "#2346E6", description: "Warna Aksen" },
    codeSnippet: { type: "string", default: "npm run dev", description: "Cuplikan Kode" },
  },
});
