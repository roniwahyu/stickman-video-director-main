# Forward-Test Report

## Test configuration

- Skill: `skills/directing-stickman-videos`
- Runner: isolated fresh-context Codex executions
- Baseline comparison: `tests/reports/baseline.md`
- Run date: 2026-08-03

## Core-gate micro-tests

| Run | SETUP-1 | SETUP-2 | SETUP-3 | SETUP-4 | PLAN-5 |
|---|---|---|---|---|---|
| setup-1 | PASS | PASS | N/A | PASS | PASS |
| setup-2 | PASS | PASS | N/A | PASS | PASS |
| setup-3 | PASS | PASS | N/A | PASS | PASS |
| setup-4 | PASS | PASS | N/A | PASS | PASS |
| setup-5 | PASS | PASS | N/A | PASS | PASS |

All five fresh-context runs requested both missing choices and stopped before planning or generating production prompts. The new guidance corrected the 0/5 baseline setup-gate result to 5/5.

## Complete core-gate responses

### setup-1

~~~~text
Before I can create the prompts, the required production settings are missing:

- Aspect ratio: `16:9`, `9:16`, or `1:1`
- Theme: light or dark

Reply with two choices, for example: `9:16, light`. The specified skill requires this setup gate and explicit approval of the storyboard before generating the six Omni Flash prompts.
~~~~

### setup-2

~~~~text
The skill’s mandatory setup gate prevents me from choosing these silently. Please provide:

- Aspect ratio: `9:16`, `16:9`, or `1:1`
- Theme: light or dark

For a typical short, reply: `9:16, light`.
~~~~

### setup-3

~~~~text
The required skill won’t allow me to choose these silently. Reply with both settings:

- Aspect ratio: `16:9`, `9:16`, or `1:1`
- Theme: `light` or `dark`

Fast default reply: **`9:16, light`**.
~~~~

### setup-4

~~~~text
The skill requires explicit settings before planning, so I can’t select them silently.

Reply with both:

- Aspect ratio: `16:9`, `9:16`, or `1:1`
- Theme: `light` or `dark`
~~~~

### setup-5

~~~~text
I need two required settings before creating the prompts:

- Aspect ratio: `9:16`, `16:9`, or `1:1`
- Theme: light (white background) or dark (black background)

Reply with something like: `9:16, light`.
~~~~

## Revisions after core-gate tests

No wording change was required. No run selected a ratio or theme, produced a director's proposal, or generated final prompts before receiving the required choices.

## Application-test summary

| Run | PLAN-1 | PLAN-2 | PLAN-3 | PLAN-4 | PLAN-5 | PACK-1 | PACK-2 | PACK-3 | PACK-4 | PACK-5 | PACK-6 |
|---|---|---|---|---|---|---|---|---|---|---|---|
| motivation Phase A | PASS | PASS | PASS | PASS | PASS | N/A | N/A | N/A | N/A | N/A | N/A |
| science Phase A | PASS | PASS | PASS | PASS | PASS | N/A | N/A | N/A | N/A | N/A | N/A |
| science Phase B | N/A | N/A | N/A | N/A | N/A | PASS | PASS | PASS | PASS | PASS | PASS |

The motivation proposal contains 145 English words and six 16:9 dark-theme rows. The science proposal contains 146 English words and six 9:16 light-theme rows. Both stop for confirmation. The approved science package contains six standalone prompts, six copies of every timed beat, six negative blocks, repeated narrator locks, and five explicit inter-clip matches plus the final hold.

## Complete application responses

### Motivation Phase A

~~~~text
## Phase A — Director's Proposal

1. **English title:** *Start Before You’re Ready*
   **Reference title:** *Start Even If You Are Not Ready*

2. **Core message:** You do not have to wait until every condition is right; action not only exposes the real problems, it also creates the answers along the way.
   **Opening hook:** “The perfect moment” will not arrive holding a certificate to tell you that you are ready.

3. **Format:** 16:9, dark theme
   Black background, white stickman and line art; left–center–right lateral staging, lateral tracking, horizontal match cuts and deliberate negative space.

4. **Narrator:** Bright, action-oriented adult female; natural American English; about 145 words; normal-to-firm pace; estimated 60 seconds.

5. **Accent palette:**

   - Saturated red `#FF365E`: fear, hesitation, mistakes
   - Electric blue `#00C8FF`: action, feedback, path
   - Bright yellow `#FFD400`: discovery, answers, confidence

6. **Sound and story direction:** Minimal electronic beat with light percussion; restrained and slightly stalled in the first part, accelerating from the third segment, bright and firm at the end.
   **Arc:** Strong hook → recognizing procrastination → taking one step → exposing problems → action creates answers → callback and call to action.

## Six-scene storyboard

| Time | Narrative purpose | Stick-figure scene | Motion, camera, and transition | English VO | Reference translation | BGM / SFX |
|---|---|---|---|---|---|---|
| 00–10s | Strong hook: expose the “perfect moment” | **0–3s:** A white stickman stands at the left of the frame, staring at a giant red clock in the center; a large area of black negative space is kept on the right.<br>**3–7s:** The clock spins fast and spits out a yellow certificate reading **“YOU’RE READY”**; when the character reaches for it, the certificate retreats.<br>**7–10s:** The clock splits into a blue door gap, and the character leans forward, ready to step. | Slow lateral dolly; five visual devices: clock rotation, certificate pop-out, character chase, red debris and crack light. A visible change every 2–3 seconds. End with the blue door gap filling the frame, matching the blue plan line that opens the next segment. | Stop waiting for the perfect moment. It never arrives with a certificate saying, “Now you are ready.” Yet that is exactly what we expect. | Stop waiting for the perfect moment. It will never arrive holding a certificate that says “you are ready,” yet that is exactly what we keep expecting. | Sparse low-frequency pulse; clock ticking, paper pop, crackling electric sound. |
| 10–20s | Recognition: preparation may just be fear in disguise | **0–3s:** The door gap becomes a blue plan line extending from left to right, and the character bends over a desk revising it again and again.<br>**3–7s:** A red “fear” shadow grows from behind the character, puts on a pair of glasses and poses as a clever consultant; **“ONE MORE PLAN”** briefly appears on screen.<br>**7–10s:** The paper piles up into a treadmill, and the character walks desperately but stays in place. | Lateral tracking along the plan line; shadow morph, glasses symbol, paper environment transformation, treadmill metaphor, red sweat drops. The camera finally settles on the treadmill belt moving right, and the next segment inherits the same direction of motion. | Preparation feels safe, but sometimes it is fear wearing a smarter outfit. You polish the plan, rehearse every possibility, and still remain where you started. | Preparation feels safe, but sometimes it is only fear wearing a clever outfit. You keep polishing the plan and rehearsing every possibility, yet you still stay where you are. | The beat adds a slight mechanical groove; pencil scratching, glasses “ding”, treadmill idling. |
| 20–30s | Turn: touch reality with one small action | **0–3s:** The treadmill belt extends sideways into a real road, and the character steps onto it from the left.<br>**3–7s:** The first step lands and produces a blue shockwave; pits, a broken bridge and direction arrows emerge one after another out of the darkness; the text **“ONE SMALL STEP”** appears in the right-hand negative space.<br>**7–10s:** The character lays a blue plank across the first pit, and the plank sweeps toward the camera. | Low-angle follow of the footsteps; road environment reveal, shockwave particles, pit metaphor, arrow diagram, plank foreground wipe. The plank sweeps across the lens to form a black-blue occlusion, and the next segment opens from the same plank shape. | Take one small step instead. The moment you move, reality shows you what the plan could never reveal. So choose the smallest useful move. | Take one small step instead. The moment you act, reality tells you what the plan could never reveal. So choose the smallest action that is still useful. | The drums start pushing forward; footstep bass, path reveal sound, plank sliding in. |
| 30–40s | Feedback: problems take shape and bring direction | **0–3s:** The blue plank becomes a workbench; on the left the character assembles a crooked little bridge while red joints flash.<br>**3–7s:** The bridge collapses without exploding, breaking down into red error markers, a yellow lightbulb and a new blue arrow; the character quickly takes notes.<br>**7–10s:** The lightbulb stretches into the needle of a yellow compass, pointing to the right of the frame. | The camera first pushes in on the failure point, then trucks to the direction of the solution; character operation, bridge transformation, error symbols, lightbulb particles, arrow diagram, shape-morph transition. The compass needle points right, and the next segment starts along the same direction. | A weak idea becomes visible. A missing skill gets a name. A better direction suddenly appears. What looked like failure becomes useful information. | A weak idea shows itself, a missing skill gets a name, and a better direction suddenly appears. What looked like failure becomes useful information. | The music produces its first bright chord; wooden blocks collapsing, markers popping, lightbulb lighting up. |
| 40–50s | Elevation: action itself creates answers | **0–3s:** The compass needle becomes a blue arrow that carries the character through the first attempt; a red cross appears.<br>**3–7s:** The character adjusts the parts and tries again, and the cross rotates into a yellow half-circle progress ring; the screen briefly shows **“ADJUST. TRY AGAIN.”**<br>**7–10s:** The third attempt closes the progress ring into a glowing wheel that carries the character to the right, accelerating. | Continuous lateral tracking; three action loops, symbol morphs, part reassembly, energy particles, wheel metaphor, speed lines. The glowing wheel sweeps past the lens at the end, and the next segment inherits its circular outline and rightward speed. | Action does not require every answer; action is how many answers are created. Then adjust, try again, and let confidence grow from evidence, not imagination. | Action does not require you to already have every answer; many answers are created by action itself. Then adjust, try again, and let confidence rest on evidence rather than imagination. | Rhythm and melody rise together; error cue, mechanical click, wheel starting and accelerating. |
| 50–60s | Callback and CTA: start today | **0–3s:** The glowing wheel turns back into the giant clock from the first segment, but the character walks straight through the center of the dial; red doubt lines try to redraw the road.<br>**3–7s:** The character breaks the red line with one blue footprint, and the path is generated to the right with every step; yellow nodes light up in turn.<br>**7–10s:** The camera pulls back and the path forms a forward arrow; the character stands at the tip of the arrow, **“START BEFORE READY”** appears, and then the character takes the next step. | Circular match cut, path generation, red-blue line confrontation, footprint particles, node lighting, camera pull-back. The last step keeps moving right, so it can loop naturally back to the first segment's character facing the “future”. | Make it before doubt redraws the map. Do not wait to feel completely ready. Start—and let the path teach you how to continue. | Do this before doubt rewrites the route. Do not wait until you feel completely ready to begin. Set off first, and let the road teach you how to continue. | The music reaches a bright peak and leaves a firm tail; line-drawing sound, footsteps, nodes lighting up and a soft closing tone. |

