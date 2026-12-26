# B1 · Minimal Line Art

> A near-white, faintly gridded paper page with fine hand-drawn black pen stick figures, coloured marker props and large hand-lettered scene text, rendered locally by the Code Engine rather than generated as video. The drawing, character, background, typography and native-voice baseline is the user-approved Ryan V4 sample, extended by an accepted long-form film and an accepted 10-second native portrait clip. Production is voice-led: narration runs at native 1x, and every visual reveal is bound to the exact spoken word.

## Quick facts

- Engine: B · Code Engine
- Aliases: Minimal Line Art; minimal hand-drawn
- Module: `styles/b1-minimal-line-art/`
- Entry reference: [styles/b1-minimal-line-art/references/b1-minimal-handdrawn.md](./references/b1-minimal-handdrawn.md)
- Preview image: [assets/style-previews/b1.jpg](../../assets/style-previews/b1.jpg)
- Shared packs: Core guidance (both engines) (`core`); B · Code Engine runtime (`b-runtime`); B1–B9 cross-platform code playbook (`b-code-playbook`)
- Style-specific script: [styles/b1-minimal-line-art/scripts/b1-ui-kit.mjs](./scripts/b1-ui-kit.mjs)
- Style-specific assets: [styles/b1-minimal-line-art/assets/b1](./assets/b1)
- Style-specific examples: [styles/b1-minimal-line-art/examples/b1](./examples/b1)

## Visual identity

- Near-white warm paper `#FDFDFC` with an extremely faint broad square grid. It is not pure white, beige parchment or prominent texture.
- At 1280x720: 64px grid spacing, `rgba(76,90,105,.036)` and 0.8px lines above y=610; the bottom 110px caption band stays the same solid paper colour.
- In portrait, use the native caption and safe-area layout instead of carrying the landscape band to the screen edge.
- Scale the paper treatment uniformly without stretching it, and do not add visible grain or stronger texture by default.
- Expressive hand-drawn stick figures with fine, slightly irregular black pen outlines.
- Hand-drawn coloured props, marker accents and curved arrows, in a limited warm yellow, red and green plus ink and navy.
- Use recognisable, detailed-enough objects, diagrams and relevant marks rather than crude placeholder symbols. A coherent licensed icon family can support the drawings.
- Real screenshots may appear briefly as evidence in restrained rounded frames with fine outlines, light shadows and small accents, kept subordinate to the hand-drawn world. Evidence frames may also use a fine grey edge; keep borders complete and clear of captions, faces and hands, and check the final encoded crop rather than only the source resolution.
- Do not import the reference video's parchment. The original three-pose sheet belongs to the included demo and is not a fixed pose library for new productions.

## Character design

- Slender proportions: a modest round head, a long single-line torso and limbs, and small oval hands and feet. An upright figure reads as about 4-4.5 heads tall; this is a proportion guide, not a rigid measurement for seated, bent or close-up poses.
- Signature features: two curved top hair tufts and close-set vertical black oval eyes. Text-only prompts drift into generic bald stickmen.
- Avoid oversized chibi heads, short limbs, mitten hands and filled or triangular shirt-like torsos. Arm lines crossing the body are not a filled torso.
- Push expression beyond the calibration stills so it reads at small viewing size: black oval eyes, visibly raised, pinched or asymmetric brows, and a clearly changing mouth shape (wide surprise, open-mouthed frustration, squinting strain, a broad grin, a deflated frown). Small tears or sweat marks can support a strong beat.
- Do not reuse one worried face, a tiny smile or a constant screaming expression throughout.
- Act with the whole body: emotion changes gaze, head tilt, body lean, arm reach and stance together. Vary profile and three-quarter views, sitting and standing, shoulder and hip direction, and weight-bearing legs.
- Hands must genuinely touch the keyboard, mouse, note or supported object; plant feet and show believable balance. Prefer purposeful asymmetry and clear silhouettes over front-facing pictograms or one pose with a swapped mouth.
- New content, new acting: keep a video's cast design consistent, but generate the expressions, poses and prop interactions that story needs. Build a small story-specific reference batch before composing, and do not recycle the demo's three poses or the guide's two scenes across every video. Reuse valid assets for holds and continuity rather than redrawing accepted material.
- Detailed enough, not cluttered: keep one clear focal action and leave room for the short scene text and captions. Avoid generic placeholder symbols and unrelated logo piles.

