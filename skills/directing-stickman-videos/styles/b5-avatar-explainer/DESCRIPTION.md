# B5 · Avatar Explainer

> A 2D explainer in which an approved abstract cartoon presenter sits bottom right while an anonymous stickman stage on the left carries the explanation through a relay of successive main visual events — oversized objects, metaphors, graphic transformations and causal physical comedy — on warm paper with dark ink and restrained red accents. It is produced by the local Code Engine: for each new script the agent authors scene code (drawing, motion, semantic captions, mouth envelope, approved audio mix) and renders frames deterministically from time. The output is code-authored, not manifest-rendered. CrazyMei and Spider set the drawing/action quality standard in both native ratios; Jensen V13 is retained only as a historical regression example.

## Quick facts

- **Engine:** B · Code Engine (`engine: "B"`).
- **Aliases:** Avatar Explainer, CrazyMei. Select B5 explicitly; do not alias it to B1 or B4.
- **Module:** `styles/b5-avatar-explainer/`
- **Entry reference:** [styles/b5-avatar-explainer/references/b5-character-explainer.md](./references/b5-character-explainer.md)
- **Preview image:** [assets/style-previews/b5.jpg](../../assets/style-previews/b5.jpg)
- **Shared packs:** `core` (Core guidance, both engines), `b-runtime` (B · Code Engine runtime), `b-code-playbook` (B1–B9 cross-platform code playbook).
- **Index summary:** avatar explainer built on the CrazyMei/Spider drawing standard, event-relay motion and semantic captions; code-authored, not manifest-rendered.
- **Route note:** the former local B6 / Animated Meme is now B5; it is a route inside the existing Skill, not another installation.
- **Runtime:** from the installed Skill directory run `npm ci` and `node scripts/autopilot.mjs doctor`. B5 additionally uses Sharp; FFmpeg/FFprobe and Node 20+ are required. Project files always live outside the installed Skill.

## Visual identity

- Composition: one frame shared by the left stage, an optional editorial title, the bottom-right presenter and voice-aligned semantic captions. Warm paper, decisive dark contours, restrained red.
- Palette in the 1920×1080 reference composition: paper `#EBE7E1`, ink `#1E1C1A`, red `#D7372C`, secondary gray `#858079`.
- Caption word-flash runs `#B5AFA7` → `#1E1C1A` with a `4px` snap; the emphasis box is `#D7372C`, tied to continuous `WordBoundary` `words.json`.
- Paper ground is the real `styles/b5-avatar-explainer/assets/b5/example/assets/paper.png` at `0.48` alpha, with zero `@handle` watermark and zero outer grey border container.
- Layout (1920×1080 reference): left stage approximately x=68–1180 with a starting ground reference near y=985, not a compulsory placement for every shot. The approved Mei relay clips its own stage to x78–1158, y211–1011.
- Presenter: approximately (1615,770), scale 0.84, head about 425 px / 22% of width, anchored large and flush at the bottom-right edge; head plus shoulders/partial torso, neither head-only nor a giant full body, and not the oversized 1.10-scale version.
- Objects are large enough to drive the scene; oversized props and absurd consequences are welcome when the action is concrete and causal. Preserve natural negative space and purposeful variation rather than uniform UI tags.
- Layers stay separate: stage artwork, ground, screen-space titles, captions, presenter. A left-stage framing repair must not resize the presenter, move captions, retime choreography or change the accepted audio.

## Character design

