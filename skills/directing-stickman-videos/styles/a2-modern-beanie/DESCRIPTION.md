# A2 · Modern Beanie Zeke (2A Studio Tech / 2B Cinematic Story)

> One recurring character — a minimalist 2D stick figure in a bright red beanie and a yellow t-shirt — staged in two different worlds. Sub-Style 2A (Modern Studio Tech) puts him in a pure white high-key studio with a faint light-gray perspective floor grid and floating cyan/electric-blue glass UI; Sub-Style 2B (Cinematic Story) puts the same 2D figure inside full-color narrative environments with cinematic lighting. Both variants are Model Engine routes driven by independently usable prompts that repeat one frozen character anchor verbatim, and both ship bundled reference images for the character.

## Quick facts

- Engine: A · Model Engine
- Aliases: Style 2, Style 2A, Style 2B, Modern Beanie Zeke
- Module: `styles/a2-modern-beanie/`
- Entry reference: [references/style-catalog.md](../../references/style-catalog.md)
- Preview image: [assets/style-previews/a2.jpg](../../assets/style-previews/a2.jpg)
- Shared packs: `core`, `a-workflow`, `a1-a5-catalog`
- Style-specific assets: [styles/a2-modern-beanie/assets/a2](./assets/a2) — [styles/a2-modern-beanie/assets/a2/zeke-2a-style.jpg](./assets/a2/zeke-2a-style.jpg) and [styles/a2-modern-beanie/assets/a2/zeke-2b-style.jpg](./assets/a2/zeke-2b-style.jpg)
- Index summary: "Red-beanie, yellow-tee stickman staged either in a white studio-tech space with glass UI (2A) or in full-color cinematic scenes (2B)."
- Style-specific references, scripts, examples and tests: none listed in `styles/index.json` beyond the entry reference

## Visual identity

- Two sub-styles share one character and one drawing system; the environment is what changes.
- 2A in plain language: Apple-keynote-style minimalist tech — a pure white high-gloss highlight space, a very faint light-gray perspective floor-tile grid, and floating cyan-blue translucent glass UI with a subtle glow.
- 2A environment specification: a modern bright white studio space with subtle light-gray perspective grid lines on the floor plane, high-key studio lighting, clean white negative space, and sleek glowing cyan and electric blue glass holographic UI elements.
- 2B in plain language: Pixar short-film style — full-color immersive scenes (a bedroom with a warm desk lamp, a window at dusk, a desert highway, a mountain summit above the clouds) with cinematic narrative lighting.
- 2B environment specification: a rich full-color cinematic environment with the setting described in the prompt, cinematic volumetric lighting, soft depth of field and atmospheric narrative mood.
- The 2026-12-11 verified note tightens 2B: specify flat 2D cel-shaded vector scenery with clean black ink outlines and solid flat color blocks, rather than photorealistic or volumetric depth-of-field phrasing that can pull live-action environments.
- The character keeps smooth 2D vector animation aesthetics even inside a textured, atmospheric 2B background.
- Always open prompts with `2D stickman vector-animated video`; never a bare `video`.
- Without explicit negative constraints, 2A generations tend to drift into motherboard circuitry, spaceship corridors and cracked concrete.

## Character design

- Repeat this complete frozen anchor verbatim in every independently usable generation prompt, including later clips and both variants:

  > A minimalist 2D animated stick figure wearing a bright red beanie (smooth rounded knit, no pom-pom) and a yellow t-shirt, with simple black stick limbs and shorts. Simple black lines, vibrant colors, smooth 2D animation style.

