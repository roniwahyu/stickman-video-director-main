# B10 · Slice of Life

> A faceless, rounded, solid-white simplified figure acting inside a unified 2D illustrated space, in either a cool night palette or a warm everyday-life palette; the two tones are equal branches of one style, not a base image with a filter applied. It is produced by project-local drawing and animation code (Python 3, Pillow, NumPy, SciPy, FFmpeg/FFprobe) with a single semantic cue timeline that drives acting, props, captions and sound. Narration is off by default; captions, music, Foley and ambience are not. Both 9:16 and 16:9 are composed natively and reviewed separately.

## Quick facts

- Engine: B · Code Engine
- Aliases: Slice of Life
- Module: `styles/b10-slice-of-life/`
- Entry reference: [styles/b10-slice-of-life/references/b10-scene-storytelling.md](./references/b10-scene-storytelling.md)
- Preview image: [assets/style-previews/b10.jpg](../../assets/style-previews/b10.jpg)
- Shared packs: `core`, `b-runtime`

## Visual identity

- Character: faceless, rounded, solid-white simplified figure. Head-to-body, torso and upper/lower arm proportions stay stable, joints bend naturally, the outline is clean. It must not degenerate into a thin black line figure or gain extra facial features.
- Build the body as a complete outline first, then apply a restrained glow. Avoid shoulder-neck seams, broken limb blocks and a blurred mass.
- Two tone variants, each with layers that must be preserved:

| Variant | Scene and character material | Layers that must be preserved |
| --- | --- | --- |
| Cool night scene | Deep blue/near-black scenes, cold-white solid character, pale cyan rim soft light, local screen light | Separation of near, mid and far planes; correct occlusion between character and bed/phone; character and space stay readable when the ending darkens, with no black tail |
| Warm everyday life | Warm walls, wooden furniture and everyday props, soft-white solid character, low-intensity warm-white glow | Contrast between warm interior and dark window outside; shadows have support and spatial distance; the top caption mask stays restrained and must not grey out wallpaper and pendant lamp |

- New scenes are drawn natively with the same 2D illustration method: clear geometric outlines, a limited tonal range, a moderate amount of material detail and soft local light. The story may move from night to day, but character identity and brushwork stay consistent.
- Avoid photorealistic photo collages, heavy 3D materials and meaningless neon.
- Landscape: protect character focus first, then arrange the environment. The background establishes time, place and necessary cause and effect; it must not be padded with a second room, living room, furniture group or outdoor panorama unrelated to the story, and props must not be deleted until the character huddles in a corner.
- Environmental completeness is accepted together with character focus: unified wall material, fabric folds, floor/furniture layers and sourced soft light and shadow, receding at lower contrast but still recognisable at actual playback size. Removing clutter is not equivalent to large flat or gradient walls.

## Character design

- Fixed bone lengths, hip/foot support, and shared local grip points for hands and props.
- Design the complete pose first — head, shoulders, torso, pelvis, knees and feet — then solve the necessary hand/foot contacts. A few wrist coordinates plus IK may not stand in for the whole performance.
- Contact targets must be reachable: move the body or adjust the pose rather than silently clamping a target beyond reach, which produces missed objects, stretched limbs or flipped joints. Choose a stable elbow/knee bend branch and interpolate angles continuously.
- A sitting pose fits the chair or bed surface; standing up means supporting first, then placing the feet, then standing steady. Once standing, feet do not slide and the torso does not stretch.
- Weight bearing passes to the whole body: shoulders, pelvis and supporting leg take part in lifting, backing off and losing balance; only the forearm or the foot may not move while the body hangs unsupported.
- Arms start from a real support or rest pose (hip side, leg, tabletop) and run preparation → reach → grip → use → release → recovery. Long-held elbows, stiff outstretched arms and empty waving are not performance.
- The hand touches the prop first and then drives it; release only after the prop has landed on a supporting surface; a two-handed carry grips steadily with both hands at once.
- Fine contacts such as plugging in a cable must show "not connected → hand-held approach → port engagement → state feedback" in the actual encoded picture. A fading-in cable, hint text or sound cannot substitute for the plug-in action.
- Grip, contact, occlusion and light effects follow the same transform; independent free tweens that create clipping, floating or slipping are not allowed. White patches must not be used to hide clipping.

