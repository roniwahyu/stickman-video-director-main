# B7 · Pixel Theater

> A pixel-theater look: white thin-line stick figures with round white heads, drawn on a low-resolution logical canvas with integer-aligned pixels and nearest-neighbor integer upscaling, restrained dithering and scene-specific palettes. Scenes, actors, accessories, typography and animation are all drawn with code; image or video generation models must not be used to replace the look. A project-local deterministic renderer produces it (the accepted implementation used Python/Pillow plus FFmpeg); the reference pack supplies drawing primitives, not a universal B7 engine, and `style: B7` is not enabled in the shared Autopilot CLI. Causal, contact-driven acting, story-adaptive music and a short reflective typewriter ending are part of the default finish.

## Quick facts

- Engine: B · Code Engine (pure code; no API image generation)
- Aliases: Pixel Theater
- Module: `styles/b7-pixel-theater/`
- Entry reference: [styles/b7-pixel-theater/references/b7-pixel-theater.md](./references/b7-pixel-theater.md)
- Preview image: [assets/style-previews/b7.jpg](../../assets/style-previews/b7.jpg)
- Shared packs: `core`, `b-runtime`
- Examples: none listed in `styles/index.json`
- Summary (index): "Pixel theater with preserved pixel geometry, causal contact and story-led sound; pure code, never an image-generation fallback."

## Visual identity

- Low-resolution logical canvas, integer-aligned drawing, nearest-neighbor integer upscaling. Accepted 16:9 example: 320×180 logical enlarged 6× to 1920×1080. Approved portrait reference: natively recomposed at 180×320 and enlarged 6× to 1080×1920.
- Restrained pixel dithering, coherent shadows and scene-specific palettes. Different locations and emotional states may use different colors while actors remain identifiable.
- The same pixel identity, bone geometry and accessories are preserved when the stage is rearranged for another ratio.
- Avoid smooth vector edges, blurred resampling, smeared pixel rotations and inconsistent pixel sizes.
- Do not import B3 CRT/scanlines, B4 white gloves or compulsory horror.

## Character design

- White thin-line stick body and limbs, round white head, simple black facial features; keep the approved head/body ratio, line weight, limb lengths and pixel grid. Explicitly not a solid white human model and not a B4 character.
- Every character carries 1–2 small, meaningful garments/accessories chosen from occupation, setting and script. The visible stick silhouette is preserved and each accessory stays attached to its actual body part throughout motion. Approved examples: chef hat + small apron; doctor forehead mirror + small medical bag; courier cap + satchel. The oversized U-shaped stethoscope was rejected.
- Measured baseline, in logical pixels:
  - Body: white 1-pixel limb core; right-offset 1-pixel shadow `#0c101c`; far limbs `#c7cbd2`.
  - Head: outer radius 5, white inner radius 4; head outline and lettering shadow `#080e1c`.
  - Geometry: torso 12; shoulder-to-head anchor 8; each leg segment 9; each arm segment 7.3. Continuous geometry is solved before rounding to the drawing grid.
  - Rest/contact: resting feet near hip `x±2`, ground 17.85 below hip, knees slightly outward. Moving and leaning poses keep bone lengths fixed and use explicit world-space foot and object-contact targets.
- `make_pose` in the bundled primitives supports named anchors and fixed-length IK; it does not supply walk timing, accessories, scenery, speech, music or a universal B7 CLI.

## Typography and captions

