# B2 · Colorful Hand-Drawn

> A warm-paper, fine-ink illustrated world with muted colour, drawn and micro-animated locally by the Code Engine. It is an independent local illustration-and-micro-animation style, explicitly not B1 with a colour filter, not A6 and not Flow video generation. Person-free 16:9 room or tabletop plates are generated as images, and the stickman, camera push, headings, arrows, marks and caption label are drawn in code.

## Quick facts

- Engine: B · Code Engine
- Aliases: Colorful Hand-Drawn
- Module: `styles/b2-colorful-handdrawn/`
- Entry reference: [styles/b2-colorful-handdrawn/references/b2-colorful-handdrawn.md](./references/b2-colorful-handdrawn.md)
- Preview image: [assets/style-previews/b2.jpg](../../assets/style-previews/b2.jpg)
- Shared packs: Core guidance (both engines) (`core`); B · Code Engine runtime (`b-runtime`); B1–B9 cross-platform code playbook (`b-code-playbook`)
- Style-specific assets: [styles/b2-colorful-handdrawn/assets/b2](./assets/b2)
- Style-specific scripts and examples: none listed in `styles/index.json`; the entry reference requires the shared [scripts/b-code-motion-kit.mjs](../../scripts/b-code-motion-kit.mjs) from the `b-runtime` pack
- Runtime declaration: `version: 1, style: "B2"` with the shared runtime manifest

## Visual identity

- Warm matte paper `#EFE9DC` / `#F4EFE4`, warm wood floors and tabletops, uniform `#2B2622` fine ink contours, and a flat muted sage, terracotta and slate palette.
- Irregular fine ink contours, muted but varied coloured props and recognisable hand-drawn environments.
- Keep spatial depth simple and graphic, with useful negative space.
- Avoid a sterile dashboard, glossy 3D or a black-and-white B1 grid.
- At most one primary subject plus one clean prop or card per composition, with at least 55% `#F4EFE4` breathing room.
- Zero unspoken wall callout boxes, and zero duplicate mugs or progress bars over tabletop plates.
- When generating new room or tabletop plates or isolated props (built-in generator, `scripts/apimart-image.mjs` prioritising `gpt-image-2` by default with optional `nano-banana-2`/`3`, or `scripts/gemini-media.mjs`), always pass `--reference styles/b2-colorful-handdrawn/assets/b2/approved-style-board.jpg` as an image reference input to lock the palette and line quality.

### Mandatory background/character split

- Never bake the B2 character into full-bleed 16:9 room plate PNGs, and never paste rectangular boxed background cutouts onto plain paper.
- Generate person-free 16:9 warm room or tabletop plates, then drive everything else in code through `scripts/b-code-motion-kit.mjs`: the stickman (`drawB2Stickman`), the subtle camera push (`withPlateCamera`), upright headings (`drawB2Heading`), curved pointer arrows (`handArrow`), live checkmarks, stars and steam, and the compact ivory caption pill (`drawB2CaptionPill`).
- Use the kit's drawing grammar, palette and caption treatment, not its phone plot or exact compositions as a mandatory template.

## Character design

- Ordinary round-headed stickmen with sparse dot eyes and a short line mouth: the minimalist round-white-head, dot-eye, single-line figure drawn by `drawB2Stickman`.
- Let pose, gaze, expression and story context provide identity. Do not impose one costume, mascot or exaggerated anatomical recipe.
- Other simplified illustrated figures, and person-free prop or diagram shots, are welcome where the meaning needs them.
- Maintain the approved cast within a film, not across every unrelated story.
- Do not import B1's exaggerated acting or proportion recipe.
- Characters need not walk, wave or articulate constantly. Use stable readable poses with intentional gaze and small reactions; excessive limb movement is not polish.
- Maintain physical contact and object ownership through every cut: a hand holding a phone or key must actually touch it, and nothing may be animated through fingers or a tabletop. Avoid isolated thin-line arms as a shortcut for closeups. A changed viewpoint is valid; an object mysteriously teleporting is not.
- Author new story-specific layered PNGs from editable drawing code or an available image tool when appropriate. A flat bitmap is not an automatically articulated character.
- Retain source artwork, the semantic-event ledger and layer coordinates so local fixes do not force whole-film regeneration.