- Never shorten the anchor to "the same character", an ellipsis or a previous-clip reference.
- Scene, action and camera instructions stay separate from this character identity.
- No realistic facial features: hollow circular head or minimal dot eyes only. Never request detailed pupils, irises or photorealistic facial contours, which trigger alien bug-eye deformation.
- No pom-poms: specify a smooth rounded beanie top to prevent erratic pom-poms or winter tassels.
- Always include both beanie and t-shirt. Omitting the shirt produces naked stick bodies; omitting the beanie produces a standard Style 1 character.
- Bundled reference workflow: attach [styles/a2-modern-beanie/assets/a2/zeke-2a-style.jpg](./assets/a2/zeke-2a-style.jpg) for 2A or [styles/a2-modern-beanie/assets/a2/zeke-2b-style.jpg](./assets/a2/zeke-2b-style.jpg) for 2B in Flow Ingredients rather than as a start frame.
- Open such a prompt with an explicit scene-isolation line stating that the attached image locks only Zeke's exact tall slim 2D stick-figure proportions, bright red ribbed beanie, round white face, yellow t-shirt, slender black stick limbs and clean 2D drawing style, and that the clip starts directly in the new scene below — explicitly excluding the reference glass bridge, dark cave or backpack.
- Text-only generation remains available by repeating the verbatim character anchor.

## Typography and captions

- Both variants forbid speech bubbles and dialogue text boxes in their negative constraints.
- Shared A1–A5 rule: default generated clips to no visible words, letters, numbers or interface copy.
- Optional two-to-five-word overlays belong in a separate post-production note.
- UI reveals in 2A stay icon-only (for example touching a glass panel to reveal an icon-only illuminated lock).
- Never place technical color notation (hex, RGB, Pantone) inside generation prompts.
- Typeface, font and caption styling: Not specified in this style's references.

## Motion, camera and pacing

- 2A: do not use abstract liquid or morphing transformations (for example stairs melting into a clock), which trigger latent flicker and stuttering.
- 2A uses physical, character-driven interactions, such as leaping and bumping an invisible glass ceiling with a comedic bounce; tapping a sneaker onto the floor grid to emit an expanding cyan ripple wave; pulling out a glowing light-pen to draw a crisp luminous line bridge across an abyss; touching a sleek floating glass panel to reveal an icon-only illuminated lock; pushing open a heavy minimalist vault door to step forward into bright horizon light.
- Pacing: time connected setup, escalation and payoff actions across the approved edit, with source lengths and retained ranges chosen for the story and the selected model.
- A single source can supply several shots; short shots need not repeat an entire three-beat arc.
- Never let the character stand idle or stare at the camera for multiple seconds.
- Shared direction: drive motion with concrete character actions and timed beats covering the chosen clip length; `[0–3s]`, `[3–7s]`, `[7–10s]` illustrate a ten-second clip only.
- Closing beat framing (11.5–15s): keep the final beats in stable medium-wide framing so the tall slim proportions hold without leg stretching or face loss.
- Clip count follows the approved story and the selected model's supported durations; there is no fixed Clips 2–6 sequence.
- Match each retained edit out-point to the next retained in-point through action, an important prop, screen direction or a planned cut.

## Sound

- The universal audio continuity contract applies to narrated A1–A5 projects: apply `voice-continuity.md` and the independent A audio timeline contract.
- Default finished narration to a verified full-film external master in the approved voice; use continuous film-level music or deliberately arranged cues.
- Repeat full voice anchors only in prompts actually generating native speech. Footage intended for external VO must not request that narration from the video model. An approved no-narration brief needs no narrator.
- Keep narration off-screen and voice-first unless approved otherwise; a scene, style or character change must not recast the narrator, and voice identity stays separate from visual and music escalation.
- The catalog's native-audio voice block (off-screen adult male narrator, General American accent, warm clean baritone, calm conversational delivery, close dry studio sound) is a historically user-accepted example, not a compulsory voice.
- The historical clip-level music examples (quiet thoughtful piano with subtle soft ambient synth) document a prior prompting approach; they are not the current assembly instructions and do not establish identical regenerated music. Do not concatenate mixed clip soundtracks at picture cuts.
- The Style 2A Hope listening acceptance is specific to that sample; other profiles and styles remain untested for audio matching.
- Style-specific score, SFX or ambience design beyond the above: Not specified in this style's references.

## Best for / not for

