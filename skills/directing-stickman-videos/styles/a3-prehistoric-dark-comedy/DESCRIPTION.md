# A3 · Prehistoric Hand-Drawn / Dark Comedy

> A crude hand-drawn 2D world: black outlines, white filled round heads, thin black stick limbs, expressive cartoon faces, animal-hide clothing, earthy ochre and brown scenery, small warm fire accents, subtle paper texture and irregular outlines. It is a Model Engine route in which the drawing grammar stays fixed while the cast is designed per story, and the narrative runs premise/conflict → tempting solution/escalation → reversal/callback with dark-comedy timing. This reference overrides the catalog's generic motion and piano rules and the generic A1–A5 no-idle, device-count and discussion-ending rules.

## Quick facts

- Engine: A · Model Engine
- Aliases: Style 3, Prehistoric Hand-Drawn, Dark Comedy
- Module: `styles/a3-prehistoric-dark-comedy/`
- Entry reference: [styles/a3-prehistoric-dark-comedy/references/prehistoric-dark-comedy.md](./references/prehistoric-dark-comedy.md)
- Preview image: [assets/style-previews/a3.jpg](../../assets/style-previews/a3.jpg)
- Shared packs: `core`, `a-workflow`, `a1-a5-catalog`
- Index summary: "Earthy prehistoric world with white filled heads, expressive faces and dark-comedy beats; overrides the generic A1–A5 motion and music rules."
- Style-specific scripts, assets, examples and tests: none listed in `styles/index.json`

## Visual identity

- Crude hand-drawn 2D black outlines, white filled round heads, thin black stick limbs, expressive simple cartoon eyes, brows and mouths, animal-hide clothing.
- Earthy ochre and brown scenery with small warm fire accents.
- Subtle paper texture and irregular outlines belong to this style; they are part of the look, not defects.
- No photorealistic skin, no glossy 3D characters, no modern studio UI.
- Do not apply Style 1's hollow-head, no-face, no-clothes contract here.
- Settings can include caves, camps, forests, river crossings and rocky plains — not only the same cave bed.
- Artwork must be full-bleed: edge-to-edge 2D artwork filling 100 percent of the frame in every shot, with no white borders, no white margins, no paper edges and no vignette frame.

## Character design

- Fixed style, variable cast: preserve the drawing grammar, not a single default face.
- Cast to fit the topic. Adults, children, elders and different genders share the visual grammar without sharing a face.
- Phase A provides a compact cast card for each named role: role and age range, head and body proportions, hair, eyebrows and eyes, optional facial marks, costume silhouette, and one recognizable accessory.
- Give recurring characters at least two visible non-color differences.
- Do not identify gender through eyelashes alone, and do not make every elder or child a stereotype.
- Keep the cast as small as the story needs; state explicitly which characters appear in each clip and forbid unintended duplicates.
- New stories may use entirely new casts. Within one story, freeze each character's card and repeat its FULL description in every standalone prompt where it appears.
- Never use only "the same caveman" or an ellipsis as an identity lock.
- Lock white head fill, head and body proportions, hair, facial marks, costume and accessory. Expressions and poses may change; identity must not.

## Typography and captions

- Forbid visible text, subtitles, logos, speech bubbles and color swatches in generated footage.
- Reserve subtitle-safe space in the layout without requesting generated subtitles; subtitles are a post-production step.
- The review checklist requires that generated footage contains no writing.
- Name colors naturally; never use technical color notation.
- Typeface, font and caption styling: Not specified in this style's references.

## Motion, camera and pacing

- Plan premise/conflict → tempting solution/escalation → reversal/callback across the approved duration.
- Three ten-second clips are one possible 30-second example, not a fixed generation requirement; use the selected model's actual settings and trim when needed.
- Approximately 18–25 spoken words per ten seconds is a starting guide for narrated work, not a quota; scale to actual speech pace and leave room for reaction beats.
- A deadpan glance or held expression of roughly half a second to two seconds can be the payoff.
- Do not insert effects every moment or force four devices into a quiet joke.
- Prefer clear action, expressive reactions, a motivated camera cut and synchronized SFX over irrelevant spectacle.
- Use explicit timed physical beats and track prop ownership: state where an object starts, who hands it over and where it ends.
- Avoid spawning objects, teleporting stones, duplicated tools, and characters changing costumes between shots.
- Draw a simple verbal layout and keep screen direction stable.
- Camera: prefer lateral pans or steady medium two-shots over pullbacks. Avoid wide pullback or zoom-out moves that cross a virtual sheet edge and expose white margins or card borders.
- In 16:9 use lateral staging; in 9:16 re-block for depth and vertical readability.
- Use setup → escalation → ironic payoff for narrative shorts; do not force a discussion question into a visual punchline.

## Sound

