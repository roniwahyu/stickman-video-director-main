import React from "react";
import { Easing, Img, interpolate, staticFile, useCurrentFrame } from "remotion";
import { FONT_DISPLAY, FONT_MONO, FONT_SANS } from "../fonts";
import { ObsidianEnergyGrid } from "../components/CyberInfographicPrimitives";

const LOCAL_STEPS = [
  {
    num: "01",
    title: "PROYEK LOKAL",
    desc: "Folder Remotion & HyperFrames di PC Anda",
    color: "#B8FF28",
    box: { left: 26, top: 34, width: 224, height: 470 },
    start: 40,
  },
  {
    num: "02",
    title: "RENDER OFFLINE",
    desc: "Chrome + FFmpeg lokal hasilkan MP4 60s",
    color: "#4299FF",
    box: { left: 274, top: 155, width: 416, height: 245 },
    start: 125,
  },
  {
    num: "03",
    title: "AGEN ANTIGRAVITY",
    desc: "Coding, lint & audit frame otomatis",
    color: "#FF3456",
    box: { left: 710, top: 34, width: 276, height: 470 },
    start: 210,
  },
];

export const Beat05DualEngine: React.FC = () => {
  const frame = useCurrentFrame();

  const headerIn = interpolate(frame, [0, 24], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.spring({ damping: 12 }),
  });

  const leftStageIn = interpolate(frame, [10, 38], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.spring({ damping: 12 }),
  });

  const rightColIn = interpolate(frame, [20, 48], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.spring({ damping: 12 }),
  });

  const frameCounter = Math.floor(
    interpolate(frame, [30, 290], [0, 1800], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    })
  );

  const activeStep = frame < 125 ? 0 : frame < 210 ? 1 : 2;
  const imgZoom = interpolate(frame, [0, 315], [1, 1.035], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const logoSpin = (frame * 1.8) % 360;
  const beamPacket = (frame % 40) / 40;

  return (
    <div style={{ position: "absolute", inset: 0, overflow: "hidden", backgroundColor: "#080D12" }}>
      <ObsidianEnergyGrid glowX={720} glowY={480} />

      {/* Top Title Bar with Official Antigravity Logo */}
      <div
        style={{
          position: "absolute",
          left: 100,
          right: 100,
          top: 64,
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          opacity: headerIn,
          translate: `0px ${(1 - headerIn) * -28}px`,
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
          <div
            style={{
              width: 68,
              height: 68,
              borderRadius: 18,
              backgroundColor: "#FFFFFF",
              border: "3px solid #4299FF",
              padding: 9,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              boxShadow: "0 0 28px rgba(66, 153, 255, 0.55)",
            }}
          >
            <Img
              src={staticFile("antigravity-logo.png")}
              style={{ width: "100%", height: "100%", objectFit: "contain" }}
            />
          </div>
          <div style={{ fontFamily: FONT_DISPLAY, fontSize: 78, fontWeight: 700, color: "#FFFFFF" }}>
            ANTIGRAVITY <span style={{ color: "#4299FF" }}>LOCAL</span>{" "}
            <span style={{ color: "#B8FF28" }}>IDE</span>
          </div>
        </div>

        <div style={{ display: "flex", gap: 14 }}>
          {["100% ON-DEVICE", "NO CLOUD RENDER", "30 FPS MP4"].map((spec) => (
            <div
              key={spec}
              style={{
                backgroundColor: "rgba(18, 28, 38, 0.94)",
                border: "2px solid #2EE58B",
                borderRadius: 12,
                padding: "10px 20px",
                fontFamily: FONT_MONO,
                fontSize: 22,
                fontWeight: 700,
                color: "#B8FF28",
              }}
            >
              {spec}
            </div>
          ))}
        </div>
      </div>

      {/* Left Hero Stage: Real Antigravity IDE Screenshot + Animated Callout Spotlights */}
      <div
        style={{
          position: "absolute",
          left: 100,
          top: 175,
          width: 1010,
          opacity: leftStageIn,
          translate: `${(1 - leftStageIn) * -60}px 0px`,
        }}
      >
        {/* Screenshot Frame */}
        <div
          style={{
            position: "relative",
            width: 1010,
            height: 556,
            borderRadius: 24,
            overflow: "hidden",
            border: `3px solid ${LOCAL_STEPS[activeStep].color}`,
            backgroundColor: "#0E161E",
            boxShadow: "0 24px 60px rgba(0, 0, 0, 0.7)",
          }}
        >
          <Img
            src={staticFile("antigravity-ide.jpg")}
            style={{
              width: "100%",
              height: "100%",
              objectFit: "cover",
              scale: String(imgZoom),
            }}
          />

          {/* Interactive Spotlight Highlight Boxes on IDE Regions */}
          {LOCAL_STEPS.map((step, idx) => {
            const isCurr = activeStep === idx;
            return (
              <div
                key={step.num}
                style={{
                  position: "absolute",
                  left: step.box.left,
                  top: step.box.top,
                  width: step.box.width,
                  height: step.box.height,
                  borderRadius: 14,
                  border: `4px solid ${step.color}`,
                  backgroundColor: isCurr ? `${step.color}1C` : "transparent",
                  opacity: isCurr ? 1 : 0.22,
                  boxShadow: isCurr ? `0 0 36px ${step.color}` : "none",
                }}
              >
                {isCurr ? (
                  <div
                    style={{
                      position: "absolute",
                      left: 10,
                      top: 10,
                      backgroundColor: "#080D12",
                      border: `2px solid ${step.color}`,
                      borderRadius: 10,
                      padding: "6px 14px",
                      fontFamily: FONT_MONO,
                      fontSize: 20,
                      fontWeight: 700,
                      color: step.color,
                    }}
                  >
                    {step.num} // {step.title}
                  </div>
                ) : null}
              </div>
            );
          })}
        </div>

        {/* 3 Audience Explanation Cards Directly Below Screenshot */}
        <div
          style={{
            marginTop: 22,
            display: "flex",
            gap: 18,
          }}
        >
          {LOCAL_STEPS.map((step, idx) => {
            const isCurr = activeStep === idx;
            return (
              <div
                key={step.num}
                style={{
                  flex: 1,
                  backgroundColor: isCurr ? "rgba(18, 30, 42, 0.98)" : "rgba(12, 20, 28, 0.88)",
                  border: `2.5px solid ${isCurr ? step.color : "#293F52"}`,
                  borderRadius: 18,
                  padding: "18px 20px",
                  scale: String(isCurr ? 1.03 : 0.98),
                }}
              >
                <div style={{ fontFamily: FONT_MONO, fontSize: 20, fontWeight: 700, color: step.color }}>
                  {step.num}. {step.title}
                </div>
                <div
                  style={{
                    fontFamily: FONT_SANS,
                    fontSize: 22,
                    fontWeight: 700,
                    color: "#FFFFFF",
                    lineHeight: 1.28,
                    marginTop: 6,
                  }}
                >
                  {step.desc}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Right Column: Antigravity Hub + Twin Local Skill Cards */}
      <div
        style={{
          position: "absolute",
          right: 100,
          top: 175,
          width: 670,
          height: 740,
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          opacity: rightColIn,
          translate: `${(1 - rightColIn) * 60}px 0px`,
        }}
      >
        {/* Official Antigravity Brand Showcase Card */}
        <div
          style={{
            backgroundColor: "rgba(16, 26, 38, 0.96)",
            border: "3px solid #4299FF",
            borderRadius: 24,
            padding: "24px 28px",
            display: "flex",
            alignItems: "center",
            gap: 24,
            boxShadow: "0 18px 46px rgba(66, 153, 255, 0.22)",
          }}
        >
          <div style={{ position: "relative", width: 122, height: 122, flexShrink: 0 }}>
            <svg width="122" height="122" viewBox="0 0 122 122" style={{ position: "absolute", inset: 0 }}>
              <circle
                cx="61"
                cy="61"
                r="56"
                fill="none"
                stroke="#B8FF28"
                strokeWidth="4"
                strokeDasharray="90 35"
                transform={`rotate(${logoSpin} 61 61)`}
              />
            </svg>
            <div
              style={{
                position: "absolute",
                inset: 12,
                borderRadius: 24,
                backgroundColor: "#FFFFFF",
                padding: 12,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <Img
                src={staticFile("antigravity-logo.png")}
                style={{ width: "100%", height: "100%", objectFit: "contain" }}
              />
            </div>
          </div>
          <div>
            <div style={{ fontFamily: FONT_MONO, fontSize: 21, fontWeight: 700, color: "#B8FF28" }}>
              KENDALI PENUH DI LOKAL
            </div>
            <div style={{ fontFamily: FONT_DISPLAY, fontSize: 48, fontWeight: 700, color: "#FFFFFF", lineHeight: 1.04 }}>
              ANTIGRAVITY + SKILLS
            </div>
            <div style={{ fontFamily: FONT_SANS, fontSize: 22, fontWeight: 600, color: "#C2D7EA", marginTop: 8 }}>
              Semua script, aset &amp; video MP4 diproses langsung di mesin Anda!
            </div>
          </div>
        </div>

        {/* Twin Engine Card 1: Remotion TSX */}
        <div
          style={{
            backgroundColor: "rgba(14, 24, 36, 0.95)",
            border: "2.5px solid #4299FF",
            borderRadius: 22,
            padding: "22px 28px",
          }}
        >
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <span style={{ fontFamily: FONT_DISPLAY, fontSize: 48, fontWeight: 700, color: "#7CC4FF" }}>
              SKILL 1 // REMOTION
            </span>
            <span style={{ fontFamily: FONT_MONO, fontSize: 24, fontWeight: 700, color: "#FFFFFF" }}>
              F: {String(frameCounter).padStart(4, "0")}
            </span>
          </div>
          <div style={{ fontFamily: FONT_SANS, fontSize: 23, fontWeight: 600, color: "#B5CBE0", marginTop: 6 }}>
            React TSX + TransitionSeries + Local Chrome Render
          </div>
          <div style={{ marginTop: 14, height: 14, backgroundColor: "#081018", borderRadius: 99, overflow: "hidden" }}>
            <div
              style={{
                width: `${interpolate(frame, [20, 290], [20, 100], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })}%`,
                height: "100%",
                backgroundColor: "#4299FF",
                borderRadius: 99,
              }}
            />
          </div>
        </div>

        {/* Twin Engine Card 2: HyperFrames GSAP */}
        <div
          style={{
            backgroundColor: "rgba(14, 24, 36, 0.95)",
            border: "2.5px solid #B8FF28",
            borderRadius: 22,
            padding: "22px 28px",
          }}
        >
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <span style={{ fontFamily: FONT_DISPLAY, fontSize: 48, fontWeight: 700, color: "#B8FF28" }}>
              SKILL 2 // HYPERFRAMES
            </span>
            <span style={{ fontFamily: FONT_MONO, fontSize: 24, fontWeight: 700, color: "#2EE58B" }}>
              6/6 CHECK PASS
            </span>
          </div>
          <div style={{ fontFamily: FONT_SANS, fontSize: 23, fontWeight: 600, color: "#C5DFC8", marginTop: 6 }}>
            HTML + GSAP Timeline + Local Snapshot &amp; FFmpeg Encode
          </div>
          <div style={{ marginTop: 14, height: 14, backgroundColor: "#081018", borderRadius: 99, overflow: "hidden" }}>
            <div
              style={{
                width: `${interpolate(frame, [30, 290], [18, 100], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })}%`,
                height: "100%",
                backgroundColor: "#B8FF28",
                borderRadius: 99,
              }}
            />
          </div>
        </div>
      </div>

      {/* Center energy wire linking Antigravity IDE Screenshot to Twin Skill Stack */}
      <svg
        width={1920}
        height={1080}
        viewBox="0 0 1920 1080"
        style={{ position: "absolute", inset: 0, pointerEvents: "none" }}
      >
        <line x1="1112" y1="300" x2="1150" y2="300" stroke="#4299FF" strokeWidth="4" strokeDasharray="8 6" />
        <line x1="1112" y1="530" x2="1150" y2="530" stroke="#4299FF" strokeWidth="4" strokeDasharray="8 6" />
        <line x1="1112" y1="770" x2="1150" y2="770" stroke="#B8FF28" strokeWidth="4" strokeDasharray="8 6" />
        <circle cx={1112 + beamPacket * 38} cy={530} r="7" fill="#FFFFFF" stroke="#B8FF28" strokeWidth="3" />
      </svg>
    </div>
  );
};
