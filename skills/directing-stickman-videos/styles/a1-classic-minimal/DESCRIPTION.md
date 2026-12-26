# A1 · Classic Minimalist (Light / Dark)

> A monochrome line-art stickman acting on a flat, uniform canvas — digitally pure white with black line art (Light) or pitch black with pure white line art (Dark) — with at most three saturated accent colors on props and graphic effects. It is a prompt-first Model Engine route: each clip is an independently usable text prompt built as `STYLE` / `TIMED SEQUENCE` / `AUDIO` / `CONSTRAINTS`, and visual change is driven by the figure's physical actions rather than by narration or on-screen text. The drawing is deliberately simple so that logic, mental models and fast cognitive concepts read without decoration.

## Quick facts

- Engine: A · Model Engine (prompt-first; no local Code Engine rendering)
- Aliases: Style 1, Classic Minimalist, minimal line art
- Module: `styles/a1-classic-minimal/`
- Entry reference: [styles/a1-classic-minimal/references/a1-prompt-structure.md](./references/a1-prompt-structure.md)
- Preview image: [assets/style-previews/a1.jpg](../../assets/style-previews/a1.jpg)
- Shared packs: `core`, `a-workflow`, `a1-a5-catalog`
- Index summary: "Monochrome line-art stickman on a pure white or pitch-black canvas with up to three accent colors. Prompt-first Model Engine route."
- Style-specific scripts, assets, examples and tests: none listed in `styles/index.json`

## Visual identity

- Flat, uniform canvas in every frame. Light: digitally pure white. Dark: pitch black.
- Line art is the opposite polarity of the canvas: black lines on white, white lines on black.
- The Light canvas forbids gray tint, off-white, paper texture, gradients, shadows, lighting, bloom, fog, floor shading, environmental depth, colored sky and 3D depth.
- Maximum three saturated accent colors, named with ordinary descriptive words (for example vivid red, electric blue, warm gold). No technical color notation (hex, RGB, Pantone) in generation prompts.
- Accent colors carry a story function on props or graphic effects; the figure itself stays monochrome.
- Props are drawn with a few flat contours (for example a folded page with one crease). Choose props whose shape or behavior expresses the idea and gives the figure something to act on.
- One visual focus per beat; avoid assembling unrelated icons. Leave enough open space for the action to read.
- Approved Light examples use wide left-center-right staging.
- Flat two-dimensional outlines and solid accent fills only.

## Character design

- Hollow circular head, single-line body, no clothing, no filled body, stable proportions, connected line limbs, uniform medium line weight.
- Exactly two arms and two legs are visible per figure. Each limb appears only in its current pose: raising or lowering an arm replaces that arm's previous line and never leaves a resting arm beneath an active arm. The rule applies to every limb.
- Freeze the concise character anchor from the catalog for the selected variant and repeat it verbatim in every clip.
- Do not replace the anchor with "same character", an ellipsis, numeric anatomy recipes, skeleton or path instructions, or clip-specific appearance descriptions. Do not expand it into numeric ratios, rig definitions, pen paths, separate hand and foot shapes, or body-volume descriptions.
- Keep pose, movement, props and camera in the timed sequence, not in competing character definitions.
- If the approved story leads with the left arm, adjust handedness once before freezing — never clip by clip.
- Occasional simple line expressions are allowed by default. Before freezing the base anchor, replace only "no face, no eyes, no mouth," with "occasional simple line expressions, no detailed facial features", and keep the prompt's negative constraints compatible with that choice. Expressions never change head fill, head outline, body structure or proportions; no detailed eyes, pupils or realistic facial rendering.
- If the user explicitly requests a faceless character, keep the base anchor unchanged.
- Draw motion trails on props or detached graphics, never as additional limb poses. Keep rich actions and effects separate from character design.
- Consistency is a visual acceptance check, not a guarantee from repeated text; the 2026-10-13 retest was a character-only check on sampled frames and did not certify prop continuity or audio.

## Typography and captions

- Default: no visible words, letters, numbers, captions, subtitles, interface text or written characters.
- Every screen, symbol, meter and notification must be icon-only.
- Never display color specifications, palette labels, technical annotations, hashtags or production instructions inside the video.
- Readable text appears only when a prompt specifically approves it; the brief "WHAT IF?" overlay in an approved Dark example is specific to that prompt.
- Optional two-to-five-word overlays belong in a separate post-production note, not in the generation prompt. Subtitles are a post-production step.
- Typeface, font and caption styling: Not specified in this style's references.

