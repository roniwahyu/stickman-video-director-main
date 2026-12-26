# A7 · Rubber Hose Animation

> A 1930s ink-and-paint look: one original thin-line stickman performing elastic theatrical comedy inside finely drawn period scenery, colored in dusty sage-gray, pearl gray, gray-taupe and pale ivory with tiny faded brick-red accents. It is an A · Model Engine style driven by a frozen four-block prompt (fixed character, fixed drawing and palette, variable scene, variable timed action and camera), a bundled drawing reference attached as material rather than a first frame, and actual-output acceptance gates. It keeps its own story structure, acting and finishing.

## Quick facts

- Engine: A · Model Engine
- Aliases: Rubber Hose Animation
- Module: `styles/a7-rubber-hose/`
- Entry reference: [styles/a7-rubber-hose/references/rubber-hose.md](./references/rubber-hose.md)
- Preview image: ![A7 preview](../../assets/style-previews/a7.jpg)
- Shared packs: Core guidance (both engines) (`core`); A · Model Engine workflow (`a-workflow`)

## Visual identity

- An original early hand-inked theatrical cartoon with a fine-line stickman and an exquisitely hand-drawn 1930s background painting.
- A subdued colored palette: dusty sage-gray green, pearl-gray plaster, muted gray-taupe, pale ivory furnishings and tiny faded brick-red details. Not pure monochrome and not sepia.
- Every room object is defined first by a confident visible black pen outline, with small hand-drawn seams, hinges, joints and irregular edges. Color inside those contours is flat matte paint with delicate visible brush texture, soft stippling and sparse hatch strokes.
- A few broad, simple painted tone regions give depth; smooth shading wrapped around furniture does not.
- Uniform diffuse stage illumination: lamps remain off and walls and work surfaces have even tones, with no lit pools, glints, bloom, window glow or directional cast-light effects.
- Period craftsmanship and fine architectural drawing supply richness while shapes stay clear and quiet around the stickman; richness comes from drawing, not clutter, heavy scratches or smooth 3D materials.
- New settings keep the drawing method as well as the palette, with quiet action space around the actor.

## Character design

- One original stickman drawn as a literal thin-line stick figure: flat paper-white circular face, two black oval eyes, tiny brows and mouth, and exactly two short curved black hair tufts.
- The head outline directly touches a short black neck. Neck, vertical spine, two arms and two legs are each a single uniform fine ink stroke, like a pen-drawn stick diagram.
- Line thinness is described as about 2 pixels wide at 360p; that wording describes relative thinness, and output resolution is a separate setting. Do not turn it into a thick filled spine at 720p.
- Background remains visible immediately beside both edges of the narrow spine, even between the shoulders.
- Two small white outlined hands and two short black curved feet. All joints are visibly connected, and head size and line width stay constant during bending.
- Bare line body: no clothing, tie, black filled chest, triangular neck shape or rounded torso; no yellow face, thick hair clumps or bow tie.
- Do not substitute a familiar copyrighted cartoon character.
- The spine stays a thin line through bends and stretches; a sliding body, random flailing or detached limbs is not rich acting.
- The face and hands are flat clean neutral white with no yellow tint.

## Typography and captions

- Default generated footage has no incidental captions, words, logos or watermark.
- When text is requested, add readable period-compatible typography during finishing, timed by meaning and actual phrase pauses in any language. Preserve phrases, safe areas, contrast and readable duration, and use purposeful emphasis or micro-animation without hiding the actor.
- Acceptance checks every caption at final display size: semantic phrasing and correct timing, no omissions, repetition or overlap, readable duration, contrast and safe area, expressive but controlled animation, and no collision with key action.
- Lyrics are optional and specific to the showcase, not a standard A7 requirement. No text requested is an explicit `not_applicable`, not a reason to add sample lyrics.
- A future portrait film needs native staging and separate review, not a crop or an inherited landscape pass.
- Font, size, color and placement values: Not specified in this style's references.

## Motion, camera and pacing