- Bundled variable-width 7-row bitmap alphabet, 1-pixel inter-character gap, diagonal shadow offset `(1, 1)` at scale 1; cream `#fff0cc` with restrained teal `#71c4c0` emphasis. No OS-font fallback.
- Crisp pixel typography that shares the scene's grid. Functional object text must stay readable at the intended small playback size, not only at 1080p. Pale/white `CONTINUE` on a dark blue-gray button cap is the accepted contrast example; that button and color are not mandatory in every story.
- At most one subtitle line, segmented by meaning and actual voice pauses. Preserve phrases, names, verbs and necessary objects, and word order. Split at a new semantic boundary when too wide; no fixed word-count chunks, automatic wrapping or squeezed microtype.
- Landscape benchmark (320×180): caption baseline top `y=165`, single line, total drawn width including shadow ≤ 292.
- Portrait (9:16): target about 60% of frame width, hard maximum 65% including glyph bearings and the complete shadow/outline, at least 17.5% clear width on each side, drawn box centered within half a logical pixel. Keep the selected type size; do not stretch the frame or shrink glyphs to fit.
- Approved portrait V3 measurement: maximum actual drawn width 110/180 logical pixels (61.1%) including shadow, leaving 35 pixels per side (19.4% each); at 6× output that is 660/1080 pixels with 210 per side. A 65% cap is 117 logical pixels; the sample renderer uses a conservative 116-pixel limit. The 7-row glyph size is unchanged from the preceding preview.
- Show important actions and states in the picture instead of labeling every object. Necessary choice letters, signs and controls are valid. Captions carry speech; do not duplicate the same line in a bubble and a subtitle.
- Keep shadows, hands, calendar pages and highlights off essential letters during their reading interval.
- Reserve a high-contrast safe band and validate the burned-in result, sidecars and small-view legibility; dithering and background action must not compete with captions.
- Multilingual: the bundled Latin alphabet is not a complete multilingual font. Supply a suitable licensed pixel font or explicit glyph map; missing characters must produce a visible error, not be dropped, replaced with boxes, or silently rendered in Noto Sans. Record any user override and test its glyph coverage, contrast, grid and safe area.

## Motion, camera and pacing

- Story shape: visible goal → escalating obstacle/consequence → payoff or changed state. Preserve approved wording and translate abstract ideas into understandable objects and state changes without inventing contradictory plot events.
- Per beat, record the spoken cue, focal action, anticipation, contact/trigger, object response, character reaction, settling time and next state. Richness comes from causality and staging, not from random particles or moving everything at once.
- Beat mechanics: establish the relevant object/choice with a clear focal point; animate a readable performance (reach, hesitate, offer, turn, recoil, press, look, refuse); let the object or environment respond, then show a short reaction/payoff, with secondary motion following the same force or event at purposeful offsets.
- Framing progression: establish context → isolate an important control/prop in close-up → show its trigger → return to the consequence/reaction. A cursor may click a close-up control when the visual metaphor motivates it, with acceleration/status changes beside it. Vary staging and shot scale before inventing more body motion.
- Anti-Single-Shot Lock: every B7 film stages at least 4 distinct `320×180 -> 6×` integer pixel scenes/macro inserts (character staging, surreal visual metaphors, or macro interactive button/clock/mirror zooms) and closes with the `EndingPlan` twilight sky typewriter plus `write_ending_keys_wav` keystroke payoff. Never deliver one static distant room hold.
- Inactivity gate: maximum 2.5 seconds of continuous principal inactivity, measured across all beat and cut boundaries from film start to end. Subtitle changes, camera drift, background particles, ambient loops, a blinking cursor, idle blinks and whole-frame zoom do not count as principal action. A developing action may sustain a shot; hard cuts every 2.5 seconds are not required.
- Only the final completed reflection may declare a `reflective_hold` exception: terminal, 2–3 seconds, after settling and the final spoken caption, with an explicit approval record. It does not exempt earlier static shots.
- Walk in clear profile with alternating legs, believable contact and stable planted feet; do not slide front-facing legs sideways. A stopped actor may turn front. Keep elbows and wrists attached, accessories anchored and held props in contact; no duplicate limbs, implausible arm extension or unexplained teleports.
- Simultaneous choices use distinct recognizable objects with clear A/B/C labels or restrained individual emphasis, not several crude stair/path diagrams, and only one dominant movement/emphasis at a time.
- Physically meaningful connected details: wave crests and foam belong to the water body and shoreline with consistent advance/retreat and phase; reject floating loops, shells or arbitrary symbols. Inspect normal playback and suspect frames.
- Localized motion and restrained secondary events keep a scene alive; endless decorative idle loops do not substitute for storytelling, and an illustrated slideshow with a camera wiggle is rejected.
- The timeline is built from actual speech and pauses. The accepted example used an explicitly requested 1.1× whole-film speed-up (pitch-preserving audio with synchronized picture, captions, SFX and music); treat it as a benchmark, not an automatic rate. Any retime needs project authorization, synchronized affected layers and a new timing/legibility check; do not add an unsupported CLI `voice.speed`.

### Reflective ending (required default unless the user overrides it)

