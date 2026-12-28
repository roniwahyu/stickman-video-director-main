import { loadFont as loadJetBrainsMono } from "@remotion/google-fonts/JetBrainsMono";
import { loadFont as loadMontserrat } from "@remotion/google-fonts/Montserrat";
import { loadFont as loadOswald } from "@remotion/google-fonts/Oswald";

const oswald = loadOswald("normal", {
  weights: ["700"],
  subsets: ["latin"],
});

const montserrat = loadMontserrat("normal", {
  weights: ["500", "700", "800"],
  subsets: ["latin"],
});

const mono = loadJetBrainsMono("normal", {
  weights: ["500", "700"],
  subsets: ["latin"],
});

export const FONT_DISPLAY = oswald.fontFamily;
export const FONT_SANS = montserrat.fontFamily;
export const FONT_MONO = mono.fontFamily;
