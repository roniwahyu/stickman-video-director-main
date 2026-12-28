import React from "react";
import { linearTiming, TransitionSeries } from "@remotion/transitions";
import { fade } from "@remotion/transitions/fade";
import { slide } from "@remotion/transitions/slide";
import { wipe } from "@remotion/transitions/wipe";
import { useVideoConfig } from "remotion";
import { Scene01Install } from "./scenes/Scene01Install";
import { Scene02Anatomy } from "./scenes/Scene02Anatomy";
import { Scene03FrameMath } from "./scenes/Scene03FrameMath";
import { Scene04Studio } from "./scenes/Scene04Studio";
import { Scene05Render } from "./scenes/Scene05Render";

export const TutorialVideo: React.FC = () => {
  const { fps } = useVideoConfig();

  return (
    <TransitionSeries>
      <TransitionSeries.Sequence name="01 Instalasi" durationInFrames={5 * fps}>
        <Scene01Install
          name="Scene01"
          title="Mulai Remotion di Lokal"
          subtitle="Cukup satu perintah CLI untuk membuat proyek video berbasis React."
          style={{ backgroundColor: "#F5F3EE" }}
        />
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition
        presentation={slide({ direction: "from-right" })}
        timing={linearTiming({ durationInFrames: 15 })}
      />
      <TransitionSeries.Sequence name="02 Anatomi Proyek" durationInFrames={6 * fps}>
        <Scene02Anatomy
          name="Scene02"
          title="4 File Utama Remotion"
          style={{ backgroundColor: "#F5F3EE" }}
        />
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition
        presentation={wipe({ direction: "from-left" })}
        timing={linearTiming({ durationInFrames: 15 })}
      />
      <TransitionSeries.Sequence name="03 Logika Frame" durationInFrames={6 * fps}>
        <Scene03FrameMath
          name="Scene03"
          title="Frame-Driven Motion dengan interpolate()"
          style={{ backgroundColor: "#F5F3EE" }}
        />
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition
        presentation={slide({ direction: "from-bottom" })}
        timing={linearTiming({ durationInFrames: 15 })}
      />
      <TransitionSeries.Sequence name="04 Studio Preview" durationInFrames={5 * fps}>
        <Scene04Studio
          name="Scene04"
          title="Pratinjau Real-Time di Remotion Studio"
          style={{ backgroundColor: "#F5F3EE" }}
        />
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition
        presentation={fade()}
        timing={linearTiming({ durationInFrames: 15 })}
      />
      <TransitionSeries.Sequence name="05 Render Lokal" durationInFrames={5 * fps}>
        <Scene05Render
          name="Scene05"
          title="Render Lokal ke MP4 & Slide"
          style={{ backgroundColor: "#F5F3EE" }}
        />
      </TransitionSeries.Sequence>
    </TransitionSeries>
  );
};
