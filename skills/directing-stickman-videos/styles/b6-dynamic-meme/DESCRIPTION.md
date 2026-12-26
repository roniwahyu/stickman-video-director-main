# B6 · Dynamic Meme

> B6 is a wide-world 2D story-animation route: deliberately imperfect painted meme characters (oversized white head above sparse single-stroke ink arms), soft warm light, large layered environments and code-directed acting and camera work. It is rendered locally by the B · Code Engine through an installed puppet rig and compositor; a video generation model is not the motion fallback. It is not a one-click replica, not the B5 presenter layout and not a video-model preset. B6 shares its multi-plane stage engine with B8.

## Quick facts

- **Engine:** B · Code Engine (local rendering; `node scripts/autopilot.mjs` plus project-local Python).
- **Aliases:** Dynamic Meme.
- **Module:** `styles/b6-dynamic-meme/`.
- **Entry reference:** [styles/b6-dynamic-meme/references/b6-dynamic-meme.md](./references/b6-dynamic-meme.md).
- **Preview image:** [assets/style-previews/b6.jpg](../../assets/style-previews/b6.jpg).
- **Shared packs:** `core` (Core guidance, both engines), `b-runtime` (B · Code Engine runtime), `b-code-playbook` (B1–B9 cross-platform code playbook), `b6-b8-stage` (B6/B8 shared stage engine).
- **Examples:** none listed for B6 in `styles/index.json`.

## Visual identity

- A scrappy painted meme cartoon built for layered 2D animation: oversized head, sparse stick limbs, broad matte paint, readable at small size.
- **Head:** white, slightly flattened, tilted, asymmetric contour; uneven jaw and imperfect hair mass. An exact circle/ellipse or a generic round-head stickman is not a substitute.
- **Face / meme acting:** short heavy upper lids, low pupils, uneven brows, off-center mouth, simplified irregular teeth. Expression must change with the beat (suspicion, greed, surprise, disappointment, excitement, recovery), not hold one smug smile for the whole film.
- **Body:** simple, slightly crooked clothed torso with garment volume concentrated on the torso; small dark simplified hands and simple shoes. Head and body share ink pressure, paint softness and detail level.
- **Ink:** selective pressure variation, lighter upper/lit edges, heavier jaw/shadow edges, a few deliberate repasses and breaks. No uniform zigzags, random scratches or frame-random contour noise.
- **Pigment:** broad matte colour masses, restrained local variation, a few visible brushed boundaries. Texture lives in the asset's local coordinates so it moves with the artwork; no frame-by-frame noise swimming over the face.
- **Light:** near-white face with a soft pale-violet underside; warm diffuse room light; softer local occlusion at chin, sleeve, hand/prop, shoe/ground and counter contact; grounded soft shadow sized to contact and elevation. Optional finishing pass is a restrained highlight-only bloom.
- **Limb weight:** the strict target is Sample 1 (portrait Eiffel V44) — single-stroke, pressure-varying arms visibly heavier than Sample 2's finer lines, compared at matched head width. A V90-style wire arm is a style regression even when chain geometry passes.
- **Environments:** persistent wide hand-inked matte-gouache stages with front/middle/back layers, usable floor, a consistent horizon and enough overscan for the planned camera route.
- **Era/place:** when an era or region is specified it must shape clothing, hairstyle/headwear, accessories and scenery together; a date in the prompt, old props and a warm filter do not constitute period art direction.

## Character design

