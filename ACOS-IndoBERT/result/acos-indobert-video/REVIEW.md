# Visual Review — acos-indobert-video (662.6 s)

## Audit & Fix Summary
- **Lint (`npx hyperframes lint --json`):** `ok: true`, `errorCount: 0`, `warningCount: 0` across all 10 HTML files (`index.html` + `progress-bar.html` + `scene-01` through `scene-08`).
- **Fixes Applied from Studio & Snapshot Inspection:**
  1. Switched scene mounts in `index.html` to `data-composition-src="compositions/..."` with matching `id` / `data-composition-id` and extracted `progress-bar.html` into its own sub-composition.
  2. Tightened all left editorial stacks (`top: 145px; height: 855px; justify-content: space-between`) so all title lockups, data cards, and callouts stay strictly inside the safe box above the bottom progress track (resolving the `scene-01` left-column overflow reported from Studio preview).
  3. Matched all 12 comic image frames (`870x490`) to native `16:9` widescreen aspect ratio so comic panel text and characters (`[I][M][R][D]`) are never cropped on the left/right edges, paired with editorial caption cards below.
  4. Added Comic Page 2 in `scene-02` (`t = 38..55s`) so the upper-right stage stays visually active between the AI video insert and Comic Page 3.
  5. Verified via 2 snapshot batches covering all 8 scenes (`15s, 36s, 110s, 195s, 295s, 330s, 390s, 455s, 485s, 545s, 565s, 635s, 662.35s`) with zero overlaps or clipped copy.
