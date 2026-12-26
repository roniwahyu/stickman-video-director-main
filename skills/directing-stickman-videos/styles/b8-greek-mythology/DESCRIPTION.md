# B8 · Greek Mythology

> A code-layered 2D cartoon treatment of Greek myth: characters, props and backgrounds are independent assets and a Python runtime choreographs shots, occlusion, position, expression and local action. The default look is the approved Midas R3 v1 sample — expressive 2D cartoon faces, dark-brown contours, grouped cel shading with painterly texture, simplified thin limbs, compact rounded hands and naturally narrow wrists. Selecting B8 also selects the approved default standard, the bundled landscape/portrait references and the per-shot visual quality gates, so the drawing style is not re-asked. A second drawing family, the B-tier costumed stickman Olympian pantheon pack, is mandatory for Greek-god characters and macro hands.

## Quick facts

- Engine: B · Code Engine
- Aliases: Greek Mythology
- Module: `styles/b8-greek-mythology/`
- Entry reference: [styles/b8-greek-mythology/references/b8-greek-mythology.md](./references/b8-greek-mythology.md)
- Preview image: [assets/style-previews/b8.jpg](../../assets/style-previews/b8.jpg)
- Shared packs: `core`, `b-runtime`, `b6-b8-stage` (stage engine shared with B6)

## Visual identity

- Code-layered animation, not video generation: independent character, scene and prop assets, choreographed by code. Pushing and pulling one finished image as a whole does not count as layering.
- Landscape baseline is the bundled Midas R3 v1 20-second test film; portrait baseline is Midas V5 plus its opening, full-body and arm-direction boards. Baseline source-film fingerprint is recorded in `styles/b8-greek-mythology/assets/b8/approved-midas-r3-v1/reference-manifest.json`.
- Drawing grammar: dark-brown contours with similar line weight and detail density, grouped shading, cel colour blocks with painterly texture, directional light, simplified thin-line limbs, compact rounded hands, narrow wrists; face and hands sit at the same level of realism.
- Environments are layered into foreground, middle ground and background, materials have texture, and subject and environment stay clearly separated. A uniform gold filter over the whole film may not replace texture.
- Backgrounds may be soft but must not fade into low-contrast grey fog, and must not be so saturated that they overpower the characters.
- Cross-platform stage-engine variant (shared with B6): `2K` flat cel-shaded ancient Greek large scenes with `2.5px` thick black lines, chiaroscuro cel shadow blocks (`#121B26` deep slate, `#1E130F` umber against `#FFB340` torch gold, `#B64837` terracotta), diagonal volumetric light shafts and `2.2px–3.2px` optical depth-of-field blur behind close-ups. Comic brick crosshatching is excluded.

## Character design

- Two anchored families coexist, both bound to bundled references:
  - Midas R3 v1 cartoon family — expressive faces, dark-brown contours, grouped cel shading, thin simplified limbs, compact rounded hands.
  - Olympian pantheon B-tier costumed stickman pack (`assets/b8/olympian-pantheon-v1/`, Zeus / Poseidon / Hades / Athena / Prometheus) — head plus hair/beard about `36%–38%` of body height, simplified white mask face, cel-shaded sculpted hair and beard, differentiated sleeveless knee-length Greek robes, native single-stroke thin black line limbs and small white round hands. White flesh-tube cartoon hands and feet and the top-heavy stitched look are eliminated.