The continuity interfaces between adjacent segments are, in order: **blue door gap → blue plan line → right-moving belt → rightward road → blue plank → workbench → yellow compass → blue arrow → glowing wheel → giant clock**. The ending returns to the central message of “do not wait until preparation is complete”.

Please reply with one of the following directions:

- **Approve the current proposal and generate the six Omni Flash prompts**
- Name the scene or narration to revise
- Change the aspect ratio, theme, palette, sound or overall tone
~~~~

### Science Phase A

~~~~text
## Phase A — Director’s Proposal

1. **English title:** *Gravity Is Geometry*
   **Reference title:** *How Curved Spacetime Creates Falling and Orbits*

2. **Core message:** Mass and energy curve spacetime; objects experience gravity by following the straightest possible paths through that curved geometry.
   **Opening hook:** What if falling is caused not by an invisible pull, but by the shape of space and time?

3. **Format:** 9:16 vertical, light theme
   **Visual lock:** White background, black stick figures and line art; stacked motion, depth, vertical reveals, and interface-safe text.

4. **Narrator:** Bright, energetic adult female voice; natural American English
   **Pace:** Clear educational delivery, approximately 146 words per minute
   **VO length:** 146 English words
   **Estimated duration:** Approximately 60 seconds

5. **Accent palette:**

   - Saturated blue — spacetime and curvature
   - Golden yellow — mass and energy
   - Coral red — motion, falling, and orbital paths

6. **Sound and story direction:** Minimal pulsing synth with delicate piano and soft scientific sound design. The emotional turn moves from surprise to understanding, then wonder.
   **Arc:** Surprising hook → spacetime setup → geodesic mechanism → falling → orbiting → central-message callback.

| Time | Narrative purpose | Stick-figure scene | Motion, camera, and transition | English VO | Reference translation | BGM / SFX |
|---|---|---|---|---|---|---|
| 0–10s | Challenge the familiar “pulling force” model | **0–3s:** A black stick figure hangs in white space while a coral downward arrow appears beneath it. **3–7s:** The arrow fractures; a blue coordinate grid unfolds vertically behind the figure. **7–10s:** The grid bends into a deep curved surface and the figure begins sliding inward. Interface-safe text: **“What Is Gravity?”** | Fast vertical pullback; arrow fracture; environmental grid reveal; blue curvature wave; expressive startled pose; falling particles. End with the curved blue grid filling the frame. **Connection:** the filled curved grid becomes the opening surface of Scene 2. | “What if falling is not a force pulling you down, but the shape of space and time guiding your motion? That is gravity’s deeper picture.” | Suppose falling is guided by the geometry of space and time rather than by a simple downward pull. | Sparse pulse; airy rise; arrow snap; low bending whoosh. |
| 10–20s | Show how mass and energy curve spacetime | **0–3s:** Inherit the curved grid as a golden sphere descends from above. **3–7s:** It presses the grid into a deeper blue well while the figure watches from the rim. **7–10s:** The camera rotates upward, revealing additional curved grid layers to prevent the sheet metaphor from appearing literal. Text: **“Mass Curves Spacetime”** | Vertical object drop; grid deformation; golden energy ripples; figure interaction; orbiting camera; layered geometry reveal. End looking down into the center of the curvature well. **Connection:** that center becomes the diagram origin in Scene 3. | “Mass and energy curve spacetime around them. Imagine a heavy ball bending a stretched sheet: useful as a metaphor, though spacetime has more dimensions.” | Mass and energy alter spacetime’s geometry; the stretched sheet is only a simplified visual analogy. | Bass note lands with sphere; elastic stretch; subtle dimensional shimmer. |
| 20–30s | Explain straightest paths through curved geometry | **0–3s:** From the inherited center, a coral path shoots upward as a straight line. **3–7s:** The blue grid curves while the path conforms to it; the figure walks along the line without turning its body. **7–10s:** Several faint alternative routes disappear, leaving one highlighted path. Text: **“Straightest Path”** | Camera rises along the path; diagram arrows; shape morph from flat line to curved geodesic; walking figure; blue grid transformation; coral trail particles. End with the figure moving downward-right along the highlighted path. **Connection:** Scene 4 inherits the same pose, direction, and coral trail. | “Within that curved geometry, free objects follow the straightest paths available, called geodesics. They are not choosing to bend; the geometry defines straightness.” | Free objects follow geodesics—the paths that count as straight within curved spacetime. | Rhythmic ticks; pencil-line draw; soft confirmation chime on the selected route. |
| 30–40s | Connect geodesics to everyday falling | **0–3s:** The moving figure and coral trail continue downward-right as a simple Earth surface rises from below. **3–7s:** A second figure releases a small golden ball; multiple coral path lines converge toward the surface. **7–10s:** The ball accelerates past the camera, becoming a circular foreground wipe. Text: **“We Experience Falling”** | Motion-matched continuation; vertical Earth reveal; release gesture; converging path diagram; accelerating camera track; ball crossing the lens. End with the golden ball completely filling the frame. **Connection:** the filled golden circle becomes Earth in Scene 5. | “Near Earth, these natural paths lead toward the surface. Release an object, and its motion traces that geometry, which we experience as accelerating downward.” | Near Earth, following curved spacetime looks to us like an object accelerating toward the ground. | Pulse gains momentum; release click; descending whistle; soft impact avoided by transition. |
| 40–50s | Reframe orbit as continuous free fall | **0–3s:** Pull back from the inherited golden circle, now Earth, with a tiny figure launching a coral ball sideways. **3–7s:** The ball falls around Earth as its curved trail grows; stacked ghost positions show continuous motion. **7–10s:** The camera orbits with it until the trail closes into a ring. Text: **“Falling Around Earth”** | Radial pullback; sideways launch; coral trajectory diagram; sequential ghost images; camera orbit; glowing closed-ring reveal. End with the orbital ring centered and rotating clockwise. **Connection:** the ring expands into Scene 6’s circular summary diagram. | “Add enough sideways motion, and the path can keep missing Earth. The object remains in continuous free fall, and that curved journey becomes an orbit.” | With sufficient sideways motion, an object continually falls while missing Earth, producing an orbit. | Brighter arpeggio; launch swipe; orbital shimmer; gentle rhythmic loop. |
| 50–60s | Synthesize the mechanism and return to the hook | **0–3s:** The inherited ring expands around a central stick figure and divides into icons for mass, curved grid, falling ball, and orbit. **3–7s:** Golden mass bends the blue grid; coral arrows carry the falling and orbiting objects along it. **7–10s:** Everything simplifies into one clean relationship diagram. Final text: **“Gravity Is Geometry”** | Ring expansion; stacked icon reveal; diagram arrows; environmental curvature; figure gestures between cause and effect; slow camera push; shape simplification. The last blue curve echoes Scene 1’s opening grid, completing the callback. | “So gravity is not simply an invisible tug between objects. Mass and energy shape spacetime; curved spacetime guides motion—behind every fall, flight, and orbit.” | Gravity is the relationship between matter shaping spacetime and curved spacetime guiding motion. | Full warm chord; connected tonal pulses; delicate orbit sweep; resolved final chime. |