- Every identity needs its own per-view packages for the views the shots actually use (front, three-quarter, profile, back as required) plus the expression states the story needs. A missing angle is never invented by narrowing the front head.
- New projects use the installed `b6_puppet.py` path with `b6-puppet/1` packages and `binding_version: 2`; `characters.json` is mandatory and must cover the native cast exactly once.
- **Per view:** separate transparent RGBA `sprites.body` and `sprites.head` with verified hashes and an explicit `image_to_local` matrix; optional `sprites.heads` expression map in the same geometry view; `head_anchor` as the fitted neck point.
- **Arms:** exactly `arms.left` and `arms.right` with anatomical IDs — socket, `exit_normal`, `exit_center`, `outlet_segment`, two fixed planar lengths, `pole` ±1, upper/elbow angle ranges, finite `max_ik_offset`, `ink_width`, `hand_radius` and a `cuff` asset that is the actual painted sleeve-cap alpha (a whole-garment silhouette is rejected).
- **Poses:** five authored angle pairs per arm — `rest`, `reach`, `offer`, `receive`, `retract`.
- **Neck:** binding-version-2 views declare `neck_attachment` (mount polygon, `min_overlap_fraction` not below 0.5, continuous thickness not below 2 local units; band area at least 8 local square units and at least 95% main opaque body-paint coverage). A collar gap at neutral or during a nod is a blocking failure.
- **Legs:** straight static stance legs (`hip`, `ankle`, `ink_width`, `foot_size`, optional `foot_asset`); this version does not claim to solve gait.
- **Optional drawing mode:** `ink_path: {"mode":"continuous","sag":N}` draws one continuous pressure-varying stroke from sleeve root to wrist instead of the visible two-bone path.
- **Optional constraints:** per-arm `action_envelopes` for named actions; `visibility_min` readable fractions; `min_screen_segment_px` (default 4); `max_joint_step_ratio` (default 0.5).
- Static background people also need a registered package and validated resting pose; version-2 projects reject `rigid_cast` declarations.
- Import is checked by `styles/b6-dynamic-meme/scripts/b6_character_preflight.py` after fitting and before new paid narration or full encoding.

## Typography and captions

- Default caption font is the bundled Archivo Black (`fonts/ArchivoBlack.ttf`); the approved English portrait profile is `eiffel-v44-portrait-archivo-black-v1`. Sample 1's historical font was Arial Black; Archivo Black is an approved revision, not a defect, and no local Arial is needed.
- Approved portrait values at 720 × 1280:
  - Archivo Black, 47 px, one fixed size for the whole native version.
  - Pure white fill, 4 px outline in `#171319`.
  - Horizontally centred, `ms` anchor, fixed baseline y=914, caption layer y=864…951.
  - 44 px side allowance; re-break the phrase semantically if the outlined cue overflows.
  - Rasterised at 3× then Lanczos-downsampled to native size.
  - Immediate semantic-phrase replacement: no pop, bounce, auto-shrink, extra shadow or unintended blank-frame flash. Intentional gaps during real speech pauses remain valid.
- Scale the portrait geometry uniformly for another native portrait resolution; never shrink, move or animate individual cues.
- A 42 px `mm`-anchored cue at y=1100 is an explicit failed match even if synced and unchanged.
- Sample 1's 73 cues, 12 cue starts in the first ten seconds and roughly 0.647 s mean displayed duration are descriptions of that recording, not quotas.
- Landscape uses `b6-landscape-native-archivo-black-v1`, which is an unapproved authoring proposal requiring its own `native_layout_reason` and native review; portrait y=914 is never applied to a 720-high image.
- Captions are burned in by the production caption stage; encoded outputs also carry SRT/VTT sidecars derived from the same semantic cues.
- Never add floating rectangular price/stat badges or dark bottom subtitle bars.

## Motion, camera and pacing