## Motion, camera and pacing

- Prompt skeleton: one opening sentence stating source duration, aspect ratio and planned audio, then `STYLE`, `TIMED SEQUENCE`, `AUDIO` (or `VOICEOVER`) and `CONSTRAINTS`, in that order.
- `STYLE` fixes the drawing, `TIMED SEQUENCE` follows the figure's actions, `AUDIO` follows the project plan, `CONSTRAINTS` makes the limits explicit.
- Start with a concrete first frame that establishes the situation or key prop, and bring the figure into the action in the opening beat.
- Build a chain in which each major beat introduces a new visual metaphor or changes the situation; carry the grip, contact point, moving edge, direction or visible consequence into the next beat.
- Keep one main action readable at a time. Cut close to show contact, follow the motion to show where it goes, or cut wide to reveal what changed. Preserve the figure's proportions and the direction of the action across cuts.
- The final beat earns its time: show one more action or graphic change with a visible consequence before the final hold. Plan meaningful visual changes every few seconds. The `0–3`, `3–7` and `7–10` second ranges are an example only.
- For a continuation, specify the outgoing pose or graphic state and carry its position, scale, direction and momentum into the next prompt. Approved handoffs include bars that twist down and become vines, and a falling phone picked up by the next clip.
- Reference inputs: a standalone prompt can open a new scene from text alone; use an approved image when it helps preserve drawing or prop layout; for a direct continuation use the last approved frame that will actually remain in the edit when the platform supports a start frame.
- The generic A1–A5 device-count and discussion-ending rules do not apply to A1 visual action sequences; the ending needs an active payoff or handoff instead.
- 15s Omni 1.2 Flash scripts stay compact (about 200–220 words) on an unbounded 2D motion-graphics four-beat skeleton rather than dense prose or cramped five-chapter scripts.
- Hold clear medium 2D side framing through the ending (12–15s).
- Read the visual beats back as a silent storyboard: the viewer should be able to tell what the figure does, what each action changes, and how the last beat resolves or hands off the story.

## Sound

- Cue sound effects at visible contacts, changes and landings.
- If native narration is selected, supply the exact approved line separately and retain the established voice.
- Follow the A audio timeline for edited narration, music and effects. The two trial prompts in the entry reference use effects only.
- The shared voice contract applies to narrated A1 work: freeze a complete video-level voice profile in Phase A, default the finished film to an independently prepared full narration master, and repeat the full frozen voice block only in prompts that actually request native speech.
- A scene, style or character change must not recast the narrator. Narration stays off-screen and audio-only unless another arrangement was approved; external VO timing is an editing cue, not a video-model speech request.
- Approved example prompts keep narration louder than music and effects and describe a specific narrator and score per clip (for example an adult male narrator over a restrained electronic pulse, or a bright adult female narrator over minor piano). These are prompt-specific choices, not style defaults.

## Best for / not for

- Best for, per the catalog matrix: high-density explainers, pure logic, mental models, fast-paced cognitive concepts.
- It is the default style when a user specifies only a light or dark theme.
- Not a text or caption style: generated clips carry no words, captions or interface copy; any overlay is added in post-production.
- Not a fit for scenes where black-outlined desks, black grid lines or black obstacle blocks cross the black-line figure — black-on-black contact fuses and deforms limbs over long clips.
- Not a fit for closing beats built on a 3D perspective horizon sprint, which drifts minimalist stick figures into realistic human silhouettes.
- Not a fit for abstract liquid or shape morphing, which the shared A1–A5 direction rules out for all styles.

## Hard rules and negative constraints

