# Video Spec — hyperframes-infographic-60s

- **Canvas:** 1920x1080, 30 fps, exact duration `60s` (1,800 frames).
- **Palette:** Ground `#080D12`, surface `rgba(16, 26, 36, 0.94)`, grid `#14222D`, primary ink `#FFFFFF`, acid lime `#B8FF28`, emerald `#2EE58B`, coral `#FF3456` / `#FF8A9E`, sky blue `#4299FF`, gold `#FFC233`.
- **Fonts:** Bundled `Oswald` (display headlines >= 76px), `Montserrat` (subheads & badges >= 28px), `JetBrains Mono` (HUD readouts & code labels >= 28px, decorative telemetry tagged `data-layout-ignore`).
- **Safe Margins:** Primary copy stays inside 100px horizontal, 80px vertical inset. No element uses `repeat: -1`, `Math.random()`, `Date.now()`, or `visibility`/`display` tweens on `.clip`.
- **Banned Defaults:** No generic centered single-card fades, no static holds > 1.2s, no overlapping GSAP tweens on the same selector+property.

## Shot Table (6 Sub-Compositions)
1. `beat-1-hook.html` (`data-start="0"`, `data-duration="8"`): Scanner sweep over `assets/infographic.jpg` (0–1.4s), slam of tilted coral pill + `GEMINI + SKILLS AUTO PRO!` + Gemini Star orbital rotation (0.6–8s) + 3 HUD cards wired with `strokeDashoffset` lines.
2. `beat-2-pipeline.html` (`data-start="8"`, `data-duration="10"`): Prompt terminal reveal + 3 staggered skill engine cards (`GEMINI VISION`, `REMOTION TSX`, `HYPERFRAMES`) + traveling circuit packets (0–10s).
3. `beat-3-speed.html` (`data-start="18"`, `data-duration="12"`): Radial `0.25s` gauge sweep + giant `EASING` cubic-bezier curve draw + 3 oscillating easing race bars (0–12s, finite stepped cycles without `repeat: -1`).
4. `beat-4-pass.html` (`data-start="30"`, `data-duration="12"`): `0/6 -> 6/6 PASS` badge flip + 6 staggered validation gate cards + inward lime circuit beams into central Gemini Star.
5. `beat-5-dual.html` (`data-start="42"`, `data-duration="10"`): Antigravity Local IDE Showcase featuring the official Antigravity logo (`assets/antigravity-logo.png`), real IDE screenshot (`assets/antigravity-ide.jpg`) with 3 sequential spotlight callouts (`01. LOKAL`, `02. RENDER`, `03. AGEN AI`), and twin local skill cards (Remotion TSX + HyperFrames GSAP).
6. `beat-6-finale.html` (`data-start="52"`, `data-duration="8"`): Explosive hero lockup re-assembly + shockwave rings + `assets/infographic.jpg` source comparison PIP card.
