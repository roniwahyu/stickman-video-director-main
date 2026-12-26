# A10 · Paper Stop Motion

> A tabletop diorama built from matte coloured cardstock and animated as stop motion, produced through the Model Engine. Every prompt carries one fixed character sentence copied verbatim from a separate text file, and the story is built from a familiar task plus one paper prop that does something unexpected. The reference is organised around prompt preflight, preservation of an approved take, readable physical cause and effect, and a 1x review gate before delivery.

## Quick facts

- Engine: A · Model Engine
- Aliases: Paper Stop Motion
- Module: `styles/a10-paper-stop-motion/`
- Entry reference: [styles/a10-paper-stop-motion/references/a10-paper-stop-motion.md](./references/a10-paper-stop-motion.md)
- Preview image: [assets/style-previews/a10.jpg](../../assets/style-previews/a10.jpg)
- Shared packs: Core guidance (both engines) (`core`); A · Model Engine workflow (`a-workflow`)
- Style-specific script: [styles/a10-paper-stop-motion/scripts/a10-prompt-preflight.py](./scripts/a10-prompt-preflight.py)
- Style-specific assets and examples: none listed in `styles/index.json`

## Visual identity

- Build a tabletop diorama from matte coloured cardstock with visible cut edges, paper fibres, overlapping flat pieces and soft shadows between layers.
- Props and effects share the cardstock construction; they are not a separate material or effect layer.
- Scene, palette and props can vary with the story.
- Use clear hand-posed actions and reactions.
- The paper's folds, stiffness or movement should help sell the surprise.
- Specific palette values, paper stock, lighting setup and camera lens: Not specified in this style's references.

## Character design

- The character is defined by one fixed sentence in [styles/a10-paper-stop-motion/references/a10-character.txt](./references/a10-character.txt): exactly one flat stick figure with a round ivory cardstock head, two black ink dot eyes, a tiny curved ink smile and thin charcoal cut-paper limbs.
- Copy that sentence verbatim into each A10 prompt, for new stories and for revisions, even when the rest of the prompt is in another language.
- Leave the character sentence unchanged when editing the setting, story or action, keep the wording identical in the submitted prompt, and omit separate face, body or costume descriptions.
- Identity checks compare the flat round ivory head, ink-dot eyes, tiny smile, slim dark stick body, limb proportions and attached paper hands. Simple eyebrows pass when they are consistent.
- Specify each action using the same flat cardstock figure, with the operating paper hand visibly connected to the puppet's own arm during contact.
- Resolve ambiguous wording such as "fingers enter from above" before submission.

## Typography and captions

- The default setup is no dialogue, no text and no music.
- Caption style, font and on-screen text treatment: Not specified in this style's references.

## Motion, camera and pacing

- Open during the action. In a 15-second short the first three or four seconds should already show the task and an unexpected change, or a reason to watch the next action.
- Give a longer version an additional action, complication or reaction that follows from the original story.
- Keep the approved pace and avoid idle gaps between cause and effect.
- Write two or three broad story beats for a 15-second prompt and describe camera changes at visible action cues.
- Useful views: one that establishes the task, a closer view that shows how the prop works, and a result or reaction view when it adds information.
- Within a shot, each pose or prop movement advances the action.
- Across shots, keep the same action phase, hand contact, prop state, screen direction and landmarks.
- A fixed camera can still cover several distinct actions. Shot count and shot length follow the story and the brief.

### Readable cause and effect

- Frame the character's hand, the contact points, the prop's starting state and the immediate result together in one uninterrupted shot for each story-critical interaction.
- Choose an angle that keeps the operating hand and the prop's moving part separately readable at playback speed.
- Describe the action in ordered beats and leave enough screen time for each cause and effect to register.
- For the approved story "He Hung Up the Rain Cloud", keep the same cloud, clothespin and single pot with the original wilted flowers in view, and align the pot under the cloud so the route to the soil is visible. The required order is:
  1. The puppet visibly squeezes the clothespin handle, positions the cloud, then lets the jaws close on it.
  2. The puppet releases the handle and takes its hands away; the same cloud stays clipped to the line.
  3. Only then do the paper raindrops fall from that cloud and visibly land inside the original pot.
  4. After the drops reach the pot, the same wilted stems rise and their blooms open; every bloom stays attached to a stem already visible at the start. Give the puppet a readable reaction or hold the payoff briefly.
- For new stories, test the equivalent setup, physical operation, state change and visible consequence.

## Sound

- With the default no-dialogue, no-text and no-music setup, use action-synced paper Foley and ambience where appropriate.
- Voice, music and mix-level rules: Not specified in this style's references.

## Best for / not for

- Start with a familiar task and one paper prop that does something unexpected. Write what the character is trying to do, what changes when they handle the prop, and how they react to that specific result.
- The character's action must be necessary to the outcome, and the prop must be put to work in the story, as the towel shake releases the hidden cloud in the approved 9-second short.
- Revise pitches that rely on pretty scenery, or on an effect that would play out the same way without the character.
- An explicit list of suitable or unsuitable subjects: Not specified in this style's references.

