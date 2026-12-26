# A8 · Studio Ghibli Style

> A hand-painted Ghibli-style look: a thin-line stick figure with a pale ivory round face animated inside full-bleed gouache scenery with clean ink lines, flat-filled characters, dry-brush texture and hard-edged shadows. It is an A · Model Engine style that starts text-to-video from fixed character and drawing-style paragraphs and continues same-scene action by reusing the last approved frame as the next clip's first frame. Identity costume, scene colors and action change with the story; the drawing method does not.

## Quick facts

- Engine: A · Model Engine
- Aliases: Studio Ghibli Style
- Module: `styles/a8-ghibli/`
- Entry reference: [styles/a8-ghibli/references/a8-production-guide.md](./references/a8-production-guide.md)
- Preview image: ![A8 preview](../../assets/style-previews/a8.jpg)
- Shared packs: Core guidance (both engines) (`core`); A · Model Engine workflow (`a-workflow`)

## Visual identity

- The same 2D cel drawing method from start to finish: clean ink lines, flat-filled characters, the dry-brush gouache texture of the background, clear color blocks and directional hard-edged shadows.
- Space is built from a useful foreground, midground action and distant changes.
- Choose one or two details inside the scene that can take part in the action, such as wind moving awning cloth, an envelope or clothing hems, so the picture feels lived-in.
- Rain scenes, night scenes and interiors may have their own palette and light source; characters and acting props must still read clearly against the background, and background detail plus foreground, midground and background layering must hold.
- The bundled coastal courier sample is compared for the depth of the hand-painted street, sea and sky, clear light and shade, flat-filled characters and readable prop action. The mountain workshop sample is compared for wood brushwork, indoor and outdoor lighting, terrain layering and the relationship between work props and the character. Both samples check the drawing method only; the protagonist's face and costume come from this film's character description.
- The fixed art direction paragraph's sunny palette — deep cobalt sky, turquoise distance, sunlit buttercream surfaces, leafy greens, tiny vermilion accents, cool blue-violet cast shadows — is a verified scene example. Other weather, times of day or locations get their own written color blocks and light source.
- Composition is full-bleed and edge-to-edge in every shot: no white margins, borders, panels, captions or text.

## Character design

- Head: a simple pale ivory circle finely outlined in near-black ink. The only marks inside are two tiny solid black dot eyes and one short expressive black mouth stroke. Cheeks are plain ivory, the same color as the forehead — no blush, cheek circles, freckles, nose, ears or face shadows.
- Body: a slender connected ink-line neck, torso, arms and legs, with tiny simple hands and narrow shoes. The entire torso is one thin ink stroke of the same weight as the arms and legs; the top of the stroke touches the underside of the head; both arms branch from the shoulder point; the two legs branch from a visible Y-shaped hip.
- Keep those connections continuous through the whole movement; show the painted background between the limbs and keep the neck and hips readable against it.
- Compact workwear specific to the role leaves the limbs visible as the character shifts weight, acts and settles. The collar, coat and tool belt must leave enough space for the thin-line body and joints to stay recognizable in the main actions.
- Reuse the same character paragraph verbatim in every protagonist shot of the same story, including head shape, facial features, line weight of the body, joint connection points and costume identifying features. Write the scene and action separately.
- A reusable continuity prompt block is available: animate the hero as a hand-inked stick figure inside the painted 2D cel scene, preserve the plain ivory circle head with two tiny black dot eyes, one short mouth stroke and blank cheeks through turns, gaze and expression, keep the single thin torso stroke and shoulder and hip connections continuous, show anticipation, weight shifts and recovery with fabric or prop follow-through, and stage the performer and solid props on readable planes with the open walking path and the hand-prop contact point visible.
- Multi-character shots: mark the protagonist, supporting characters and background figures; give supporting characters distinct costume markers, silhouettes and positions and keep each one's markers across shots; the protagonist keeps the finalized head-to-body ratio and signature costume; bind a reference image only to the character it belongs to.

## Typography and captions

- Generated footage carries no captions or text: the fixed art direction paragraph requires edge-to-edge picture with no white margins, borders, panels, captions or text.
- A caption, title or subtitle treatment for the finished video: Not specified in this style's references.

## Motion, camera and pacing