- **Presenter (bottom right only):** a recognizable abstract cartoon head on a simple stick body, with bold-outlined cartoon head proportion and shading. The approved head, hair/glasses and body silhouette are locked; mouth, brows, lids, gaze, small head tilts and motivated gestures animate independently.
- A raster head does not need conversion to SVG; code may animate approved raster features. Preserve the approved simple body — do not add realistic neck, clothing or torso detail because the source is a real person.
- For an accepted raster face, mask only the intended feature region using matching skin, retain the head boundary and glasses, and render one current eyelid/pupil/mouth per feature. Reject ghost pupils, doubled lids, exposed mask edges, rubber jaws and face-wide rescaling; the speech aperture must not turn a frown into a smile.
- Presenter rig: single-junction `/|\` below-chin curved shoulders exiting off-screen at rest with zero dangling red balls, a foreground vector cartoon glove on raised word-timed gestures, and 16 kHz RMS 3-state mouth sync with `0.0px` head drift.
- Acting: a story-level emotional baseline with beat-specific variation and smooth transitions, inspected at opening, middle, pauses, transitions and ending. Do not reset automatically to a happy stock host or hold one unchanged face. The all-film miserable/crying direction belongs only to the Jensen fixture, not to all B5 presenters.
- **Asset route decision (presenter only):** reuse an accepted identity first. New real people and complex anime/cartoon/IP identities require the current Agent's available image tool or accepted supplied raster art, with identity and B5 style references kept separate. Simple original geometric characters may be authored in SVG. Codex is not required; with no image tool, configure or import an image rather than substituting a code-drawn face.
- New identity sequence: static preview approval → lock assets and fingerprints → roughly five-second speaking test → story preview, each stage recorded separately.
- **Left-stage actors are always anonymous code-animated stickmen.** Choosing a presenter never recasts them or replaces their physical-comedy grammar with generated talking-head shots.
- Ordinary actor model is the actual CrazyMei actor, not a fresh skeleton inferred from the words "stick figure". In original model coordinates: round head centre `(0,-345)`, radius `60`, outline `11`; trunk `(0,-280)` to `(0,-150)`, stroke `18`, arm attachment `(0,-265)`; each arm two segments `86 + 84` with round caps and joins; each leg two segments `80 + 80` attached at `(0,-150)`.
- Translate, rotate and uniformly scale the complete actor including head and strokes. Two-segment arms have reach clamped below 170; use IK or an equivalent contact solver. If a hand cannot reach a task, re-stage the prop or support — do not double limb lengths while keeping the original head.
- Comic deformation (flatten, spin, melt) is a separate, named, bounded layer with entry, extreme and recovery or a deliberate retained result; the head participates in a full pancake rather than being inverse-scaled away.
- Art-kit drawing factories: `drawings.phone(lit)`, `drawings.cup(filled)`, `drawings.hand(short)`, `drawings.eyes(look)`, `book()`, `figure({pose:'stand'|'seat'|'read',look,expression})`, `dog({pose,tail,blink})`, `lapPose({dogPose,look,expression,book,tail})`, `pawContact({book})`. Each returns `{svg, bounds, anchors}`.
- Abstract comic expression is a normal choice: a whole cartoon dog may launch, rotate, land in a bounded squash and recover; giant graphic eyes may replace a gaze; a single paw/forearm drawing may show a tap. Animal joint simulation is optional, not a realism requirement.

## Typography and captions

- Editorial titles use Anton, measured in screen space outside stage camera transforms, with full outlines/shadows inside safe bounds. Section titles above the left actors are optional editorial emphasis, not narration subtitles; assign their role and timing at storyboard stage and do not repeat them mechanically every shot.
- On-Screen Text is a brief editorial phrase, optional when redundant, and separate from the complete semantic captions.
- Captions use Instrument Sans bold in the upper-right region x≈1270, width≈550, baseline size≈62; the default block is a 2–3 line coral-pill caption block top-right. B5 alone permits up to three semantic lines, a scoped override of the B1–B4 single-line rule.
- Bundled fonts by default: `Instrument-Sans-1.ttf` for captions and `Anton-0.ttf` for titles, recorded as `captions.preset: b5-instrument-anton-v1` with local paths and SHA-256 values.
- Every language needs animated semantic captions: actual-voice progressive reveal, meaningful emphasis and a readable hold, with language-correct shaping.
- Group at actual pauses and complete semantic dependencies. Preserve noun phrases, modifiers, verb–object relationships, phrasal verbs, names and number–unit pairs. Never clear a preposition or subordinate introducer before its necessary continuation arrives; use a meaningful line/reveal break inside the group instead.
- The bundled glyph atlas contains only the sample's words; rebuild tiles for new text rather than substituting blank or overflowing text.
- Typography override: record an explicit user choice as `captions.override` with `kind: user_choice` and its actual `user_approval` origin, or a necessary font fallback as `kind: language_fallback` with the target `language`; retain the preset as the design hierarchy. Implement the change in the actual renderer; font or treatment changes invalidate old frame evidence and do not waive sound, local-picture motion or visual acceptance.

## Motion, camera and pacing

- **Macro structure:** GOAL → Critical Animation Directives → scenes containing Voiceover / On-Screen Text / multi-step Animation Action / SFX. Fill the [Mei scene template](./references/b5-mei-scene-template.md) against actual approved word timing before coding.
- **Event relay:** each event is entrance → decisive change → readable result → handoff/exit. Name leading image before → leading image after → spoken meaning gained. A camera-size change alone is local coverage, not a new relay event; each conceptual handoff needs a visibly new lead, representation or relationship.
- **Main visual** means the pictured lead: its silhouette, scale, contrast and placement take precedence at delivery-size thumbnails. At takeover, exit, replace or demote the former main group and draw the new lead independently.
- **Action cards before code:** `id / kind (physical or visual) / narration span / actual word anchor / start–end / fps`, plus `meaning`, `before_state`, `visual_change`, `composition`, `timing`, `richness`, `hold_exit`, `sound_event`.
- **Physical events** add before / anticipation / contact / consequence (the extreme) / delayed response / recovery, with force direction, shared world contact owner, actor/support/grip tasks, deformation bounds and release/handoff time.
- **Visual events** (`kind: visual`) add meaningful ordered before/after samples; a path reveal, replacement or transformation needs no invented force, contact or arms. A readable result hold stays inside the event whose change it lets the viewer read.
- **Timing:** the outer clock is linear while each motion segment uses its own cubic-in/out, in-out or back curve. Do not smoothstep an entire scene or stretch every motion to fill its sentence. Use explicit piecewise endpoints, unequal phase durations, decisive travel and independently delayed tails; contrast readable preparation/results with short movement.
- **Holds:** preserve purposeful holds; a flattened figure, a completed graph or a clear event-order comparison may stay still while it is read. Unexplained principal-picture inactivity over 2.5 seconds fails the technical gate; a deliberate hold is recorded separately in the manifest `holds` field with `start`, `end`, `event_id`, `reason` and `next_change`.
- **Ending:** let the current meaning choose it. Continue the supported action/consequence, delayed tails and a motivated result read, or hand off to the next meaning when that meaning belongs in the excerpt. Keep approved speech at its original speed.
- **Camera:** fixed, shot-specific framing chosen from the setup, contact, extreme and recovery poses, with uniform scale. No per-frame bounding-box auto-zoom. Stage impact accents are brief (<0.2 s) and pushes are motivated (typically ≤6.5%, rare ≤10%). Plan titled and untitled shots separately; an untitled shot must not leave a title-sized blank above tiny actors.
- **Rig safety:** one current pose per limb, fixed bone lengths, plausible elbow direction, reachable targets, planted feet. Bind grips and attached objects to evaluated world transforms; a released object becomes independent after its release event. Choose front/back layers intentionally.
- **Determinism:** evaluate pose and props from requested time/frame, not wall-clock time, unseeded randomness or accumulated playback. Separate normal rig, deformation, prop/graphic dynamics, camera, text and presenter.
- **Presenter motion:** hands rest by default; a short, semantically motivated gesture fires at key words and returns to rest. Mouth uses dry-speech levels plus word timing — a heuristic, not phoneme-accurate lip sync.
- **Preparation order:** draw the current events' objects, visible states and key contact poses before tweening; resolve anatomy, shared contact/support and layer ownership in those drawings first.
- **Art-kit motion helpers:** `fit`, `place`, `boundsAt`, `contain`, `anchor`, `attach`, `motion`, `tweenState`, `continueAt`, `graphicHandoff` and `squash`. Fit once per shot including all extremes; `place` rejects accidental clipping; `continueAt` starts from the actual preceding endpoint rather than retyped coordinates.

## Sound

- Built on the common B story-led sound system, adapted to successive visual events and physical comedy. Priority is speech > action SFX > music; voice clear and stable, action SFX perceptible, BGM secondary.
- For an important physical action: preparation/air movement → sharp contact transient → short material body/tail → rebound or reaction where motivated. Paper, wood, cloth, glass, door and spring motion must sound distinct.
- A graphic reveal, wipe or transformation uses its actual visual change/entrance anchor and needs no invented impact.
- Trim silence before the contact and align the strongest transient to the visual anchor within one frame (30 fps baseline). Record the actual source transient offset, not just the clip start.
- Use the same named event ID for picture and sound. A generic burst next to a prop is not proof that the actor touched it.
- Prefer a few clear accents: no boom on every word, constant whooshes, piercing bells or a loud loop across the whole film. Keep music under speech, duck it around meaningful action accents and preserve intentional quiet.
- If an impact is weak, inspect source/material, transient shape, crop, distance, timing and masking before raising gain.
- The accepted sample measured about −14.95 LUFS integrated / −2.49 dBTP; that is a reference observation, not a mandatory loudness prescription or proof of listening.
- Manifest `sound[]` entries carry `kind` (ambience | sfx | dialogue | quiet), `start`, `end`, `reason`, `path`, `sha256`, `rights`; a `quiet` entry omits file and rights and explains the quiet beat. `sound_review` records actual listening; `mix` is the reviewed final mix, not dry narration.
- The bundled [sample cue ledger](./assets/b5/sound-spotting.json) is an authored timing reference, not a downloadable raw sound library. Do not redistribute raw commercial/library sources inside the Skill.
- Sample voice credits are not defaults: the Spider-Man example and the historical Jensen example use The Pharaoh 3 – Energetic, Lively & Cheerful; CrazyMei B5.2 uses Claire. Explicit user choices prevail, otherwise use the common B settings order; do not inherit B4 Brian or force a celebrity's real voice.

## Best for / not for

**Best for**

- A topic or script plus a chosen or uploaded presenter, where an abstract cartoon host narrates while the stage carries the explanation.
- Scripts whose meaning is carried by successive visual events — reveals, metaphors, transformations, graphic paths and physical gags tied to actual speech.
- Native 16:9 and/or 9:16 explainers, including a requested pair, with reuse of an already accepted identity, original-speed narration and mix.
- Any language, provided animated semantic captions are authored for it.

**Not for**

- Static information cards, slide-style UI container boxes, or a realistic talking head replacing the main stage.
- A film that holds one room or one continuous domestic task across all meanings, or decorates an idle figure with noun icons.
- Filling leftover runtime with a side-by-side recap, order chain or summary.
- A new real-person or complex IP presenter drawn in code; those require an image route or accepted supplied raster art.
- Recasting the left-stage actors as the presenter identity.
- Manifest-driven rendering — B5 output is code-authored per story.
- Treating Jensen V13 as a current target, or inheriting its all-film crying performance into another story.

## Hard rules and negative constraints

- Keep the two roles separate: the image/SVG decision applies only to the bottom-right presenter. Both new-asset routes require static approval before a speaking test; static approval alone is not approval of a whole film or permission for paid generation or publication.
- Never regenerate or redraw an accepted identity for implementation convenience, and never regenerate the whole identity for one mouth state. Do not present a screenshot or unapproved redraw as the accepted identity master.
- No account watermark, creator handle or test label by default; leave `account` empty. Add branding only when the user explicitly requests their own mark, and never copy a reference creator's handle.
- Composition Lock: draw multi-step physical comic actions directly on the open `#EBE7E1` paper stage. Never surround the left stage with a grey container rectangle, place a big permanent top-left banner, or return to static rectangular UI container boxes.
- Do not default to one continuous domestic task, do not decorate an idle figure with noun icons, and do not add a row of tiny icons popping beside an idle actor.
- Do not append a side-by-side comparison, recap, icon row, order chain or summary solely because seconds remain.
- No fixed event quota, and no invented acts, facts, motives, evidence or documents to manufacture richness. Preserve factual meaning and uncertainty.
- Do not stretch normal limbs, duplicate limbs, break necks or enlarge the head to disguise long limbs. A reachable IK solution can still draw a wrong figure.
- No per-frame auto-zoom, no whole-scene smoothing, no identical keyframes or easing for every object, no perpetual shaking, and no meaningless anxiety bubbles, background circles or orbital lines as filler.
- Static raised arms across unrelated beats, unsupported reaches, stock waving and repeated generic bursts fail even if props move.
- Captions: static whole sentences, mechanical fixed character/word splits and font-only substitution fail. Never mechanically group every N words.
- Never edit a locked example or baseline in place to satisfy a new project's checks.
- `check`, `validate`, `frames` and `encode` establish only their stated technical checks and cannot grant visual acceptance. `encode` creates a candidate with status `pending_visual_review`, not a delivery.
- Technical render/IK/pixel checks cannot approve the animation, and a valid geometry, populated template, passing test suite or copied approval note does not transfer acceptance to a new encode.
- Do not transplant the reference's account, presenter, narration, voice or exact gags. An accepted head is not permission to clone a person's voice.
- Bundled reference media are implementation references, not authorization to reuse a character, person's likeness, voice or account mark in any context.
- Outputs stay outside the installed Skill and outside the production project, and refuse overwrites. Inspect scene code before granting `--trusted-code`.
- Never claim listening or complete playback from source code, sampled frames, hashes, boards or a decode check. If playback or listening is unavailable, state the limitation and leave those checks unverified.
- Do not start repeated full-image review rounds or skill cold-start tests while the user is waiting for a preview.
- Never publish the user's project, portrait or private audio without separate authorization; no command grants paid calls, asset generation, user approval or publication authority.
- The V5 dog-lap case is an optional local mechanics study; its historical actor proportions are not the shape master and it is not a new accepted baseline.
- Strict formal QA is opt-in. Its `reference-study`, storyboard rehearsal, `plan-lock`, PNG first-read/seal/contextual checks, `review-pack`, `preview-ready` and `accept` receipts are not prerequisites for an ordinary preview, and a local revision may inherit only individually passed unchanged items, never a fail or unknown.