## Typography and captions

- Captions carry the main-language narrative by default. Bold weight, outline/shadow and a small amount of semantic keyword colouring or soft glow comparable to the samples; brisk entry, then settle; key actions may get a very small scale pulse; the ending fades out by meaning.
- Arrange by sense groups, at most two caption lines. Do not mechanically apply B1's single-line style.
- Keep phrases, proper nouns, modifiers and object relationships. For a long sentence, re-segment it first and then adjust the font size; do not truncate by a fixed character count and do not shrink text into unreadably small type.
- Measure the safe area with the actual glyphs. Usually show only one current semantic card; do not stack several long paragraphs on screen.
- Prominent legibility is a hard requirement: check the encoded glyphs at actual phone size. Body text and semantic keywords need a clear size/colour hierarchy and controlled outline and shadow. Entry is brisk and forceful, settles after limited emphasis, and does not keep bouncing.
- The Planting V3 nominal sizes of about `72–128px` in a 1080-wide output are an appearance example only; do not turn that font, English, pixel values or gold colour into a fixed template.
- Glyphs must keep a safe area during entry and emphasis and must not cover the character or key events.
- Other languages keep the same typesetting and motion quality. Poppins is the Latin reference font and cannot be assumed to contain Chinese glyphs; for the target script verify font coverage, a legitimate source and the necessary licence, and check the actual render for missing glyphs or tofu boxes, punctuation, weight, line breaks and keyword colouring.
- With no narration, captions are determined by visual cause and effect and reading time. When the user explicitly requests narration, align to the actual pauses of the confirmed voice and keep all three sound layers and the action complete.
- The default caption language is not specified in this style's references.

## Motion, camera and pacing

- The motion, gait and camera standard is mandatory reading and applies to landscape and portrait, all languages and new scenes. For each segment write trigger → preparation → body/prop action or contact → visible consequence → reaction/choice → recovery, and only then arrange captions, shots and sound.
- Failure, missing out, pain, giving up and choosing again must change body posture, prop state or spatial relationships. With the text removed, the main events should still be understandable.
- Repeated behaviour must bring escalating results; reactions differ in speed, weight and pause. Not every keyframe drifts slowly and evenly.
- Reserve readable time for the preparation, contact and result of key actions. Do not use a cut to hide an untenable pose or a teleport.
- Walking is a continuous weight-bearing process: mark the real walking intervals, the alternating support foot and the footfall points, then build the continuous root/pelvis trajectory and leg poses.
  - Move forward continuously; the body trajectory does not reset speed to zero at every half step, footfall or swing apex, and separate ease-in/ease-out per footfall is forbidden.
  - Separate support from swing: the support foot bears weight before lifting, the swing foot has ground clearance, passes the other foot and lands, and the centre of gravity hands over. Both feet sliding, crossing or tangling legs and repeated squat-jumps are not allowed.
  - The sole rolls: landing, sole weight bearing and toe-off around the actual toe. Two ever-horizontal sliding feet are not a gait.
  - Knees and pelvis move together: moderate knee flexion to absorb landing, no deep squat throughout, no sudden knee lock or flip, no frozen pelvis forcing the legs to reach the ground.
  - Starts and stops are complete: a start has a weight shift; a stop settles speed and swinging leg together into a stable weight-bearing pose, with arms and upper body settling afterwards.
  - Footfalls, splashes, ground shadows and Foley align to the same real contact moment and position.
