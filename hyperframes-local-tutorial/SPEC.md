GOAL:    Penonton memahami alur lengkap penggunaan Remotion di komputer lokal (install, struktur file, animasi per-frame, Studio preview, dan render MP4) dan dapat menavigasi materinya sebagai presentasi interaktif.
OUTPUT:  HyperFrames, 1920 x 1080, 30 fps (juga mendukung `hyperframes present` via slideshow island)
TIME:    25 s x 30 fps = 750 frames (5 scene x 5 s = 150 frames per scene)
LOOK:    ground #F4F1EA dengan grid SVG 80px #E3DFD6; ink #14171C; muted #4B5360;
         accent #2346E6 (Cobalt) dan #D9482B (Signal Coral, maksimal 1 fokus per scene);
         terminal/code block #141821 dengan teks #E6EDF7;
         display Inter 900 84px letter-spacing -0.03em; body Inter 400/700 32-40px; code JetBrains Mono 24-30px;
         shadow 0 24px 56px rgba(20,23,28,0.14)
OBJECTS: jendela terminal CLI lokal, kartu anatomi 4 file + konektor SVG panah, grafik kurva SVG + blok motion sinkron,
         mockup jendela Remotion Studio (sidebar + kanvas + playhead), diagram pipeline 4 tahap + bar progress 100%
MOTION:  enter power4.out (0.28s–0.45s), move power2.inOut (0.4s–0.9s), spring back.out(1.4) hanya pada badge/kartu,
         line draw via strokeDashoffset (autoRound: false), exit cepat 0.2s sebelum akhir slot
SHOTS:
  0–5s   (0–150f)   scene-1-hook: judul + terminal `npx create-video@latest --blank my-video` + 3 badge prasyarat
  5–10s  (150–300f) scene-2-anatomy: 4 kartu file utama + garis panah SVG menyambung ke panel kode Root.tsx
  10–15s (300–450f) scene-3-motion: cuplikan `interpolate()` + garis kurva SVG tergambar sambil blok UI meluncur sinkron
  15–20s (450–600f) scene-4-studio: jendela Remotion Studio (`localhost:3000`) + playhead timeline bergerak melintasi 5 track
  20–25s (600–750f) scene-5-render: perintah `npx remotion render` + 4 tahap pipeline + progress bar 0% -> 100% dan hold akhir >=2s
BANNED:  dark navy void, glow/bloom/neon, purple/blue mesh gradient, cream-paper-serif-mono-label template,
         semua elemen fade-in bersamaan, teks bergerak saat dibaca, corner bracket HUD dekoratif, logo di pojok
QA:      cek `npx hyperframes check --json` dan snapshot setiap scene (t=2, 7, 12, 17, 22, 24.5)
