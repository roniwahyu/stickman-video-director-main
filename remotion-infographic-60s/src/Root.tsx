import React from "react";
import { Composition, Folder } from "remotion";
import { Infographic60sVideo } from "./Infographic60sVideo";
import { Beat01HookPoster } from "./scenes/Beat01HookPoster";
import { Beat02PromptPipeline } from "./scenes/Beat02PromptPipeline";
import { Beat03SpeedEasing } from "./scenes/Beat03SpeedEasing";
import { Beat04QualityGate } from "./scenes/Beat04QualityGate";
import { Beat05DualEngine } from "./scenes/Beat05DualEngine";
import { Beat06FinaleLockup } from "./scenes/Beat06FinaleLockup";

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Composition
        id="Infographic60s"
        component={Infographic60sVideo}
        durationInFrames={1800}
        fps={30}
        width={1920}
        height={1080}
      />
      <Folder name="Beats">
        <Composition
          id="Beat01HookPoster"
          component={Beat01HookPoster}
          durationInFrames={255}
          fps={30}
          width={1920}
          height={1080}
        />
        <Composition
          id="Beat02PromptPipeline"
          component={Beat02PromptPipeline}
          durationInFrames={315}
          fps={30}
          width={1920}
          height={1080}
        />
        <Composition
          id="Beat03SpeedEasing"
          component={Beat03SpeedEasing}
          durationInFrames={375}
          fps={30}
          width={1920}
          height={1080}
        />
        <Composition
          id="Beat04QualityGate"
          component={Beat04QualityGate}
          durationInFrames={375}
          fps={30}
          width={1920}
          height={1080}
        />
        <Composition
          id="Beat05DualEngine"
          component={Beat05DualEngine}
          durationInFrames={315}
          fps={30}
          width={1920}
          height={1080}
        />
        <Composition
          id="Beat06FinaleLockup"
          component={Beat06FinaleLockup}
          durationInFrames={240}
          fps={30}
          width={1920}
          height={1080}
        />
      </Folder>
    </>
  );
};
