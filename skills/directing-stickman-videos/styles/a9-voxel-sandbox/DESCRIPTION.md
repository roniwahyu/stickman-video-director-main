# A9 · Voxel Sandbox

> A block-built sandbox world produced through the Model Engine: one fixed voxel-style stick figure moves through a variable world of cube terrain, props and mechanisms. Each generation is a standalone text-to-video prompt that repeats one verbatim character block and describes the world, cast and shot plan around it. The reference is organised around gameplay-style pacing, cut continuity and unbroken shots that prove a mechanism actually works.

## Quick facts

- Engine: A · Model Engine
- Aliases: Voxel Sandbox
- Module: `styles/a9-voxel-sandbox/`
- Entry reference: [styles/a9-voxel-sandbox/references/a9-voxel-sandbox.md](./references/a9-voxel-sandbox.md)
- Preview image: [assets/style-previews/a9.jpg](../../assets/style-previews/a9.jpg)
- Shared packs: Core guidance (both engines) (`core`); A · Model Engine workflow (`a-workflow`)
- Style-specific scripts, assets and examples: none listed in `styles/index.json`

## Visual identity

- The lead is fixed; the world is variable. Location, palette and supporting cast may change while the lead and the block-world visual grammar stay recognisable.
- Terrain and objects are block-built and must give the player a reason to run, jump, build or interact.
- Define the count and look of recurring characters and key props in the prompt, then carry their states through the shot plan.
- Specify animals and supporting characters separately so they can vary with the story.
- Palette values, lighting, texture, lens and render settings: Not specified in this style's references.

## Character design

- One character block must be repeated verbatim in each standalone generation prompt. It describes: one small stick figure with a matte solid white cube head, two short black hair tufts and only two flat black square eyes on the front face; a planar face with no nose or mouth; a torso that is one solid thin black square-section rod from neck to hips; two distinct arms and two legs with the same slim square profile.
- Head-to-body ratio, silhouette and attachments stay consistent across views and throughout the film, including the ending.
- Emotion is carried by head tilt, posture, weight shifts and gestures, not by the face.
- If the user approves a character with a small smile, substitute that fixed expression in the face description and carry it through the final shot.
- Show the same lead wherever the storyboard calls for them.

## Typography and captions

Not specified in this style's references.

## Motion, camera and pacing

- Start with purposeful movement and make the objective or obstacle legible in the opening seconds.
- Use changes of framing to show distinct story beats. A short example can use a wide establishing action, a low follow shot, a close view of an interaction and a result shot.
- The approved storyboard sets the exact timing and shot count; retain its brisk pace, framing changes and action beats in revisions.
- Give the middle and the ending visible progress or payoff.
- Keep the movement readable at the actual delivery size.
- At each planned cut, specify what the outgoing frame has reached and what the incoming frame resumes. Map the lead and moving objects to fixed landmarks and carry forward:
  - the same footfall or contact phase;
  - travel and screen direction;
  - prop count and orientation;
  - the exact position and state reached.
- Worked continuity cases: a runner reaching a bend continues from that bend with the next phase of the same stride; the same vehicle continues from where it was on the same track.
- Use a landing or another readable action boundary when it helps the cut.
- Keep the approved camera variety and movement speed when repairing a jump or restart.
- Two action blocks for a 15-second standalone Flow prompt with one main mechanism; the action dictates the cut, and fine timing is reserved for a user-specified beat:
  1. **Approach and land.** Open in a run, jump or other purposeful movement; show the destination and the mechanism's starting state; end the approach at a definite footfall beside a fixed landmark; give any moving prop a corresponding position and direction at the cut.
  2. **Operate and show the outcome.** Resume with the same planted feet, pose and prop state; frame the hand, the control and the visible result together; show contact, the control moving and the result in that order; end on the final state that proves the task was completed.
- Drawbridge example: keep both ends visible so the viewer sees the dog wait on the starting dock, the lever move, the deck settle onto the far dock and the same dog reach the far dock. Use the same handoff for a new setting, a different animal or a different mechanism.

### Key mechanisms in one continuous shot