- Resolve the story in its own location, then add one short, earned reflection — not a generic motivational slogan, and not the fast-forward quote copied into unrelated stories. No comment/share CTA and no extra quote narration by default. Wait until the final spoken line has finished and keep the original voice unchanged.
- Use the same crisp bitmap lettering at a modest size with clear hierarchy and safe margins. Reveal it character by character like a pixel typewriter, keeping each full line's origin fixed rather than recentering the growing substring. In the 1920×1080 V11 benchmark the overlay works at 640×360, font scale 3, then nearest-neighbor 3×; recompose other ratios. Keep the completed reflection readable for roughly 2–3 seconds.
- After typing, continue a gentle opacity pulse (V11: 42–100%, 1.2-second period); no fast full-screen flashing.
- Keep the final scene alive with a meaningful small gesture or look, anchored feet and fixed bones, plus setting-appropriate motion. No limb morphing, random bobbing or mandatory walking. A user-requested still ending overrides this default.
- Cleared, fitting music supports the gap after speech and the reflection with an audible but restrained lift and a clean ending fade; contextual ambience stays controlled below it. Music and ambience are selected per story — the sample's piano and rain are not mandatory assets.
- The bundled [styles/b7-pixel-theater/scripts/b7_reflective_ending.py](./scripts/b7_reflective_ending.py) helper owns glyph visibility and exact key PCM insertion samples (`EndingPlan`, `key_samples`); feed it project-specific lines, actual frame rate, speech-end start frame and layout. It supplies neither scenery nor music and does not replace the whole-film action ledger.

## Sound

- Voice resolution order: explicit user choice → style default → common fallback. B7 has no fixed narrator; Brian was accepted for the sample story, not mandated for every B7 story. Use the selected native voice without extra performance/style descriptions by default, and reuse approved complete recordings by fingerprint instead of regenerating them to solve a picture issue.
- Multiple voices only for actual story roles, not to split one narrator arbitrarily. New casting requires searching for suitable voices for the genre/role, verifying provider/voice availability and auditioning actual output; search recommendations are not proof of suitability or of permission for paid generation. B4's fixed Brian/secondary-role tuning stays scoped to B4.
- BGM is selected and arranged automatically per story, never a fixed song. Record a short music brief first: genre/tone, pace, emotional turns, role relative to speech, sparse/busy sections and intentional rests. Recognizable game/chiptune music is used when its mood and arrangement fit; pixel visuals do not require relentless 8-bit music.
- Rights: verify each asset's permitted use, attribution, commercial/platform restrictions and source; record title, artist, source URL, license/date and file hash. "Free", "royalty-free" and "popular" are not interchangeable. If no suitable cleared asset exists, explain the gap rather than downloading an unauthorized soundtrack or adding a paid call/subscription without permission.
- Mix: music stays audible but behind intelligible speech, with its level set from the actual voice and musical density, automated ducking and section gains. The later accepted V11 balance uses section/event gains and an audible post-voice lift, not a global master-volume increase; no example's meter reading or source fader value is a universal loudness target.
- Arrangement: entrances, sparse sections, transitions and returns follow the story. Planned silence or a music-only drop must specify which layers stop and their return cue. Do not loop a noisy bed unchanged through the whole film or require every layer to sound at once.
- Causal SFX stay separate from music, with appropriate material, weight, distance and timing for contact, break-up, suction, shutdown, doors, button presses, paper or water. Vary by the actual action; no pop/whoosh on every word, constant alarm or random game bleeps. Foley must support the pictured event, not compensate for a missing one.
- Picture renderer and sound spotting derive contact times from the same event; consequences cannot precede their trigger unless the story explicitly calls for it. No accidental silent opening while a voice is scheduled.
- Preserve clean narration, baseline/VO-SFX and music stems. When changing BGM, replace only the music layer; do not stack a second score over an already mixed master or unnecessarily regenerate picture/voice/SFX. Keep music rights and credit alongside delivery, not burned over essential art.
- Check joins, masking, peaks, loudness, mono and small-speaker translation in the encoded mix; meters and band-limited simulations do not prove listening quality. Record real playback/listening and unavailable checks honestly.
- Ending sound: typing ticks happen only on newly revealed non-space glyphs — not on spaces, not on every pulse, not during the completed hold — and picture and Foley consume one shared frame/sample event plan, including fractional output rates.

## Best for / not for

- Best for: game-like choices and resources, light or dark comedy, occupational stories, emotional fables.
- Not for: Not specified in this style's references.

## Hard rules and negative constraints