### Cross-platform asset locks

- When calling any image generator or API adapter (for example `scripts/apimart-image.mjs`, which prioritises `gpt-image-2` by default with optional `nano-banana-2`/`3`, or `scripts/gemini-media.mjs`), always attach `--reference styles/b1-minimal-line-art/assets/b1/character-acting-reference.png` and `--reference styles/b1-minimal-line-art/assets/b1/approved-2026-10-23-motion-sheet.png` as actual image inputs.
- **Three-image face lock:** first generate one story-specific anchor character (`char-anchor.png`) from those two references, then pass all three for every subsequent pose, explicitly requiring tiny close-set solid black vertical oval eyes, two curved top hair tufts and thin black ink on pure `#FFFFFF`, and forbidding cartoon eyes, shading and filled torsos.
- **Character and prop separation:** generate characters and props as separate transparent `--cutout` PNGs (flood-fill outer white so the interior white head stays opaque). Never bake props into character PNGs; pop props with `relWordAt(words, ...)` in sync with narration.
- **Safe-zone scaling and planted feet:** compute rendered character width and height from the trimmed PNG aspect ratio and clamp `bottomY <= 566` (`maxH <= 405`) on 1280x720. Keep planted characters stationary (`x` unchanged across keyframes); never horizontally slide a standing stickman.

## Typography and captions

- Large, short in-scene text is the visual focal point. Preserve the hand-lettered hierarchy: big short scene text with selective bold, colour or underlining, and quieter readable captions below.
- Hand font comes from `defaultHandFont` in `scripts/autopilot-core.mjs`. macOS resolves the native `/System/Library/Fonts/Supplemental/Chalkboard.ttc`; Windows and Linux fall back to the OFL `ComicNeue-Bold.ttf`, preserving upright rounded hand-lettering rather than the slanted cursive `Caveat.ttf`, which stays bundled only for explicit opt-in or glyph checks.
- Screen copy is strictly 1-4 spoken keywords, with zero unspoken PPT subheadings that fight the narration.
- Draw checkmarks and arrows as vectors rather than Unicode symbols when using Chalkboard.
- Use 1-2 underlines per video; never repeat underlines on every shot.
- The accepted historical sample's six-pixel offset is not a new typography preset.
- Do not redistribute Apple font files, and do not claim the bundled licensed Caveat fallback is already visually equivalent; review any replacement at phone size.
- For other scripts and languages, configure a readable licensed font with the required glyphs. A necessary language glyph fallback retains the ratio-specific size; record it, or a genuine user-approved restyle, rather than silently substituting or shrinking type.

### Landscape caption typography

- The entry reference and cross-platform lock 5 specify `400 28px #535353` short-phrase captions centred in the `#FDFDFC` bottom band at baseline y=660 on the 1280-wide design plane, with `Noto Sans` or a matching `Chalkboard.ttc` set through `captionFont`.
- The production supplement and the shared B1-B3 portrait contract instead state that landscape retains Noto Sans 600 at 34 design units, also at baseline y=660, and the shared contract lists landscape B1/B2/B3 as 34/40/34 design units. These two statements conflict; treat the entry reference as the style-specific typography rule and confirm the current default before rendering.

### Portrait caption typography