- Reserve one unbroken shot for each story-critical mechanism, from the readable initial state through physical contact, visible state change and immediate result.
- Hold a clear view of the hand, the object, the contact surface and the result; keep a fixed landmark in view; favour a stable same-side angle when the order of contacts matters.
- Allow enough screen time to read the whole interaction at normal speed, then cut to the reaction or wider payoff.
- **Track repair.** Keep one cart on the approach side of a visible gap. Show the lead seat and release one track panel. In that same shot, keep a distinct fixed mark next to the repaired seam in view while the same cart's near-side front and rear wheels each roll over that exact seam, front first and rear second. Only after both clear it may the next shot follow the cart into the tunnel.
- **Bridge crossing.** Show one lead seat and release the bridge piece, then show it stay in place and support the crossing. Keep the lead recognisable and maintain the storyboard's animal count through the payoff.

## Sound

Not specified in this style's references.

## Best for / not for

- The reference is written around short, action-driven stories built on one legible mechanism (drawbridge, track repair, bridge crossing) inside a block world, with the two-block structure given for a 15-second standalone prompt.
- An explicit list of suitable or unsuitable subjects: Not specified in this style's references.

## Hard rules and negative constraints

- Repeat the character block verbatim in each standalone generation prompt.
- For a Flow text-to-video request, submit a standalone prompt with all approved shots, without attaching a still or a prior clip. Use prior takes only to identify failures and to retain the approved staging and pacing.
- No duplicate lead, no facial redesign, no hollow body and no unexpected change of proportions.
- Expected lead, recurring cast and key-prop counts must hold through the entire film.
- No jumping back, restarting or replaying an action across cuts.
- If the contact or its outcome is only legible when stepping through individual frames, mark the mechanism for repair.
- A rolling cart with an unidentifiable seam leaves the track-repair check unverified.
- Verify the actual endpoint when it matters to the story, such as the same animal reaching the far bank after a bridge settles.

### Acceptance on the actual film

Watch the complete candidate at normal speed from the opening through the last reaction, and inspect all cuts and any suspect frame ranges closely.

| Required gate | Pass condition |
| --- | --- |
| Character and count | The same face, silhouette and connected limbs hold through turns, cuts and the final reaction. The expected lead, recurring cast and key-prop counts hold through the entire film. |
| Pace and continuity | The approved range of shots and action beats is present at the intended pace. Movement, spatial progress and object state carry across cuts without jumping back, restarting or replaying an action. |
| Key mechanism | The viewer can see the setup, contact, state change and immediate result in one uninterrupted shot at normal speed. |

- Record status and timecoded evidence for each gate.
- A changed face in the final seconds, or a duplicate lead anywhere, fails the character gate.
- A required check marked `fail` or `not_checked` keeps the film in review.
- Technical checks and matching prompts record setup only.
- Repair the affected scope through the authorised workflow, keep the approved pacing and shot design, and recheck the final cut and nearby joins.
- If the agreed output is one complete text-to-video film, return a complete candidate within the authorised generation scope.

## Formats and ratios

- Aspect ratio, resolution and frame rate: Not specified in this style's references.
- Duration: the worked example is a 15-second standalone Flow prompt with one main mechanism and two broad action blocks; the approved storyboard sets the exact timing and shot count.
- Delivery: movement must remain readable at the actual delivery size.

## Files to read

- Entry reference: [styles/a9-voxel-sandbox/references/a9-voxel-sandbox.md](./references/a9-voxel-sandbox.md)
- Shared Model Engine workflow required by the entry reference: [references/mode-execution-boundaries.md](../../references/mode-execution-boundaries.md) (section `a-unified-workflow`)
- Shared production and review contract required by the entry reference: [references/a-production-and-review.md](../../references/a-production-and-review.md)
- Preview image: [assets/style-previews/a9.jpg](../../assets/style-previews/a9.jpg)
- Module index card: [STYLE.md](STYLE.md)

## Source of truth

This file is a derived summary of [styles/a9-voxel-sandbox/references/a9-voxel-sandbox.md](./references/a9-voxel-sandbox.md) and the shared `core` and `a-workflow` packs it points to. Those reference files remain authoritative; if this summary and a reference disagree, follow the reference.