- Draw scenes, actors, accessories, typography and animation with code. Do not use image/video generation models to replace this look. A supplied approved bitmap may be reused as reference but must not be falsely described as newly code-generated.
- Not a solid white human model, and not a B4 character. Do not import B3 CRT/scanlines, B4 white gloves or compulsory horror.
- Never deliver one static distant room hold; never recycle one wide shot when a new viewpoint would explain the event better.
- Never make a floating control crush the actor or stretch limbs to reach it.
- No crab-sliding walk, duplicate limbs, implausible arm extension or unexplained teleports.
- No several crude stair/path diagrams under simultaneous choices; only one dominant movement or emphasis at a time.
- Reject floating loops, shells or arbitrary symbols masquerading as waves.
- Reject an illustrated slideshow with a camera wiggle; ambient loops, a blinking cursor or particles do not satisfy an emotional turn.
- Captions: at most one line; no fixed word-count chunks, automatic wrapping or squeezed microtype; no duplicate of the same line in a bubble and a subtitle.
- Portrait type: do not shrink, horizontally compress, drop the shadow or silently change the font to make a long line pass. Semantic resegmentation is the remedy. Keep `fast-forward button` intact; do not make `with a` flash alone or delay the recording to fit captions.
- No OS-font fallback, no silent Noto Sans substitution, and no silently dropped or box-substituted glyphs.
- Keep the approved pixel font, native portrait short-caption rules, causal pixel Foley and reflective ending sound direction; production difficulty is not an exemption from the completeness gate.
- Do not bundle the accepted game's music as a required resource, silently reuse it in future stories, or claim it is currently trending. Never imply a famous game OST is free to reuse.
- Do not stack a second score over an already mixed master; do not loop a noisy bed unchanged through the whole film.
- Never leave an import pointing to the original author's other project. Keep the project self-contained: no dependency on another chat, an ephemeral CDN URL or the original Desktop reference. Copy the primitives and helper into the project for a self-contained renderer.
- Do not add an unsupported CLI `voice.speed`. Do not alter A or B1–B6 while maintaining this module.
- User choices override defaults; do not restyle accepted work silently and do not re-ask accepted choices.
- Never substitute a 20-second preview for a requested full film and do not invent a 20-second cutoff.
- Do not promise automatic aesthetic equivalence from passing technical tests alone; an accepted example cannot guarantee future results.
- Reference films are finished references, never substitute outputs or reusable narration/music assets for a new story. A supplied third-party pixel-video reference may inform timing, anticipation, reactions and layered staging, but its mascot/IP, soundtrack or entire shot sequence must not be copied, and it must not be redistributed without rights.
- Unreviewed or needs-repair findings cannot be promoted to a passing delivery by unit tests. Never batch-fill `pass`, never infer acceptance from silence or a technical pass, and never fabricate review evidence.

### Review gate

- Per-film gate: [styles/b7-pixel-theater/references/b7-review.md](./references/b7-review.md). Run `node styles/b7-pixel-theater/scripts/b7-review.mjs init --video <abs>/final.mp4 --plan <abs>/b7-plan.json --out <abs>/qa/b7-final-v1` (`evidence` is an alias of `init`), then `node styles/b7-pixel-theater/scripts/b7-review.mjs check --evidence ... --review ...`. Node, FFmpeg and FFprobe must be available; the output directory must be new/empty and QA output stays outside the reference directory. Exit 0 with `delivery_ready: true` means the current files and the required recorded review are complete; a nonzero exit blocks a completion claim.
- Plan schema version 1, top level: `schema`, `style` (`"B7"`), `author_id`, `duration`, `require_user_acceptance`, `narration`, `beats`, `captions`, `portrait_layout` (9:16 only), `assets`, `audio_resources`, and `intentional_silence_reason` only when the film intentionally has no audio stream. IDs are unique across beats, captions, assets and audio resources; `final-video` is reserved.
- Beat fields: `id`, `start`, `end`, `intent`, `actor_object`, `before`, `after`, `cue`, `anticipation`, `trigger`, `response`, `settle`, `principal_action`, `sfx` — plus a concrete `no_sfx_reason` when an event intentionally has no sound. Anticipation precedes trigger, response follows it, settling follows response.
- Caption fields: `id`, `start`, `end`, `text`, `drawn_width`, `safe_width`; portrait adds `line_count: 1` and `bounds`. Caption text must match narration in order, ignoring punctuation, spacing and case.
- Creative checks, each needing `status: "pass"` with time-indexed observations: `reference_match`, `principal_motion`, `geometry_contact`, `continuity_story`, `captions_semantics_sync`, `sound_mix_rights`, `ending`. The record also needs `reviewer`, `full_playback` and `full_listening` at speed 1 over ranges covering `[0, duration]`, one cleared `audio_rights` entry per audio resource, and `user_acceptance` bound to the final `media_sha256`.
- `init` creates every creative check as pending and never sets a pass. Any changed final video, declared asset, plan or reference invalidates its old record: run `init` again into a new directory. Never refresh hashes inside an old acceptance record, never regenerate the historical approved films, and never invent a fresh review to make the gate green.
- The gate does not authenticate reviewer identity, actual watching/listening, rights claims or aesthetic judgments. Report `creative_review_status: "recorded_pass"` accurately.
- The shared completeness gate is also required: `node scripts/b-delivery-completeness.mjs init --style B7 --ratio 16:9 --media <abs>/candidate.mp4 --output <abs>/completeness-review.json`, then `check`. Run the B7 native checker first, then the common checker. Sidecar captions, downloaded audio or successful encoding are insufficient.