- Portrait uses 64 design units under the native portrait contract, with a reserved readable caption band inside the declared safe area.
- B1 portrait captions inherit the project's hand-font slot: `font`, then configured `AUTOPILOT_FONT`, then bundled Caveat. An explicit `captionFont` wins, subject to the normal restyle rules.
- The approved portrait uses Chalkboard (renderer alias `Hand`) for captions as well as headings. Preserve that accepted treatment when continuing it; do not silently render Noto and claim to reproduce that look.
- Keep text, faces and evidence out of the portrait caption footprint, and verify the actual portrait at 1x phone viewing size.

## Motion, camera and pacing

- Voice leads at native 1x continuous speed (`scripts/edge-tts-narrate.mjs` `WordBoundary`). Never slow speech or insert artificial pauses to inflate length.
- Every visual reveal (second heading lines, icons, comparison cards, underlines, sticky notes, props) must anchor its `from`/`keys` to the exact spoken word onset via `relWordAt(words, shotStart, ...)` in `styles/b1-minimal-line-art/scripts/b1-ui-kit.mjs`, never hardcoded `0.12s / 0.30s / 0.45s` bursts before the word is spoken.
- Keep `auditBStyleWordRhythm(project, words).ok === true`.
- Favour in-scene progressive beats (for example evolving states on spoken words such as `Write -> Edit -> Refresh`) and preserve ordered semantic builds: relevant text, diagram parts, prop states or alternatives appear in the order the viewer needs them, with readable final holds and meaningful local action.
- Showing every element immediately and adding a small wobble later does not retain the accepted build process.
- Keep at least 55-65% `#FDFDFC` paper whitespace.
- Character shots occupy roughly 60-70% of direct screen time for the approved B1 promotional format. That is screen time, not image area, and not a hard requirement for every story; include character-free closeups and reading holds with purposeful picture progression.
- Fit pictures and information reveals to the actual spoken meaning, not speech to prebuilt slides.
- Use semantic match cuts, a prop carried between ideas, closeups and a settled frame after an action. Vary text, character and prop entry order by meaning, and sometimes show the complete composition immediately.
- Do not apply a repeating title/icon/underline build to every shot, speed up all cuts, or keep the camera moving constantly.
- Animate relevant hands, head, held objects or props locally with clear contact and weight. Whole-image zooms, pans and fades alone do not satisfy the baseline's micro-animation.
- UI kit elements available through `styles/b1-minimal-line-art/scripts/b1-ui-kit.mjs`: `springPop` comparison cards, pastel sticky-note tiles, fingertip callouts and borderless step icons, plus borderless hand-drawn icon strips and clean single-border cards. Native `pivotX`/`pivotY` with `scaleX`/`scaleY` keyframes in `scripts/autopilot-core.mjs` gives centre-pivoted overshoot bounces.
- Shared B gates apply to every B style, not only B1: the first-30-second picture/SFX/copy hook, natural captions, sharp evidence, content-matched icons, no filler repetition, principal-picture progress within 2.5 seconds and whole-film detail gates from the B common checklist. B1 meets them through hand-drawn acting, props and readable hierarchy, preserving settling time rather than forcing faster cuts. For the 2.5-second rule prefer meaningful hand, head or object motion, developing hand-drawn diagrams or relevant real moving media.

## Sound

- Voice reference only: Ryan V4 uses Google Gemini Bodi; the older V15 uses Google Gemini Sadaltager. A new B1 project may use the user's chosen or available configured TTS service or voice; help configure that route rather than requiring Gemini.
- Keep the selected voice's native rate and default treatment, and preserve existing accepted recordings without automatic regeneration.
- Use narration, synchronised phrase captions and restrained action-specific SFX in every finished B1 preview or film. Effects must remain below the voice.
- Use a quiet, story-appropriate continuous bed with restrained original or licensed action-specific taps, paper, reveals, impacts or transitions; a motivated audio cut is allowed.
- Landscape B1 authors using `captionFont` with the Chalkboard/ComicNeue family may pair the UI kit with whisper-quiet `bgm-morning.mp3 <= 0.018` and soft `cloth` and `book_flip` Foley.
- Sample-directed BGM is included by default under the completeness gate, not A's mandatory piano.
- Listen to the actual output; technical checks cannot prove the sound matches the baseline.