## Typography and captions

- Handwritten scene headings, upright `Chalkboard` / `ComicNeueBold`, drawn with `drawB2Heading`. The `font` setting controls scene headings independently of captions.
- Readable sans-serif captions in dark ink `#231F1D` on a compact ivory paper label (`drawB2CaptionPill`).
- Captions are short semantic phrases aligned to real `WordBoundary` timestamps from `scripts/edge-tts-narrate.mjs`, not mechanical slicing.
- No karaoke, flashing all-caps or keyword colouring unless requested.
- Keep headings and labels out of the caption safe area.
- Stable restrained captions are appropriate; B2 does not import B4 poster type, word effects or compulsory caption micro-animation.
- A necessary language glyph fallback keeps the ratio-specific size and an equivalent readable hierarchy; any other restyling requires an actual user-approved override.

### Caption size: two stated values

- The resolved defaults give `600 27px Noto Sans` in `#231F1D`, matching the approved B2 showcase.
- The local execution and sample gate section states bundled Noto Sans 500 at 40 design units in landscape and 72 in portrait on the 1280-wide plane, and the shared B1-B3 portrait contract lists landscape B1/B2/B3 as 34/40/34 design units with B2 portrait at 72. These two statements conflict; confirm the current default for the target ratio before rendering.

## Motion, camera and pacing

- Plan from the complete voice recording and its actual pauses.
- Favour specific everyday action, amusing visual contradictions, explanatory object diagrams and a concrete payoff.
- Voice leads at continuous 1x speed; bind every diagram node, slip, arrow, checkmark or note reveal directly to `relWordAt(words, shotStart, ...)` so elements land on the exact spoken word rather than in front-loaded `0.2s / 0.5s` bursts.
- Favour progressive in-scene updates, such as writing onto a standing notepad phrase by phrase.
- Meet the shared B 2.5-second principal-picture progression floor without introducing irrelevant fidgeting or merely changing subtitles.
- Keep the drawing language consistent, not the set. For a new unrelated story choose its setting, spatial layout, character staging and camera viewpoints from the script rather than defaulting to the approved room, door and clock with a front-facing standing figure.
- Before drawing a new story, record a short scene map in the shot ledger: narrative purpose, location and layout, viewpoint, character staging (or person-free subject), and the recent composition it deliberately differs from. Compare both the opening and the dominant body or ending composition, and include that comparison in sample QA, not only the written plan.
- A new heading, a recolour, a mirrored background or a tighter crop of the same presenter is not a new environment. Reusing a setting within one story for a motivated search, return or payoff is valid if spatial and prop continuity is preserved.
- Do not add arbitrary location changes or excessive character motion to disguise a repeated set.
- Subtle camera push is provided by `withPlateCamera`.

## Sound

- Voice reference: the example uses Google Gemini Fola, which is not a required provider or voice. Use the user's chosen or available configured TTS and assist with integration when needed.
- Preserve accepted audio at its native rate and avoid added direction by default.
- For new audio, verify the actual model and voice, account access or quota, and any cost. Do not promise universal access or free generation.
- Use original restrained action SFX below the narration, plus suitable restrained background music by default under the completeness gate.
- Preserve the warm story mood and intelligible voice; explicit user omissions and motivated silence follow that gate.
- No creator watermark by default, and no personal handle embedded in the workflow.

## Best for / not for

- The style suits habits, attention, everyday psychology and relatable explainers. These are examples, not required subject matter.
- Avoid unsupported psychology labels or medical claims.
- Story-relevant workplaces, transit, shops, outdoors, object closeups and illustrative diagrams are options, not a location quota. A naturally indoor story may remain indoors but should design its own space and vary meaningful viewpoints.
- It is not B1 with a colour filter, not A6 and not Flow video generation. If a particular job needs an unavailable tool, explain the specific gap rather than substituting a different style.
- Avoid a close-up isolated thin-line arm when a contextual or person-free view communicates the action better.
- Do not import B1's exaggerated acting or proportion recipe, require constant limb articulation, or add B3's television finish.