## Hard rules and negative constraints

- Submit only text that has passed preflight. Save the final text that will be sent and run, from the Skill directory: `python3 styles/a10-paper-stop-motion/scripts/a10-prompt-preflight.py /path/to/final-prompt.txt`. The script checks that the original character sentence occurs exactly once.
- Repeat preflight after any edit, including changes made after pasting into a browser.
- Read the rest of the submitted text for added character descriptions, and check the story beats, before submission.
- For a revision, compare against the approved take's character before writing; use a clean approved frame as an identity reference when the generation route permits it, and for a text-only request compare with the approved take during review.
- Fail the cloud sequence if the hand is hidden at contact, a separate or live-action hand operates the clip, the jaws move without visible hand operation, the cloud changes or shifts without cause, the drops miss the pot, any original bud stays closed, flowers open early, or an extra clump appears.
- Character identity fails on a broad body panel, clothing, a sculpted or folded head, a visible nose, a duplicate figure, a detached hand or a live-action hand.
- Reject an opening that spends several seconds on one slow setup, a repeated action across a cut, or a long hold that adds nothing. An intentional reaction hold may pass.
- Keep rejected footage internal, record what failed and where, and repair the affected scope within the existing authorisation.
- Saving this contract or recording a failed gate does not authorise another generation; follow the shared retry limits and the user's current budget.
- When playback is unavailable, report the blocker and leave the candidate pending.

### Preserve the approved take in a local revision

1. Identify the exact approved take or range before writing the revision prompt. Record the target defect and the elements to retain: character identity, camera angle and motion, subject scale and placement, set landmarks and prop positions, acting and reaction beats, and the timing of cuts and payoffs.
2. Keep usable approved footage on the timeline and change only the affected shot, range or continuation. If an edit or extension is suitable and authorised, use the actual approved clip or a boundary frame as the tool's input and check the resulting join. For a pure text-to-video request, carry the same composition, blocking and beat order into the standalone prompt, treat the result as a new take, and compare it explicitly with the approved baseline.
3. If the brief calls for a fixed shot, keep the camera and layout fixed through the key action. Recheck the entire cut against the baseline. A revision that fixes the target defect while losing approved composition, performance or rhythm fails.

### Review before delivery

The producing agent watches the complete candidate at 1x speed, from the opening action through the closing reaction, with the final sound when present; checks legibility at the intended viewing size; and replays and steps through suspect passages to locate defects.

| Required gate | Pass condition |
| --- | --- |
| Character identity | First visible frame, a clear full-body pose, the contact action and the ending match the original character sentence and the approved take, with continuity verified throughout. |
| Composition | Intended framing, set geography and prop count remain consistent; a revision preserves the approved composition outside the targeted change. |
| Story, performance and pace | At 1x the task and hook are identifiable in the opening, the causing action is followable, and the reaction is visible; each cut reveals useful information or follows the action into its next phase. |
| Physical cause and effect | Each critical action and its consequence are visible in the correct order. |
| Complete playback | The exact candidate was watched end to end at 1x before delivery, with the checked range and timecoded observations recorded. |

- Mark each gate `pass`, `fail` or `not_checked`. Reject the candidate if any gate fails; keep it pending if any gate is unverified. Delivery requires a pass on every gate.
- Use stills, prompt compliance and render checks for diagnosis only.

## Formats and ratios

- Aspect ratio, resolution and frame rate: Not specified in this style's references.
- Duration: a 15-second short with two or three broad story beats is the worked example; the approved rain-cloud short is 9 seconds; a longer version adds an action, complication or reaction from the original story.
- Viewing: legibility is checked at the intended viewing size, and the action chain must stay clear at 1x on a complete playback.

## Files to read

- Entry reference: [styles/a10-paper-stop-motion/references/a10-paper-stop-motion.md](./references/a10-paper-stop-motion.md)
- Fixed character sentence: [styles/a10-paper-stop-motion/references/a10-character.txt](./references/a10-character.txt)
- Prompt preflight script: [styles/a10-paper-stop-motion/scripts/a10-prompt-preflight.py](./scripts/a10-prompt-preflight.py)
- Shared Model Engine workflow required by the entry reference: [references/mode-execution-boundaries.md](../../references/mode-execution-boundaries.md) (section `a-unified-workflow`)
- Shared production and review contract required by the entry reference: [references/a-production-and-review.md](../../references/a-production-and-review.md)
- Preview image: [assets/style-previews/a10.jpg](../../assets/style-previews/a10.jpg)
- Module index card: [STYLE.md](STYLE.md)

## Source of truth

This file is a derived summary of [styles/a10-paper-stop-motion/references/a10-paper-stop-motion.md](./references/a10-paper-stop-motion.md) and [styles/a10-paper-stop-motion/references/a10-character.txt](./references/a10-character.txt), together with the shared `core` and `a-workflow` packs the entry reference points to. Those reference files remain authoritative; if this summary and a reference disagree, follow the reference.
