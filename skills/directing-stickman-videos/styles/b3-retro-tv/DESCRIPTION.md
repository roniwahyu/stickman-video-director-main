# B3 · Retro TV / Semantic Motion

> A dark-field retro CRT television look: refined white/gray silhouettes, clear objects, generous negative space, compact uppercase typography and a restrained analog-broadcast finish. It is produced entirely in code by the B Code Engine runtime — B3 makes zero AI raster image calls — from authored numeric paths, layers, discrete poses and progressive line diagrams. Motion is semantic rather than decorative: every credited change must be a cue-linked event with a concrete before → visible process → after purpose, and every visible mark must be classified and bound to real objects. The television pass is applied once at composition level, after the clean animation has been verified.

## Quick facts

- Engine: B · Code Engine
- Aliases: Retro TV, CRT, semantic motion
- Module: `styles/b3-retro-tv/`
- Entry reference: [styles/b3-retro-tv/references/b3-television.md](./references/b3-television.md)
- Preview image: [assets/style-previews/b3.jpg](../../assets/style-previews/b3.jpg)
- Shared packs: Core guidance (both engines) (`core`), B · Code Engine runtime (`b-runtime`), B1–B9 cross-platform code playbook (`b-code-playbook`)
- Index summary: retro CRT television look with semantic lines and purposeful motion; pure code with no API image generation

## Visual identity

- Established direction: dark field, refined white/gray silhouettes, clear objects, generous negative space, compact uppercase typography, restrained analog-broadcast finish.
- Rounded joints, readable arm/body gaps and useful gray overlap detail.
- Source-like effect families, selected by the current sentence and tone: progressive diagrams/connectors, object/screen state changes, framed surveillance inserts, purposeful character/prop reactions, brief signal interruptions.
- Restrained finish only: mid-gray details, captions and silhouettes must survive it; a bezel or a constant strong glitch is not required.
- For rich dark-field storytelling in the night-signal family, the sources prefer [styles/b3-retro-tv/scripts/b3_crt_engine.py](./scripts/b3_crt_engine.py): monochrome white/slate/red silhouettes (`draw_b3_human`, `draw_cam_hud`, `draw_night_window`) with 2× supersampled RGB chromatic aberration, phosphor bloom and scanlines.
- Varied story-specific environments, prop details, diagrams and viewpoints — not the same room and standing presenter for every theme. One dominant action plus quiet supporting detail.
- Original or licensed architectural/prop assets may be adapted to a coherent white/gray language with source and license recorded; mismatched stock icons must not be pasted together.
- A ratio change must not redraw the work into a different style or substitute CRT noise for action.

## Character design

- Ordinary humans keep blank circular heads in front, profile and seated views; orientation is conveyed through body arrangement, not protruding noses or ears.
- Do not reintroduce knee crossbars, stick-on thin-line arms, rigid disconnected limbs, or a costume imposed on every story.
- Pets have their own facial grammar; the humans' blank-face convention does not require faceless animals.
- When an animal carries the story, design it as a recognizable, appealing character before animation: softer head-to-body balance, rounded shorter muzzle, small distinct nose/eyes, readable ears, compact paws, coherent tail.
- Keep enough face/ear separation in white/gray to survive the final bloom and small-view playback. Avoid the long pointed snout, narrow tubular torso and mechanically straight spindly legs that made the rejected dog read like a generic signage icon.
- Breed, ear type and markings follow the story and user; no universal puppy or identical pet across unrelated films.
- Build a compact clean pose/expression board for the views and states actually needed (attentive, head lowered/ears back, crouched/hidden, relaxed); preserve proportions and markings while changing gaze, ear angle, head/body posture and tail state. Review it without CRT first, then at final treatment and playback size.
- A fearful pet can still be appealing: do not replace fear signals with a smile, cheerful wag or comic acting. Do not generalize appeasement as guilt, loyalty or a guarantee against biting; show safe distance without an impact shot.
- Human and animal design rules stay separate; a geometry test cannot certify cuteness.

## Typography and captions