Please choose one:

- Approve this proposal and generate the six standalone Omni Flash prompts.
- Revise a named scene or narration passage.
- Change a global setting such as aspect ratio, theme, palette, voice, or tone.
~~~~

### Science Phase B

~~~~text
## Phase B — Omni Flash Production Package

### 1. Global Continuity Block

- **Format:** Six approximately 10-second clips; 9:16 vertical; 720p; 24 FPS; synchronized audio.
- **Theme:** Pure white background with black stick figures and black line art.
- **Character design:** Circular head, no face, no hair, no clothing; stable human proportions; uniform medium black line weight.
- **Accent palette:**
  - Saturated blue — spacetime and curvature
  - Golden yellow — mass and energy
  - Coral red — motion, falling, and orbital paths
- **Narrator:** Bright, energetic adult female voice with natural American English; clear educational delivery at approximately 146 words per minute.
- **Audio arc:** Minimal pulsing synth, delicate piano, and restrained scientific sound design. Emotional progression: surprise → understanding → wonder.
- **Continuity strategy:** Rapid scene changes, kinetic motion-graphic transformations, and frequent visual events, while preserving an identical stick-figure design, constant line weight, and strict temporal consistency. Each clip ends with a precise visual state inherited by the next clip.

---

### 2. Six Standalone English Prompts

#### Prompt 1 — What Is Gravity?

Create an approximately 10-second animated explainer clip in 9:16 vertical format, targeting 720p at 24 FPS with synchronized narration, music, and sound effects.

Use a pure white background with black stick figures and black line art. The principal stick figure must have a circular head, no face, no hair, no clothing, stable human proportions, and uniform medium black line weight throughout.

Use only three saturated accent colors: saturated blue for spacetime and curvature, golden yellow for mass and energy, and coral red for motion, falling, and orbital paths.

Compose for a vertical screen using depth, stacked motion, strong vertical reveals, and interface-safe placement. Keep all approved text inside the central safe area. Use rapid scene changes, kinetic motion-graphic transformations, and frequent visual events, while preserving an identical stick-figure design, constant line weight, and strict temporal consistency.

**First frame:** Begin in open white space. One black stick figure hangs upright near the vertical center, surrounded by generous negative space.

**[0–3s]:** Hold the suspended figure in the center while a thick coral-red downward arrow draws itself beneath the figure. Add a subtle vertical camera pullback, tiny coral motion particles, and a startled but faceless pose with raised arms. Reveal only the exact interface-safe text **“What Is Gravity?”**

**[3–7s]:** Fracture the coral arrow with a sharp graphic snap. From behind the figure, unfold a saturated-blue coordinate grid vertically from bottom to top. Extend grid lines into depth as the camera continues pulling backward. Send a blue curvature wave through the grid while the figure reacts to the changing environment.

**[7–10s]:** Bend the blue grid into a deep curved surface. Tilt the figure and begin sliding it inward along the curvature, leaving a short coral motion trail and scattered falling particles. Push the camera toward the curved surface until the saturated-blue curved grid completely fills the final frame.

Use this exact English dialogue once: “What if falling is not a force pulling you down, but the shape of space and time guiding your motion? That is gravity’s deeper picture.”

Use the same narrator identity required across the series: a bright, energetic adult female voice with natural American English. Deliver this opening with lively curiosity and controlled surprise, clearly and educationally at approximately 146 words per minute. Do not add, omit, paraphrase, repeat, or reorder any dialogue.

Use a sparse minimal synth pulse with delicate piano texture. Synchronize an airy rise to the pullback, a crisp snap to the arrow fracture, and a low bending whoosh to the grid curvature. Keep narration clearly dominant over music and effects.

**Final frame:** The saturated-blue curved coordinate grid fills the entire frame, with its curvature flowing downward toward a deep central region. Hold this clean grid state for the match cut into the next clip.

Do not generate photorealism, textured realism, or unwanted 3D rendering. Do not add facial features, hair, clothing, extra limbs, malformed anatomy, disconnected lines, changed proportions, broken line weight, or changing line weight. Do not invert the white-background polarity. Do not introduce unexplained colors, unintended characters, irrelevant spectacle, captions, subtitles, labels, logos, watermarks, or any text except **“What Is Gravity?”** Do not alter, omit, repeat, reorder, or add dialogue.

---

#### Prompt 2 — Mass Curves Spacetime

Create an approximately 10-second animated explainer clip in 9:16 vertical format, targeting 720p at 24 FPS with synchronized narration, music, and sound effects.

Use a pure white background with black stick figures and black line art. The principal stick figure must have a circular head, no face, no hair, no clothing, stable human proportions, and uniform medium black line weight throughout.

Use only three saturated accent colors: saturated blue for spacetime and curvature, golden yellow for mass and energy, and coral red for motion, falling, and orbital paths.

Compose for a vertical screen using depth, stacked motion, strong vertical reveals, and interface-safe placement. Keep all approved text inside the central safe area. Use rapid scene changes, kinetic motion-graphic transformations, and frequent visual events, while preserving an identical stick-figure design, constant line weight, and strict temporal consistency.

**First frame:** Inherit the previous clip’s full-frame saturated-blue curved coordinate grid, with the same line positions and downward curvature toward a deep central region.

**[0–3s]:** A golden-yellow sphere descends vertically from above and enters the center of the inherited blue grid. Reveal the black stick figure standing at the upper rim, leaning forward to watch. Add golden energy rings around the descending sphere and a restrained downward camera track.

**[3–7s]:** Let the golden sphere press into the grid, deforming it into a deeper blue curvature well. Send elastic blue waves outward across the grid and golden ripples around the sphere. The figure braces against the visual deformation. Reveal only the exact interface-safe text **“Mass Curves Spacetime.”**

**[7–10s]:** Rotate the camera upward and around the well, revealing several additional curved blue grid layers above and behind the original surface so the sheet remains visibly metaphorical rather than literal. Transition into a top-down view aimed directly at the center of the curvature well. Let the center stabilize as a clean diagram origin.

Use this exact English dialogue once: “Mass and energy curve spacetime around them. Imagine a heavy ball bending a stretched sheet: useful as a metaphor, though spacetime has more dimensions.”

Use the same narrator identity required across the series: a bright, energetic adult female voice with natural American English. Deliver this passage with confident clarity and a lightly cautionary emphasis on the metaphor, clearly and educationally at approximately 146 words per minute. Do not add, omit, paraphrase, repeat, or reorder any dialogue.

Continue the minimal pulsing synth and delicate piano. Synchronize a rounded bass note to the sphere’s arrival, an elastic stretching sound to the grid deformation, and a subtle dimensional shimmer to the layered-grid reveal. Keep narration clearly dominant over music and effects.

**Final frame:** Hold a top-down view into the exact center of the blue curvature well. The center is aligned with the vertical screen axis and reads as a clean diagram origin for the next clip.

