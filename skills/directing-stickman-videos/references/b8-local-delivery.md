# B8 Local Standalone Delivery

Applies to projects that already have a B8 `project.json` and a project-local `b8/` runtime. For older projects, first check entry points and data compatibility; do not rebuild the project for packaging or invalidate old approvals. Reuse the [approved sample standard](b8-approved-standard.md), the original full-speed audio track, valid assets and approvals; do not make a separate test film, re-render or generate media for packaging. See the [installed workflow](b8-installed-workflow.md) for production and review steps. Exporting does not publish, and does not expand production, paid or publishing authorization.

## Export from an existing project

Run from the Skill root directory, or use the absolute path of the script:

```sh
node scripts/autopilot.mjs deliver /absolute/project --output /absolute/new-delivery --film outputs/film-v1.mp4 --review /absolute/project/outputs/film-v1.report.json
```

The actual interface is `deliver PROJECT --output NEW_DIR [--film PROJECT_RELATIVE_MP4] [--review REPORT]`. Use a new output directory outside the original project; neither may contain the other, and keep the original project and old deliveries. When specifying `--film`, use a project-relative path; the report must be inside the project and correspond to the actual video and review scope, and you must not pass off an old report as the current finished video. Before delivery, first run the existing `validate PROJECT --review REPORT` read-only final check, and fix failures in actual files, fingerprints or review records.

The export directory contains:

| Path | Purpose |
|---|---|
| `index.html` | Local delivery entry; open it to view the finished video, related files and the recorded review status. |
| `delivery-manifest.json` | Delivery file list, fingerprints and source/review information. |
| `project/` | Complete standalone project copy, keeping the plan, assets, sound, captions, references, reports and the project-local `b8/` runtime. |

Inside the delivery package, runtime assets and entry points use relative relationships that survive moving the directory. Hashed plans and reports keep their original text; do not rewrite paths for cosmetic reasons and destroy evidence. Old absolute `output` values in them may simply be historical descriptions and must not be misread as a dependency on external files. Dependencies that actually take part in running and live outside the project must first be moved into the project, with fingerprints and approvals checked across the affected scope; you cannot fake independence by rewriting path fields into relative form.

## Continue running in the receiving environment

Copy the whole delivery directory, preserving the complete structure of `project/`. Use the Python in that environment that already has the B8 dependencies configured:

```sh
python3 /absolute/new-delivery/project/b8/run.py doctor
python3 /absolute/new-delivery/project/b8/run.py validate
```

`run.py` locates the same project by default and supports the existing production commands and arguments; render scripts, fonts, `requirements.txt` and `runtime-manifest.json` are kept with the project and do not depend on the original install path. Python, Pillow, NumPy, SciPy and FFmpeg/FFprobe remain receiving-environment dependencies and are configured in the approved way. doctor only checks the local rendering environment; it does not call generation, and does not verify drawing tools or style. For new drawing needs, the current agent actually checks the available tools and their reference image capability, keeping the existing approval boundaries.

To continue drawing after relocation, first re-export prompts from the current project, then attach the currently valid `reference_paths` in them to the drawing tool. The old `outputs/drawing-prompts.json` may keep absolute attached-image paths from the original location; it is a historical export, not an input dependency of the runner, so do not reuse the old paths directly, and do not rewrite a file already bound by a review report hash. Choose an output file name that does not exist yet, for example:

```sh
python3 /absolute/new-delivery/project/b8/run.py prompts --output outputs/drawing-prompts-relocated-v1.json
```

This command only re-exports drawing tasks from the in-project relative assets, characters and shared style references; it does not generate images, does not rebuild the visual standard, and does not replace or add user approvals. `historical_locations` in the delivery manifest lists old absolute locations separately; `input_dependencies` lists only the actual inputs inside this project that were hash-checked.

## Delivery check and status

- Check the files listed in the manifest and their SHA-256, and the correspondence between the actual finished video and the report; open `index.html` and confirm the relative media links still work after the move. Packaging and file checks are not visual review, listening review or user acceptance.
- Any sound project with narration or with only a complete master configured must check the complete confirmed script and the aligned captions. Font fingerprints, real cmap glyph coverage, safe areas and non-overlapping timing are code checks; semantic line breaks, actual speech pauses, reading speed and the readability of the encoded picture still require actual review.
- Preserve the true status of each of per-shot visual review, complete normal-speed playback, actual listening and user acceptance. Explicit failures are fixed first, and unfinished items stay pending; an export package, an agent-written record or a user approving one picture cannot back-fill other acceptances.
- When giving the user a finished video preview or file link, also give an absolute-path link to the folder containing the verified existing video, and include the delivery package folder entry. Keep old versions, and do not describe local packaging as published.