- Bundled Noto Sans 600: 34 design units for landscape, 64 for portrait, on the 1280-wide design plane.
- White semantic captions stay separate from the television treatment and without B2's paper-label background.
- Uppercase for scripts with case; scripts without case are preserved as they are.
- The `b123-native-portrait-v1` preset gives B3 portrait captions bundled Noto Sans 600, clean white, uppercase where applicable, 64 design units — 16 px at a 320 px display width, 18 px at 360 px.
- Landscape B1/B2/B3 caption sizes remain 34/40/34 design units; accepted landscape projects are not retroactively restyled and portrait approval is not inferred from them.
- Scene headings stay sparse and distinct from captions; long speech is regrouped by meaning rather than shrunk or flashed.
- Do not squeeze letters or shrink long speech to fit: regroup into successive semantic cues at actual spoken boundaries, retaining complete phrases and reading time.
- Every cue follows semantic units and real pauses, in order, in the one-line treatment and stays readable; mechanical word counts, proportional timing or the absence of a newline do not establish acceptance.
- A necessary glyph fallback retains the ratio-specific size and must be recorded, or an actual approved restyle used. `caption_override.kind: language_fallback` is valid only when the selected style/ratio default font actually lacks glyphs in the reviewed caption scope, without changing that ratio's caption size, and the replacement font must cover all actual captions in that scope. Changing an English caption to another aesthetic font is a restyle requiring real user approval.
- Voice: the reference uses Google Gemini Bodi, which is a sample credit, not a required service or voice. Verify the selected available model/voice and quota, retain accepted audio at native rate, and never revoice it for animation timing.

## Motion, camera and pacing