- Build each standalone prompt from four blocks: fixed character → fixed drawing and palette → variable scene → timed action and camera. Copy Blocks 1 and 2 verbatim; the authoritative strings live in the approved prompt lock.
- Block 3 stays compact: name the period location, choose a few essential inked construction details and flat painted areas, establish the main prop and clear acting space. Match the drawing method, not just its colors, and do not import the reference kitchen's set or opening shot.
- Block 4 is a causal performance with anticipation, action, consequence and reaction and purposeful framing. State the important grips, releases, foot contacts and prop states, and keep head, neck and limb connections and the narrow spine stable.
- Timing follows the actual supported source duration and readable action. Map retained source ranges to the approved final timeline; one source may contain several edited shots and unused parts can be discarded. Four beats were useful in the ten-second tests, not a required shot quota.
- Direct anticipation, connected elastic movement, impact and overshoot, recovery, blinks and facial reactions. Keep grip and release, weight and planted steps readable, with shoulder and hip counter-motion.
- Use motivated framing, cuts and camera moves for setup, contact, reveal, reaction and payoff, maintaining screen direction and prop states. Do not impose a fixed shot count; actions must remain readable.
- For music-led work, analyze the authorized segment and align meaningful actions and cuts with its accents and phrase changes. A long static pose, random zoom or unrelated set change does not supply rhythm.
- No extra compulsory anchor paragraph or decorative inventory; check that the variable blocks do not contradict the fixed drawing rules.

## Sound

- Apply the A audio timeline contract for independent continuous music, optional narration or dialogue, action-mapped effects, ambience and actual final-file listening. It does not change the frozen visual blocks, the accepted samples or A7's no-default-narration and lyrics choices.
- Finish locally only when authorized: preserve accepted audio and assemble an independent continuous music master or deliberate cues, optional full narration, action-mapped Foley and ambience.
- For an MV, the approved song or excerpt is the master clock; do not restart or regenerate it per source clip.
- Avoid doubled native music; a flattened clip mix cannot be assumed to separate cleanly.
- Footage intended for external music or VO must not request those tracks per video clip. Specify native speech only for explicitly approved synchronized dialogue, and keep SFX cues tied to the retained actions.
- Track cue mappings, source fingerprints, licenses and required attribution; the showcase song is not automatically reusable.
- Actually watch and listen to the complete final encoded mix at normal speed, including joins and ending tails. Meters alone are insufficient, and absent listening capability is `not_checked`.

## Best for / not for

- Elastic theatrical comedy performed by an original thin-line stickman inside finely drawn early-cartoon scenery. The successful default is the direct route: reuse the approved character and style text plus an existing kitchen drawing reference, write a compact new scene and timed action, then generate video directly.
- Music-led work is supported by aligning actions and cuts to the authorized segment's accents and phrase changes.
- Narration, lyrics, a specific song, sadness, cloud companions and sample plots are not A7 defaults.
- The post-office and seaside-pier tests are reference examples, not required plots or pre-cleared soundtracks.
- Topic or genre suitability beyond the above: Not specified in this style's references.

## Hard rules and negative constraints

