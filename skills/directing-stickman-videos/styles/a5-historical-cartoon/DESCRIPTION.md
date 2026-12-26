# A5 · Historical Cartoon

> Expressive stick figures in era-specific costume, staged inside full-color painted historical landscapes and architecture and rendered as polished 2D cel-shaded cartoon with clean thick black outlines. It is an A · Model Engine style: each clip is a standalone text-to-video prompt assembled from a frozen drawing-grammar anchor, a story-specific era pack and complete cast cards. The drawing grammar is frozen; the era pack, cast and props change per story.

## Quick facts

- Engine: A · Model Engine
- Aliases: Style 5, Historical Cartoon
- Module: `styles/a5-historical-cartoon/`
- Entry reference: [styles/a5-historical-cartoon/references/historical-cartoon.md](./references/historical-cartoon.md)
- Preview image: ![A5 preview](../../assets/style-previews/a5.jpg)
- Shared packs: Core guidance (both engines) (`core`); A · Model Engine workflow (`a-workflow`); A1–A5 catalog and prompt contract (`a1-a5-catalog`)

## Visual identity

- Polished 2D cel-shaded historical cartoon: clean thick black outlines, softly shaded period clothing, sunlit painterly surroundings.
- Backgrounds are full-color painted landscapes or architecture, never empty white canvases, paper textures, ink wash, photorealistic people or glossy 3D characters.
- Cloth, leather and metal may carry soft shading and small highlights.
- Approved night or interior lighting changes illumination only; it does not change the drawing grammar.
- Catalog entry: full-color painterly historical settings, clean cel shading, era-specific wardrobe and props.
- Framing is full-bleed: edge-to-edge filling of 100% of the frame, with zero white borders.

## Character design

- Round white head on a short, sturdy white neck that grows from the clothed shoulders and supports the jaw. Head and neck form one continuous filled white silhouette, outlined in black only along its two sides, with the bottom of the neck entering the tunic neckline.
- The white jaw–short-neck–garment connection stays visible during walking, turns, tilts and camera cuts. Direct head-to-collar contact, a floating head, a background-colored gap or an exposed chest panel all fail. This connection rule is A5-only.
- Balanced adult stickman proportions rather than a big-headed chibi: the standing figure is roughly four head-heights tall, the head is visibly narrower than the clothed shoulder span, the torso is slightly longer than the head, the exposed neck is about one tenth of the head diameter, and thin black legs give a natural lower-body length.
- Thin black arms and legs, exactly two of each. Every uncovered arm, forearm, wrist and shin is one slender solid black stroke; costume may cover limbs without changing their underlying black line design.
- Face: two solid black vertical oval eyes with no iris or pupil detail, plus character-specific eyebrows, nose and mouth defined in the cast card rather than a universal template face. Cheek shading is subtle and carries no realistic skin texture.
- A nose may be one short shallow black curve on the white face, flat, smaller than half an eye's height — not a projecting bridge or a skin-colored blob.
- Expressions react to the action while eye shape, nose shape, face proportions and identity stay unchanged; a blink or closed-eye expression does not redesign the eyes.
- Hair and facial hair, when the cast calls for them, use a few clearly shaped locks with soft cel shading rather than flat featureless patches. A bald output fails a cast that names hair.
- Hands: each thin black wrist ends in one compact solid black rounded oval palm with a subtle integrated thumb bump, about 18% of head diameter long and 10% wide including the bump, visibly wider than the wrist. No separate fingers, finger lines, white fill or gloves. Grips are shown by contact or overlap between palm and prop; release is shown by moving the palm away; an empty raised hand keeps the same compact silhouette.
- Every character wears a full-torso upper garment (linen tunic, fitted bodice, robe, doublet or armor cuirass) covering the torso continuously from neckline to waist belt or skirt. A decorative neck collar plus waist kilt over an uncovered stick-line torso is never allowed, even in periods where people went bare-chested.
- Freeze an individual face, not one national template: choose era-appropriate hair, eyebrows and expressions per role without implying everyone from a country looks alike, and do not copy one reference character's hair or costume into unrelated eras.
- Each recurring role gets a complete cast card (role and age range, head/body proportions, neck connection and any beard or collar overlap, face and eye shape, hair or explicit absence, headwear, clothing layers and silhouette, limb treatment, palm design and wrist-to-sleeve attachment, footwear, distinguishing accessory) with at least two visible non-color differences.