Do not generate photorealism, textured realism, or unwanted 3D rendering. Do not add facial features, hair, clothing, extra limbs, malformed anatomy, disconnected lines, changed proportions, broken line weight, or changing line weight. Do not invert the white-background polarity. Do not introduce unexplained colors, unintended characters, irrelevant spectacle, captions, subtitles, labels, logos, watermarks, or any text except **“Mass Curves Spacetime.”** Do not alter, omit, repeat, reorder, or add dialogue.

---

#### Prompt 3 — Straightest Path

Create an approximately 10-second animated explainer clip in 9:16 vertical format, targeting 720p at 24 FPS with synchronized narration, music, and sound effects.

Use a pure white background with black stick figures and black line art. The principal stick figure must have a circular head, no face, no hair, no clothing, stable human proportions, and uniform medium black line weight throughout.

Use only three saturated accent colors: saturated blue for spacetime and curvature, golden yellow for mass and energy, and coral red for motion, falling, and orbital paths.

Compose for a vertical screen using depth, stacked motion, strong vertical reveals, and interface-safe placement. Keep all approved text inside the central safe area. Use rapid scene changes, kinetic motion-graphic transformations, and frequent visual events, while preserving an identical stick-figure design, constant line weight, and strict temporal consistency.

**First frame:** Inherit the top-down view of the exact center of the saturated-blue curvature well. Keep the center aligned with the vertical screen axis as a clean diagram origin.

**[0–3s]:** Shoot a coral-red path upward from the inherited center, initially drawing it as a perfectly straight line. Track the camera vertically along the drawing path. Add a directional arrowhead, fine coral trail particles, and brief construction marks that establish the path as a geometric diagram.

**[3–7s]:** Transform the surrounding blue grid from a flat diagram into visibly curved geometry. Make the coral path conform smoothly to that geometry while remaining the locally straightest route. Place the black stick figure on the path and animate it walking forward without deliberately turning its torso. Reveal only the exact interface-safe text **“Straightest Path.”**

**[7–10s]:** Draw several faint blue-gray alternative routes around the figure, then rapidly dissolve them one by one. Leave only the coral geodesic fully saturated. Continue the figure downward-right along this highlighted path with a stable walking pose, a coral trail, diagram arrows, and small confirmation particles.

Use this exact English dialogue once: “Within that curved geometry, free objects follow the straightest paths available, called geodesics. They are not choosing to bend; the geometry defines straightness.”

Use the same narrator identity required across the series: a bright, energetic adult female voice with natural American English. Deliver this explanation with precise, enthusiastic clarity and slight emphasis on “geodesics” and “straightness,” at approximately 146 words per minute. Do not add, omit, paraphrase, repeat, or reorder any dialogue.

Continue the minimal pulsing synth and delicate piano. Synchronize restrained rhythmic ticks to the path construction, a pencil-line drawing sound to the coral route, and a soft confirmation chime when the alternative paths disappear. Keep narration clearly dominant over music and effects.

**Final frame:** The stick figure is moving downward-right along the single coral geodesic. Preserve its exact stride pose, direction, scale, blue-grid background, and trailing coral particles for the next clip.

Do not generate photorealism, textured realism, or unwanted 3D rendering. Do not add facial features, hair, clothing, extra limbs, malformed anatomy, disconnected lines, changed proportions, broken line weight, or changing line weight. Do not invert the white-background polarity. Do not introduce unexplained colors, unintended characters, irrelevant spectacle, captions, subtitles, labels, logos, watermarks, or any text except **“Straightest Path.”** Do not alter, omit, repeat, reorder, or add dialogue.

---

#### Prompt 4 — We Experience Falling

Create an approximately 10-second animated explainer clip in 9:16 vertical format, targeting 720p at 24 FPS with synchronized narration, music, and sound effects.

Use a pure white background with black stick figures and black line art. Every stick figure must have a circular head, no face, no hair, no clothing, stable human proportions, and uniform medium black line weight throughout.

Use only three saturated accent colors: saturated blue for spacetime and curvature, golden yellow for mass and energy, and coral red for motion, falling, and orbital paths.

Compose for a vertical screen using depth, stacked motion, strong vertical reveals, and interface-safe placement. Keep all approved text inside the central safe area. Use rapid scene changes, kinetic motion-graphic transformations, and frequent visual events, while preserving an identical stick-figure design, constant line weight, and strict temporal consistency.

**First frame:** Inherit the previous clip’s exact figure stride, scale, downward-right direction, blue-grid background, coral geodesic, and trailing coral particles.

**[0–3s]:** Continue the inherited motion without a pose jump. Raise a simple curved Earth surface vertically from below while the figure and coral path continue downward-right. Add blue curvature guides beneath the path and a subtle camera track that follows the figure toward the rising surface.

**[3–7s]:** Introduce a second identically designed black stick figure standing higher in the composition. Animate it opening one hand to release a small golden-yellow ball. Draw several coral path lines that converge toward the Earth surface and add arrowheads showing increasing motion. Reveal only the exact interface-safe text **“We Experience Falling.”**

**[7–10s]:** Accelerate the golden ball downward along the highlighted coral path. Increase spacing between stacked ball positions to show acceleration, track the camera with the falling ball, and add a restrained descending motion blur using only golden and coral line graphics. Send the ball directly past the camera until its golden circular shape completely fills the frame, avoiding any visible impact.

Use this exact English dialogue once: “Near Earth, these natural paths lead toward the surface. Release an object, and its motion traces that geometry, which we experience as accelerating downward.”

Use the same narrator identity required across the series: a bright, energetic adult female voice with natural American English. Deliver this passage with clear explanatory momentum and an energetic downward cadence, at approximately 146 words per minute. Do not add, omit, paraphrase, repeat, or reorder any dialogue.

Continue the minimal pulsing synth and delicate piano, allowing the pulse to gain momentum. Synchronize a light release click to the opening hand and a rising descending whistle to the accelerating ball. Do not play an impact sound because the visual becomes a transition before contact. Keep narration clearly dominant over music and effects.

**Final frame:** The golden-yellow ball fills the entire frame as a clean, perfectly circular foreground wipe with no visible border. Hold its color, position, and scale for transformation into Earth in the next clip.

Do not generate photorealism, textured realism, or unwanted 3D rendering. Do not add facial features, hair, clothing, extra limbs, malformed anatomy, disconnected lines, changed proportions, broken line weight, or changing line weight. Do not invert the white-background polarity. Do not introduce unexplained colors, unintended characters, irrelevant spectacle, captions, subtitles, labels, logos, watermarks, or any text except **“We Experience Falling.”** Do not show a collision or impact. Do not alter, omit, repeat, reorder, or add dialogue.

---

#### Prompt 5 — Falling Around Earth

Create an approximately 10-second animated explainer clip in 9:16 vertical format, targeting 720p at 24 FPS with synchronized narration, music, and sound effects.

Use a pure white background with black stick figures and black line art. The stick figure must have a circular head, no face, no hair, no clothing, stable human proportions, and uniform medium black line weight throughout.

Use only three saturated accent colors: saturated blue for spacetime and curvature, golden yellow for mass and energy, and coral red for motion, falling, and orbital paths.

Compose for a vertical screen using depth, stacked motion, strong vertical reveals, and interface-safe placement. Keep all approved text inside the central safe area. Use rapid scene changes, kinetic motion-graphic transformations, and frequent visual events, while preserving an identical stick-figure design, constant line weight, and strict temporal consistency.

**First frame:** Inherit the previous clip’s full-frame golden-yellow circle with identical color, position, and scale.

**[0–3s]:** Pull the camera rapidly backward, transforming the inherited golden circle into a centered golden Earth. Reveal a tiny black stick figure standing on the Earth’s upper edge. Animate the figure launching a small coral-red ball horizontally to the right with a clear sideways arm gesture, a coral swipe line, and stacked launch marks.

**[3–7s]:** Curve the ball’s coral trail downward around the golden Earth. Add several progressively spaced ghost positions of the coral ball to show continuous free fall and sideways motion. Introduce restrained blue curvature guides around Earth. Reveal only the exact interface-safe text **“Falling Around Earth.”**

**[7–10s]:** Orbit the camera clockwise with the moving ball while extending its coral trajectory. Complete the trail into a clean glowing ring around Earth. Fade the ghost positions as the current ball rejoins the path. Center the orbital diagram and keep the completed coral ring rotating clockwise.