## Hard rules and negative constraints

- Always pass `--reference styles/b2-colorful-handdrawn/assets/b2/approved-style-board.jpg` when generating new B2 plates or isolated props, across Codex, OpenCode, Claude Code or Antigravity.
- Never bake the character into a plate and never paste boxed background cutouts onto plain paper.
- Do not paste the same presenter or phone composition under unrelated speech.
- A new topic or different props in the same room is not sufficient visual variety; redesign the staging before rendering if the new story still reads as the same room and standing presenter.
- The approved board samples one frame per five seconds: it supports visual grammar and caption appearance only, not continuous action, timing or sound, and it does not mean the original editable production project is bundled.
- The public samples are effect targets, not a required cast or plot, and not permission to reuse their soundtrack. Inspect the full videos for actual motion, caption timing, editing and sound.
- The approved portrait clip is an internal reference, not a new README showcase; its acceptance covers that exact clip, not unseen full films or future outputs.
- Keep projects outside the installed skill. Save the script, original continuous voice, actual alignment, illustration source, layered assets, project manifest and checkpoint.
- Run doctor, scoped validation and preview through the bundled runtime. Deliver the requested 20-30-second acceptance sample with picture, narration, semantic captions and action SFX, and inspect encoded frames, contact, pacing and voice mix.
- Record technical checks separately from listening and user acceptance.
- Do not run `approve`, start the remaining film, change the README, publish or upload until authorised.
- Preserve previously accepted narration and assets by fingerprint when revising locally.
- Complete independent actual-MP4 review from `output/preview-reference/` before `approve --visual-review FILE`, and retain genuine user sample and full-production approval separately. After rendering, independently review every shot and the complete mix from `output/film-reference/`, then use `accept-visual PROJECT --review FILE`.
- Unknown or failed checks do not pass; a limited result retains its observed shortfalls and `not_sample_equivalent` status. Follow the shared protocol's exact evidence and review schema rather than self-filling approval.

### Shared B1-B3 reference-effect acceptance (applies to B1, B2 and B3)

- Codex, Claude Code and similarly complete production environments must target actual public-sample effects through B2's own design, meaningful action, editing, semantic captions and sound. Verify real tools and the encoded result; a host name, fixture or render pass is not quality.
- Genuine tool limits may yield a disclosed limited best effort, never a sample-equivalent pass. Record `reference_review.author_id` and `reference_review.capability` with mode `sample_target` or `limited`; do not select `limited` merely because the work is hard.
- Maintain the same standard through the full film and adapt equivalent hierarchy and readability to the requested language and ratio. Do not copy the sample's script, cast, props, scene order or English font onto every new subject.
- Required observations on the actual encoded MP4: artwork and design; acting and contact; motion and editing; hierarchy and language; captions and timing; sound and rhythm.
- B2 per-shot review checks: `color_handdrawn_design`, `semantic_motion_states`, `contact_continuity`, `composition_progression`, `typography_captions`, `timing_pacing`, `sound`. Each needs in-shot timed observations citing that shot's continuous clip.
- B2 baseline comparisons: both `b2-colorful-sleep` and `b2-colorful-phone-weather`, plus `b2-native-portrait-2026-11-13` for portrait; the landscape comparisons remain required alongside portrait.
- In `sample_target` every check must pass; in `limited` only style-effect checks may record an observed `unmet`, while typography/captions, timing/pacing and sound still require a real pass.
- The independent reviewer must actually inspect the media and their ID must differ from the production author; generated review templates start unknown and must not be self-filled. Sample visual review and actual user approval are separate.
- An unapproved `caption_override.kind: language_fallback` is valid only when the selected style or ratio default font actually lacks glyphs in the reviewed caption scope, without changing the selected ratio's caption size; changing an English caption to another aesthetic font is a restyle requiring real user approval.