## Typography and captions

- Generated footage carries no visible text, letters, numbers, subtitles, logos or watermarks; blank paper or abstract brush strokes only. Speech bubbles are banned too.
- Keep the generated-text ban separate from any requested post-production captions. Subtitles must align to actual final speech with semantic phrasing and no missing, repeated or reordered words.
- Caption font, size, placement and title treatment: Not specified in this style's references.

## Motion, camera and pacing

- Prefer a few readable physical actions over four unrelated effects; a deliberate reaction pause is valid.
- Wide establishing shots, lateral tracking, medium actions and close reactions should serve the narration.
- Maintain screen direction, and describe a planned time jump explicitly when adjacent states do not directly match.
- Keep one current pose per limb.
- Prop transfers need a clear release, travel and receiving state; do not spawn duplicate tools or transform one item into another.
- Beat count and timing come from the action, speech or music phrases and the intended cuts, not from fixed windows or a mandatory ten-second source. A longer source must keep advancing the story.
- Explainers can use the five-stage engine; narrative shorts can use setup → escalation → payoff without forcing a discussion question.
- Keep the cast as small as the story needs, and describe background groups as uniform ranks rather than many competing named roles.
- Keep appearance separate from action: a prop's shape belongs in its prop description, while who holds it, in which hand and whether it touches the ground belong in opening, action and ending states.
- Do not make all props permanently held or all characters permanently front-facing merely to prevent drift.

## Sound

- The era pack carries music: era-appropriate instruments and one coherent score direction. The Roman pack uses restrained drums, brass and strings for epic scenes and light plucked strings and woodwinds for daily life or comic scenes; piano is not mandatory.
- Final sound is an era-appropriate continuous score or arranged cues plus timed SFX and a voice-first mix on the final timeline under the A audio contract, not concatenated clip music.
- Only native-speech prompts add the exact complete approved line and the frozen voice block from `voice-continuity.md`. Footage intended for external VO must not request that narration from the video model, and an approved no-narration brief needs no narrator.
- Default finished narration is a verified full-film external master in the approved voice; the accepted male profile applies only when no other voice is requested, and a full profile is resolved through `voice-continuity.md` for other choices.
- The narrator stays off-screen and audio-only unless another arrangement is approved. A change in character gender, age, costume or era never recasts the narrator, and voice identity stays separate from music and visual emotion.
- No spontaneous lip-synced character dialogue, added speakers or grunts presented as new spoken lines. Keep the voice close and dry; location reverb belongs to environmental SFX.

## Best for / not for

- History explainers, historical daily life, civilization stories and historical comedy (catalog "Best For" for Style 5).
- Historical explainers, daily life, civilization stories and comic historical shorts, using expressive stick figures in colorful historical worlds (entry reference).
- A negative suitability list: Not specified in this style's references.

## Hard rules and negative constraints