## Best for / not for

- The references frame B1 around a promotional or explainer format with a hand-drawn character, evidence inserts and a hand-lettered hierarchy; the 60-70% character-presence target is explicitly not a quota for every genre.
- An explicit list of suitable or unsuitable subjects: Not specified in this style's references.

## Hard rules and negative constraints

- B1 is separate from all A-style generation prompts and other B styles. Do not alter A, another B style, the public showcase or existing accepted recordings when maintaining this standard.
- Do not replace or revoice accepted showcase media automatically. The current public showcase uses the Ryan V4 / native Bodi baseline; the earlier original-speed Sadaltager V15 remains an archived example, not the current production target.
- Keep the style, not the Ryan script, exact shot sequence, creator props or repeated poses. New subjects require corresponding acting, evidence and scene design.
- The included three-pose atlas and declarative runtime example is an engineering fixture, not a fixed cast and not a claim to reproduce Ryan V4 automatically. Author new layered artwork and poses for the story and inspect the rendered result.
- Apply the production checklist to every shot of the full film, not just the opening sample, and keep the accepted opening's linework, asset detail, typography, screenshot framing, motion and sound quality through the body and ending.
- A capable production path must not quietly downgrade to demo poses, crude symbols, static slides, camera drift or television noise.
- Never present an illustrated or translated interface as genuine software footage.
- Do not import the reference video's parchment background.

### Shared B1-B3 reference-effect acceptance (applies to B1, B2 and B3)

- Target the actual accepted sample's effect through story-specific artwork, acting, motion, captions and sound; verify real capability and the encoded result. An environment name, a successful fixture, a render, a pixel-change check or a contact sheet is never a substitute.
- Genuine tool limitations may yield a disclosed limited best effort, never a sample-equivalent pass. Record `reference_review.author_id` and `reference_review.capability` with mode `sample_target` or `limited`; do not select `limited` merely because the work is hard.
- Inspect references at normal speed with the mix and with attention to the picture alone, and record concrete reference timestamps and observations.
- Required observations on the actual encoded MP4: artwork and design; acting and contact; motion and editing; hierarchy and language; captions and timing; sound and rhythm.
- B1 per-shot review checks: `drawing_character`, `semantic_acting`, `contact_continuity`, `composition_evidence`, `typography_captions`, `timing_pacing`, `sound`. Each needs in-shot timed observations citing that shot's continuous clip.
- B1 baseline comparisons: `b1-ryan-v4`, plus `b1-native-portrait-2026-11-13` for portrait; the landscape comparisons remain required alongside portrait.
- In `sample_target` every check must pass; in `limited` only style-effect checks may record an observed `unmet`, while typography/captions, timing/pacing and sound still require a real pass.
- The independent reviewer must actually inspect the media and their ID must differ from the production author; generated review templates start unknown and must not be self-filled.
- Sample visual review and actual user approval are separate; a review record, approval note or CLI status never invents user acceptance, extra budget or publication authority. No automatic paid retry, upload, showcase replacement or GitHub publication follows.

## Formats and ratios

- Landscape baseline: 1280x720 design plane, with the caption baseline at y=660 and the planted-character clamp at `bottomY <= 566` (`maxH <= 405`).
- Portrait is required whenever height exceeds width. Use a 1280-unit-wide design plane with height `1280 x outputHeight / outputWidth` (about 2275.56 for 9:16); uniform output scaling preserves proportions, and merely shrinking a landscape scene does not create a native composition.
- Default portrait safe-area fractions: left .06, right .12, top .08, bottom .18. Allowed ranges are left .04-.30, right .08-.30, top .04-.30 and bottom .12-.30, with each opposing pair totalling no more than .50. A project may supply its own `portrait.safe_area`; omitted sides retain the defaults.
- Portrait captions: 64 design units (16px at a 320px display width, 18px at 360px). A genuinely user-approved portrait caption override stays within 64-96 design units (16-24px at a 320px display width); a language fallback alone does not authorise a size change.
- Landscape captions: 34 design units per the shared contract, or `400 28px #535353` per the entry reference (see the conflict noted above).
- Portrait review requires independent 1x playback of the complete encoded scope in a 320-480px-wide phone-size viewport at the native aspect ratio, with per-shot passes for `native_composition`, `caption_readability`, `action_visibility` and `platform_safe_area`. A full-size desktop frame, zoomed crop or contact sheet is insufficient.
- Every portrait shot needs a native descriptor with intent, optional `background_ids` and regions with roles `actor`, `prop`, `information` or `contact`; regions stay inside the computed picture-safe bounds with their bottom no lower than `caption.band_top - 24`.