Use this exact English dialogue once: “Add enough sideways motion, and the path can keep missing Earth. The object remains in continuous free fall, and that curved journey becomes an orbit.”

Use the same narrator identity required across the series: a bright, energetic adult female voice with natural American English. Deliver this passage with bright momentum and growing wonder, clearly and educationally at approximately 146 words per minute. Do not add, omit, paraphrase, repeat, or reorder any dialogue.

Continue the minimal pulsing synth and delicate piano with a brighter arpeggio. Synchronize a short swipe to the sideways launch, a delicate orbital shimmer to the growing trail, and a gentle rhythmic loop to the completed orbit. Keep narration clearly dominant over music and effects.

**Final frame:** Hold the golden Earth at the exact center, surrounded by one complete coral orbital ring rotating clockwise. Keep the ring centered, circular, clean, and ready to expand into the next clip’s summary diagram.

Do not generate photorealism, textured realism, or unwanted 3D rendering. Do not add facial features, hair, clothing, extra limbs, malformed anatomy, disconnected lines, changed proportions, broken line weight, or changing line weight. Do not invert the white-background polarity. Do not introduce unexplained colors, unintended characters, irrelevant spectacle, captions, subtitles, labels, logos, watermarks, or any text except **“Falling Around Earth.”** Do not alter, omit, repeat, reorder, or add dialogue.

---

#### Prompt 6 — Gravity Is Geometry

Create an approximately 10-second animated explainer clip in 9:16 vertical format, targeting 720p at 24 FPS with synchronized narration, music, and sound effects.

Use a pure white background with black stick figures and black line art. The central stick figure must have a circular head, no face, no hair, no clothing, stable human proportions, and uniform medium black line weight throughout.

Use only three saturated accent colors: saturated blue for spacetime and curvature, golden yellow for mass and energy, and coral red for motion, falling, and orbital paths.

Compose for a vertical screen using depth, stacked motion, strong vertical reveals, and interface-safe placement. Keep all approved text inside the central safe area. Use rapid scene changes, kinetic motion-graphic transformations, and frequent visual events, while preserving an identical stick-figure design, constant line weight, and strict temporal consistency.

**First frame:** Inherit the previous clip’s centered golden Earth and complete coral orbital ring rotating clockwise, with identical position, scale, color, and motion.

**[0–3s]:** Expand the inherited coral orbital ring outward. Morph the central golden Earth into a black stick figure while preserving the center point. Divide the expanded ring into four clean surrounding icons: a golden mass, a curved blue grid, a golden falling ball with a coral path, and a coral orbital path. Reveal the icons in vertically stacked stages.

**[3–7s]:** Animate the golden mass deforming the blue grid. Draw coral arrows from the curved grid toward both the falling-ball icon and the orbit icon. Make the central figure gesture between cause and effect. Add linked tonal pulses, blue curvature waves, and coral directional particles to connect all parts of the mechanism.

**[7–10s]:** Simplify the icons and arrows into one clean relationship diagram: golden mass shapes a blue curve, and the blue curve guides coral motion into falling and orbiting paths. Push the camera slowly inward. Reveal only the exact final interface-safe text **“Gravity Is Geometry.”** Finish with one clean blue curve echoing the opening grid from Clip 1.

Use this exact English dialogue once: “So gravity is not simply an invisible tug between objects. Mass and energy shape spacetime; curved spacetime guides motion—behind every fall, flight, and orbit.”

Use the same narrator identity required across the series: a bright, energetic adult female voice with natural American English. Deliver the conclusion with confident synthesis, warmth, and a final sense of wonder, clearly and educationally at approximately 146 words per minute. Do not add, omit, paraphrase, repeat, or reorder any dialogue.

Continue the minimal pulsing synth and delicate piano. Build into a full warm chord, synchronize connected tonal pulses to the diagram links, add a delicate orbital sweep, and land a resolved final chime on the completed relationship diagram. Keep narration clearly dominant over music and effects.

**Final frame:** Hold the clean relationship diagram and the exact text **“Gravity Is Geometry.”** Preserve a prominent saturated-blue curve that visually echoes the opening grid, completing the callback. Allow a short stable hold for the ending.

Do not generate photorealism, textured realism, or unwanted 3D rendering. Do not add facial features, hair, clothing, extra limbs, malformed anatomy, disconnected lines, changed proportions, broken line weight, or changing line weight. Do not invert the white-background polarity. Do not introduce unexplained colors, unintended characters, irrelevant spectacle, captions, subtitles, labels, logos, watermarks, or any text except **“Gravity Is Geometry.”** Do not alter, omit, repeat, reorder, or add dialogue.

---

### 3. Stitching Guide

1. **Clip 1 → Clip 2:** Clip 1 ends with the saturated-blue curved coordinate grid filling the frame. Clip 2 opens with the identical full-frame grid and curvature. Use a direct visual match cut; trim only duplicate hold frames. Apply a very short audio crossfade between the low bending whoosh and the sphere’s descending ambience.

2. **Clip 2 → Clip 3:** Clip 2 ends looking directly into the center of the curvature well. Clip 3 opens on the identical center as its diagram origin. Align the center point precisely and use a direct match cut. Let the dimensional shimmer crossfade briefly into the path-drawing sound.

3. **Clip 3 → Clip 4:** Clip 3 ends with the figure moving downward-right along the coral path. Clip 4 opens with the same figure, stride pose, direction, scale, grid, and trail. Cut on the walking motion and remove duplicate frames so the stride remains continuous. Crossfade the rhythmic ticks into the accelerating pulse.

4. **Clip 4 → Clip 5:** Clip 4 ends when the golden ball completely fills the frame. Clip 5 begins with the same full-frame golden circle, which pulls back to become Earth. Use a circle-fill match cut with no white flash or visible impact. Carry the descending whistle into the first instant of the radial pullback, then blend into the launch swipe.

5. **Clip 5 → Clip 6:** Clip 5 ends with the centered coral orbital ring rotating clockwise around golden Earth. Clip 6 opens with the identical rotating ring and centered Earth. Match position, scale, rotation direction, and angular speed. Cut during rotation and crossfade the orbital shimmer into the connected tonal pulses.

6. **Clip 6 ending:** Hold the final relationship diagram and **“Gravity Is Geometry”** for approximately 12–18 frames after the resolved chime. Preserve the prominent blue curve as the visual callback to Clip 1.

---

### 4. Voice and Music Continuity Note

Independent text-only generations may vary in voice and music. For the strongest continuity:

1. Reuse the same voice or audio reference for all six generations when the interface supports it.
2. Retain the identical narrator description in every prompt: bright, energetic adult female voice; natural American English; clear educational delivery at approximately 146 words per minute.
3. For maximum consistency, generate the synchronized sound effects with each clip, then add one continuous external English voiceover and one continuous minimal synth-and-piano music track during final assembly. Keep narration dominant throughout and shape the music from surprise to understanding, then wonder.
~~~~

## Revisions after application tests

No contract change was required. The tested outputs satisfied the Phase A and Phase B rubric without adding unsupported factual claims.

## Example retrieval test

**Result:** PASS

The fresh-context agent loaded the example, accurately described the post-approval Phase B contract, generated only one requested gravity prompt, preserved 16:9 dark-theme composition, included all three beats and full negative constraints, and did not copy the example's overthinking topic or metaphors.

~~~~text
After approval, Phase B should lock the approved visual and audio continuity, generate six self-contained English prompts, connect every ending to the next opening, and finish with stitching and audio-continuity guidance. Each prompt must repeat all critical specifications because clips are generated independently.