- Story rhythm: from 0–1 seconds go straight into a visible desire or conflict with the character already doing something. No opening on an empty scene, a title card or a slow push-in where nothing happens.
- Establish the behaviour and its cost, escalate the consequences step by step, then have the character make a choice. Shot changes serve information and action; captions, numbers, pointers, zoom or light effects cannot substitute for story-picture progress.
- Each beat states trigger action, body/prop change, visible consequence, captions and sound cue. A repeated action must bring a new visible cost; the same sliding loop cannot serve as a whole segment.
- Action has preparation, contact/effort, result and a brief pause; long held hands, empty waving, uniform slow drift and endless breathing cannot serve as the main performance. A pause exists to let viewers read the result and its reason must be stated in the timeline.
- The ending delivers the choice made in this story, the text has reading time, and scene and character are still visible. The samples' roughly three-second ending reading rhythm can be carried over, verified against the actual copy; do not hard-lock a new film to 16 seconds and do not copy B4's single-image duration rule.
- Micro-animation comes from the story: gaze shifts, nods and reactions, fingers and on-screen content, steam fading with state, fabric and bedding occlusion, phone vibration, local hint lines. Every main segment has at least one visible and meaningful body or prop event.
- Local hint lines have a clear object and a disappearance time. Unrelated full-screen flashes, whole-frame shake and permanent motion decoration do not count as action.
- Camera: establish the complete action space, then use limited push-ins, follow shots, reaction close-ups or detail inserts, and return to a readable spatial relationship. A static shot can be valid. The camera must not drift every second or replace the character's action.
- Framing has a concrete task: wide/full-body shots convey character, support and target; contact inserts show how the hand approaches, uses and releases an object; consequence/reaction shots show the state change and the response. Do not force a round of framings into every segment or manufacture rhythm by adding cuts.
- Push-ins and pull-backs have starts and ends and settle once in place. Endless slow continuous drift and camera dynamics used to offset flat character action are excluded.
- Cuts preserve cause and effect and direction: arm ownership, target and action direction stay identifiable in a contact close-up, and landing, putting down and releasing must not be hidden by a cut.
- Passage of time and key state: when time, temperature, battery level or another state determines the consequence, make the key information large, clear and given units and semantic context, readable at normal speed and phone size. Use clear before/after states, limited transitions and sufficient hold time, with environmental change and physical consequences corroborating each other. A counter that moves while the result appears from nowhere is not enough, and repeated black flashes or day-night cycles are not showmanship.
- Planting V3's prominent `DAY 1 → DAY 2 → DAY 3` and three-cell progress indicator are confirmed examples; three days, a sun/moon or a plant are not required. Cue cards stay separate from the main captions, the character's head, the action path and key props.

## Sound

- B10 defaults to no narration, but it is not a silent film. Without a user request, do not automatically add Brian or other narration, and do not delete BGM, action sound effects or ambience because there is "no narration". Mark `voice_over=false` explicitly; the other sound layers must not be omitted.
- Picture and sound share one cue timeline: action triggers, contact moments, local lines, information changes, caption emphasis and sound events all derive from the same semantic nodes.
- Music is arranged as establish, build, pause and ending, giving way at key contacts. Action sound effects match the material and are not overdone; ambience only maintains the space.
- A continuous music bed cannot cover missing Foley, and sound must not be added at random to every text pop to increase the count.
- Existing reference music and sound effects are reused and archived per version. New stories are arranged for new actions on the same kind of reference timbre, rhythm and mood; external audio follows the B-mode rules for finding music, verifying the actual licence in use and recording source and attribution. A "the program calls it original" claim alone is not a platform rights-clearance promise.
- Deliver the finished video plus aligned stems, cues and provenance records. Only playback where the complete original mix is unchanged may record existing stem limitations under the original-audio reuse conditions in the acceptance file, without claiming stem-level reproduction.
- Acceptance requires a full-range listening record of the final encoded audio track, plus measurements bound to that output recording integrated LUFS and true peak. Values meeting a standard do not equal listening quality meeting a standard. No target loudness values are specified in this style's references.