- Stable poses with bounded local animation: a head tilt, ear droop, weight shift, tail tuck, a hand lowering, a latch turning or a screen revealing new information can carry an event without continuous walking or waving.
- Let scene, prop and information motion carry rhythm where the character should hold. Do not make every layer move or assign an arbitrary gesture to every word.
- Meet the common maximum 2.5-second principal-picture inactivity rule through meaningful visible progression, not a quota of limb cycles or compulsory cuts.
- If narration names a behavior, show that behavior: a small approach needs authored step/contact states with planted support paws and a stable floor, not a sliding whole sprite; a retreat or hide needs displacement and correct sofa/door occlusion; a lowered head needs a visible before/after pose. Choose a simpler readable staged action or a different explanatory composition when a complex gait cannot be made coherent.
- Use original editable paths, layered sprites or discrete authored poses with plausible transitions; pivot at anatomical attachments; avoid detached parts, duplicated limbs, changing limb lengths and body-through-furniture intersections.
- For a freeze response, establish the change into freezing, then let a meaningful surrounding event carry the intentional hold.
- Not substitutes for local/semantic action: a flat drawing with a global push/pan/fade, caption turnover, a breathing loop repeated everywhere, scanline flicker, bloom, chromatic noise or an unrelated corner animation. They may accompany an already readable event.
- Build and verify clean animation first; test the hardest contact/occlusion or state transition with `television.enabled: false` at normal speed, then enable the restrained treatment once.
- Record camera motion and CRT overlays in separate ledger fields so they cannot be counted as subject action.
- Semantic plan per shot (`shot.b3_semantics` with `events` and `graphics`), authored before production from actual aligned caption cues and approved narration:
  - `events[]`: `id`, `cue_index` (zero-based index into the project's actual `captions` array), `kind` (`action`, `state_change`, `relationship`, `signal_state`), `layer_ids`, `start`/`end` in absolute video seconds, `before`/`after` as concrete different visible states, and `purpose`. Layer `keys`/`from`/`to` stay shot-relative. Every layer declaring `motion` needs event support; a nonempty reason or moving pixels alone is insufficient.
  - `graphics[]` inventories every `arrow`, `line`, `underline` and every `path` that declares `motion` or carries effective animation keys, by layer `id`, with an actual `role`: `connector`, `emphasis`, `signal`, `artwork` or `decoration`.
- Deletion test during review: if removing the motion loses no current information, causality, action or relevant emotional change, it is decoration, not principal-picture motion. Decorative keys may remain for finish without a principal `motion` declaration.
- Every `arrow` is a directed connector (`role: "connector"`, `directed: true`); a plain relationship may use an undirected `line` — do not imply causality with an arrowhead when the narration only establishes association.
- Connectors declare a concrete `relation`, `directed`, and `source`/`target` as `{layer_id, x, y}` object-local anchors (not copied screen coordinates), on actual visible objects. A connector with `motion` or effective animation must bind `event_id` to its own supported `relationship` event; a fully static connector may omit `event_id` but earns zero principal-motion credit.
- Author real connector geometry to agree with those anchors, including nested group transforms: at its completed state it must begin at the source and finish at the target in the declared direction. Keep it attached as either object moves, rebind after an object is replaced, re-author it when a 9:16 layout moves them, and remove obsolete connections.
- Avoid ambiguous branching, unexplained crossings and paths through faces, important details or captions; a necessary graph intersection must stay intelligible.
- Only supported animation: `arrow`/`line` draw progressively; a `path` is drawn completely and its `progress` keys do not create a draw-on.
- Plan the edit across shots as well as within them: establish a relationship, isolate a meaningful detail, reveal alternatives, regroup them into an explanation, return to an actionable scene. This is an example progression, not a compulsory template. Preserve visual anchors across a build, then change focal scale, representational mode or relationship when the idea changes; a border/title animation around an unchanged subject does not count. Brief signal displacement may punctuate an actual idea change, must stay out of the caption band, and does not count toward semantic-motion coverage.
- For a reference-led revision, record a small mechanism matrix: source time → observed sequence → new semantic use → new sample time. Use temporally adjacent frames to distinguish a diagram drawing itself, a destination being replaced, a pose/prop changing state and a hard cut.
- Runtime limits: the bundled runtime accepts `style: B3` with authored numeric paths, rounded shapes, group transforms, separate layers/poses, progressive line diagrams, z-order occlusion, continuous audio and semantic captions. It does not infer pose changes from a flat image, morph paths, rig a gait or choose useful scenes automatically.
- Representative sample duration: the user-requested length, normally 20–30 seconds, with local character/prop/scene action, narration, semantic captions, SFX and restrained finish.

## Sound

- Carry the complete original voice and actual aligned times forward; retain accepted audio at native rate and never revoice it for animation timing.
- Restrained original or licensed action SFX timed to real events below the narration. Signal noise is an accent, not a default soundtrack.
- Never add click SFX on shot cuts.
- Under the `styles/b3-retro-tv/scripts/b3_crt_engine.py` production lock: a 60 Hz broadcast drone and at most 4 sparse story-motivated horror SFX cues triggered on exact `WordBoundary` cues.
- Each shot's ledger records the SFX cue alongside spoken idea, start/end, focal subject, state progression, affected layers, local timing/pivots, ground/contact anchors, occlusion order and the connection to the next shot.
- Reference comparison listens to the actual mix for intelligible unchanged native-rate voice, motivated material-aware SFX, balanced beds and clean joins; compare pacing and sound function rather than requiring the sample's voice vendor or copying its track.
- No creator watermark by default.

## Best for / not for

- Best for: explanatory storytelling on a dark field where relationships, state changes and information progression carry the meaning (progressive diagrams/connectors, object/screen state changes).
- Best for: stories with a featured animal designed as an appealing, story-specific character; the dog-behavior example exists but is explicitly not a template for every story.
- Best for: rich dark-field/night storytelling in the night-signal family, and for surveillance inserts or brief signal interruptions when the current sentence and tone call for them.
- Not for: gentle explainers into which a horror voice, red warning, CCTV inset or full-screen glitch would be imported only because the reference uses them elsewhere.
- Not for: work that reduces B3 to colored flowchart boxes.
- Not for: stories that depend on a rigged gait, path morphing or automatic pose inference, which the runtime does not provide.
- Not for: camera-only or CRT-noise coverage standing in for local action.

## Hard rules and negative constraints

- B3 uses zero AI raster image calls. Apply these decisions only to B3; preserve A/B1/B2.
- Never reduce B3 to colored flowchart boxes and never add click SFX on shot cuts.
- Under the `styles/b3-retro-tv/scripts/b3_crt_engine.py` visual lock: target 100% stark monochrome white/slate/red psychological horror pictograms (night house windows → armchair CRT static → `RULE 01` remote prohibition → CRT white-noise snow → `CAM 00` hallway silhouette → pulling cord → bricked wall reveal), with ZERO rainbow color bars, ZERO colored server-rack flowcharts, ZERO clicks on shot cuts and ZERO machine-gun text bursts.
- Global pan, CRT noise or another frozen dog/human pose is not evidence of local action. Camera-only fixed-pose footage fails the motion gate even if it decodes and its captions align.
- Wrong targets, false direction and unrelated filler fail even when geometry/pixel checks pass or capability is limited. Normal restrained signal styling remains legal without counting as semantic action.
- Unregistered marks cannot silently disappear from the review inventory; relabeled decoration cannot be credited as principal action. No connector is required when the idea is clearer without one.
- A legacy project without a semantic plan may still produce an explicitly pending technical candidate, but it cannot pass B3 acceptance. New production must author the plan proactively; a custom project-local renderer must preserve the contract and provide equivalent evidence.
- The independent reviewer must watch every submitted continuous audible shot at normal speed and inspect the actual final MP4 — not stills, contact sheets or plans — and review every declared event, every graphic and visible-inventory completeness. Each event and graphic needs `status: "pass"`; unknown, failed or incorrectly directed/meaningless items block acceptance even in `limited` capability mode.
- Event observations must fall inside actual encoded frames of that shot: the exclusive shot/video endpoint is not a frame, so finish the event early enough to retain a real result frame. A prefix that cuts off the action or its result stays pending until extended.
- Geometry establishes only that declared endpoints agree with declared objects/anchors; pixel change, a completed ledger and a review template are not acceptance.
- Reference priority is explicit user choices → original reference video's visual effects → accepted implementation examples. An accepted sample does not become a replacement visual authority merely because it was made later.
- The public pack contains accepted original implementations, not the original channel's frames or clips; no redistribution permission for the study video is asserted. Use individual frames rather than the labeled browsing collage as image references.
- References are visual study, not a reusable soundtrack, borrowed scene assets or mandatory plot. Keep privately supplied source excerpts out of public output unless redistribution rights are verified; installing the pack grants no permission to publish a user's private media.
- Missing private-original access limits claims of exact source fidelity; record direct source comparison as missing evidence rather than claiming exact replication. Do not infer smoothness from stills or claim exhaustive replication after inspecting a few windows.
- Keep editable assets, event ledger, source/license records, exact audio fingerprints and the sample review checkpoint in the project. After delivery, stop for user review: no full film, README/gallery changes, external generation costs or publication without the corresponding authorization.
- Shared with B1–B3 ([reference-effect acceptance](../../references/b1-b2-b3-reference-acceptance.md)): in a complete production toolchain, target a result comparable to the selected public sample; a host or model name does not establish capability. A genuine capability shortfall may produce a disclosed limited best effort, never a sample-equivalent pass; `limited` must record `capability`, `observed` evidence and `impact`, and must not be selected merely because the work is hard.
- Shared with B1–B3: the independent B3 style checks are `silhouette_design`, `semantic_action`, `graphic_inventory`, `contact_occlusion`, `composition_editing`, `television_finish`, `typography_captions`, `timing_pacing`, `sound`, each with in-shot timed observations citing that shot's continuous clip; `baseline_comparisons` must cite `b3-tv-night-signal` and `b3-tv-dog` (plus `b3-native-portrait-2026-11-13` for portrait). In `limited`, only style-effect checks may record an observed `unmet`; typography/captions, timing/pacing, sound and B3 graphic inventory still require a real pass.
- Shared with B1–B3: an independent reviewer identity must differ from the production author; generated review templates start unknown and are filled only from actual inspection. Sample visual review and actual user approval stay separate.

## Formats and ratios

- The semantic-line and purposeful-motion contract is required for new B3 shot planning and independent review in both 16:9 and 9:16.
- The [native portrait contract](../../references/b1-b2-b3-native-portrait.md) applies whenever height exceeds width, shared with B1–B3. It repairs phone-size typography, native composition and review; it does not turn B3 into a poster opening or require caption micro-animation.
- Design plane: 1280 units wide, height `1280 × outputHeight / outputWidth` (about 2275.56 for 9:16). Uniform output scaling preserves proportions; changing width/height or shrinking a whole landscape scene does not create a native composition.
- Approved internal 10-second native portrait effect reference: [styles/b3-retro-tv/assets/b3/portrait-approved-2026-11-13.mp4](./assets/b3/portrait-approved-2026-11-13.mp4) with its [scope/fingerprint manifest](./assets/b3/portrait-approved-2026-11-13.json). It preserves the original dark field, white/gray artwork, local action and restrained CRT character in 9:16. Acceptance covers that exact clip, not unseen full films or future outputs.
- Portrait safe-area defaults: left .06, right .12, top .08, bottom .18 of the native stage; allowed ranges left .04–.30, right .08–.30, top .04–.30, bottom .12–.30, with each opposing pair totaling no more than .50. These are engineering guardrails, not platform-certified margins.
- Every shot registers a native `portrait` descriptor: `intent` (at least 12 characters, describing the actual native decision), optional `background_ids`, and `regions[]` with `id`, `role` (`actor`, `prop`, `information`, `contact`), `layer_ids`, `region` and `intent`. Regions must stay inside the computed picture-safe bounds, with their bottom no lower than `caption.band_top - 24`.
- Caption placement: the preset centers captions at the safe rectangle's bottom minus `font_size × .75 + 16`; `band_top` is that center minus `font_size × .5 + 18 + 48`.
- Layer, shot and region IDs: 1–96 ASCII letters, numbers, underscores or hyphens, starting with a letter or number. Every rendered leaf other than an explicitly registered scene background needs region coverage, and every motion-bearing layer must be covered.
- Portrait review: the same independent reviewer watches the complete submitted encoded scope at 1× speed in a 320–480 px-wide phone-size viewport, preserving the native aspect ratio within 1 px, and records `portrait_viewing` plus per-shot `portrait_checks` (`native_composition`, `caption_readability`, `action_visibility`, `platform_safe_area`). Landscape review cannot be reused as portrait acceptance.
- A genuinely user-approved portrait caption override stays within 64–96 design units (16–24 px at a 320 px display width); a language fallback alone does not authorize a size change.

## Files to read

- Entry: [styles/b3-retro-tv/references/b3-television.md](./references/b3-television.md)
- Style references: [styles/b3-retro-tv/references/b3-semantic-motion.md](./references/b3-semantic-motion.md), [references/b1-b2-b3-native-portrait.md](../../references/b1-b2-b3-native-portrait.md), [references/b1-b2-b3-reference-acceptance.md](../../references/b1-b2-b3-reference-acceptance.md)
- Shared references the B3 sources point at: [references/autopilot.md](../../references/autopilot.md), [references/autopilot-runtime.md](../../references/autopilot-runtime.md), [references/autopilot-production-qa.md](../../references/autopilot-production-qa.md)
- Scripts: [styles/b3-retro-tv/scripts/b3-graphics.mjs](./scripts/b3-graphics.mjs), [styles/b3-retro-tv/scripts/b3-semantic-motion.mjs](./scripts/b3-semantic-motion.mjs), [styles/b3-retro-tv/scripts/b3_crt_engine.py](./scripts/b3_crt_engine.py)
- Assets: [styles/b3-retro-tv/assets/b3](./assets/b3) — [reference manifest](./assets/b3/reference-manifest.json), [accepted implementation board](./assets/b3/accepted-implementation-board.jpg), [public showcase manifest](./assets/b3/public-showcase.json), [night-signal sample](./assets/b3/public-showcases/b3-tv-night-signal.mp4), [dog sample](./assets/b3/public-showcases/b3-tv-dog.mp4), [approved portrait clip](./assets/b3/portrait-approved-2026-11-13.mp4)
- Preview image: [assets/style-previews/b3.jpg](../../assets/style-previews/b3.jpg)
- Examples: none listed in `styles/index.json` for this style
- Index card: [STYLE.md](STYLE.md) · resolve with `node scripts/style-index.mjs show B3`

## Source of truth

This file is a derived, human-readable summary of [styles/b3-retro-tv/references/b3-television.md](./references/b3-television.md), [styles/b3-retro-tv/references/b3-semantic-motion.md](./references/b3-semantic-motion.md), [references/b1-b2-b3-native-portrait.md](../../references/b1-b2-b3-native-portrait.md) and [references/b1-b2-b3-reference-acceptance.md](../../references/b1-b2-b3-reference-acceptance.md), with quick facts taken from `styles/index.json`. Those reference files and the index remain authoritative; where this summary and a reference differ, follow the reference.