- 2A best for, per the catalog matrix: tech tutorials, AI tool breakdowns, career insights, methodology breakthroughs.
- 2B best for, per the catalog matrix: emotional storytelling, personal growth, motivational journeys, narrative hooks.
- Not for cluttered tech scenery: 2A explicitly excludes circuit board textures, sci-fi wall panels, spaceship corridors, cracked concrete and grunge textures.
- Not for photorealism: 2B excludes photorealistic human skin or faces, 3D humanoid CGI uncanny-valley models and chaotic line glitches.
- Policy-safe staging: avoid combining despair or failure narration with high rooftops, ledges, cliffs or railings, which can trigger content-policy false positives; use grounded everyday locations such as desks, studios or trails.
- Not for prompts opened with a bare `video`, or 2B prompts phrased with photorealistic or volumetric depth-of-field scenery.

## Hard rules and negative constraints

- Repeat the complete character anchor verbatim in every independently usable prompt, including later clips and both variants; never shorten it.
- 2A: always include the environment specification sentence and always append the mandatory negative clause.
- 2A mandatory negative clause: strictly minimalist studio aesthetic, no circuit board textures, no sci-fi wall panels, no spaceship corridors, no cracked concrete, no grunge textures, no photorealistic human skin, no speech bubbles, no dialogue text boxes.
- The shared A1–A5 direction states the same 2A negative in a shorter form: `STRICTLY MINIMALIST, NO CIRCUIT BOARD TEXTURES, NO SCI-FI WALL PANELS, NO CRACKED CONCRETE.`
- 2B: specify a full-color narrative setting and cinematic lighting while preserving the 2D animated stick-figure character design.
- 2B negative constraints: no photorealistic human skin or faces, no 3D humanoid CGI uncanny valley models, no chaotic line glitches, no speech bubbles, no dialogue text boxes.
- No detailed eyes, pupils or photorealistic features; no pom-poms; both beanie and t-shirt always present.
- Always open prompts with `2D stickman vector-animated video`.
- 2B: lock flat 2D cel-shaded vector scenery with clean black ink outlines and solid flat color blocks.
- Keep the closing beat in stable medium-wide framing (11.5–15s).
- Attach bundled references as Ingredients, not as start frames, and include the scene-isolation line.
- Never place technical color notation inside generation prompts.
- Avoid abstract liquid or shape morphing; the shared A1–A5 direction rules it out for all styles.

## Formats and ratios

- The setup gate requires an aspect ratio of `16:9` or `9:16`; never select a ratio or style silently.
- `16:9`: stage action across left, center and right; use lateral tracking and negative space.
- `9:16`: use depth, stacked motion, vertical reveals and interface-safe placement.
- Retain the requested target duration; propose `60s` if omitted, and do not round a supplied duration to a ten-second multiple.
- Select clip lengths from story beats and the chosen model's actual supported settings; shot count is derived from the plan, not total duration divided by ten.
- The bundled-reference and 15s Flow stability guidance was verified on 2026-12-11 and includes the 11.5–15s closing-beat framing rule.
- Resolution, frame rate and named generation models beyond "Flow": Not specified in this style's references.

## Files to read

Entry reference (read first):

- [references/style-catalog.md](../../references/style-catalog.md) — Style 2, Sub-Style 2A, Sub-Style 2B and the bundled-reference section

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

Style-specific assets:

- [styles/a2-modern-beanie/assets/a2](./assets/a2) — [styles/a2-modern-beanie/assets/a2/zeke-2a-style.jpg](./assets/a2/zeke-2a-style.jpg), [styles/a2-modern-beanie/assets/a2/zeke-2b-style.jpg](./assets/a2/zeke-2b-style.jpg)

Style-specific scripts, examples and tests: none listed in `styles/index.json`.

## Source of truth

This file is a derived summary of the Style 2, Sub-Style 2A and Sub-Style 2B sections of [references/style-catalog.md](../../references/style-catalog.md) and of [references/a1-a5-direction.md](../../references/a1-a5-direction.md). Those reference files remain authoritative; if this summary and a reference disagree, follow the reference.