## Best for / not for

- Best for: short stories about daily habits, choices and consequences, attention and growth — topics explainable through concrete behaviour.
- Best for: one character, one complete space and a small number of useful props, changing scenes only as the story requires.
- Not for: a collage of material with no cause and effect, or a story told by captions and counters while the character and scene make no progress.
- Not for: replaying the samples' dining table, bedroom, phone scrolling, time or temperature values or original copy, and not for mechanically reusing the numeric values, colour schemes or plots of the Rain Station V3 and Planting V3 references.
- Not for: narration-driven explainers by default, and not for B4's single-image duration rule.
- Not for: one-click publishing claims. Publishing waits for a separate user instruction and does not carry over to B7–B9.

## Hard rules and negative constraints

- Produce only the size the user requested. Cropping a portrait film, stretching it or widening an empty background to impersonate a landscape version is not allowed.
- Never use a tiny corner number or unreadable HUD as the main performance, and never let the time/state panel cover the head, arms, props, key contact or captions.
- Never cut away to hide a failed action, lost support, a teleport or a prop passing through a hand.
- Never silently clamp an unreachable contact target and never flip joint branches; never restart easing at every half-step.
- Never let a character's feet slide, sink through the ground or keep swinging after the root has stopped.
- Never use uniform slow drift, decorative jitter or permanent motion decoration to fill rhythm.
- Never keep the caption bouncing continuously, never hard-cut whole sentences as static captions, and never shrink a long phrase into unreadability.
- Never add narration automatically, and never omit music, Foley or ambience because narration is absent.
- Never fabricate a review, never auto-fill `pass`, and never treat technical checks, still frames, contact sheets, waveforms, source-layer monitoring or a previous version's playback as the continuous review of the current encoded file. Unchecked items stay `not_checked` and are listed as blockers.
- Never treat the user's approval of the Rain Station V3 or Planting V3 pictures, an old version's feedback or the absence of new feedback as approval of a new video or of the final audio track.
- Never mark the old landscape versions as passing to the same degree as the latest portrait versions, and never show them in the README as formally qualified samples.
- `autopilot.mjs init --style B10` has no B10 dispatch: do not fake that command and do not fall back to B1.

## Formats and ratios

- Native composition in both 9:16 and 16:9; each actually delivered size is measured and reviewed separately. Checking one size does not cover the other, and a size that was not requested may be marked `not_requested`.
- Bundled references, all 16 seconds at 60fps: portrait dark V20 and warm V7 at 1080×1920; landscape dark V5 and warm V1 at 1920×1080, each preserving the corresponding portrait story and original audio track.
- Portrait dark V20 is a local plug-in and two-line ending revision of the original V18; V19 first corrected the ending captions under the at-most-two-lines rule, V20 then completed the handheld plug approaching, inserting into the phone and the charging feedback. Original V18 and V19 are archived in full.
- Landscape dark V1 is kept as a counterexample (two-room panorama too busy, character not standing out, superfluous right-hand living room). V2 was asked to keep revising because the background was too monotonous, V3 added bedroom material and light and shadow, V4 widened the view outside the window and made the night-to-sunrise change clearly visible, and that composition is confirmed; V5 keeps it and locally completes the plug-in.
- The four bundled references completed full-speed picture and final-audio review and were accepted for publication on 2026-12-10; fingerprints and reviews are in `styles/b10-slice-of-life/assets/b10/release-readiness.json`. New adaptations still require independent acceptance against the actual output.
- The review template records `reference_format_status`, `requested_formats` and `unrequested_formats`; where no latest 16:9 approved baseline exists, record `reference_format_status=unapproved_native_adaptation`.
- Caption and time-cue readability is checked in a phone viewport whose short side does not exceed 480px, which exposes phone reading problems and does not fix the finished-video resolution.

## Files to read