- Repeat the full character anchor for the selected variant in every standalone prompt.
- Keep two arms and two legs, one current pose per limb, stable proportions and uniform medium line weight; a moving arm replaces its previous pose rather than adding another arm.
- Keep the figure monochrome; saturated accents affect only props and graphic effects.
- Limit the video to three saturated accent colors named with ordinary words.
- Light theme: enforce a flat, digitally pure-white canvas with no textures, gradients or 3D depth. Keep the canvas pure white in every frame.
- Dark theme: flat, uniform pitch-black canvas with pure white line art.
- `CONSTRAINTS` must specify flat two-dimensional outlines and solid accent fills, and exclude depth, extrusion, bevels, gradients, surface texture, duplicated or disconnected limbs and unapproved screen text.
- Exclude shadows, grain, glow, fog, ambient occlusion, realistic lighting, three-dimensional rendering, facial features, filled human bodies, clothing, malformed limbs, changing proportions, changing line weight, logos, watermarks, captions and subtitles.
- Describe icons as icon-only where needed.
- Never place technical color notation inside generation prompts.
- Avoid the phrase "kinetic transformations" in prompts; it can trigger anatomical morphing.
- Light theme color-channel separation: keep a pure-white breathing margin around the figure and color nearby moving frames, pillars, waves and obstacles in solid saturated accents.
- Treat generated consistency as a visual acceptance check, not a guarantee from repeated text.

## Formats and ratios

- The setup gate requires an aspect ratio of `16:9` or `9:16`; never select a ratio or style silently.
- `16:9`: stage action across left, center and right; use lateral tracking and negative space.
- `9:16`: use depth, stacked motion, vertical reveals and interface-safe placement.
- Retain the requested target duration (for example `25s`, `30s`, `60s`, `3min`); propose `60s` if omitted, and do not round a supplied duration to a ten-second multiple.
- Select clip lengths from story beats and the chosen model's actual supported settings. Shot count is derived from the plan, not total duration divided by ten; generation clips may be trimmed in editing.
- Approved examples: 10-second horizontal `16:9` clips; the Light examples specify `1280×720` at `24 FPS`.
- Model settings recorded in the sources: 15s Omni 1.2 Flash script guidance, and a 2026-10-13 Omni 1.1 Flash retest at `16:9`, 720p.
- A theme, ratio, duration or style change requires a fresh visual balance check; a global change requires confirmation of the revised plan, while a local repair within the approved direction does not reopen the whole storyboard.

## Files to read

Entry reference (read first):

- [styles/a1-classic-minimal/references/a1-prompt-structure.md](./references/a1-prompt-structure.md)

Style references listed in `styles/index.json`:

- [styles/a1-classic-minimal/references/a1-prompt-structure.md](./references/a1-prompt-structure.md)

Shared pack `a1-a5-catalog` — A1–A5 catalog and prompt contract:

- [references/a1-a5-direction.md](../../references/a1-a5-direction.md)
- [references/style-catalog.md](../../references/style-catalog.md)
- [references/omni-flash-prompt-contract.md](../../references/omni-flash-prompt-contract.md)

Shared pack `a-workflow` — A · Model Engine workflow:

- [references/a-production-and-review.md](../../references/a-production-and-review.md)
- [references/a-audio-timeline-and-review.md](../../references/a-audio-timeline-and-review.md)
- [references/voice-continuity.md](../../references/voice-continuity.md)
- [references/voice-continuity-es.md](../../references/voice-continuity-es.md)
- [references/storyboard-template.md](../../references/storyboard-template.md)
- [references/examples.md](../../references/examples.md)

Shared pack `core` — Core guidance (both engines):

- [references/mode-execution-boundaries.md](../../references/mode-execution-boundaries.md)
- [references/getting-started.md](../../references/getting-started.md)
- [references/style-selection.md](../../references/style-selection.md)
- [references/narrative-blueprints.md](../../references/narrative-blueprints.md)
- [references/recommended-api-providers.md](../../references/recommended-api-providers.md)
- [references/installation-troubleshooting.md](../../references/installation-troubleshooting.md)
- [references/thumbnail-publishing-kit.md](../../references/thumbnail-publishing-kit.md)
- [references/youtube-title-formats.md](../../references/youtube-title-formats.md)

Shared `core` scripts and assets:

- [scripts/style-index.mjs](../../scripts/style-index.mjs), [scripts/apimart-image.mjs](../../scripts/apimart-image.mjs), [scripts/gemini-media.mjs](../../scripts/gemini-media.mjs)
- [assets/style-previews](../../assets/style-previews)

Style-specific scripts, assets and examples: none listed in `styles/index.json`.

## Source of truth

This file is a derived summary of [styles/a1-classic-minimal/references/a1-prompt-structure.md](./references/a1-prompt-structure.md), the Style 1 parts of [references/style-catalog.md](../../references/style-catalog.md), and [references/a1-a5-direction.md](../../references/a1-a5-direction.md). Those reference files remain authoritative; if this summary and a reference disagree, follow the reference.
