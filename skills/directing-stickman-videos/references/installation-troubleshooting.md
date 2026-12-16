# Manual installation and troubleshooting

## Install from the terminal

Requires Node.js/npm and Git. The installer asks which agent and installation scope to use.

```sh
npx skills add doorlessai/stickman-video-director --skill directing-stickman-videos
```

## Skip the README showcase videos

Use a sparse checkout to skip the README showcase videos and retrieve the Skill folder and the repository's top-level files. Run these commands from the same parent directory with Git 2.25 or newer. They also work in PowerShell.

```sh
git clone --depth 1 --filter=blob:none --sparse https://github.com/doorlessai/stickman-video-director.git stickman-video-director
git -C stickman-video-director sparse-checkout set skills/directing-stickman-videos
npx skills add ./stickman-video-director --skill directing-stickman-videos
```

You can delete the downloaded `stickman-video-director` folder if the installer copied the Skill elsewhere. Keep the folder if the installation links to files inside it.

## Clone timeout

If installation reports a repository clone timeout, retry with a 20-minute clone window. Run the commands in a terminal with Node.js/npm and Git available, then select the same agent and installation scope as before.

### macOS / Linux

```sh
SKILLS_CLONE_TIMEOUT_MS=1200000 npx skills add doorlessai/stickman-video-director --skill directing-stickman-videos
```

### Windows PowerShell

```powershell
$env:SKILLS_CLONE_TIMEOUT_MS = "1200000"
npx skills add doorlessai/stickman-video-director --skill directing-stickman-videos
```

## Local clone fallback

If the installer still times out, clone to a new local directory first, then install from that path. Run both commands from the same parent directory; this also works in PowerShell.

```sh
git clone --depth 1 https://github.com/doorlessai/stickman-video-director.git stickman-video-director
npx skills add ./stickman-video-director --skill directing-stickman-videos
```

If `git clone` itself fails, resolve the reported network or Git error before retrying. After installation succeeds, read the installed `SKILL.md` and continue with the [first-use guide](getting-started.md).