- Shared style grammar is fixed across the film; identity is per character: face shape, age, gender, physique, emotion, skin tone, hairstyle/beard, headgear, limb colour, clothing coverage, sleeve length, cuffs, shoes and accessories. Do not read "same style" as everyone being Midas, everyone light-skinned, one face or one robe.
- Zeus's eye standard is a black eye shape with one small white dot inside; do not switch to coloured irises or realistic features, and do not force Midas's features onto him.
- Reference isolation gate: for any Greek-god character, villager/extra, over-the-shoulder back, close-up or macro hand, `--reference` inputs must come exclusively from `assets/b8/olympian-pantheon-v1/` or `assets/b8/approved-midas-r3-v1/`. External non-stickman screenshots may inform shot and editing structure only.
- Stickman purity pre-flight for new characters: slender oval pure-white mask face, sleeveless knee-length short Greek robe, `4–5px` pure black single-line thin stickman arms, fingerless small white round fists; wide cloth sleeves and big white gloves are rejected. A cast library audit board next to the Athena and Hades sheets is assembled before rendering frame 0, and violating assets are regenerated.
- Purity rules in detail: mature subtly longer oval pale-white face with a decisive jaw contour and one angular cel shadow plane (never an inflated round doll ball); small horizontal solid black oval/almond eyes, clear dark eyebrows, no rendered nose, short closed ink mouth (no teeth grids, no anime `O`-mouths); `0%` cloth sleeves and `0%` shawls hiding the arms across the whole cast including villagers and elders; thin solid black single-line limbs ending in small round pure-white ball fists with at most one tiny curved grip stroke (`0%` individual fingers, `0%` enlarged four-finger gloves, `0%` white flesh forearms).
- Close-shot framing floor: never crop so tight at the collar that the thin black arms and small white ball hands are cut off; waist/thigh-up framing keeps the sleeveless tunic, both arms and both hands visible so every shot reads as B8 stickman.
- Body-region contract per character: material, colour, contour and connection points of face, hair/beard, upper arm, forearm, palm, legs, shoes, clothing, sleeve length/cuffs and accessories, bound to confirmed references and asset fingerprints. A white simplified face does not imply white forearms or gloves, and one character's black line arms cannot be forced onto every character.
- Cast/style board: all appearing characters side by side with the approved reference, plus full-body views, expression close-ups and palm–wrist–forearm. Line weight, shading, head-to-body ratio and degree of face and hand simplification are judged together; passing one by one is not enough. Uniform scaling cannot fix internal proportion differences in an original cel.
- New poses, expressions and close-ups are accepted side by side with the full-body reference; warm filters, occlusion, cropping or camera motion may not be used to hide asset defects.

## Typography and captions

- Captions are restrained and semantic, produced with `styles/b8-greek-mythology/scripts/b8_captions.py`; single-line, aligned to actual speech, semantically complete.
- Reuse the confirmed project's font, size, position and emphasis. Where no caption style is confirmed, record a restrained, readable candidate set for the actual ratio, available fonts and safe area and confirm it in the sample.
- Noto Sans is bundled by default and covers only its actual glyphs; validation parses the real font cmap, and missing glyphs require switching to a verified font that can legally ship with the project.
- Check reading time, line breaks and absence of missing, duplicated or out-of-order text in both the sidecar and the encoded picture.
- Captions must merge the opening, body and other actually drawn branches and be checked against the confirmed full text; exporting only an inherited body caption table does not count as complete.

## Motion, camera and pacing

- Draw accurate poses first, then choreograph animation. The action unit is the completely drawn palm–wrist–forearm or the complete character holding the object; code then applies limited translation/rotation of the whole cel, front/back occlusion, pose or expression replacement, prop states and local material changes.
- Whole-cel checks: completely drawn cels, prop states, local materials and the camera are the actual execution objects. IK, code-stretched arms and joint-by-joint assembly are not the default; missing poses are drawn, or the action is designed as contact close-up → result → character reaction.
- Six-beat cinema presentation structure (stage engine, `styles/b8-greek-mythology/scripts/b8_cinema_presentation_engine.py`), with zero scissor-leg horizontal stick walking. Across a `20–30s` sequence at an average shot length of roughly `1.8s–2.4s`, cutting on half-sentences, alternate six benchmark shot types:
  1. World-before-faces opener (`0–3s`): parting clouds, map or architecture revealing the key landmark, with no walking dolls.
  2. Tip-registered macro hand plus prop contact inserts (`25%–32%` of shots, no body), anchored at the measured prop contact tip so the reach lands with `0.0px` gap.
  3. Tight chest-up or waist-up close-ups (`35%–42%` of shots, no floor or legs), filling `60%–75%` of height, anchored flush below the frame bottom or behind a foreground balustrade, never exposing a flat horizontal bust cut edge.
  4. Registered portal push-through and scene-level cold-to-warm over-the-shoulder two-shots (`12%–18%` of shots), pushing physically through swinging bronze leaves with no fake opacity fade.
  5. Snappy pose-to-pose climax followed by a matched-action noseless extreme close-up of eyes and weapon.
  6. Grand landscape pull-back finale with a tiny rear silhouette (`10%–14%`) settling into a rock-steady hold.