- Choose understated primitive percussion, dry pauses or another story-appropriate score, without inheriting mandatory optimistic piano.
- Apply `voice-continuity.md` and the A audio timeline contract: default finished narration to an independent complete master and music to a continuous master or arranged cues.
- Repeat a complete voice block and exact lines only in prompts generating native speech; external narration is an editing cue, not a video-model speech request.
- Deadpan reactions and cave acoustics must not recast the narrator or add reverb to dry narration.
- Narration stays off-screen; lip-sync needs an approved dialogue plan.
- For finished work, assemble independent narration and music, map usable SFX to retained actions, and actually listen to the final encoded mix.
- Prompt repetition does not guarantee matching faces, voice or music; the historical Style 3 native-audio setup was not separately provider-tested with that block.

## Best for / not for

- Best for, per the catalog matrix: satirical stories, visual analogies, ironic callbacks.
- Satire is fictional analogy. Do not present invented scenes as the historical origin of employment, technology or social behavior.
- Not for distorting a mechanism: preserve scientific and technical explanations when relevant, and if an analogy would distort the mechanism, explain it in VO or choose a clearer metaphor.
- Not for forcing ridicule: respect user requests for serious, gentle or non-comedic treatment.
- Not for photorealistic skin, glossy 3D characters or modern studio UI.
- Not a claim about actual prehistory.

## Hard rules and negative constraints

- Prompt assembly order: duration and ratio → full drawing-style anchor → full cast cards for visible roles → location/layout and opening state → timed actions and prop transfers → intended sound role and timed SFX cues → ending state → negatives.
- Only native-speech prompts add the exact complete line and the frozen voice block; external narration and continuous music use their own final-timeline plan.
- Forbid visible text, subtitles, logos, speech bubbles, color swatches, extra humans, duplicate props, extra limbs and unintended identity changes.
- Do not forbid the cartoon faces, hair or texture that define this mode.
- Lock full-bleed edge-to-edge artwork filling 100 percent of the frame in every shot: strictly no white borders, no white margins, no paper edges, no vignette frame.
- Phase A includes cast cards, location layout, exact English VO with translation when narration is wanted, a final-timeline music and SFX plan, and named ending and opening states.
- Phase B repeats visual identity and continuity anchors in each relevant prompt.
- Name intentional time jumps in the approved proposal and stitching guide.
- When supported, reuse approved character images and prior ending frames as references. For native narrator drift, inspect full voice-profile repetition and conflicting directions before an authorized targeted retest.
- Reuse authorization; do not promise unavailable browser capabilities or spend indefinitely on material identity or action failures. Publication remains a separate user instruction.
- Review checklist before acceptance:
  - Source meaning retained; fiction is not mislabeled as history.
  - Cast fits the story and is distinguishable without color alone.
  - Every recurring role has the same complete anchor across clips.
  - Correct head fill, clothing, drawing style and earthy palette.
  - Actions readable; prop ownership and scene layout remain coherent.
  - Payoff has breathing room; no forced comment question.
  - Adjacent shots match or have an explicitly planned time jump.
  - Generated footage contains no writing; subtitles are a post-production step.
  - Voice and reference limitations are disclosed, not advertised as guarantees.
  - One approved voice identity spans the complete narration master or relevant native-speech prompts, separate from the prehistoric score and cast design; alternative voices may be chosen for other stories.
  - Full-bleed framing holds edge-to-edge across the entire clip with zero white margins, paper edges or pullback card borders.

## Formats and ratios

- The style's reference addresses `16:9` and `9:16`: lateral staging in 16:9, re-blocking for depth and vertical readability in 9:16.
- The full-bleed lock is stated for the 16:9 frame: edge-to-edge 2D artwork filling 100 percent of the frame in every shot.
- Duration follows the approved plan; three ten-second clips are one possible 30-second example, not a fixed generation requirement.
- Generation settings follow the selected model's actual supported values, with trimming in editing.
- Resolution, frame rate and named generation models: Not specified in this style's references.

## Files to read

Entry reference (read first):

- [styles/a3-prehistoric-dark-comedy/references/prehistoric-dark-comedy.md](./references/prehistoric-dark-comedy.md)

Style references listed in `styles/index.json`:

- [styles/a3-prehistoric-dark-comedy/references/prehistoric-dark-comedy.md](./references/prehistoric-dark-comedy.md)

Style 3 parts of the shared catalog (matrix row and the Style 3 override note):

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

This file is a derived summary of [styles/a3-prehistoric-dark-comedy/references/prehistoric-dark-comedy.md](./references/prehistoric-dark-comedy.md) and the Style 3 parts of [references/style-catalog.md](../../references/style-catalog.md). Those reference files remain authoritative; if this summary and a reference disagree, follow the reference.