- Animation is authored entirely in code. `Puppet.pose` interpolates authored FK angle pairs, then applies bounded two-bone planar IK only to requested contact hands; `render_scene` composites and returns a `RenderResult` with `beauty`, masks, ID image and QA.
- Fixed lengths are preserved through every keyframe; unreachable targets, pole flips, joint-range violations, consecutive-frame joint jumps and non-finite values are rejected. `allow_cut=True` is only for a real cut, and `set_view` does not manufacture an in-between turn drawing.
- `head_angle_deg` is a rigid nod about the fitted anchor, limited to ±20° and 7° between consecutive frames.
- `ContactTimeline` is the single owner of a prop and its grips: `owner` (one holder), `shared` (two distinct actor/arm holders), `release` (none). Direct transfer between disjoint owners is rejected; a shared interval must have positive duration.
- `b6_actions.py` schedules compatible fitted poses without replacing calibration: `offer_track`, `receive_track`, `ArmTrack`/`ArmSegment`, `handoff_timeline`, `reaction_nod`, `camera_landing`, `CameraTravel`. Only the five fitted actions are supported.
- `b6_space.py` gives a camera with x right, y down, z away; `billboard_matrix` keeps actors uniformly scaled, `depth_order` sorts anchored objects, `ray_plane`/`wall_ground` sample authored wall/ground art, `camera_move` eases departure and landing.
- Camera vocabulary is planned, not quota-driven: lateral establish, foreground wipe/reveal, depth dolly, motivated reframe, object follow, reverse/reaction shot, stable payoff hold.
- The shared B6/B8 stage engine drives a hyperbolic multi-plane camera (`StageCamera25D`) inside each 2K stage, with depth planes `Z_BG=1850`, `Z_EXTRA=1420`, `Z_ACTOR=1000`, `Z_TABLE=835`, `Z_FG=450` and `cam_z = Z_ACTOR * (1 - 1/actor_zoom)`.
- Its accordion grammar: wide establish around 0.96x–1.06x with puppets at 30–38% of frame height; whip push-in over 0.36–0.58 s to roughly 1.95x–2.26x; accordion pull-back and whip-pan over 0.45–1.40 s. Push-ins stay inside the same stage — never cut away to detached macro B-roll.
- Composite the neckless meme head after both stick arms (`legs → back_arm → coat_torso → front_arm → head`) and rotate heads with the chin-anchored `paste_anchored_sprite(..., anchor_xy=(0.5, 0.96))`; background signs are composited as supersampled text in code onto blank generated surfaces.
- Pacing: each beat needs cause → action/information → reaction/payoff; new information needs time to locate, read and settle (about one second is a review starting point); every cut under 0.9 s is reviewed and needs a recorded reason. Camera and actor clocks stay independent, wheels rotate from travelled distance divided by radius, and no actor rocks to imitate a camera move.
- Faster iteration: implement `draft_frame(t, context)` using `context.viewport` for a true lower-resolution, full-30fps, original-speed draft; `frame(t, context)` stays the native path. Drafts and `plan-iteration` worklists grant no review pass.

## Sound

- Default narration is English with **ElevenLabs — The Pharaoh 3 - Energetic, Lively & Cheerful**; the exact voice ID must be verified in the selected authenticated service, and the scaffold deliberately leaves `voice_id` unset. Native named-voice settings with empty extra direction are the default.
- Reuse the accepted track, exact words and SHA-256. No recasting, rate changes or paid auditions from a visual revision.
- The B6 encoder takes a prepared full-length mixed audio track; it is not a Foley generator or mixer, and the runtime muxes supplied sound without synthesising, mixing or inferring word timings. Do not duplicate effects already in the master.
- Save a shared scene/beat sound script covering material contacts, distance, environment state and the quiet/payoff hierarchy. `contains_sfx` is metadata, not proof of sound design.
- Review subchecks: `actual_voice_sync_readability`, `original_speed_voice_identity`, `voice_music_foley_hierarchy`, `final_media_identity_av_playback`.
- The stage engine's whip-pans may carry a subtle swish Foley (gain 0.14–0.16).
- The V90 reproduction retains the original AAC master at voice speed 1 and does not time-stretch speech.
- Music selection and licensing: Not specified in this style's references.

## Best for / not for

- **Best for:** portrait 9:16 delivery; wide-world story animation with readable cause, action and reaction; prop handoffs and contact acting; era/place-specific stories; environment and ensemble shots where the protagonist may be absent, including in the opening.
- **Not for:** a one-click 1:1 replica of a reference film; the B5 presenter layout; a video-model preset; automatic painting of a new cast, skeleton inference from a flat image, invented expressions, text-to-walk generation or any guarantee of viral performance.
- **Not for:** polished vector outlines, glossy 3D rendering, round emoji faces, or repairing an over-polished or vector-like character with a global filter.
- The V90 package establishes a 16:9 reference performance only; portrait composition, unseen characters and unseen actions require their own tests.