## Formats and ratios

- 16:9: 320×180 logical canvas enlarged 6× with nearest-neighbor to 1920×1080. Both complete-film benchmarks (Paths V6, Fast Forward V11) are 16:9.
- 9:16: 180×320 logical canvas on an integer pixel grid, enlarged 6× with nearest-neighbor to 1080×1920. Scene, actor positions, props and shot framing are reauthored for the tall stage. Button and clock may be placed one above the other when that explains the same trigger and passing-time consequence, retaining exact hand/cursor contact and a readable response.
- Another output size may use a suitable coherent grid and integer enlargement, preserving the approved pixel vocabulary rather than smoothing, stretching or squashing it.
- Portrait is not a crop: a wide source cropped to 9:16, a landscape frame fitted into a tall background, stretched pixels or extra decorative idle movement do not count as native recomposition.
- Portrait plan block `portrait_layout` requires `native_recomposition: true`, concrete `recomposition_evidence`, `logical_canvas`, `integer_scale`, `resampling: "nearest-neighbor"`, `caption_safe_area`, `caption_measurement` with `includes_shadow: true`, and `required_action_regions` covering every beat ID. Canvas dimensions times integer scale must equal the actual probed output size on both axes. All rectangles, `drawn_width` and `safe_width` are recorded in final output pixels, and a time-overlapping caption box must not intersect that beat's required action region.
- Approved portrait reference: Fast Forward portrait V3 — 1080×1920, 24 fps, 10.000 seconds, SHA-256 `b0aa0e97c3b74dbccc79b8cde042efaf25e98e98273e78a55be7485524345a8b`, accepted 2026-11-13 for that clip's native layout and short-caption treatment only. It is not a complete portrait story and does not certify full-film acting, sound, reflective ending or platform safe areas.
- The reference manifest keeps `validated_formats: ["16:9"]` for the complete-film benchmarks; its separate `portrait_layout_reference` records the 10-second portrait scope.
- Portrait caption band in the reference: logical y=257–277 with glyph top y=264 on the 180×320 canvas. Those are composition example coordinates, not a universal platform-safe placement; inspect the intended platform's overlays at phone size separately.
- Approved portrait opening captions, by actual encoded time: 0.00–0.94 s `You were born with a`; 0.94–1.92 s `fast-forward button`; 1.92–2.36 s `floating`; 2.36–3.30 s `above your head.`

## Files to read