- Repeat the fixed drawing-grammar anchor verbatim in every standalone prompt; it has four labelled parts: CHARACTER, FACE, PALMS and EXPOSED LIMBS.
- Freeze white head fill, head/body proportions, outline weight and black stick limbs within a story. Freeze each approved cast card and repeat its full description in every standalone prompt where the role appears — never "same character", an ellipsis or a name alone.
- Use the owner-selected baseline rather than stacking earlier experimental anatomy recipes; resolve character gender, age and garment wording once in Phase A and freeze the resulting anchor across clips.
- **Prompt routes:** the Sample 1 text-only structure for a short single shot (duration and ratio → drawing grammar copied exactly → era, setting, role, costume and one story-relevant prop → one readable action with starting pose, visible contact and a small reaction or result → matching negatives), and the general Phase B order for A5 clips (technical targets → style anchor, era palette and setting → full cast cards and prop counts → opening layout and held items → connected beats, camera purpose and ending state → sound role and, only for native speech, the frozen voice block → era-appropriate score, SFX and voice-first mix → compatible negatives).
- **Edo reproduction trial:** a diagnostic for a close match to the specific samurai, hands and collar of the first A5 showcase. It keeps the original structure but uses its own cast, hand and collar descriptions and leaves the general A5 anatomy block out of those prompts to avoid conflicting instructions. Its Roman pack is a separate example.
- Draft and confirm a new era pack per era instead of borrowing Roman armor or symbols; one Roman soldier is not a universal cast for all stories.
- Distinguish supported history from illustrative scenes or fictional jokes; do not invent quotations, statistics or historical events. Costume is simplified illustration, not evidence for an exact historical uniform.
- Call the output a `stickman animated video`, not just an `animated video`, and state the actual supported resolution rather than claiming a requested target was delivered.
- Keep the full prompt intact: remove conflicting or redundant wording rather than stripping identity details, and report an interface's actual length limit before changing approved content. There is no style-specific character-count cap.
- Keep negatives compatible with the approved cast; do not ban expressive faces, the chosen nose, historical clothing or chosen hair or beards.
- Standard negatives: no visible text, letters, numbers, subtitles, logos or watermarks; no speech bubbles; no blood or gore; no photorealistic faces; no 3D CGI; no paper texture; no extra limbs; no fused or duplicate heads; no costume changes; no extra characters; no individual fingers, finger separations, white hands or gloves; no floating head; no background gap between head and neckline.
- Reference images are advice only: recommend that users generate their own front, side and back character views and attach confirmed references with the complete prompt for every clip, but never supply or automatically generate reference images, never make them a delivery gate, and never claim an attachment was submitted when it was not.
- Localize changes to Style 5; the neck-connection and palm clarifications are A5-only and do not change A1–A4 or B-style anatomy rules.
- The baseline is a design target, not evidence of reliable text-only generation. Earlier round-tip or exposed-neck tests do not validate the revised silhouette; keep their failures as historical observations rather than overall stability passes.

## Formats and ratios

- The four accepted text-to-video trials (Imperial Rome, Northern Song, ancient Egypt, Viking era) ran at 360p, 5 seconds and 16:9 in Flow with Omni 1.2 Flash. Those settings describe the tests only.
- Set the actual duration and aspect ratio to suit the requested shot and the supported model; the trial settings are not a template.
- Full-torso period garments with full-torso coverage held cleanly across 15-second Flow generations spanning Edo Japan, Imperial Rome, Northern Song, Ancient Egypt and Renaissance Venice (verified 2026-12-11).
- Framing is full-bleed and edge-to-edge, with zero white borders.
- Source-local start and end times are stated inside the actual generated duration and mapped to the final edited shots.

## Files to read

Entry reference:

- [styles/a5-historical-cartoon/references/historical-cartoon.md](./references/historical-cartoon.md)

Style references listed for this style in `styles/index.json`:

- [styles/a5-historical-cartoon/references/historical-cartoon.md](./references/historical-cartoon.md)

Scripts: none listed in `styles/index.json` for this style.

Assets: none listed in `styles/index.json` for this style.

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

Shared pack `a1-a5-catalog` — A1–A5 catalog and prompt contract:

- [references/a1-a5-direction.md](../../references/a1-a5-direction.md)
- [references/style-catalog.md](../../references/style-catalog.md)
- [references/omni-flash-prompt-contract.md](../../references/omni-flash-prompt-contract.md)

## Source of truth

This file is a derived summary of [styles/a5-historical-cartoon/references/historical-cartoon.md](./references/historical-cartoon.md), the Style 5 parts of [references/style-catalog.md](../../references/style-catalog.md) and the A1–A5 rules in [references/voice-continuity.md](../../references/voice-continuity.md), with file lists taken from `styles/index.json`. Those reference files remain authoritative; if this summary and a reference disagree, follow the reference.