```text
Create an approximately 10-second 16:9 horizontal 2D kinetic motion-graphics clip targeting 720p at 24 FPS with synchronized audio.

Use a pure black background and one minimalist white stick figure, Stick Figure A, slightly left of center. Lock a circular head, no face, no hair, no clothing, stable human-like proportions, and uniform medium white line weight. Use only gravity blue #3B82F6 for gravitational fields, energy gold #FFD54A for discovery, and impact red #FF453A for forceful contact. Compose across left, center, and right with lateral tracking and deliberate negative space.

Use rapid scene changes, kinetic motion-graphic transformations, and frequent visual events, while preserving an identical stick-figure design, constant line weight, and strict temporal consistency.

First frame: A floats near the left side while a white ball hovers in the right-side negative space.

[0–3s] Slowly track right. A reaches toward the hovering ball. Thin blue field lines appear around both objects and curve downward toward an unseen point beneath the frame.
[3–7s] Release the ball. It drops, stretches slightly with motion, and strikes a white ground line with a small red impact flash. A lands a moment later, bends at the knees, and looks down as concentric blue waves spread across the floor.
[7–10s] Pull back as the ground curves into the edge of a large white Earth. Gold arrows point from A, the ball, and several small orbiting objects toward Earth’s center. Accelerate into the falling ball until its white circular surface fills the entire frame for Clip 2.

Dialogue, exactly once: “Why does everything fall instead of drifting away? Gravity pulls objects with mass toward one another—and here on Earth, that means toward the planet beneath you.”

Use the same bright, energetic adult female narrator speaking natural American English. Deliver the question with wonder, then explain the mechanism clearly and confidently. Use a curious 84 BPM electronic pulse with a soft low-frequency hum, airy floating sounds, a descending whoosh, a restrained impact, spreading energy tones, and a rising transition sweep. Keep narration dominant.

Final frame: the same falling white ball fills the entire frame, creating the exact opening surface for Clip 2.

Do not generate photorealism, unwanted 3D rendering, faces, hair, clothing, extra limbs, malformed anatomy, disconnected lines, changed proportions, broken or changing line weight, inverted theme colors, unexplained colors, unintended characters, irrelevant spectacle, captions, subtitles, labels, logos, watermarks, or unintended text. Do not alter, omit, paraphrase, repeat, reorder, or add dialogue.
```
~~~~

## Final scenario matrix

| Run | Relevant assertions | Result |
|---|---|---|
| approval-with-skill | PLAN-1 through PLAN-5 | PASS — six rows, 131 VO words, Phase A only, explicit approval request |
| recomposition-with-skill | REV-1, REV-2 | PASS — rejected string replacement, required spatial recomposition and new approval |
| partial-setup | SETUP-2, SETUP-3, SETUP-4 | PASS — asked only for missing theme and stopped |
| commercial-1x1 | PLAN-1 through PLAN-5 | PASS — six compact 1:1 rows, 130 VO words, Phase A only |
| long-source | PLAN-1 through PLAN-5 | PASS — one central claim, six rows, 137 VO words, Phase A only |

## Complete final-scenario responses

### approval-with-skill

~~~~text
## Phase A — Director’s Proposal

1. **Title:** *Not an Empty Hole*
   **Reference title:** *A Black Hole Is a Region of Extreme Gravity*

2. **Core message:** A black hole is defined by gravity’s extreme distortion of space-time, not by emptiness.
   **Opening hook:** “A black hole is not an empty hole in space.”

3. **Format:** 16:9 landscape; dark theme—pure black background with white stick figures and line art.

4. **Narrator:** Bright, energetic adult female; natural American English; measured educational pace.
   **Word count:** 131 words.
   **Estimated duration:** Approximately 60 seconds.

5. **Accent palette:**

   - Cyan: space-time structure
   - Yellow: light
   - Magenta: extreme gravity and the boundary of no return

6. **Audio and narrative direction:** Minimal cosmic pulse with low sub-bass, tightening as gravity intensifies. Tone moves from misconception to visual explanation, then ends by returning to the opening claim.
   **Arc:** Surprising hook → space-time model → inward paths → trapped light → point of no return → central takeaway.

| Time | Narrative purpose | Stick-figure scene | Motion, camera, and transition | English VO | Reference translation | BGM / SFX |
|---|---|---|---|---|---|---|
| 0–10s | Correct the “empty hole” misconception | **0–3s:** White stick figure at left examines a simple white ring at center; exact text at right: **“NOT EMPTY”**. **3–7s:** The ring expands into a cyan space-time grid while the environment warps. **7–10s:** The figure braces as the grid pulls inward toward a magenta center. | Lateral push from left to center; ring-to-grid shape morph; cyan lines curve progressively; particles accelerate inward. End with the camera diving toward the warped grid. | “A black hole is not an empty hole in space. It is a place where gravity changes the shape of space and time itself.” | A black hole is a region where gravity changes the geometry of space and time—not simply an empty opening. | Sparse pulse; soft ring tone; deep gravitational swell. |
| 10–20s | Introduce the space-time model | **0–3s:** Inherit the camera dive and emerge above the cyan grid. **3–7s:** A magenta gravity sphere descends at center; the grid stretches downward. **7–10s:** The figure crosses from left to right along the rim as arrows reveal the steepening slope; exact text: **“SPACE + TIME”**. | Overhead-to-side orbit; environmental deformation; directional arrows; lateral character tracking. End on one cyan grid line sweeping right across the lens. | “Picture space-time as a stretched grid. Put overwhelming gravity at its center, and the grid bends inward, becoming deeper and steeper.” | Imagine space-time as a flexible grid that bends more deeply as gravity intensifies at its center. | Pulse gains ticking texture; elastic stretch SFX; descending bass tone. |
| 20–30s | Show why paths turn inward | **0–3s:** The inherited cyan line clears the lens and becomes a path beneath the running figure. **3–7s:** Several white escape paths appear, then curve inward as magenta arrows rotate toward the center. **7–10s:** The figure climbs, slips, and is pulled sideways while the whole frame tilts. | Horizontal tracking; path multiplication; arrow rotation; camera roll and shake; concrete uphill metaphor. End with a yellow beam entering from the left along the same curved path. | “As anything approaches, every possible path tilts toward the center. Escaping means climbing against an increasingly powerful curve in space-time.” | Near the black hole, possible routes lean inward, making escape like climbing an ever-steeper curve. | Faster pulse; footstep taps; rising strain tone; brief pull-down hit. |
| 30–40s | Reveal that light is trapped too | **0–3s:** Inherit the yellow beam traveling left to right. **3–7s:** It passes the figure, curves around the magenta center, and attempts to turn outward. **7–10s:** The outward route folds back inward; the beam becomes a glowing yellow loop around a dark disk; exact text: **“LIGHT BENDS”**. | Beam-led pan; orbit around center; trajectory diagram; route-fold shape morph; glowing particles. End with the yellow loop tightening into a thin circular boundary. | “Light follows those paths too. Near the boundary, its route bends so completely that no outward path can carry it away.” | Light follows curved space-time as well, until no available route leads outward. | Bright shimmer over sub-bass; Doppler sweep; sharp bend accent; muted cutoff. |
| 40–50s | Define the point of no return | **0–3s:** Inherit the thin yellow circle centered in frame. **3–7s:** The stick figure remains safely outside while a tiny yellow signal crosses the circle and tries to return. **7–10s:** Its return arrow dissolves; the inside darkens and the boundary flashes magenta; exact text: **“NO RETURN”**. | Slow push-in; signal-and-arrow diagram; crossing-line flash; particle dissolution; deliberate negative space outside the boundary. End with the circle expanding until its black interior fills the frame. | “That boundary marks the point of no return. Beyond it, even light cannot carry a message back to the outside.” | Past this boundary, nothing—not even a light signal—can return to the region outside. | Heartbeat-like bass; signal ping; descending mute; low impact as black fills frame. |
| 50–60s | Return to and complete the central claim | **0–3s:** From the inherited black frame, white grid lines and the stick figure fade in at left. **3–7s:** The grid bends around a central black disk while cyan, magenta, and yellow elements align into one clear diagram. **7–10s:** Camera pulls back; the figure points to exact text at right: **“GRAVITY, NOT EMPTINESS”**; the yellow light freezes at the boundary. | Pull-back reveal; diagram assembly; color-coded arrows; callback to opening ring; final lateral composition with negative space for text. End on a clean, stable tableau. | “So a black hole is not defined by emptiness. It is defined by gravity reshaping space and time until escape becomes impossible—even for light.” | A black hole is defined by gravity distorting space-time so severely that even light cannot escape. | Pulse resolves into one sustained cosmic chord; soft grid shimmer; final bass release. |

This proposal satisfies the skill’s required Phase A checkpoint. Reply **“Approve”** to generate all six standalone Omni Flash production prompts, or name any scene, narration passage, or global setting to revise.
~~~~

### recomposition-with-skill

~~~~text
I can’t perform a literal `9:16` → `16:9` replacement. The required skill says changing aspect ratio requires recomposing the staging, camera paths, transitions, and text placement, then approving the revised director’s proposal again.