- Entry: [styles/b7-pixel-theater/references/b7-pixel-theater.md](./references/b7-pixel-theater.md) — style contract, drawing grammar, story/animation contract, sound, ending, production path.
- [styles/b7-pixel-theater/references/b7-native-portrait.md](./references/b7-native-portrait.md) — native 9:16 recomposition, hard subtitle width/type limits, portrait evidence structure.
- [styles/b7-pixel-theater/references/b7-review.md](./references/b7-review.md) — per-film evidence and review gate, plan schema, review schema.
- Shared pack `core`: [references/mode-execution-boundaries.md](../../references/mode-execution-boundaries.md), [references/getting-started.md](../../references/getting-started.md), [references/style-selection.md](../../references/style-selection.md), [references/narrative-blueprints.md](../../references/narrative-blueprints.md), [references/recommended-api-providers.md](../../references/recommended-api-providers.md), [references/installation-troubleshooting.md](../../references/installation-troubleshooting.md), [references/thumbnail-publishing-kit.md](../../references/thumbnail-publishing-kit.md), [references/youtube-title-formats.md](../../references/youtube-title-formats.md).
- Shared pack `b-runtime`: [references/autopilot.md](../../references/autopilot.md), [references/autopilot-runtime.md](../../references/autopilot-runtime.md), [references/autopilot-sound-system.md](../../references/autopilot-sound-system.md), [references/autopilot-production-qa.md](../../references/autopilot-production-qa.md), [references/b-audio-library.md](../../references/b-audio-library.md), [references/b-delivery-completeness.md](../../references/b-delivery-completeness.md), [references/music-sourcing-and-license.md](../../references/music-sourcing-and-license.md).
- Scripts: [styles/b7-pixel-theater/scripts/b7-review.mjs](./scripts/b7-review.mjs), [styles/b7-pixel-theater/scripts/b7_pure_pixel_kit.py](./scripts/b7_pure_pixel_kit.py), [styles/b7-pixel-theater/scripts/b7_pixel_primitives.py](./scripts/b7_pixel_primitives.py), [styles/b7-pixel-theater/scripts/b7_reflective_ending.py](./scripts/b7_reflective_ending.py). The primitives require Python 3.9+ and Pillow 9.1+; a calibration still can be produced with `python3 styles/b7-pixel-theater/scripts/b7_pixel_primitives.py --calibration /absolute/project/qa/b7-calibration.png` from the Skill directory. It checks type and bare-body drawing, not story quality.
- Tests: [styles/b7-pixel-theater/tests/b7-review.test.mjs](./tests/b7-review.test.mjs), [styles/b7-pixel-theater/tests/b7-reference-pack.test.mjs](./tests/b7-reference-pack.test.mjs), [styles/b7-pixel-theater/tests/b7_pixel_primitives_test.py](./tests/b7_pixel_primitives_test.py), [styles/b7-pixel-theater/tests/b7_reflective_ending_test.py](./tests/b7_reflective_ending_test.py). They do not certify a walk cycle, a shared story/audio engine, aesthetics, semantic caption timing, voice performance, a fresh full-story render or human listening.
- Assets: [styles/b7-pixel-theater/assets/b7](./assets/b7) and [assets/style-previews/b7.jpg](../../assets/style-previews/b7.jpg).
- Approved reference media to inspect before drawing: [styles/b7-pixel-theater/assets/b7/approved-v6-v11/paths-v6-full.mp4](./assets/b7/approved-v6-v11/paths-v6-full.mp4), [styles/b7-pixel-theater/assets/b7/approved-v6-v11/fast-forward-v11-full.mp4](./assets/b7/approved-v6-v11/fast-forward-v11-full.mp4), [styles/b7-pixel-theater/assets/b7/approved-v6-v11/README.md](./assets/b7/approved-v6-v11/README.md), [styles/b7-pixel-theater/assets/b7/CREDITS.md](./assets/b7/CREDITS.md), [styles/b7-pixel-theater/assets/b7/approved-portrait/fast-forward-portrait-v3-10s.mp4](./assets/b7/approved-portrait/fast-forward-portrait-v3-10s.mp4), [styles/b7-pixel-theater/assets/b7/professions-approved.png](./assets/b7/professions-approved.png), [styles/b7-pixel-theater/assets/b7/approved-film-board.png](./assets/b7/approved-film-board.png), [styles/b7-pixel-theater/assets/b7/choices-and-noodles.mp4](./assets/b7/choices-and-noodles.mp4), [styles/b7-pixel-theater/assets/b7/button-and-years.mp4](./assets/b7/button-and-years.mp4), [styles/b7-pixel-theater/assets/b7/ocean-payoff.mp4](./assets/b7/ocean-payoff.mp4), [styles/b7-pixel-theater/assets/b7/reference-manifest.json](./assets/b7/reference-manifest.json), [styles/b7-pixel-theater/assets/b7/release-readiness.json](./assets/b7/release-readiness.json).
- Index card: [STYLE.md](STYLE.md); machine index: [styles/index.json](../index.json).

## Source of truth

This file is a derived summary of [styles/b7-pixel-theater/references/b7-pixel-theater.md](./references/b7-pixel-theater.md), [styles/b7-pixel-theater/references/b7-native-portrait.md](./references/b7-native-portrait.md) and [styles/b7-pixel-theater/references/b7-review.md](./references/b7-review.md). Those reference files remain authoritative; where they differ from this summary, they govern.
