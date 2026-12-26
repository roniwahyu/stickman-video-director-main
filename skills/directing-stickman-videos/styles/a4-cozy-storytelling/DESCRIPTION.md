# A4 · Cozy Storytelling

> Expressive minimalist stick-figure characters — white filled round heads and slim white torsos against dark stick limbs — acting inside full-color 2D cartoon story environments that carry the color, atmosphere, gentle light and depth. It is a Model Engine route in which the character design is frozen per story and repeated verbatim, while each new planned narrative segment normally establishes a different recognizable location. "Cozy" names the visual warmth, not a requirement that every script be cheerful.

## Quick facts

- Engine: A · Model Engine
- Aliases: Style 4, Cozy Storytelling
- Module: `styles/a4-cozy-storytelling/`
- Entry reference: [styles/a4-cozy-storytelling/references/cozy-storytelling.md](./references/cozy-storytelling.md)
- Preview image: [assets/style-previews/a4.jpg](../../assets/style-previews/a4.jpg)
- Shared packs: `core`, `a-workflow`, `a1-a5-catalog`
- Index summary: "Minimal expressive stickman cast inside colorful cartoon locations with gentle light; each narrative segment normally establishes a new location."
- Style-specific scripts, assets, examples and tests: none listed in `styles/index.json`

## Visual identity

- Expressive minimalist characters in full-color 2D cartoon story environments.
- White filled round heads and slim white torsos contrast with dark stick limbs; the background carries color, atmosphere, gentle light and depth.
- Clear cartoon contours and cinematic framing — not crude hand drawing, sketchbook borders, paper overlays, or photorealistic/3D human characters.
- Do not inherit Style 1's hollow-head, no-face, no-filled-body bans or Style 3's animal-hide and cave defaults.
- Locations are story beats: an office, a metro platform, a street-side cafe, a park or another story-appropriate setting.
- Shot vocabulary from the catalog: close action inserts, wide establishing views, lateral tracking and motivated location cuts.
- "Cozy" describes visual warmth, not a requirement that every script be cheerful. Preserve the user's meaning and the hook → conflict → insight → callback progression. Anxiety, science, education and serious life topics can use the same style.
- Settings and colors follow the topic, not a mandatory cafe, smartphone or pastel palette.
- For standalone 15s Flow generations, lean toward a soft low-saturation muted pastel Morandi storybook palette (dusty sage green, warm oatmeal cream, muted terracotta and ochre), soft charcoal-brown outlines instead of harsh jet-black pop blocks, gentle watercolor-gouache background washes dissolving into warm creamy sunlit atmospheric mist, and intimate waist-up or medium-close framing. This preserves visual separation from Style 2B's high-contrast saturated pop-vector look.
- The English display name is Cozy Storytelling; do not rename it Sketchbook Stories, hand-drawn, or prehistoric.

## Character design

- Start with one protagonist for a simple explainer. Additional cast members must be explicitly planned, described and assigned to clips; do not spawn background commuters or clones.
- Freeze the complete design for each recurring role and repeat it verbatim wherever it appears. Different stories may choose other approved casts, but scene changes within one story do not recast them.
- Default anchor, when the approved cast matches the samples: a minimalist 2D cartoon protagonist with a white filled circular head, two small dark oval eyes, simple eyebrow strokes and a short curved mouth; the torso is a slim closed tapered shape with solid white fill inside its dark outline; both arms and both legs are dark single-line strokes with constant medium weight; hands are small dark rounded shapes and feet are short dark rounded strokes; no hair or clothing accessories.
- The default anchor also fixes the same head-to-body proportions, white head and torso fill and outline weight in every shot, exactly two arms and two legs, a moving limb that replaces its previous pose rather than leaving another limb behind, and expressions that change only the simple facial marks, never the head shape or character design.
- Keep action, camera scale and props outside the design block.
- A close-up enlarges the entire character in the image; compare proportions, not raw pixel head size.
- Do not force covered limbs to show through tables, bedding or foreground objects. Temporary occlusion is not permission to add a replacement arm.
- Effects stay on props or detached graphics, not duplicated limb trails.

## Typography and captions

- Keep scenes free of captions, technical labels, color codes and random interface writing; add subtitles in post-production.
- Graphical alerts or metaphors belong only to their approved timed beats, and use simple icon geometry rather than text-bearing cards.
- Do not place anxiety graphics into a shared global environment block, which would recreate them in a calm final scene.
- Acceptance requires no white card border and no unwanted written labels.
- Typeface, font and caption styling: Not specified in this style's references.

## Motion, camera and pacing

- Use concrete actions, related effects and purposeful shot changes about every two to three seconds, with enough time to complete each handoff.
- Avoid liquid furniture transformations and too many simultaneous actions.
- A short sip, hesitation or reaction is useful; do not make the entire clip an idle talking pose.
- Warm daylight, moving leaves, passing trains and location-specific details can enrich the image without redesigning the character.
- New segment, new story setting: default each new planned narrative segment to another recognizable main setting, with its duration chosen through the shared A workflow and actual model capabilities.
- Establish the new setting immediately, then vary wide views, action close-ups, tracking and foreground passes inside the segment. Three clips at the same table with different zoom levels do not satisfy this default.
- A possible story route is office interruption → commute pressure → outdoor break; this is an example, not a reusable compulsory plot.
- Re-block for 9:16 with vertical depth and reveals instead of reusing a horizontal layout.
- Respect an explicit single-location request or an approved return/callback.
- Phase A names each location, its narrative purpose, and what connects the cut: character or prop identity, same travel direction, movement, a motivated foreground wipe, or an intentional time jump.
- Continuity means the story and characters continue, not that every desk, wall or window is copied. Keep geometry stable within a continuous shot; new locations may have different scenery and furniture.
- Use four distinct scopes in every standalone prompt:
  1. Static design: character appearance, plus this clip's location and fixed furniture.
  2. Movable prop identity: count, shape, color and relevant faces, with no permanent initial placement.
  3. First frame and timed transfers: who holds each prop, where it starts, what moves and which old location becomes empty.
  4. Final state: what remains visible and which changes persist; do not restore initial placements after a departure or cut.