## Hard rules and negative constraints

- **Reference priority:** Sample 1, the portrait Eiffel V44 film, is the strict primary acceptance standard for drawing, relative limb weight, meme acting, soft light, action, space/camera and rhythm. Hong Kong V90 is secondary binding/engineering evidence; the V45 16:9 gallery sample is a format-specific example and does not supersede the portrait standard.
- **35-item matrix:** all 35 independent subchecks across the eight groups are required, each with an actual observation, reviewed range, candidate and primary-reference playback, fingerprinted implementation evidence and a separate verdict. Only `background_independent_activity` and `contact_ownership_release` may use a justified N/A; `space_depth` and `body_action` cannot be marked non-applicable.
- **Three separate results:** technical checks, motion/visual review and the user's decision. A machine pass never supplies visual acceptance or user approval.
- **Limb weight:** match Sample 1 at matched head width with comparable views; no unmeasured universal pixel width, no flesh-filled anatomical forearms, no oversized circular joints.
- **Geometry:** no stretching, silent clamping, invented Z, elbow-side switching, nonuniform actor transforms or stretched faces/bodies/final canvas. Unreachable contact means restage the actor, table or prop.
- **Stop-and-repair:** uniform clean vector outlines, head/body brush mismatch, round emoji faces, polished 3D shine, constantly frozen expression, duplicate or broken limbs, sliding paper or feet, crouched gait, camera replaced by actor sway, empty or mirrored scene edges, only repeated zooms, unreadable flash text, per-cue font shrinking, and reference audio used without permission.
- **Media roles:** keep production, diagnostic and example-reproduction separate. Do not strip guards, omit dependencies, relabel old scaffolds or remove fixture markers to get a pass. Reference clips are comparison material, never footage pasted into the new film; the comparison movie cannot be opened by `scene.py` as a background, sprite or footage layer.
- **Scene code:** no `subprocess`, shell commands or spawn/exec/fork from scene import or `frame()`; prepare story media as project-local PNGs listed in `project.inputs`.
- **Approvals:** approval is per ratio, reviewed video and input fingerprint; any change to reviewed source, art or audio invalidates it. Never approve the agent's own test, a technical fixture or the old film.
- The retired blocking renderer refuses `approve` and `render` by renderer identity; `--example hong-kong-v90` reports `purpose: example-reproduction` and is never new-story evidence.
- No paid call, upload, commit, push or publication is implied by this module.

## Formats and ratios

- B6 works best in portrait (9:16); landscape must preserve the same standard with its own composition and camera plan.
- Choose the ratio before storyboard, asset coverage and camera work. Shot timing, framing, world staging, entrances, occlusion, action emphasis and caption breaks/safe zones are re-authored per ratio; cropping a film, adding sidebars, stretching a canvas or sharing normalized coordinates is not native adaptation.
- Requesting both ratios means two independently directed versions, each with its own preview, review and acceptance.
- Stage generation sizes are 2K — 2752 × 1536 for 16:9 and 1536 × 2752 for 9:16 — so 2.1x–2.25x push-ins stay crisp; character sprites are generated separately as 1K cutouts with closed outer contours and no armholes, arms, hands, legs or feet.
- Caption geometry is a native composition constraint: reserve face/hand/prop space around the portrait band rather than treating captions as a last-minute overlay.
- The V90 reproduction project is 16:9 only; `--ratio 9:16` or `both` fails rather than cropping or stretching the wide staging.
- Ratios other than 9:16 and 16:9: Not specified in this style's references.

## Files to read

