import React from "react";
import { linearTiming, TransitionSeries } from "@remotion/transitions";
import { flip } from "@remotion/transitions/flip";
import { slide } from "@remotion/transitions/slide";
import { wipe } from "@remotion/transitions/wipe";
import { useCurrentFrame, useVideoConfig } from "remotion";
import { FONT_MONO } from "./fonts";
import { Beat01HookPoster } from "./scenes/Beat01HookPoster";
import { Beat02PromptPipeline } from "./scenes/Beat02PromptPipeline";
import { Beat03SpeedEasing } from "./scenes/Beat03SpeedEasing";
import { Beat04QualityGate } from "./scenes/Beat04QualityGate";
import { Beat05DualEngine } from "./scenes/Beat05DualEngine";
import { Beat06FinaleLockup } from "./scenes/Beat06FinaleLockup";

const TRANSITION_FRAMES = 15;

export const Infographic60sVideo: React.FC = () => {
  const frame = useCurrentFrame();
  const { durationInFrames, fps } = useVideoConfig();

  const progressPct = Math.min(100, (frame / Math.max(1, durationInFrames - 1)) * 100);
  const seconds = Math.floor(frame / fps);
  const beatIndex =
    frame < 240 ? 1 : frame < 540 ? 2 : frame < 900 ? 3 : frame < 1260 ? 4 : frame < 1560 ? 5 : 6;

  return (
    <div style={{ position: "absolute", inset: 0, backgroundColor: "#080D12" }}>
      <TransitionSeries>
        <TransitionSeries.Sequence durationInFrames={255}>
          <Beat01HookPoster />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition
          presentation={wipe({ direction: "from-left" })}
          timing={linearTiming({ durationInFrames: TRANSITION_FRAMES })}
        />

        <TransitionSeries.Sequence durationInFrames={315}>
          <Beat02PromptPipeline />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition
          presentation={slide({ direction: "from-right" })}
          timing={linearTiming({ durationInFrames: TRANSITION_FRAMES })}
        />

        <TransitionSeries.Sequence durationInFrames={375}>
          <Beat03SpeedEasing />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition
          presentation={flip({ direction: "from-left" })}
          timing={linearTiming({ durationInFrames: TRANSITION_FRAMES })}
        />

        <TransitionSeries.Sequence durationInFrames={375}>
          <Beat04QualityGate />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition
          presentation={slide({ direction: "from-bottom" })}
          timing={linearTiming({ durationInFrames: TRANSITION_FRAMES })}
        />

        <TransitionSeries.Sequence durationInFrames={315}>
          <Beat05DualEngine />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition
          presentation={wipe({ direction: "from-bottom-left" })}
          timing={linearTiming({ durationInFrames: TRANSITION_FRAMES })}
        />

        <TransitionSeries.Sequence durationInFrames={240}>
          <Beat06FinaleLockup />
        </TransitionSeries.Sequence>
      </TransitionSeries>

      {/* Persistent sleek bottom telemetry progress bar */}
      <div
        style={{
          position: "absolute",
          left: 100,
          right: 100,
          bottom: 24,
          display: "flex",
          alignItems: "center",
          gap: 20,
          pointerEvents: "none",
        }}
      >
        <div
          style={{
            backgroundColor: "rgba(8, 13, 18, 0.85)",
            border: "1.5px solid #2A3F52",
            borderRadius: 999,
            padding: "6px 18px",
            fontFamily: FONT_MONO,
            fontSize: 20,
            fontWeight: 700,
            color: "#B8FF28",
          }}
        >
          BEAT {beatIndex}/6
        </div>

        <div
          style={{
            flex: 1,
            height: 8,
            backgroundColor: "rgba(255, 255, 255, 0.12)",
            borderRadius: 999,
            overflow: "hidden",
          }}
        >
          <div
            style={{
              width: `${progressPct}%`,
              height: "100%",
              backgroundColor: "#B8FF28",
              borderRadius: 999,
            }}
          />
        </div>

        <div
          style={{
            backgroundColor: "rgba(8, 13, 18, 0.85)",
            border: "1.5px solid #2A3F52",
            borderRadius: 999,
            padding: "6px 18px",
            fontFamily: FONT_MONO,
            fontSize: 20,
            fontWeight: 700,
            color: "#FFFFFF",
          }}
        >
          00:{String(seconds).padStart(2, "0")} / 01:00
        </div>
      </div>
    </div>
  );
};