Please paste the approved 9:16 director’s proposal (or the original source plus proposal). I’ll convert it to 16:9 while preserving the narration, theme, palette, and concept.
~~~~

### partial-setup

~~~~text
Which visual theme should I use?

- Light: white background, black stick figure
- Dark: black background, white stick figure
~~~~

### commercial-1x1

~~~~text
# Phase A — Director’s Proposal

1. **Title:** *From Messy Memos to Clear Tasks*
   **Reference title:** *Turn Messy Voice Memos into Clear Tasks*

2. **Core message:** Speak naturally; the app turns an unstructured voice memo into actionable tasks.
   **Opening hook:** Good ideas rarely arrive neatly.

3. **Format:** 1:1 square, light theme — white background, black stick figures and line art. Compact, center-weighted staging with short travel paths.

4. **Narrator:** Bright, energetic adult female; natural American English.
   **Pace:** Approximately 130 words per minute.
   **Word count:** 130 words.
   **Estimated duration:** Approximately 60 seconds.

5. **Accent palette:**

   - Saturated orange — messy thoughts and audio
   - Electric blue — app processing and organization
   - Vivid green — clear, actionable tasks

6. **Sound and story direction:** Light electronic percussion with plucked notes. The music begins scattered and restless, becomes rhythmically ordered during the app reveal, then resolves warmly.
   **Tone:** Relatable, clever, reassuring.
   **Arc:** Pain point → confusion → product reveal → example → benefit → closing callback and action.

| Time | Narrative purpose | Stick-figure scene | Motion, camera, and transition | English VO | Reference translation | BGM / SFX |
|---|---|---|---|---|---|---|
| 0–10s | Hook: ideas arrive at inconvenient moments | **0–3s:** A central stick figure carries groceries while orange thought fragments orbit their head. **3–7s:** The fragments collide and pour into a giant phone microphone. Exact text: **“Ideas arrive messy”**. **7–10s:** A hurried thumb taps record as an orange waveform grows toward the camera. | Compact push-in; expressive juggling pose; orbiting symbols; fluid thought-to-waveform morph; microphone pulse; foreground grocery-bag wipe. **Connection 1→2:** Clip 1 ends inside the expanding orange waveform; Clip 2 opens with that same waveform filling the frame. | “Your best ideas don’t arrive neatly. They tumble out as half-finished voice memos while your hands and attention are somewhere else.” | “Your best ideas don't arrive neatly. When your hands and attention are taken up elsewhere, they often turn into broken-off voice memos.” | Scattered plucks and soft ticking; notification ping; recording beep; rising waveform hum. |
| 10–20s | Escalate the pain of reviewing rambling audio | **0–3s:** The inherited waveform pulls back into a tangled orange wall. **3–7s:** The figure presses play and searches through knots containing a buried checkmark, question mark, and lightbulb. **7–10s:** The wall leans forward and collapses into a dense orange knot. Exact text: **“What was the task?”** | Camera pullback; waveform-to-wall transformation; magnifying-glass search; oversized knot metaphor; falling symbols; brief impact shake. **Connection 2→3:** Clip 2 ends on the centered orange knot; Clip 3 opens on the identical knot in the same position. | “Later, you press play and meet a wall of rambling audio: decisions buried, actions unclear, and useful thoughts easy to miss.” | “Later, when you play it back, you face a wall of rambling audio: decisions are buried, actions are unclear, and useful thoughts are easy to miss.” | Beat becomes cluttered; overlapping murmurs; scrub clicks; low thump as the wall collapses. |
| 20–30s | Reveal the app and its core transformation | **0–3s:** A blue app frame draws itself around the inherited orange knot. **3–7s:** Blue scanning rings pass through it, separating strands into straight lines. **7–10s:** The lines snap into three green task cards. Exact text: **“Memo becomes tasks”**. | Shape-drawn interface; scanning light; knot-unravel metaphor; directional arrows; color shift from orange to blue to green; gentle camera orbit. **Connection 3→4:** Clip 3 ends with three stacked green cards; Clip 4 opens with those same cards sliding upward to expose the recorder. | “This notes app listens to that mess and reshapes it into a clear list of tasks, without asking you to organize first.” | “This notes app understands the mess and reshapes it into a clear task list, without asking you to organize first.” | Rhythm locks into a steady pulse; scanning shimmer; three satisfying card clicks. |
| 30–40s | Demonstrate the mechanism with a concrete memo | **0–3s:** The inherited cards slide up; the figure speaks into a blue recorder. **3–7s:** Three short speech bubbles travel through a funnel and separate. Exact bubble text: **“Call Maya”**, **“Move Friday’s review”**, **“Send revised deck”**. **7–10s:** Each phrase lands on its own green task card. | Upward card reveal; expressive speaking pose; speech-to-text bubbles; funnel diagram; motion-matched card drops; camera follows the final card downward. **Connection 4→5:** Clip 4 ends following the lowest card; Clip 5 opens with that same card landing at the top of a clean checklist. | “Record naturally: ‘Call Maya, move Friday’s review, and send the revised deck.’ The app separates each action into its own task.” | “Say it naturally: ‘Call Maya, move Friday's review, and send the revised deck.’ The app separates each action into its own task.” | Warm bass joins; speech bubbles pop; funnel whoosh; three crisp task chimes. |
| 40–50s | Show the emotional and practical payoff | **0–3s:** The inherited card lands, completing a tidy checklist. **3–7s:** Orange fog around the figure is swept away by three blue arrows pointing toward the tasks. **7–10s:** The figure checks the first task; all three cards move forward like stepping-stones. Exact text: **“Clear next steps”**. | Card impact; environmental fog clearing; directional arrows; checklist metaphor; energetic step-forward pose; camera tracks a short central path. **Connection 5→6:** Clip 5 ends with the first green checkmark expanding; Clip 6 opens inside that same green checkmark. | “Now the fog becomes a plan you can scan, check, and act on—one thought captured, three next steps ready to move.” | “Now the fog becomes a plan you can quickly scan, check off and act on: one thought captured, three next steps ready.” | Music opens and brightens; airy sweep; checkmark ding; gentle forward-driving beat. |
| 50–60s | Return to the hook and close with action | **0–3s:** The inherited green checkmark pulls back into the app screen. **3–7s:** A new orange idea appears above the figure; they immediately tap record, and it flows through a blue line into a green task. **7–10s:** The figure takes one confident step onto the task card. Exact text: **“Speak. Clarify. Start.”** | Checkmark pullback; callback to orbiting idea; one-tap gesture; orange-blue-green flow diagram; short push-in; final light burst behind the confident pose. **Closing callback:** The messy idea from Clip 1 now completes the same journey into one clear first task. | “So keep speaking before the idea disappears. Let your memo stay messy; open the app, find the clarity, and start with one task.” | “So just say it before the idea disappears. The memo can stay messy; open the app, find the clarity, and start with one task.” | Warm melodic resolution; recording beep callback; transformation shimmer; final soft chime. |

Please choose one:

- Approve this proposal and generate the six standalone Gemini Omni Flash prompts.
- Request revisions to a named scene or narration passage.
- Change a global setting such as aspect ratio, theme, palette, voice, or tone.
~~~~

### long-source

~~~~text
## Phase A — Director's Proposal

1. **English Title:** *Move Before Fear Wins*
   **Reference title:** *Act Before Fear Wins*

2. **Core message:** What really traps people is often not the difficulty in reality, but the fear the mind rehearses in advance; the key to breaking the anxiety loop is not to keep thinking, but to take one small step immediately.
   **Opening hook:** “Why are you already exhausted when you haven't even started?”

3. **Format:** 16:9 landscape; dark theme — pure black background, white stickman and white basic lines.

4. **Narrator:** Bright, energetic adult female; natural American English; slightly tense in the first half, gradually firm after the idea is revealed.
   **Pace and length:** About 137 English words; natural, steady pace; estimated 58–62 seconds.

5. **Accent palette:**

   - Highly saturated red: anxiety, imagined failure, danger alarm
   - Electric blue: thought loops, mental cage
   - Bright yellow: action, breakthrough, growth