## Formats and ratios

- Native landscape 16:9 and portrait 9:16, including a requested pair, under the common dual-format gate.
- Both primary reference composites are 1920×1080 / 30 fps with their exact accepted audio; the coordinates quoted above are for that 1920×1080 reference composition.
- 30 fps is the baseline for aligning a sound transient to its visual contact within one frame.
- A 9:16 version needs native re-layout of stage, captions and presenter plus a fresh preview. Do not crop or squeeze landscape output and claim a validated vertical template, and do not simply scale the landscape stage down.
- Preserve accepted identity and original-speed narration rather than regenerating them for a ratio change; each ratio is authored and reviewed separately.
- A portrait film needs its own observed acceptance; landscape baseline approval does not transfer to another ratio, identity, language or story.
- Delivery: the requested MP4 at the full requested duration (not just a 5 s or 24 s test), with metadata, a full decode, the preserved accepted-audio hash for picture-only edits, and a verified absolute containing-folder link.

## Files to read

**Entry and style references**

- [styles/b5-avatar-explainer/references/b5-character-explainer.md](./references/b5-character-explainer.md) — route entry, capability boundaries, installed execution
- [styles/b5-avatar-explainer/references/b5-first-preview.md](./references/b5-first-preview.md) — default execution, single-pass review, caption/presenter rig kit
- [styles/b5-avatar-explainer/references/b5-mei-filled-example.md](./references/b5-mei-filled-example.md) — latest user-approved filled instance (mandatory on first use and every new story)
- [styles/b5-avatar-explainer/references/b5-mei-original-prompt.md](./references/b5-mei-original-prompt.md) — verified original action brief
- [styles/b5-avatar-explainer/references/b5-mei-scene-template.md](./references/b5-mei-scene-template.md) — fillable four-field scene template
- [styles/b5-avatar-explainer/references/b5-crazymei-directing-structure.md](./references/b5-crazymei-directing-structure.md) — macro structure, source timing study
- [styles/b5-avatar-explainer/references/b5-left-stage-motion.md](./references/b5-left-stage-motion.md) — mandatory left-stage action contract
- [styles/b5-avatar-explainer/references/b5-art-kit.md](./references/b5-art-kit.md) — executable artwork and relay kit API
- [styles/b5-avatar-explainer/references/b5-avatar-motion.md](./references/b5-avatar-motion.md) — presenter route, actor model, reference composition, rig safety
- [styles/b5-avatar-explainer/references/b5-accepted-baselines.md](./references/b5-accepted-baselines.md) — baseline registry and review contract
- [styles/b5-avatar-explainer/references/b5-production-gate.md](./references/b5-production-gate.md) — production manifest, typography override, renderer contract
- [styles/b5-avatar-explainer/references/b5-sound-qa.md](./references/b5-sound-qa.md) — action sound design, mix and acceptance gates
- [styles/b5-avatar-explainer/references/b5-v5-causal-workflow.md](./references/b5-v5-causal-workflow.md) — optional local contact/timing study and internal repair loop
- [styles/b5-avatar-explainer/references/b5-visual-acceptance.md](./references/b5-visual-acceptance.md) — optional strict formal acceptance protocol