- Story structure of the segment: the opening poses an understandable question; the body advances shot by shot, each cut or camera move adding one visible piece of information; key actions show contact and first change clearly in the same shot; the effect's path to the target is carried by screen direction or a shared landmark; the ending pays off the opening question and then settles with enough recognition time.
- One dominant viewing target per shot. Camera moves follow meaningful action, shift attention or reveal space, with limited start and end positions and moderate ease-in/ease-out, then settle once the information reads.
- Depth: near layers handle occlusion, passing and exiting; the middle layer carries characters and action; the far layer establishes destination and scale. Differential speed is computed from perspective and camera relationships, and a complete readable base image must exist behind a foreground that moves away.
- Keep the B-mode common 2.5-second subject-information stagnation check. It is not a forced cut every 2.5–3 seconds and cannot be evaded with meaningless swaying, caption changes or whole-image scaling.
- Fixed shots, restrained performance and brief stillness are purposeful. Do not push in on every shot, shake randomly, keep drifting during the emphasis of a line, or fake 3D orbits around flat characters.
- Check all in-between frames along the complete motion path: edge overscan, transparent areas, mask seams, scene repetition, camera out of bounds, crop seams and missing imagery after the foreground clears. Correct first and last frames are not enough.
- States are determined by absolute time or frame number, never by accumulation from the previous render; cached, out-of-order or resumed rendering must produce the same picture.

## Sound

- Follow the B sound system: clear narration, restrained ambience fitting the scene, and necessary causal sound effects. The number of sound effects cannot replace visual richness.
- Do not inherit B4's fixed Brian; confirmed recordings continue to be reused. Modifying a shot recalculates only the affected pictures and does not re-record narration, remix or batch-regenerate images.
- Causal effects are aligned to the confirmed causal event — an omen, its trigger and its result each get their own landing point, and the actual opening is aligned with the confirmed causal sound effect.
- Sound assets are first searched in the installed B-mode sound library, with the actually used files, per-item licence basis and attribution exported.
- The B1–B9 final delivery completeness gate applies by default together with the B8 style gates: sample-directed captions, causal sound effects and suitable background music, each verified in the actual final MP4. Sidecar captions, downloaded audio or successful encoding are insufficient.

## Best for / not for

- Best for: Greek mythology stories with the Olympian pantheon cast, produced as native 16:9 or 9:16 films in which contact, change, result and reaction must read clearly.
- Best for: new stories drawn and choreographed by the agent against the bundled references, reusing still-valid approvals and asset fingerprints.
- Not for: still-image push-and-pull slideshows, single finished images cut into several shots, or video-generation output.
- Not for: realistic bodies, generic chibi, one shared Zeus robe, or another line weight or cartoon proportion introduced because an identity changed.
- Not for: fabricating historical or mythological facts, paying off suspense early, or forcing a horror ending on the strength of an epic feel.
- Not for: copying the `@HeyHistorically` channel's videos, characters, music or scripts. Attribution identifies visual inspiration only; the bundled B8 samples and their own credits stay unchanged.

## Hard rules and negative constraints

- Never add bottom black bars or heavy outlined captions.
- Never place two static full-body cutouts side by side to pad the duration, and never stage B8 as full-body stick dolls standing on a flat wide floor in `80%+` of shots.
- Never mix external non-stickman screenshots into `--reference` for B8 characters, extras, close-ups or macro hands.
- Never pass an isolated palm because it looks natural: the hand, wrist, forearm and elbow must be attributable to the same character and the same body side, with palm/thumb, grip point and occlusion recorded.
- Never mirror assets with asymmetric identity or props to change direction.
- Never let an object teleport by cutting; hand-to-ground or hand-to-tabletop transfer needs a readable putting-down or dropping action, unless an explicitly confirmed time ellipsis is recorded with its boundary and basis.
- Never slide the background alone to fake a push-in, never move same-plane layers at mismatched speeds, never rotate the whole character around the feet, and never keep drifting after the settle point. A motivated background parallax is allowed; the V5 fix targeted independent base-image panning only.
- Never stack the same building twice, never use a bright light or black hole in place of an unprepared scene, and never stretch a narrow far shot or enlarge a blurry detail to fill the frame.
- Never use full-screen blue light, particles or noise to cover design or contact problems; light effects serve the on-scene light source and act locally on the original drawing.
- Never use the back of a head with a front body; a back view needs a valid back-view cel.
- Never let a rule act only on objects named in the narration while ignoring incidental contacts such as table, curtain or chair.
- Never bulk-fill `accepted` to pass a gate, never treat a self-filled record as project review, and never rename pending playback, listening review or user acceptance as passed.
- Without a confirmed director proposal, do not start further production in that scope. Attractive characters, old sample approvals and passing technical checks are not confirmation.
- `doctor`/`init --style B8` and the dedicated B8 commands must not be used to generate the rest of the film, do paid re-recording, publish to GitHub or change B7; authorization follows the current request.