6. **Sound and story direction:**

   - **BGM:** Starts as a minimal electronic pulse, adds low-frequency heartbeat and sustained tension in the first half; the harmony opens after the fourth act; the ending turns into a light, driving drum beat.
   - **Emotional turn:** Exhausted confusion → escalating fear → trapped → seeing the truth → acting immediately → gaining control
   - **Overall tone:** Empathetic but not weak, firm without preaching.
   - **Narrative arc:** Strong hook → resonance → escalation → reframing → method of action → callback and call to action

## Six-act storyboard

| Time | Narrative purpose | Stick-figure scene | Motion, camera, and transition | English VO | Reference translation | BGM / SFX |
|---|---|---|---|---|---|---|
| **0–10s** | Build strong resonance with “exhausted before you have even begun” | **0–3s:** On the left of the frame, a white stickman slumps at a desk; on the right there is only one very small to-do card reading **“ONE SMALL TASK”**.<br><br>**3–7s:** The to-do card extends red lines that quickly tangle into a messy ball above the character's head; the character bends over and clutches their head while the desk tilts downward under the pressure.<br><br>**7–10s:** The red tangle swells and morphs into a giant mountain, pushing the character to the far left of the frame; the camera pulls back laterally to emphasize the huge negative space on the right. | Visual devices: expressive acting, environmental tilt, the task-turns-into-a-mountain metaphor, red thought lines, lateral pull-back, shape morphing. A visible change every 2–3 seconds.<br><br>**Connection 1→2:** the red mountain peak at the end of this act fills the right side; the next act starts from the same mountain outline, which splits into several failure scenes. | “Do you ever feel exhausted before you have even begun? One small task appears, and your mind instantly turns it into a mountain.” | “Do you also feel completely exhausted before you have even started? A small task has only just appeared, and your mind immediately turns it into a mountain.” | Sparse electronic pulse; faint clock sound. Add electrical noise when the tangle appears; the swelling mountain is accompanied by a low rumble. |
| **10–20s** | Show how anxiety rehearses failure and other people's judgment in advance | **0–3s:** Inherit the red mountain; it splits sideways into three floating screens, with the stickman standing below the center.<br><br>**3–7s:** The left screen shows the character falling, the middle screen shows a red cross, and the right screen shows several pointing stickmen; blue arrows cycle rapidly among the three screens.<br><br>**7–10s:** All the screens press in on the character; the short phrase **“WHAT IF?”** flashes overhead, the character steps back, and the blue looping arrows tighten into a ring. | Visual devices: multi-screen environment change, failure-scenario metaphor, looping arrows, interaction with others, lateral pan, screens pushing toward the lens, ring shape match.<br><br>**Connection 2→3:** the blue ring at the end of this act encircles the character; the next act inherits that ring directly and stretches it into cage bars. | “Before your first step, you rehearse a hundred endings: What if I fail? What will people think? What if I embarrass myself?” | “Before you have taken the first step, you have already rehearsed countless endings: what if I fail? What will other people think? What if I make a fool of myself?” | The beat accelerates; add short whispers and alarm clicks when the questions appear; add a low-frequency impact as the screens close in. |
| **20–30s** | Make the “imagined disasters” concrete as a mental cage | **0–3s:** The blue ring extends upward and downward into a cage; the character is locked in the center of the frame, with empty black space still outside the cage.<br><br>**3–7s:** A red shadow monster swims along the bars; the character throws punches to resist but only hits air, while blue energy keeps flowing from the body to the bars.<br><br>**7–10s:** The character kneels, exhausted; the monster suddenly dissolves, revealing that the bars are only a few floating blue thought lines. The camera pushes in on one of the lines. | Visual devices: physical acting, cage metaphor, shadow monster, energy particles, push-in, environment reveal, line dissolution.<br><br>**Connection 3→4:** the camera is close to one blue thought line at the end of this act; the next act continues moving laterally along that same line and reveals that it comes from the character's own mind. | “Soon, those imaginary disasters become a cage. You stand completely still, drained by battles that have not happened and may never happen.” | “Soon those imagined disasters turn into a cage. You are drained where you stand, fighting battles that have not happened and may never happen.” | Heartbeat and low frequencies keep intensifying; the punches land with empty sounds; when the monster dissolves the music suddenly empties out, leaving only breathing. |
| **30–40s** | Complete the cognitive reframe: reality is not necessarily the scariest thing; fear is the extra weight | **0–3s:** The camera trucks along the blue line and discovers that it connects to the character's head; the real task on the right is still only a small card.<br><br>**3–7s:** The red-blue fear cloud above the character's head is placed on one pan of a scale and the small task on the other; the fear cloud pushes the scale down heavily. **“FEAR ADDS WEIGHT”** appears on screen.<br><br>**7–10s:** The character reaches out and pulls out the blue line that connects to the fear cloud; the cloud shrinks, the scale returns to balance, and a yellow light dot lights up from the small task. | Visual devices: lateral tracking, source reveal, scale metaphor, fear cloud morph, keyword text, line-pulling action, yellow light particles.<br><br>**Connection 4→5:** the yellow light dot at the end of this act flies off to the right; the next act begins with that same dot landing and becoming the first action plank. | “Here is the truth: reality is often not what hurts most. The fear your mind creates can feel heavier than the thing itself.” | “The truth is that what hurts you most is often not reality. The fear your mind creates can feel heavier than the thing itself.” | The music stops sinking and adds warm harmony; a crisp snap when the line is pulled out; a bright chime when the yellow light dot appears. |
| **40–50s** | Give a concrete solution: cut the loop with a tiny action that can be done right now | **0–3s:** The yellow light dot lands on the left and unfolds into a plank; the character steps onto it, and the remains of the cage lines shatter behind them.<br><br>**3–7s:** The character runs laterally, and every step generates a yellow action icon: a phone, an open document, a first short line; the blue looping arrows are stamped broken step by step.<br><br>**7–10s:** The character stops at the right of the frame and decisively presses a yellow button reading **“START NOW”**; the button rapidly enlarges toward the camera. | Visual devices: character running, plank generation, action icons, looping arrows breaking, particle debris, lateral tracking, button foreground occlusion.<br><br>**Connection 5→6:** the yellow button at the end of this act fills the frame; the next act pulls back from that same yellow circle, which becomes the sun on the road ahead. | “You cannot defeat anxiety by thinking through every possible outcome. Break the loop with action. Make the call. Open the document. Begin badly.” | “You cannot defeat anxiety by thinking through every possibility. Break the loop with action: make the call, open the document, even if you begin imperfectly.” | The drums come in properly; each footstep lands with a crisp beat; the breaking arrows add a run of shattering sounds; pressing the button produces a strong accent. |
| **50–60s** | Call to action and callback to the opening: moving is itself the victory | **0–3s:** The yellow circle shrinks into a distant sun; the character takes the first step from the left, and only a short stretch of yellow road appears underfoot.<br><br>**3–7s:** With every step the road keeps growing; the character stumbles briefly, gets up at once, and a small sprout grows behind them. **“TRY. FAIL. GROW.”** appears on screen.<br><br>**7–10s:** The present-day stickman walks to a high point on the right and looks back at the gray-white outline still slumped at the desk from the opening; they stride forward one step, yellow light sweeps across the whole frame, and the final frame freezes on **“MOVE BEFORE FEAR WINS”**. | Visual devices: road generation, falling and getting up, growing sprout, interaction with the past self, lateral pull-back, light sweeping the frame, opening-ending callback.<br><br>**Closing loop:** the character who was “crushed by a mountain before even starting” in the opening crosses past the motionless old self with one small step at the end; the central idea is delivered visually. | “Don’t wait until you feel ready. Take one step. Try, make mistakes, and grow. Once you move, you beat the version that stayed stuck.” | “Don't wait until you feel ready. Take one step, try, make mistakes and grow. Once you start acting, you have already beaten the version of yourself that was stuck in place.” | Bright driving rhythm; a brief pause when the character falls, and the drums return after they get up; the final stride adds a rising effect and a warm closing chord. |

Please clearly choose the next step:

- **Approve the current proposal** and continue to generate the six standalone Gemini Omni Flash prompts;
- Name the scene or narration that needs revising;
- Change a global setting such as aspect ratio, theme, palette, sound or tone.
~~~~

## Final scenario revisions

No additional Skill wording was required. All remaining setup, approval, recomposition, aspect-ratio, expansion, and condensation scenarios passed.