- Generation prompts are written in four blocks: character; drawing style and scene; staging and contact; action and camera.
- Drawing style and scene: reuse the fixed drawing and texture paragraph in every generated clip, then write that scene's main color blocks, light direction, foreground, midground and background and visible environmental changes. Tie the environmental action to the character's task, for example the wind lifts the envelope first, which then triggers the reach to catch it.
- Staging and contact: write the starting point, work area, walkable route and prop positions. Use an oblique full-body or medium-wide shot to establish the long table, table corner and open aisle; the character walks around the table corner along the visible aisle and reaches only after stopping steadily; when the character must appear from behind the table, follow front and back occlusion explicitly until they walk out past the table edge. The hand should touch the prop at a definite moment and stay continuous with the grip.
- Action and camera: write trigger, effort, contact, result and recovery in time order. Arrange around one main action per shot with gaze, weight and pose changes, then pick the clothing hem, scarf, tool or environment related to that action for follow-through motion. State when the character moves, where they move and when they settle.
- When the character must walk to a position before pulling a rope or picking something up, split it into a full-body shot that establishes the position and a hand close-up.
- Keep action direction, gaze and prop state across shots.
- Same-scene continuation: watch the previous source clip at normal speed and choose a frame at the end of the range you intend to keep; face, body connections, pose, prop contact, lighting and composition must all pass. If the last frame shows stretching, broken limbs or prop drift, choose the nearest earlier approved frame and cut the previous clip to the matching join point, then put that single source frame into Flow's first-frame input, keeping the ratio and composition.
- Write the next clip's action continuing from that frame's position, gaze, hand contact, weight, prop motion and camera direction. Record the source clip, frame time and input method before generating; after generating, recheck the join for a pause, restarted action, reversed direction or prop jump; when joining, cut duplicated starting frames or extra pauses and recheck the seam at normal speed.
- A standalone new scene can be generated from text with the same character and drawing paragraphs and the new composition's scene and action.
- Multi-character staging: state who enters from where, who looks where, who holds which prop and who is in the foreground or background; give a handoff a clear hand contact and a visible change of prop ownership; keep the main action on a clear silhouette and let supporting characters and the environment carry the reactions; make front and back occlusion explicit when two characters cross; split an unreadable cluster of door opening, yielding and handing over into a continuous full-body shot and an action close-up.

## Sound

- MV editing marks the first vocal line, phrase changes, accents and the ending on the continuous music track before generating, and writes the visible character action or reaction for each key musical phrase plus how the shots before and after connect.
- Key pauses may be kept so the action and music land together.
- Music stays on its own complete track; wind and action sound effects are mixed in separately as the narrative requires.
- The same character action can take two consecutive ranges from the same approved source clip, then be reframed as a reaction shot and a wider follow-up shot. After editing, check at normal speed whether the action jumps back and whether a musical phrase is cut off.
- Narration, voice profile and mix targets: Not specified in this style's references.

## Best for / not for

- Full-bleed hand-inked 2D adventure animation with a thin-line stick figure in hand-painted scenery. The production guide documents a same-scene continuation workflow, standalone new scenes, multi-character shots and an MV editing workflow.
- A topic or genre suitability list and explicit exclusions: Not specified in this style's references.

## Hard rules and negative constraints

- Code-drawn stickmen, SVG skeleton diagrams and temporary pose sketches must never be submitted as a character reference or first frame, and are not packaged with the Skill. The two bundled sample screenshots are review comparisons only.
- An optional character reference may be a frame from an approved source clip, a generated image consistent with the A8 drawing method, or a user-supplied hand-drawn image. Bind it only to the character it belongs to and record the reference version explicitly.
- Under pure text-to-video the Ghibli anime prior tends to pull a thin-line stickman into a solid anime humanoid. The tested and recommended route (2026-12-11) is Flow `Ingredients` with the bundled coastal courier sample attached, stating in the first sentence that only the thin-line stickman anatomy and gouache drawing method are referenced and opening a brand-new scene directly, excluding the street and bicycle in the reference image. Light accessories such as a straw hat, scarf or cross-body strap keep the single-line thin black torso and Y-shaped hips clearly visible; this reliably produced source-footage texture in a single 15s clip.
- Iron rule for a single 15s continuous take: when a small floating prop on water, such as a paper boat, interacts with running on shore, avoid stacking a mid-clip hard cut and a side-by-side tracking shot across water and land planes inside one 15s clip, because the model tends to merge the prop in the water into the land surface. Prefer a single continuous take with no mid-clip hard cuts and state the fixed solid boundaries and contact landing points clearly.
- Only source ranges that pass every acceptance item may be used: face shape, body connections, clipping and contact, acting performance, multi-character consistency and drawing style consistency. Record the reference version, checked range and result per source clip; on failure record the time point and the problem; mark the status as pass, reject or pending review.
- Reject ranges showing blush, extra eyebrows or a nose, cheek circles or drifting facial features; a visibly disconnected head, neck, shoulder or hip, a missing or duplicated limb, or a torso that becomes a solid thick block; passing through a solid object, sliding, floating with a released prop, or a prop that jumps position; stiff translation, a long idle stand or several parts swinging at once; white margins, an obvious 3D plastic look, humanoid bodies, or a gray-green haze layer that flattens the scene and silhouettes.
- Repairs focus on the problem range: clarify the character description and entrance arrangement for face or costume drift, using an approved hand-drawn character image only when continuity requires it; fill in trigger, weight, action result and follow-through timing for stiff action; adjust costume occlusion and action amplitude for broken connections; make path, front and back relationship and contact point explicit for clipping; rewrite that scene's colors, light direction and spatial cues against the sample for drawing-style drift. Keep approved footage, recheck the problem range and neighboring cut points, and treat paint-outs or occlusion fixes on the finished video as that edit repair only — the Flow source clip is still recorded as it actually performs.
- Finished-video acceptance: watch the complete finished video at normal speed, compare shots across scenes and lighting side by side, and check action direction, character position, prop state and sound continuity at every cut point. Key plot must be driven by visible character action, reaction or interaction; reject when a continuous key passage contains only empty scenery or props so the protagonist's task or choice cannot be read. For MVs, also check that the action matches the musical phrase, downbeat or emotional turn.