- A7 retains its own story structure, acting and finishing. Do not import A1–A5's five-stage structure, mandatory voice profiles or no-post-text contract, A6 lighting or narration, or a B-style code renderer.
- Copy Blocks 1 and 2 exactly into every standalone prompt. If a prompt limit prevents the complete fixed blocks, resolve the tool limitation rather than silently dropping them.
- Review all four blocks for contradictions, impossible contacts, overloaded beats, yellow faces, filled torsos, smooth shading and dramatic lighting.
- Attach the primary kitchen drawing reference to the model's supported material or reference-image input for identity and drawing style, not to its literal first-frame slot; in the successful Flow tests this was video type `Ingredients`. Verify the attached thumbnail and output settings before submitting. Merely naming the image or viewing it locally does not condition the model, and additional comparison images are optional.
- Missing reference input blocks a claim that the reference-guided setup was followed. A text-only diagnostic is recorded separately and never reported as a matched reference-conditioned test.
- The kitchen anchors the drawing, not the opening shot, layout or props of a new story; start in the requested new location, and another location must not inherit an unwanted kitchen opening. If the tool supports only first-frame conditioning, resolve that limitation within the user's scope before submitting.
- Record the actual input file and hash when available, or the provider asset identity and verified thumbnail when the original bytes are unavailable, plus input slot, role, exact prompt and job ID. Do not invent an image hash or download against the user's instruction; the manifest keeps bundled-file fingerprints separate from provider-input provenance, and the bundled kitchen file is not claimed to be byte-identical to the saved provider input or itself newly tested in those jobs.
- There is no mandatory new still, still-approval round or 360p/5s probe for every location. Additional stills or probes are diagnostics for a specific failure, not automatic paid stages.
- Prompt-only delivery alone does not authorize generation. A trial does not authorize the whole film, and low-resolution acceptance does not certify fine detail at the final resolution. Reuse existing equivalent approvals and check existing jobs after an interruption instead of resubmitting blindly.
- Do not silently switch models, add uploads, download, spend or call a text-only diagnostic in place of the tested material-reference workflow.
- After storyboard approval, supply all four fully expanded blocks, output settings, intended text and audio and the reference image with its input role as an independently usable prompt package, with no unresolved placeholders and no "same character/style as above".
- Acceptance records `pass`, `fail`, `not_checked` and `not_applicable` separately. A `not_applicable` needs a brief-specific reason and cannot excuse missing story action, broken anatomy or an unheard final audio track; any failed or required unchecked gate prevents a claim of completed acceptance.
- Repair only the offending scene or action within existing generation authorization, preserve accepted audio and shots, recheck the affected intervals and adjacent cuts, and perform a final complete viewing and listening of the changed assembled film. Recheck the changed result rather than equating a corrected prompt with a corrected film.
- Never call a technical pass proof of matched appearance, motion or sound; mechanical hash, link and media checks validate assets and packaging only. Selecting A7 alone does not authorize external publication or new paid operations.
- Keep the approved README pair — A7.1 "Chased by a Cloud" and A7.2 "A Rainy Street" — with A7.1 as the top preview. New test prompts do not replace these showcases or add gallery clips, and the earlier "Rotten Miracle" MV stays in the local archive without its song, lyrics or plot becoming defaults.
- Do not reopen an accepted test for further review after the user has stopped it, and do not invent missing review history.

## Formats and ratios

- The accepted new-location tests used Flow Omni 1.2 Flash at 720p, 10 seconds, native 16:9, one result per scene. These are observed settings, not a permanent provider guarantee or a universal A7 duration.
- The two README showcases are 1920×1080: A7.1 at 10 seconds, and A7.2 at 8 seconds after its first 2 seconds were removed.
- Follow the user's chosen model, settings and existing spend authorization; an authorized initial trial uses the selected model's lowest available output resolution.
- No portrait pass exists; a future portrait film needs native staging and separate review.
- Decode the complete final file and verify dimensions, ratio, duration, streams and start and end.

## Files to read

Entry reference:

- [styles/a7-rubber-hose/references/rubber-hose.md](./references/rubber-hose.md)

Style references listed for this style in `styles/index.json`:

- [styles/a7-rubber-hose/references/rubber-hose.md](./references/rubber-hose.md)
- [styles/a7-rubber-hose/references/a7-prompt-contract.md](./references/a7-prompt-contract.md)
- [styles/a7-rubber-hose/references/a7-acceptance.md](./references/a7-acceptance.md)

Scripts: none listed in `styles/index.json` for this style.

Assets listed for this style:

- [styles/a7-rubber-hose/assets/a7](./assets/a7) — bundled reference manifest, approved prompt lock, validated workflow record and validated prompts, plus the kitchen, courtyard and attic drawing references.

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

This file is a derived summary of [styles/a7-rubber-hose/references/rubber-hose.md](./references/rubber-hose.md), [styles/a7-rubber-hose/references/a7-prompt-contract.md](./references/a7-prompt-contract.md) and [styles/a7-rubber-hose/references/a7-acceptance.md](./references/a7-acceptance.md), with file lists taken from `styles/index.json`. Those reference files remain authoritative; if this summary and a reference disagree, follow the reference.