## Formats and ratios

- Landscape: 16:9 person-free plates, with a 1280-wide design plane. Landscape B2 captions are 40 design units under the shared contract, or `600 27px Noto Sans` under the resolved defaults (see the conflict noted above).
- Portrait is required whenever height exceeds width. Use a 1280-unit-wide design plane with height `1280 x outputHeight / outputWidth` (about 2275.56 for 9:16); uniform output scaling preserves proportions, and shrinking a landscape scene does not create a native composition.
- Portrait captions: 72 design units (18px at a 320px display width, 20.25px at 360px) on a compact ivory label with proportionate padding and a readable shape. Higher export resolution alone does not improve type displayed at the same phone width.
- Default portrait safe-area fractions: left .06, right .12, top .08, bottom .18. Allowed ranges are left .04-.30, right .08-.30, top .04-.30 and bottom .12-.30, with each opposing pair totalling no more than .50. A project may supply its own `portrait.safe_area`; omitted sides retain the defaults.
- For portrait, author every shot's scene, prop and information regions, keep the label within declared safe bounds, and complete independent 1x phone-size review in a 320-480px-wide viewport with per-shot passes for `native_composition`, `caption_readability`, `action_visibility` and `platform_safe_area`.
- A ratio change must not replace the warm paper, fine ink, illustrated setting and props, contextual small reactions or the readable ivory caption label with a different drawing style.
- Acceptance sample length: 20-30 seconds.

## Files to read

- Entry reference: [styles/b2-colorful-handdrawn/references/b2-colorful-handdrawn.md](./references/b2-colorful-handdrawn.md)
- Shared B1-B3 native portrait contract: [references/b1-b2-b3-native-portrait.md](../../references/b1-b2-b3-native-portrait.md)
- Shared B1-B3 reference-effect acceptance protocol: [references/b1-b2-b3-reference-acceptance.md](../../references/b1-b2-b3-reference-acceptance.md)
- Shared motion kit required by the entry reference: [scripts/b-code-motion-kit.mjs](../../scripts/b-code-motion-kit.mjs)
- Style assets: [styles/b2-colorful-handdrawn/assets/b2](./assets/b2)
- Preview image: [assets/style-previews/b2.jpg](../../assets/style-previews/b2.jpg)
- Module index card: [STYLE.md](STYLE.md)

Baseline media named by the references:

- [styles/b2-colorful-handdrawn/assets/b2/approved-style-board.jpg](./assets/b2/approved-style-board.jpg) and its provenance [styles/b2-colorful-handdrawn/assets/b2/approved-style-board.json](./assets/b2/approved-style-board.json)
- [styles/b2-colorful-handdrawn/assets/b2/public-showcases/b2-colorful-sleep.mp4](./assets/b2/public-showcases/b2-colorful-sleep.mp4)
- [styles/b2-colorful-handdrawn/assets/b2/public-showcases/b2-colorful-phone-weather.mp4](./assets/b2/public-showcases/b2-colorful-phone-weather.mp4)
- [styles/b2-colorful-handdrawn/assets/b2/public-showcase.json](./assets/b2/public-showcase.json)
- [styles/b2-colorful-handdrawn/assets/b2/portrait-approved-2026-11-13.mp4](./assets/b2/portrait-approved-2026-11-13.mp4) and [styles/b2-colorful-handdrawn/assets/b2/portrait-approved-2026-11-13.json](./assets/b2/portrait-approved-2026-11-13.json)

## Source of truth

This file is a derived summary of [styles/b2-colorful-handdrawn/references/b2-colorful-handdrawn.md](./references/b2-colorful-handdrawn.md) and the two shared B1-B3 contracts, [references/b1-b2-b3-native-portrait.md](../../references/b1-b2-b3-native-portrait.md) and [references/b1-b2-b3-reference-acceptance.md](../../references/b1-b2-b3-reference-acceptance.md). Those reference files remain authoritative; if this summary and a reference disagree, follow the reference.