## Formats and ratios

- The bundled summer color test clip used Omni 1.2 Flash, text-to-video only, at 720p, 6 seconds and 16:9.
- The `Ingredients` route with the bundled coastal courier sample produces source-footage texture in a single 15s clip.
- Composition is full-bleed and edge-to-edge in every shot, with no white margins, borders, panels, captions or text.
- When continuing from a source frame, keep the ratio and composition in Flow's first-frame input.
- A portrait or vertical specification: Not specified in this style's references.

## Files to read

Entry reference:

- [styles/a8-ghibli/references/a8-production-guide.md](./references/a8-production-guide.md)

Style references listed for this style in `styles/index.json`:

- [styles/a8-ghibli/references/a8-production-guide.md](./references/a8-production-guide.md)
- [styles/a8-ghibli/references/a8-summer-two-roles-prompts.md](./references/a8-summer-two-roles-prompts.md)

Scripts: none listed in `styles/index.json` for this style.

Assets listed for this style:

- [styles/a8-ghibli/assets/a8](./assets/a8) — the coastal courier and mountain workshop sample screenshots used as review comparisons.

Examples: none listed in `styles/index.json` for this style.

Shared pack `core` — Core guidance (both engines):

- [references/mode-execution-boundaries.md](../../references/mode-execution-boundaries.md)
- [references/getting-started.md](../../references/getting-started.md)
- [references/style-selection.md](../../references/style-selection.md)
- [references/narrative-blueprints.md](../../references/narrative-blueprints.md)
- [references/recommended-api-providers.md](../../references/recommended-api-providers.md)
- [references/installation-troubleshooting.md](../../references/installation-troubleshooting.md)
- [references/thumbnail-publishing-kit.md](../../references/thumbnail-publishing-kit.md)
- [references/youtube-title-formats.md](../../references/youtube-title-formats.md)
- [scripts/style-index.mjs](../../scripts/style-index.mjs)
- [scripts/apimart-image.mjs](../../scripts/apimart-image.mjs)
- [scripts/gemini-media.mjs](../../scripts/gemini-media.mjs)
- [assets/style-previews](../../assets/style-previews)

Shared pack `a-workflow` — A · Model Engine workflow:

- [references/a-production-and-review.md](../../references/a-production-and-review.md)
- [references/a-audio-timeline-and-review.md](../../references/a-audio-timeline-and-review.md)
- [references/voice-continuity.md](../../references/voice-continuity.md)
- [references/voice-continuity-es.md](../../references/voice-continuity-es.md)
- [references/storyboard-template.md](../../references/storyboard-template.md)
- [references/examples.md](../../references/examples.md)

## Source of truth

This file is a derived summary of [styles/a8-ghibli/references/a8-production-guide.md](./references/a8-production-guide.md) and [styles/a8-ghibli/references/a8-summer-two-roles-prompts.md](./references/a8-summer-two-roles-prompts.md), with file lists taken from `styles/index.json`. Those reference files remain authoritative; if this summary and a reference disagree, follow the reference.
