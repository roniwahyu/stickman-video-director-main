# First use and stage guidance

## Installation handoff and first invocation

**B9 selection:** honor B9 / Whiteboard Animation directly and load [its guide](../styles/b9-whiteboard-live-sketch/references/b9-live-sketch.md), [acceptance](../styles/b9-whiteboard-live-sketch/references/b9-live-sketch-acceptance.md) and [approved references](../styles/b9-whiteboard-live-sketch/assets/b9/reference-index.json). It uses project-local code to author editable strokes; do not advertise a shared `--style B9` command or a portable generic renderer. Reuse supplied choices and explain specific execution gaps without redirecting to B1 or requiring an extra test-film approval.

**B9 scope:** use the established V29/V30 effect and B9's internal process calibration plus independent six-gate review within the authorized work. Do not add another mandatory sample-approval stage or run the shared `approve` command. Reuse valid approvals and accepted assets for a local revision; review its affected range and joins. The sample-first steps below apply to the other B styles. Script, scope and cost changes still need their corresponding authorization.

**B8 selection:** when the user names [B8 · Greek Mythology](../styles/b8-greek-mythology/references/b8-greek-mythology.md), honor it directly and load its [approved default standard](../styles/b8-greek-mythology/references/b8-approved-standard.md) plus bundled drawing/motion references. Do not send the user back to a catalog, ask them to restate the drawing style, or fall back to B1. Its [installed workflow](../styles/b8-greek-mythology/references/b8-installed-workflow.md) provides shared `init --style B8`, a dedicated whole-cel renderer, a portable approved replay, drawing prompts and proposal/keypose boards. Author and review story-specific artwork; bundled examples do not approve a new story. Confirm the story/cast/shot proposal, reusing known choices and valid approvals. This does not change any other style.

**B10 selection:** honor B10 / Slice-of-Life directly. Read [production](../styles/b10-slice-of-life/references/b10-scene-storytelling.md), [installed execution](../styles/b10-slice-of-life/references/b10-installed-workflow.md), [acceptance](../styles/b10-slice-of-life/references/b10-scene-storytelling-acceptance.md) and [two-palette references](../styles/b10-slice-of-life/assets/b10/reference-index.json). Reuse the user’s palette/ratio/brief choices; if palette is unspecified choose by story and state it. Do not add a default narrator, redirect to B1 or claim shared `--style B10` support. New output requires its own complete picture/caption/audio review; historical sample approvals keep their exact scope.

If installation fails while cloning the repository, follow [installation troubleshooting](installation-troubleshooting.md) before continuing the handoff.

A standalone Skill is loaded when invoked; its files do not provide a universal post-install execution hook. When the assistant performs installation, verify it and then read the installed `SKILL.md` and present the introduction in that same conversation. If the user installed through a terminal or another host, present it on the first invocation. Do not add an npm install hook, background task, second Skill or plugin just to display a welcome. Say "installed" only after installation has actually been verified.

Maintain one shared guide, not separate onboarding editions for each README language. Follow an explicit guidance-language request first, otherwise use the user's current conversation language. If that is unclear, use the host/application or local language setting when it is already available; do not scan unrelated settings to infer it. If neither gives a clear language, ask one brief language question. Translate the explanation and examples naturally; keep commands, paths, service/voice identifiers and A/B style codes intact. Guidance language is independent of narration/subtitle language: a Chinese conversation can request an English video, and English-default narration must not force English onboarding. Do not infer guidance language from the README edition or source article alone.

Show the first-use guidance once in the current conversation. Do not write global user settings or an installed-Skill marker to remember it. When resuming, inspect the existing checkpoint and outputs instead of replaying onboarding or production.

### A practical first-use explanation

With no brief yet, briefly acknowledge readiness and invite the user to share a topic, article, link, or script. Give the short A/B introduction and tool recommendations from the [chat style picker](style-selection.md) if the user needs help choosing. When the user brings a creation brief without a selected style, show the picker with previews and suitable topics. When a style is already known, continue directly. Point to the public README catalogs for full video samples. Use the longer walkthrough below only on request.