## Formats and ratios

- Native composition for the target aspect ratio. Landscape (16:9) and portrait (9:16) are approved separately; a landscape approval does not cover portrait and centre-cropping cannot replace composition review.
- For 9:16, each shot's visible action, contact/result and full-body or close-up intent is designed from the proposal and pose stage, and first/middle/last frames plus maximum displacement are checked.
- Full-body shots keep headgear, both feet, ground relationship and caption safe area; a close-up must not expose the flat bottom of a half-body cel.
- Stage-engine stage sizes: `2K` at `2752×1536` for 16:9 and `1536×2752` for 9:16, so `2.1x–2.25x` push-ins stay native crisp with no upscaling blur. Sprites are generated at `1K` with `--cutout`.
- The cross-platform stage engine choreographs at `60fps`. The frame rate of the project-local `b8/` layered runtime is not specified in this style's references.
- `node scripts/autopilot.mjs demo --style B8 --output ...` re-renders the approved 20-second Midas from the bundled assets, reusing the original complete sound at 1x. It is a sample reproduction and cannot serve as evidence that a new story, multiple characters or portrait have been accepted.
- Evidence and QA: `node styles/b8-greek-mythology/scripts/check-b8-evidence.mjs --manifest <evidence-manifest.json> --qa <qa.json>` and `node scripts/autopilot.mjs validate PROJECT --review REPORT` (read-only final check). Neither proves look, sound or that a new story reached sample quality.

## Files to read

Style references (authoritative):

- [styles/b8-greek-mythology/references/b8-greek-mythology.md](./references/b8-greek-mythology.md) — entry contract: scope, reference lock, video structure, per-shot ledger, layering, safeguards, whole-film acceptance.
- [styles/b8-greek-mythology/references/b8-approved-standard.md](./references/b8-approved-standard.md) — approved default standard, baseline pack, sample-to-method table, shared-style/identity table, native ratio rules.
- [styles/b8-greek-mythology/references/b8-visual-quality-gates.md](./references/b8-visual-quality-gates.md) — default per-shot checks and the exported `quality_review` records.
- [styles/b8-greek-mythology/references/b8-installed-workflow.md](./references/b8-installed-workflow.md) — post-install workflow, entry points, dependencies, project data, independent sample reproduction.
- [styles/b8-greek-mythology/references/b8-local-delivery.md](./references/b8-local-delivery.md) — standalone delivery export and receiving-environment continuation.
- [styles/b8-greek-mythology/references/b8-director-proposal-board.md](./references/b8-director-proposal-board.md) — pre-production user confirmation gate, story rules and contact audit.
- [styles/b8-greek-mythology/references/b8-inspiration-source.md](./references/b8-inspiration-source.md) — dated visual-inspiration attribution.
- [references/b6-b8-cross-platform-production.md](../../references/b6-b8-cross-platform-production.md) — shared stage engine: model/prompt selection, sprite hygiene, B8 six-beat structure and pantheon purity gate.

Shared packs: `core`, `b-runtime` (autopilot runtime, sound system, production QA, B audio library, delivery completeness, music sourcing) and `b6-b8-stage` (`scripts/b6_b8_youtube_stage_engine.py`, `scripts/b6_b8_plate_compositor.py`).

Style-specific scripts in `styles/index.json`: `b8-workflow.mjs`, `b8_workflow.py`, `b8_scene.py`, `b8_portable.py`, `b8_cinema_presentation_engine.py`, `b8_captions.py`, `b8_drawing_jobs.py`, `b8_midas_replay.py`, `b8_visual_review.py`, `_b8_midas_intro.py`, `check-b8-character-contract.mjs`, `check-b8-evidence.mjs`, `check-b8-reference-pack.mjs`, `test-b8.mjs`, `requirements-b8.txt`.

Assets: `assets/b8/` (`approved-midas-r3-v1/`, `midas-replay-v1/`, `olympian-pantheon-v1/`, `release-readiness.json`). Examples: `examples/b8/`.

## Source of truth

This file is a derived summary of the B8 reference files listed under "Files to read". Those reference files, together with the bundled `assets/b8/` baseline pack and `styles/index.json`, remain authoritative; where this summary and a reference disagree, the reference wins.