## Files to read

- Entry reference: [styles/b1-minimal-line-art/references/b1-minimal-handdrawn.md](./references/b1-minimal-handdrawn.md)
- Production and acceptance supplement: [styles/b1-minimal-line-art/references/b1-production-qa.md](./references/b1-production-qa.md)
- Shared B1-B3 native portrait contract: [references/b1-b2-b3-native-portrait.md](../../references/b1-b2-b3-native-portrait.md)
- Shared B1-B3 reference-effect acceptance protocol: [references/b1-b2-b3-reference-acceptance.md](../../references/b1-b2-b3-reference-acceptance.md)
- Style script: [styles/b1-minimal-line-art/scripts/b1-ui-kit.mjs](./scripts/b1-ui-kit.mjs)
- Style assets: [styles/b1-minimal-line-art/assets/b1](./assets/b1)
- Style examples: [styles/b1-minimal-line-art/examples/b1](./examples/b1)
- Preview image: [assets/style-previews/b1.jpg](../../assets/style-previews/b1.jpg)
- Module index card: [STYLE.md](STYLE.md)

Baseline media named by the references:

- [styles/b1-minimal-line-art/assets/b1/approved-2026-10-23.mp4](./assets/b1/approved-2026-10-23.mp4) (21.3-second Ryan V4 baseline with sound)
- [styles/b1-minimal-line-art/assets/b1/approved-2026-10-23-contact-sheet.png](./assets/b1/approved-2026-10-23-contact-sheet.png)
- [styles/b1-minimal-line-art/assets/b1/approved-2026-10-23-motion-sheet.png](./assets/b1/approved-2026-10-23-motion-sheet.png)
- [styles/b1-minimal-line-art/assets/b1/approved-baseline.json](./assets/b1/approved-baseline.json)
- [styles/b1-minimal-line-art/assets/b1/approved-2026-10-24-longform-contact-sheet.jpg](./assets/b1/approved-2026-10-24-longform-contact-sheet.jpg)
- [styles/b1-minimal-line-art/assets/b1/approved-production-standard.json](./assets/b1/approved-production-standard.json)
- [styles/b1-minimal-line-art/assets/b1/character-acting-reference.png](./assets/b1/character-acting-reference.png)
- [styles/b1-minimal-line-art/assets/b1/portrait-approved-2026-11-13.mp4](./assets/b1/portrait-approved-2026-11-13.mp4) and [styles/b1-minimal-line-art/assets/b1/portrait-approved-2026-11-13.json](./assets/b1/portrait-approved-2026-11-13.json)

## Source of truth

This file is a derived summary of [styles/b1-minimal-line-art/references/b1-minimal-handdrawn.md](./references/b1-minimal-handdrawn.md), [styles/b1-minimal-line-art/references/b1-production-qa.md](./references/b1-production-qa.md) and the two shared B1-B3 contracts, [references/b1-b2-b3-native-portrait.md](../../references/b1-b2-b3-native-portrait.md) and [references/b1-b2-b3-reference-acceptance.md](../../references/b1-b2-b3-reference-acceptance.md). Those reference files remain authoritative; if this summary and a reference disagree, follow the reference.