B5 · Avatar Explainer has its own code-authored route: read [B5](../styles/b5-avatar-explainer/references/b5-character-explainer.md), initialize with `--style B5`, and use `styles/b5-avatar-explainer/scripts/character-explainer.mjs` for frame rendering and encoding. B1–B4 use the bundled manifest runtime with their own visuals, voices and audio contracts. Offer B4 from the public catalog, initialize it explicitly with `--style B4`, and keep project media outside the installed Skill. Do not offer unpublished experiments as ready choices. B6 · Meme Story Animation uses the [installed production workflow](../styles/b6-dynamic-meme/references/b6-installed-production.md) and dedicated painted-world code renderer: initialize with `--style B6 --ratio 16:9|9:16|both`, then author and inspect its native plans, art, bindings, sound and animation. The agent handles this work; a successful initializer or V90 replay is not a new finished film. Portrait works best; use Sample 1 portrait V44 and its [35-item acceptance matrix](../styles/b6-dynamic-meme/references/b6-sample-1-acceptance.md) as the strict standard. Reuse known ratio/voice choices; still-art/speech generation follows existing authorization.

### Choose the public catalog language

Resolve the guidance language using the priority above, then select its README from this table. Match regional variants to their base language (for example, `en-GB` → `en`, `fr-CA` → `fr`, `pt-PT` → `pt-BR`); the available Chinese catalog is Simplified Chinese. Do not use the host locale instead of a clear conversation language. An explicit request to view a particular README edition overrides only the catalog choice, not the guidance language.