**Scripts**

- [styles/b5-avatar-explainer/scripts/character-explainer.mjs](./scripts/character-explainer.mjs) — `init`, `check`, `validate`, `frames`, `encode` and the strict-route commands
- [styles/b5-avatar-explainer/scripts/b5-art-kit.cjs](./scripts/b5-art-kit.cjs)
- [styles/b5-avatar-explainer/scripts/b5-caption-rig-kit.mjs](./scripts/b5-caption-rig-kit.mjs)
- [styles/b5-avatar-explainer/scripts/b5-preview-gate.mjs](./scripts/b5-preview-gate.mjs)
- [styles/b5-avatar-explainer/scripts/b5-png-review-gate.mjs](./scripts/b5-png-review-gate.mjs)
- [styles/b5-avatar-explainer/scripts/b5-png-revision.mjs](./scripts/b5-png-revision.mjs)
- [styles/b5-avatar-explainer/scripts/b5-production-quality.mjs](./scripts/b5-production-quality.mjs)
- [styles/b5-avatar-explainer/scripts/b5-reference-study.mjs](./scripts/b5-reference-study.mjs)
- [styles/b5-avatar-explainer/scripts/b5-visual-review.mjs](./scripts/b5-visual-review.mjs)

**Assets and examples**

- [styles/b5-avatar-explainer/assets/b5](./assets/b5) — approved composites, local baselines, reference frames, motion rig, sound spotting ledger, provenance
- [assets/style-previews/b5.jpg](../../assets/style-previews/b5.jpg)
- [styles/b5-avatar-explainer/examples/b5-causal-interruption](./examples/b5-causal-interruption) — optional V5 causal/timing study
- [styles/b5-avatar-explainer/examples/b5-mei-event-relay](./examples/b5-mei-event-relay) — approved relay source, worked takeover mechanisms, neutral new-story stage

**Shared packs:** `core`, `b-runtime`, `b-code-playbook` — see [STYLE.md](STYLE.md) for their full file lists.

## Source of truth

This file is a derived, human-readable summary of the B5 references listed above and of the B5 entry in `styles/index.json`. Those reference files and the index remain authoritative; where this summary and a reference disagree, the reference governs.