- **Entry:** [styles/b6-dynamic-meme/references/b6-dynamic-meme.md](./references/b6-dynamic-meme.md)
- **Style references:**
  - [styles/b6-dynamic-meme/references/b6-installed-production.md](./references/b6-installed-production.md)
  - [styles/b6-dynamic-meme/references/b6-character-binding.md](./references/b6-character-binding.md)
  - [styles/b6-dynamic-meme/references/b6-character-preflight.md](./references/b6-character-preflight.md)
  - [styles/b6-dynamic-meme/references/b6-art-direction.md](./references/b6-art-direction.md)
  - [styles/b6-dynamic-meme/references/b6-actions.md](./references/b6-actions.md)
  - [styles/b6-dynamic-meme/references/b6-code-runtime.md](./references/b6-code-runtime.md)
  - [styles/b6-dynamic-meme/references/b6-puppet-api.md](./references/b6-puppet-api.md)
  - [styles/b6-dynamic-meme/references/b6-native-formats.md](./references/b6-native-formats.md)
  - [styles/b6-dynamic-meme/references/b6-motion-review.md](./references/b6-motion-review.md)
  - [styles/b6-dynamic-meme/references/b6-sample-1-acceptance.md](./references/b6-sample-1-acceptance.md)
  - [styles/b6-dynamic-meme/references/b6-fast-iteration.md](./references/b6-fast-iteration.md)
  - [styles/b6-dynamic-meme/references/b6-hong-kong-v90.md](./references/b6-hong-kong-v90.md)
- **Shared stage engine (B6/B8):** [references/b6-b8-cross-platform-production.md](../../references/b6-b8-cross-platform-production.md)
- **Other shared packs:** `core`, `b-runtime`, `b-code-playbook` — see [STYLE.md](STYLE.md) for their file lists.
- **Scripts:**
  - [styles/b6-dynamic-meme/scripts/b6-dynamic-meme.mjs](./scripts/b6-dynamic-meme.mjs)
  - [styles/b6-dynamic-meme/scripts/b6-production.mjs](./scripts/b6-production.mjs)
  - [styles/b6-dynamic-meme/scripts/b6-scene.mjs](./scripts/b6-scene.mjs)
  - [styles/b6-dynamic-meme/scripts/b6-fonts.mjs](./scripts/b6-fonts.mjs)
  - [styles/b6-dynamic-meme/scripts/b6-hong-kong.mjs](./scripts/b6-hong-kong.mjs)
  - [styles/b6-dynamic-meme/scripts/b6_puppet.py](./scripts/b6_puppet.py)
  - [styles/b6-dynamic-meme/scripts/b6_production.py](./scripts/b6_production.py)
  - [styles/b6-dynamic-meme/scripts/b6_production_example.py](./scripts/b6_production_example.py)
  - [styles/b6-dynamic-meme/scripts/b6_motion_review.py](./scripts/b6_motion_review.py)
  - [styles/b6-dynamic-meme/scripts/b6_asset_roles.py](./scripts/b6_asset_roles.py)
  - [styles/b6-dynamic-meme/scripts/b6_actions.py](./scripts/b6_actions.py)
  - [styles/b6-dynamic-meme/scripts/b6_caption.py](./scripts/b6_caption.py)
  - [styles/b6-dynamic-meme/scripts/b6_character_preflight.py](./scripts/b6_character_preflight.py)
  - [styles/b6-dynamic-meme/scripts/b6_character_example.py](./scripts/b6_character_example.py)
  - [styles/b6-dynamic-meme/scripts/b6_hong_kong.py](./scripts/b6_hong_kong.py)
  - [styles/b6-dynamic-meme/scripts/b6_iteration.py](./scripts/b6_iteration.py)
  - [styles/b6-dynamic-meme/scripts/b6_space.py](./scripts/b6_space.py)
  - [scripts/b6_b8_youtube_stage_engine.py](../../scripts/b6_b8_youtube_stage_engine.py)
  - [scripts/b6_b8_plate_compositor.py](../../scripts/b6_b8_plate_compositor.py)
- **Assets:** [styles/b6-dynamic-meme/assets/b6](./assets/b6)
- **Negative regression to run after runtime/fitting changes:** [styles/b6-dynamic-meme/tests/b6_puppet_test.py](./tests/b6_puppet_test.py)

## Source of truth

This file is a derived summary of the B6 reference files listed above and of the B6 entry in `styles/index.json`. Those reference files remain authoritative; where this summary and a reference disagree, the reference wins.