| Guidance language code | Language | Public README |
|---|---|---|
| en | English | [README.md](https://github.com/doorlessai/stickman-video-director/blob/main/README.md) |
| zh | Chinese | [docs/i18n/README.zh-CN.md](https://github.com/doorlessai/stickman-video-director/blob/main/docs/i18n/README.zh-CN.md) |
| ja | Japanese | [docs/i18n/README.ja.md](https://github.com/doorlessai/stickman-video-director/blob/main/docs/i18n/README.ja.md) |
| ko | Korean | [docs/i18n/README.ko.md](https://github.com/doorlessai/stickman-video-director/blob/main/docs/i18n/README.ko.md) |
| fr | French | [docs/i18n/README.fr.md](https://github.com/doorlessai/stickman-video-director/blob/main/docs/i18n/README.fr.md) |
| pt | Portuguese | [docs/i18n/README.pt-BR.md](https://github.com/doorlessai/stickman-video-director/blob/main/docs/i18n/README.pt-BR.md) |
| tr | Turkish | [docs/i18n/README.tr.md](https://github.com/doorlessai/stickman-video-director/blob/main/docs/i18n/README.tr.md) |
| id | Indonesian | [docs/i18n/README.id.md](https://github.com/doorlessai/stickman-video-director/blob/main/docs/i18n/README.id.md) |
| es | Spanish | [docs/i18n/README.es.md](https://github.com/doorlessai/stickman-video-director/blob/main/docs/i18n/README.es.md) |

Append `#a-styles` for the Model Engine catalog and `#b-styles` for the Code Engine catalog; these anchors are shared by every listed edition. Localize the visible link labels as well as choosing the right destination. For an unsupported language, keep the guidance and link labels in that language but use `README.md` for the catalog. Do not invent a translated filename or anchor, or silently fall back to Chinese.

For example, English guidance links to [Model Engine styles and samples](https://github.com/doorlessai/stickman-video-director/blob/main/README.md#a-styles) and [Code Engine styles and samples](https://github.com/doorlessai/stickman-video-director/blob/main/README.md#b-styles), even on a Chinese-language host. The Chinese welcome below uses the Chinese edition because its guidance is Chinese; do not copy its destinations unchanged into other languages.

Adapt this Chinese example to the actual environment and installation status:

### Welcome to the Stickman Video Skill

Give me a topic, a requirement, an article link or a story script, and we can start. **You do not need a finished script first**; I will help you organize the content and then continue in the mode you choose. One installation gives you both modes below.

Tell me what you want to make and I will show the styles and their suitable topics in chat. Once you have chosen, just reply with the ID (for example **A3** or **B1**). To see the full samples, open the [Model Engine style list](https://github.com/doorlessai/stickman-video-director/blob/main/docs/i18n/README.zh-CN.md#a-styles) or the [Code Engine style list](https://github.com/doorlessai/stickman-video-director/blob/main/docs/i18n/README.zh-CN.md#b-styles).

#### A · Model Engine: storyboards and prompts, or continuous production by the Agent

- **What it suits**: TikTok / Shorts, twist shorts, and stories that need character interaction and specific actions; start with 30 seconds, and it also suits 1–3 minute shorts.
- **What you get**: in an ordinary chat you receive the story proposal, the visual storyboard and independently usable per-segment prompts; an Agent with the right tools can also continue to produce the complete video and deliver a local preview.
- **What you need**: an ordinary chat only needs the storyboard and prompts, with no generation tools configured. Agent automatic production opens Google Flow in the built-in browser by default, and the existing A samples come from Flow; it needs browser operation, file and editing capability, and a logged-in Flow account with available quota. I will check the existing configuration and authorization first and state clearly anything that is missing.
- **How it works**: confirm the story, style, ratio, duration and sound needs → confirm the storyboard plan → receive the independent prompts. Generated footage and edited shots are arranged separately; footage length is chosen by the story and the model's capability, and it can be cut and joined while preserving the finished-video duration you asked for. You can generate it yourself, or let me operate Flow in the built-in browser and first run a small number of representative clip tests at the lowest resolution the chosen model supports. When you are satisfied and want to continue to a finished video, confirm the finished-video resolution, the total credit cap and the execution scope; after that I will continuously complete generation, targeted repair, editing, captions, sound and the local preview, without reminders for each segment.

**Optional: define the character first, then make the storyboard.** If you want more consistent characters, or a video with a dedicated look, you can first design a stickman that matches the selected style and confirm the three views (front, side, back). An already confirmed character reference image can be reused directly, and you can skip this when you do not need a custom character. When generating each clip, attach the confirmed character image in any tool that supports reference images; the reference image is extra support, it does not replace the original prompt and does not change the style rules, and you still need to check that the character stays consistent across segments.

You can say it directly like this:

```text
Use Model Engine / A mode to turn the topic, copy or requirement below into a stickman video:
[fill in the topic, paste the copy, or describe the requirement directly]
Requirement: landscape 16:9, use A3 "Prehistoric Cave", start with 30 seconds.
Give me the director's proposal first, and output the per-segment video prompts after I confirm.
```

If you need a dedicated character, you can add one more sentence: "First help me design a stickman that matches the selected style, confirm the three views, and then give me the storyboard prompts."

After you have the prompts, if you want me to continue production you can say: "Please open Google Flow in the built-in browser, check the current model, login and quota, first run a small number of representative clip tests at the lowest resolution that model supports, state the test scope and expected consumption, and generate only after I confirm. When the test is satisfactory, confirm the finished-video resolution, the total credit cap including repairs and the execution scope with me, then continue production through to the complete finished video and local preview." When explicit authorization already exists, reuse it without asking again; when you do not need me to operate on your behalf, the independent prompt package is the complete deliverable.

#### B · Autopilot: after the sample is confirmed, automatically make the complete video

- **What it suits**: YouTube knowledge explainers, product promotion, story narration and continuous story dramas; try 20 seconds first, then make 5–10 minutes or longer, without manual segment-by-segment assembly.
- **What you get**: a complete MP4 video with narration, captions, micro-animation and sound effects already mixed, plus a subtitle file. The picture supports the narration with illustrations, key text and micro-animation.
- **What you need**: use it in an environment such as Codex or Claude Code that can operate files and run commands; you also need available image-generation and narration services, plus local tools that composite assets into video. I will check the existing configuration first and only take you through the parts that are missing.
- **How it works**: give the content and requirements → check the configuration → confirm the script, style and sound → watch an approximately 20-second sample with sound → after confirmation, automatically produce the whole film → receive the video file.

In both modes, **after you confirm that you are satisfied with the finished video**, you can choose to continue with a cover, title, description and pinned comment that match the current style; you can also simply stop. There is no need to choose a mode again or copy a set of prompts; the available image-generation tool and its cost are confirmed separately, and the publishing account is never operated automatically.

You can say it directly like this:

```text
Use Autopilot / B mode to turn this article into a 5-minute promotional video for YouTube.
Landscape 16:9, use B1 "Minimal Hand-Drawn", English narration, with captions and sound effects.
First check the image-generation, narration and video-compositing configuration for me, then give me the script and a 20-second sample with sound.
Article link: [paste the link]
```

#### How do I start now?

Just send the **content plus the result you want**, for example: "I want to make a YouTube video introducing this tool, and I want to get the complete finished video automatically." You can also add the duration, landscape or portrait, style, language and voice; for the parts you have not decided, I will guide you next, and you do not need to fill in every option at once. A mode's narration and sound design follow the existing rules; B mode configures captions and narration according to the selected style, and B1 defaults to English and Google Gemini's Bodi voice, though you can specify another language, platform or voice. Different B styles can have their own defaults, but all of them come with narration and captions.

If the tools are not configured yet, you can say first: **"I want to use Autopilot, but I do not know how to configure it; check it for me first."** I will explain what already works, what is still missing and exactly how to fill the gap; paid generation will be explained first, and installing the Skill will never start paid production on its own.

### Adapt instead of replaying the README

If the user has a creation brief but has not chosen a style, use the [chat style picker](style-selection.md) in place of the full welcome. If the style is already clear, acknowledge it in one sentence and continue with its first incomplete stage. Do not send the full two-mode tutorial to a user who already gave a complete brief or asked to skip it. Do not make the user choose A/B again, paste their source again, or answer questions already resolved. If the brief is complete, proceed rather than waiting for "start". Installation alone is not authorization for paid generation or full production.

## Progress at each substantive stage

After a real stage completes, or when something blocks it, give a compact update in the conversation language. Usually use three short lines, adapted to the situation:

- **Done**: the concrete output or check, with its link/path when useful. Distinguish checked, user-approved and still unverified.
- **Still missing**: only the actual missing input, configuration, permission or acceptance; say "none" if there is none. Group missing choices in one concise question. Do not invent blockers to fill the format.
- **Next step**: state what the assistant will do next and, only if needed, exactly what the user must supply or confirm. Give a useful reply example when it saves effort.

Make these lines useful to a beginner: identify the missing item's role, who will handle it and the smallest concrete action. "Narration is not configured; please configure it and continue" is not enough. After checking the selected service, explain its actual supported connection/login or environment-variable setup, and show how to report completion without asking for secret values. Do not invent account screens, commands, service availability or check results. If multiple things are missing, show the checklist but lead with one actionable next step; expand details when the user reaches it rather than dumping every setup manual at once.

For example, after a real preview is ready, link it and give an explicit review handoff rather than merely saying "waiting for confirmation":

> Done: the approximately 20-second sample with sound has been generated, and the picture, caption and sound-effect tracks have been checked; [play the sample] should be replaced with the real file link.
> Still missing: please watch and listen to it, and confirm whether the characters and style, narration, captions and cut rhythm are suitable.
> Next step: if something needs adjusting, just say what is wrong; if you are satisfied, you can reply "this sample is approved". I will combine the earlier authorization and the costs already explained to confirm whether the whole film can continue, and you do not need to assemble it segment by segment.

The example is not a canned claim: report only checks actually completed, insert the real playable file, and separately disclose any remaining full-production cost/authorization. A sample's user approval does not fill a missing cost approval.

These are stage handoffs, not per-command logs or recurring reminders. When no user action is needed and the next step is authorized, continue doing it in the same turn. Stop only at the mode's existing approval gates or a genuine blocker. Do not ask permission again for every scene, file or command. At an approval gate, name what is being approved; a generic "continue" must not silently become approval of an unseen sample or new costs.

## A · Model Engine handoffs

For sound planning, apply the [independent A audio timeline and listening contract](a-audio-timeline-and-review.md); for joins, apply [action and camera continuity](a-production-and-review.md#action-and-camera-continuity), including insert entry and return.

All A1–A10 styles follow the [shared A workflow](mode-execution-boundaries.md#a-unified-workflow) and [production/review contract](a-production-and-review.md). Within that workflow, use the selected style's visual, prompt and acceptance rules. A6 has [its own production guidance](../styles/a6-amber-noir/references/amber-noir.md), and A7 has [production](../styles/a7-rubber-hose/references/rubber-hose.md), [frozen prompts](../styles/a7-rubber-hose/references/a7-prompt-contract.md) and [acceptance](../styles/a7-rubber-hose/references/a7-acceptance.md); sample lyrics remain optional. A8 has [character consistency and source-footage checks](../styles/a8-ghibli/references/a8-production-guide.md). A9 has [Voxel Sandbox production and acceptance](../styles/a9-voxel-sandbox/references/a9-voxel-sandbox.md). A10 has [paper stop-motion production and acceptance rules](../styles/a10-paper-stop-motion/references/a10-paper-stop-motion.md). Do not ask users to choose a delivery route upfront or replay the generic welcome after selection.

| Stage | What to explain / next action |
|---|---|
| Brief | Reuse supplied story/source, style, ratio, duration and sound choices. Ask for the missing essentials together, using a proposed 60-second target only if no duration was given. Do not round it to a fixed clip multiple or require Node, FFmpeg, an API key or login merely to plan or deliver prompts. |
| Proposal | Deliver the current storyboard with final edited-shot timing, source-generation groups/durations and retained ranges, visual/reference plan and approved sound needs. Narration is included when wanted. Ask for approval of this concrete plan, then stop; topic approval is not storyboard approval. |
| Prompt package | After plan approval, deliver complete independent source-generation prompts, reference-image input roles and retained-range/edit/settings guidance. One source can supply several edited shots; prompt count is not a fixed division of runtime. This is a valid complete handoff for self-generation. Naturally note in 1–2 sentences that the user can generate in **Google Flow** (or let you run a small preview test in the built-in browser), and if they do not have a Google Flow membership, proactively mention only the matching pay-as-you-go API option(s) from [recommended API providers](recommended-api-providers.md) (`APIMart` + `DeepTime` for pure text-to-video A styles such as `A1–A3, A5` text-only, `A8–A10`; **only `APIMart`** for reference-image styles such as `A4, A6, A7` or custom 3-view character sheets—omit `DeepTime` unless the user explicitly asks about or already bought `DeepTime`); do not silently spend credits or require login to receive prompts. |
| Optional trial | If wanted, default to Google Flow in the built-in browser; current A samples were made there (if the user lacks Flow access or asks for a pay-as-you-go video/Chinese model API alternative, consult [recommended API providers](recommended-api-providers.md) on demand). Check the actual selected model, available durations, lowest supported available resolution, login, quota and required tools. Propose a small representative test and estimated consumption, then run only within its authorization. Show the actual preview for review; do not make every scene repeat a still-frame and low-resolution test gate. |
| Full production | Once the test is accepted and the user wants a finished video, confirm final resolution, total credit cap including repairs and the execution scope. Reuse valid existing approvals when they already cover these choices. Continuously generate, inspect, repair the affected parts, edit and finish approved subtitles/sound, then deliver the video, local preview and folder. No per-shot reminders or repeated permission within the confirmed scope; stop for a real blocker or proposed scope/cost change. |

Keep each style’s visual/voice anchors, reference-input rules and valid prior approvals; change scenes, actions and motivated camera work with the story. Generated footage and edited shots are separate: choose source lengths from the story and actual model capabilities, then trim/join selected ranges while preserving the requested final runtime. Eight-, ten- or fifteen-second examples are not universal requirements. Save prompts, actual reference identities, settings, job IDs, usable takes, edit mapping and review status in the project checkpoint. Limit ineffective retries, inspect actual acting/camera/sound, and repair only affected ranges and joins. Explicitly user-confirmed samples are reusable baselines, not a reason for repeated generation or review. A material plan change returns only the affected plan to approval; do not restart valid setup. Missing browser/generation access leaves prompt delivery available and must not be presented as a missing prompt prerequisite.

### Optional A character references

Character references are optional support for stronger visual consistency or a personalized character, not a new setup requirement for all A users. Explain the option in first-use guidance; if the user has not chosen it, continue the ordinary Model Engine workflow without blocking on a three-view sheet or adding an approval gate. This section is A-only; it does not impose a reference workflow on B.

When chosen, help define a character within the selected A style's permitted variations and confirm front, side and back views before delivering final clip prompts. Reuse suitable user-approved references rather than requiring new images. Include the character/reference plan in Phase A; a reference that changes an already approved global design follows the existing proposal-revision rule. Keep fixed style anchors, anatomy and character constraints intact: do not silently override them to copy an incompatible reference. Explain any conflict and resolve it with the user.

At prompt handoff, explain that the user attaches the approved character image(s) as a separate reference input for **every generated clip** when the chosen tool supports reference images. Verify the actual tool's support rather than promising that every platform accepts them. If unsupported, explain the limitation and offer a compatible tool or the unchanged text-prompt path. A reference can help, but is not a consistency guarantee; inspect the resulting clips.

Keep the original validated prompt templates, full style/cast anchors and frozen voice blocks as required by the selected A style. References supplement those prompts, not replace, shorten or globally rewrite them. Personalize only within that style's allowed choices, not by changing a fixed character anchor; do not import B's TTS rules or add a generic character-description block to all A prompts.

### A5 proactive character guidance

For a short single shot in the look of Sample 1, start with the [A5 text-only prompt structure](../styles/a5-historical-cartoon/references/historical-cartoon.md#sample-1-text-only-prompt-structure). The four accepted cross-era trials used standalone text. Offer image references when the user requests them or recurring character consistency across clips warrants them.

For general A5 / Style 5 / Historical Cartoon work with recurring characters, proactively give this recommendation before planning, even if the user has not asked about consistency. Use the conversation language. For example:

> When using A5, I recommend generating the character's three views (front, side, back) yourself first and confirming that you are satisfied before making the video. In a video tool that supports reference images, submit the character reference image together with that clip's complete storyboard prompt every time you generate a clip. With text prompts alone, character consistency may not be stable enough; a reference image helps keep the look but cannot guarantee complete consistency. An existing character image you are happy with can be reused directly.

Explain that this is recommended, not a new mandatory setup or approval gate. If the user prefers text-only or skips character design, briefly acknowledge the consistency limitation and continue the existing Model Engine workflow. Once this choice is known, do not repeatedly ask or repeat the warning at every clip. Suggest three views again only for a new character or a material design change.

This A5 recommendation is advice only: remind the user to generate their own reference images. Do not bundle or supply reference images, automatically generate them, require an upload, or wait for a three-view approval before delivering the ordinary proposal and prompts. Generate or review references only when the user explicitly requests that additional work; that request does not waive the host's generation permissions or cost approval. Reuse suitable approved character images when the user provides them instead of requiring new ones. This A5-specific boundary takes precedence over the general optional-reference help above.

At handoff, retain the full standalone style, cast, action and applicable voice instructions. If references are being used, remind the user to attach their confirmed character image(s) to every clip; name specific files only when actually supplied. A reference is an additional image input, not a replacement for the prompt or permission to change A5's drawing rules. Check the chosen model/mode actually supports character-reference images; do not assume that accepting a first-frame image is the same as supporting a multi-view reference sheet, or force a multi-panel sheet to become the opening shot. Offer a supported reference workflow or the text-only path with its limitation. Do not claim guaranteed identity. Earlier trials with the general A5 anchor showed missing hair and disconnected heads. Assess consistency over the actual shots used in each project.

## B · Autopilot handoffs

Read [Autopilot](autopilot.md), its [runtime configuration](autopilot-runtime.md) and the selected B-style reference before production.

**B10 uses its [dedicated project-local workflow](../styles/b10-slice-of-life/references/b10-installed-workflow.md).** It defaults to no narration and follows an action/caption timeline. The shared `autopilot.mjs init/workflow --style B10` route does not exist; do not fall back to another style or require TTS/image-service setup for the bundled code route. Follow B10’s dependency, production, six-gate and common completeness instructions instead of the narration-specific steps below. If the user requests narration, align to the accepted recording.

For supported shared-runtime styles, start from the [installed workflow index](b-style-installed-workflow.md): `node scripts/autopilot.mjs workflow --style Bn --ratio 16:9|9:16` with the resolved values. It gives the agent actual installed production/reference/acceptance paths and the appropriate current-media template commands. Initialization also returns this next step. These are distinct per-style production routes, not a common renderer or a passing review. The agent performs them; the user does not have to fill manifests or review JSON.

For B1/B2/B3, also read the mandatory [reference-effect acceptance protocol](b1-b2-b3-reference-acceptance.md). In Codex, Claude Code and similarly complete production environments, target actual effects comparable to the available public samples through story-specific artwork, acting, local motion, editing, language-adapted design, semantic captions and sound. Check real tools rather than assuming a host name guarantees quality. Genuine tool limitations may yield a clearly disclosed best effort, not a sample-equivalent pass; neither fixtures nor technical success replace actual sample/full-film review.

### 1. Brief and source

Resolve the topic/source, audience, purpose, duration, ratio, B-style and narration choices. Accept a topic, requirement, article/post/news link or script; the user need not write a story first. Use supplied choices; propose reasonable creative details for confirmation rather than presenting a long blank questionnaire. If a link cannot be read, ask for its text or screenshots and explain what source material is still missing. Never fill the gap with invented facts.

### 2. Configuration check

Run the documented local `doctor` check and inspect the user's chosen image and voice services. Resolve each setting as **explicit user choice → selected B-style contract → available configured route**, as defined in Autopilot. B1/B2/B3/B5 showcase voices are references, not mandatory providers or voices; B4 retains its Brian contract. Reuse accepted recordings or a suitable configured route and help configure the user's selection when needed. Do not repeat a resolved platform choice. Summarize actual findings in plain language, separating **ready**, **missing** and **not yet verified**:

- Local composition: Node 20+, FFmpeg/FFprobe, renderer dependencies and suitable fonts. If something is missing, name that component, explain its role briefly, and give the next platform-appropriate installation/configuration step. Install project dependencies only with the host's normal permissions; after a repair, verify the affected check again.
- Image and voice generation: reuse an available configured tool or authenticated interface if suitable. Do not demand a Gemini API key when the chosen browser/native tool does not use one. If image generation is not configured and no service was chosen, guide selection of an available image service (consult [recommended API providers](recommended-api-providers.md) and the [cross-platform B1–B9 playbook](cross-platform-code-animation.md) on demand when the host has no built-in reference-image tool). For a chosen service with no built-in integration, follow [selected-provider execution](autopilot.md#selected-provider-execution): inspect available routes and, within scope, adapt in the project before offering replacement or manual handoff. For narration, check the resolved provider/voice and explain only the missing login, access or configuration; do not require Bodi when the user or selected style specifies another voice. For API adapters use environment variables, never pasted secret values. Do not silently replace the selected voice/service with local OS TTS.
- Evidence and cost: `doctor` checks local dependencies and key presence, not login, model access, quota or billing. Report those as unverified unless separately checked; an account subscription or an environment variable alone does not make generation ready. Disclose the planned billable calls/cost and obtain authorization before making them. Do not make a paid test call simply to populate the checklist.

State the smallest next fix, not just "configuration failed" or a raw terminal dump. For example:

> Done: the local compositing tools passed the check, and landscape 16:9 and B1 Minimal Hand-Drawn are confirmed.
> Still missing: an available image-generation tool is not yet confirmed; model access and quota for the selected narration service are not yet verified.
> Next step: first check the image-generation tools available to the current Agent and the selected narration route, and fill in any missing configuration. The sample narration does not have to be copied, no paid generation is called yet, and the script can keep being prepared.

If the host cannot read/write files or execute commands, explain that Autopilot cannot render here and offer a compatible environment or Director mode. Do not silently switch modes or call a prompt package a finished film.

### 3. Script, character and voice plan

Show the short outline/script, design, caption treatment and voice choices required by Autopilot. State what needs confirmation before generating media, and identify any service/cost blockers still open. Follow the settings order above; B1's caption and voice defaults do not constrain another B style. Verify the selected provider/model/voice as described in Autopilot; check Bodi availability only when Bodi is selected. Narration and synchronized subtitles are required. Carry the approved voice and assets forward unchanged.

For B, explain the selected service/model and named voice, not a custom narrator profile. Use the native voice without added style/direction instructions by default. B4 alone permits story-motivated secondary-role acting under its audio contract; do not automatically retune or regenerate accepted narration.

### 4. Approximately 20-second sample

B1/B2/B3 use the generated `output/preview-reference/` evidence and independent unknown review template before `approve --visual-review FILE`; record either actual sample-target review or the explicitly limited result. Compare available full reference clips, not just stills or fixtures. This review is separate from the user's exact-sample approval requested below; see the [shared protocol](b1-b2-b3-reference-acceptance.md#runtime-evidence-and-commands).

Make and inspect the representative sample with narration, subtitles, acting/micro-animation and SFX. For B1–B4, only the sample range needs finished shots/media at this stage; update its approval when its scoped fingerprint changes, not merely because later shots were completed. **B6 is different:** its production loader requires full-duration authored metadata, native plans, captions and original-speed audio even for a short preview, and later changes to fingerprinted plans/art/code/audio invalidate that approval. B5 uses its own authored-scope candidate/review cycle, with external output/review folders. Follow the selected route rather than applying B1's scoping to B5/B6. Link the playable result. Say what was technically checked and ask the user to review the actual picture and sound. Request approval of this exact sample and authorization for the remaining production only when not already supplied, with any remaining cost explained. Do not run `approve` based on technical success alone. If revisions are requested, keep valid audio/assets and revise only the affected scope. Changes to the approved script, global settings or cost still need the corresponding authorization.

### 5. Full production and delivery

For B1/B2/B3, review every shot and the complete actual mix against the same target, then run `accept-visual PROJECT --review FILE` with the independently completed `output/film-reference/` review. Retain limited status and observed shortfalls through delivery. A sample pass, file hash or successful render does not establish full-film equivalence or user acceptance.

After genuine sample/full-production approval, render the rest with pictures following the approved original-speed narration. Give updates at meaningful production stages; do not wait for a new confirmation after each shot. On interruption or failure, explain completed outputs and the exact blocked step, inspect existing jobs/cache and resume valid work rather than resubmitting blindly.

Deliver MP4, subtitle sidecars and project/checkpoint paths with a short verification summary. If any check, listening review or output is still missing, say so; do not call a partial file a complete film. End with the useful next action (for example, review the film or request a specific revision), not automatic publication, a new video or another paid call.

## Optional finishing after video approval

For both modes, apply [Thumbnail & Publishing Kit](thumbnail-publishing-kit.md) after the user confirms the final video, or when they explicitly request packaging. Offer it once in the conversation language, unless already accepted, declined or deferred. Do not offer it merely because a proposal, A prompt package or B sample was approved, or a render passed technical checks. For A self-generation, the external edit is complete only when the user says so; request the final cut/timeline only if needed for the requested checks or timestamps, not to make the optional offer. For A Agent production, likewise wait for user acceptance of the delivered final video; prompt or trial approval is not final-film acceptance. For B, delivery of an MP4 is not final user acceptance.

Use a short handoff such as: “This version of the video is confirmed with no problems. Shall I also generate a cover that matches the current style, along with the title, description, pinned comment and pre-publication checklist?” If the user explicitly requests packaging earlier, use the approved script for drafts and mark final-cut-dependent items pending. Skipping ends the task normally and never withholds the video. Keep all production, revision and cost approvals unchanged.