Style references (authoritative):

- [styles/b10-slice-of-life/references/b10-scene-storytelling.md](./references/b10-scene-storytelling.md) — entry production standard: references and scope, story and rhythm, shared visual language and the two tone variants, character/props/micro-animation, captions, passage of time, sound default exception, native ratios and delivery.
- [styles/b10-slice-of-life/references/b10-performance-direction.md](./references/b10-performance-direction.md) — mandatory motion, gait and camera standard, prominent short semantic captions, key passage of time, required review record, confirmed supplementary references.
- [styles/b10-slice-of-life/references/b10-scene-storytelling-acceptance.md](./references/b10-scene-storytelling-acceptance.md) — the six hard acceptance gates and their evidence requirements.
- [styles/b10-slice-of-life/references/b10-scene-storytelling-review-template.json](./references/b10-scene-storytelling-review-template.json) — the review template the gates are recorded in.
- [styles/b10-slice-of-life/references/b10-installed-workflow.md](./references/b10-installed-workflow.md) — installed production workflow, inputs, execution limits, review and handoff.

The JSON review template (`schema: b10-native-review/1`, `template_only: true`) encodes, all starting at `not_checked`:

- Identity and binding: `style`, `display_name`, `variant`, `language`, `ratio`, `scope`, `output` (file, sha256, duration, width, height, fps) and `reference` (id, file, sha256, variant, ratio, `reference_format_status`, study method/ranges/observations/evidence, known approval scope).
- Layout: `requested_formats`, `unrequested_formats`, `native_layout` (logical canvas, method, safe areas, evidence).
- The six `checks` — `story_progress`, `character_contact`, `scene_native_layout`, `caption_language_motion`, `audio_sync_mix`, `encoded_continuous_review` — each with `verdict`, `findings` and `evidence`.
- `semantic_beats` covering 0 seconds to the end, each with trigger, action, consequence, caption ids, audio cue ids, picture-progress evidence and verdict.
- `contact_review` plus `contacts` (start, end, contact_time, actor/object, before, contact, after, verdict, evidence).
- `captions` with `maximum_lines: 2`, semantic-break and glyph reviews, `font_sources` (file, sha256, source, licence evidence), per-event motion (entry, settle) and per-event `readability` with real glyph bounds, plus a phone-size `readability_review`.
- `audio` with `voice_over: false`, voice-override instruction and evidence, music/effects/ambience files with source, licence evidence and attribution, `ambience_review`, `stems_review`, `aligned_stems`, `cues`, `measurements` (integrated LUFS, true peak) and `preservation_review` with `preserved_audio_fingerprints`.
- `playback` and `listening` records, each with method, reviewer, normal-speed flag, ranges, observations and evidence.
- `performance_review` (events with preparation, action, consequence, recovery), `locomotion_review` (segments with support transfer, foot roll, root continuity, limb naturalness, start/stop), `camera_review` (shots with framing, motivation, readable detail, contact continuity, contact ids) and `time_passage_review` (segments with viewport, escalating states with unit and bounds, legibility, environment and consequence correlation, transition, overlap review).
- `preserved_artifacts_and_checks`, `technical_reports`, `issues`, `blocking_items`, `user_acceptance` (starts `not_reviewed`) and `publication` (starts `not_authorized`).

Shared packs: `core` and `b-runtime` (autopilot runtime, sound system, production QA, B audio library, delivery completeness, music sourcing). Assets: `assets/b10/` (dark-v18/v19/v20, warm-v7, landscape-dark-v1 to v5, landscape-warm-v1, performance-rain-v3, performance-seed-v3, reference-index.json, release-readiness.json). `styles/index.json` registers no style-specific scripts, examples or tests for B10.

## Source of truth

This file is a derived summary of the B10 reference files listed under "Files to read". Those reference files, together with `assets/b10/` and `styles/index.json`, remain authoritative; where this summary and a reference disagree, the reference wins.