- Do not put "the bag rests on the floor" into a global immutable room definition if the character later takes it away. Apply the same ownership rule to cups, pens, tools or other topic-specific props.
- Record object contact with its support: a lamp base touches the table, a resting cup stays on the surface, a held device touches the hand.
- When an object has different visible sides, define them conditionally — a phone front has a plain screen, while a screen-down phone shows its unlit back. This is an optional adapter, not a required object in every story.
- For standalone 15s Flow generations, keep each single clip focused on one cohesive setting and at most one simple clean prop; save multi-location transitions for separate edited clips.

## Sound

- Apply `voice-continuity.md` and the A audio timeline contract.
- Freeze the approved voice identity for the whole narration master and repeat its full block only in prompts actually generating native speech. External VO does not belong in every footage prompt.
- A new place, mood or character cannot recast the narrator.
- Keep emotions in visuals and music, and put environmental acoustics in independent ambience and SFX rather than changing dry narration into station or cafe reverb.
- Use a continuous story-appropriate score or deliberate musical cues; matching prompt wording does not guarantee a seamless regenerated soundtrack.
- The style is not limited to one male voice.
- Actual audio is compared by listening; repeated voice text and screenshots are not audio certification.

## Best for / not for

- Best for, per the catalog matrix: relatable life stories, emotional growth, educational storytelling.
- Not a hand-drawn or sketchbook mode, and not a claim of photorealistic 3D backgrounds.
- Not a requirement for a cheerful script: anxiety, science, education and serious life topics can use the same style.
- Not bound to a cafe, smartphone or pastel palette; settings and colors follow the topic.
- Does not inherit Style 1's bans or Style 3's animal-hide and cave defaults.
- Should not drift into A2.2's harsh saturated pop-vector look; standalone 15s clips are checked for A4's soft low-saturation painterly storybook warmth.

## Hard rules and negative constraints

- Freeze each approved character's complete anchor and repeat it verbatim in every clip where that role appears.
- Separate static design from first-frame positions, timed prop transfers and final states; changing scene does not reset prop ownership or the narrator.
- Do not spawn background commuters, clones or unintended people.
- No liquid furniture transformations; no more simultaneous actions than the handoff needs.
- Do not force covered limbs to show through foreground objects, and do not add a replacement arm for an occluded one.
- Effects stay on props or detached graphics, never as duplicated limb trails.
- Do not restore initial placements after a departure or cut.
- Keep scenes free of captions, technical labels, color codes and random interface writing; subtitles are added in post-production.
- Delivery: the skill outputs the confirmed proposal and standalone prompt package. Flow operation, paid retries, downloading and publication still require user authorization. Preserve baseline samples and use bounded, issue-specific retests.
- Acceptance checks before publishing a result or calling it consistent:
  - Open each approved new narrative setting clearly, unless a single-location request or callback was approved. A technical split into source-generation jobs does not require another location or a repeated establishing shot.
  - Character count and design, head and torso fill, proportions and current limb poses remain coherent at reaches, lifts, turns and walking steps.
  - Prop ownership and visible faces match the action; no simultaneous hand or background copies, and no end-state resets.
  - Movement direction and narrative meaning connect the cuts, and time jumps are named. Different furniture after an intentional location cut is not itself a failure.
  - Wipes land at actual usable frames, not necessarily the last generated frame; provide a candidate trim point rather than claiming seamless assembly without checking.
  - No white card border, unwanted written labels, unintended people, or pressure graphics leaking into the calm ending.
  - Standalone 15s clips stay grounded in one clean location and prop focus and keep A4's soft low-saturation painterly storybook warmth.
  - Actual audio is compared by listening.
- The 2026-10-14 Flow samples support the location-change approach and show the intended visual style; they are not a guarantee of frame-perfect anatomy, prop state or voice matching. Detailed scoped observations live in the repository-level `tests/reports/style-4.md`, not as marketing claims.

## Formats and ratios

- Re-block for 9:16 with vertical depth and reveals instead of reusing a horizontal layout.
- Each new planned narrative segment normally establishes a different location; its duration follows the approved plan and the selected model's capabilities.
- Standalone 15s Flow generations are addressed explicitly: one cohesive setting and at most one simple clean prop per clip, with multi-location transitions saved for separate edited clips.
- Resolution, frame rate and named generation models beyond "Flow": Not specified in this style's references.

## Files to read

Entry reference (read first):

- [styles/a4-cozy-storytelling/references/cozy-storytelling.md](./references/cozy-storytelling.md)

Style references listed in `styles/index.json`:

- [styles/a4-cozy-storytelling/references/cozy-storytelling.md](./references/cozy-storytelling.md)

Style 4 parts of the shared catalog (matrix row, the Style 4 note and the Style 4 section):

- [references/style-catalog.md](../../references/style-catalog.md)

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

This file is a derived summary of [styles/a4-cozy-storytelling/references/cozy-storytelling.md](./references/cozy-storytelling.md) and the Style 4 parts of [references/style-catalog.md](../../references/style-catalog.md). Those reference files remain authoritative; if this summary and a reference disagree, follow the reference.
