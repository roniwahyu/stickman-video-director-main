# Presentation Spec — ACOS-IndoBERT (11m 02.6s)

- **GOAL:** Present the full ACOS-IndoBERT research report from customer complaint problem through forensic bug audit, Two-Stage architecture, empirical F1 breakthroughs, and 13 banking priority insights, driven by the 662.6 s `.m4a` narration.
- **OUTPUT:** HyperFrames, `1920x1080`, `30 fps` (or `24 fps` matching source AI video cadence — verify render spec: standard `30 fps`, `1920x1080`).
- **TIME:** `662.6 s` (`00:00 – 11:02.6`).
- **LOOK:**
  - **Medium:** Technical Data Journalism / Editorial Research Deck (`#091018` ground, `#111B27` panel surface, `#1B2A3A` subtle grid lines).
  - **Ink & Accents:** `#F8FAFC` primary ink, `#38BDF8` sky cyan (IndoBERT / architecture), `#2EE58B` emerald (verified pass / gains), `#FF4D5A` coral (implicit complaints / bugs / bottleneck), `#FBBF24` amber (ACOS highlight / Neutral class).
  - **Fonts (bundled):** `'Oswald'` (display numerals & chapter titles `72–148 px`), `'Montserrat'` (editorial claims `32–48 px`), `'JetBrains Mono'` (technical tags & tensor/gate readouts `>= 28 px` or `data-layout-ignore` on thin rule tickers).
- **MOTION:**
  - Enter: `power3.out` (`0.45–0.65 s`) and selective `back.out(1.4)` on KPI badges; NEVER `repeat: -1`, NEVER `Math.random()`, NEVER `tween display/visibility/autoAlpha on .clip`.
  - Camera: Slow deliberate `scale` push (`1.0 -> 1.07`) over comic panels and split frames; finite beat reveals keyed to exact `.m4a` timestamps.
- **SHOTS (8 Sub-Compositions + Persistent Master VO `<audio>`):**
  1. `scene-01-hook.html` (`0–68 s`): Title lockup (`0–3 s`), live Play Store mixed-review dissection (`3–32 s`, *"tampilan aplikasi keren, tapi transfer gagal & saldo kepotong"*), `"CAMPURAN"` sentiment flaw (`32–44 s`), Comic 1 + AI IMRAD video insert (`10–32 s` source slice).
  2. `scene-02-implicit.html` (`68–152 s`): `70,60%` Implicit Breakdown (`30,11%` IA / `40,48%` IO / `29,40%` Explicit), AI IMRAD video insert (`65–85 s` source slice), `16,68%` negation & slang (`106–124 s`), ACOS Quadruplet + `NULL` placeholder (`124–152 s`) + Comic 3.
  3. `scene-03-corpus.html` (`152–241 s`): UWG Malang corpus (`43.673` clean reviews, `13` digital banks, `36.821` `review_id`), review-level collision (`24,8%` fail / `75,2%` cap) -> clause segmentation (`76.077` clauses, `92.074` quadruplets, `100%` mapping) + AI IMRAD insert (`132–150 s`), `review_id` split isolation + Kappa `>= 0,75` + Comic 4 (`207–241 s`).
  4. `scene-04-audit.html` (`241–345 s`): Forensic audit of Extract-Classify-ACOS (`Cai et al. 2021`): silent `'bert.'` prefix bug randomizing `199/199` IndoBERT tensors (`241–288 s`), English tokenizer `> 4.200` `[UNK]` & locked restaurant classes (`288–316 s`), comma-split `read_pair_gold()` bug causing `-1,69` F1 penalty (`316–345 s`) + Comic 5 + AI Dungeon insert (`180–202 s`).
  5. `scene-05-gates.html` (`345–422 s`): ACOS-ID **6 Verification Gates (`G0–G5`)**: `199/199` tensors restored (`|Δ|=0.00000000`), WordPiece `30.522` vocab (`0 [UNK]`), MLOps dual-root isolation, `13` banking classes (`39` labels), `+1,69` F1 restored + AI Dungeon insert (`215–235 s`).
  6. `scene-06-architecture.html` (`422–525 s`): Two-Stage IndoBERT-CRF architecture (`422–448 s`), Stage 1 BIO-CRF 6-Tag + 2 `[CLS]` implicit detectors (`448–480 s`) + Comic 6, Cartesian Bridge (`10.735` candidates, `92,66%` recall ceiling) + Stage 2 `39`-class context classifier (`480–525 s`) + AI IMRAD insert (`205–225 s`).
  7. `scene-07-results.html` (`525–585 s`): Stage 1 `97,94%` Micro-F1 vs `81,27%` baseline + loss curve (`0,6412 -> 0,0999`) + AI Dungeon insert (`285–305 s`), Stage 2 Exact-Match progression (`48,24% -> 69,00% -> 70,69% G5 -> 80,52% clause-set -> 79,72% unseen`) + Comic 8.
  8. `scene-08-neutral-closing.html` (`585–662.6 s`): 15-subtask bottleneck (`A 92,40%`, `C 93,18%`, `O 91,95%`, `S 86,84%`), Neutral class `11,30%` (`29,52% -> >=45%` via Focal Loss) + AI IMRAD insert (`275–292 s`), 13 banking priority insights & worked 3-quadruplet example + Comic 9 & Comic 12 + final takeaway (`FSTI UWG Malang`).
- **BANNED:** On-screen speech captions (omitted per user request), empty dark voids, unreadable `< 28 px` body copy, unmuted secondary videos clashing with `.m4a`.
- **QA:** `hyperframes check --json` (0 errors across lint/runtime/layout/contrast) + snapshot verification of every scene midpoint (`30s, 110s, 195s, 290s, 380s, 470s, 555s, 625s`) + final `ffprobe` & decoded MP4 inspection.
