# Review — HyperFrames Tutorial Remotion Lokal

## Ringkasan Pilihan Kreatif
- **Storyline yang dibangun:** *Blueprint Studio Walkthrough* (25 detik, 1920×1080 @ 30fps, 5 scene modular di `compositions/` + dukungan `hyperframes present` slideshow deck lewat `<script type="application/hyperframes-slideshow+json">`).
- **Storyline alternatif yang tidak dibangun (tersimpan di `STORYLINES.md`):** *Code-to-Frame Live Transformation* dan *Terminal Speedrun*.
- **Sistem visual:** Kertas drafting `#F4F1EA` + grid 80px `#E3DFD6`, tinta karbon `#14171C`, aksen Cobalt `#2346E6` & Signal Coral `#D9482B`, font bundled `Inter` dan `JetBrains Mono`.

## Pemeriksaan Teknis & Inspeksi Visual
- **Audit CLI (`npx hyperframes check --json`):** Lulus (`ok: true`, `0` error pada lint, runtime, layout, motion, dan `55/55` lolos uji kontras).
- **Inspeksi snapshot visual:**
  - `0s` & `2.5s` (`scene-1-hook.html`): Frame 0 sudah menampilkan judul utama (menghindari thumbnail kosong); terminal mengetik perintah instalasi dan 3 badge prasyarat muncul tepat.
  - `7.5s` (`scene-2-anatomy.html`): 4 kartu anatomi file terhubung rapi dengan panah SVG ke blok kode `src/Root.tsx`.
  - `12.5s` (`scene-3-motion.html`): Perbaikan sinkronisasi kurva biru dan titik merah `#s3-dot` selesai (titik tepat di ujung kurva biru, bebas overlap tween GSAP).
  - `17.5s` (`scene-4-studio.html`): Mockup Remotion Studio + playhead timeline terbaca jelas.
  - `22.5s`–`24.75s` (`scene-5-render.html`): Diagram 4 tahap pipeline render dan bar progress 100% stabil di akhir video.
- **Audio:** Hasil pengukuran `npx hyperframes audio out.mp4 --json` menyatakan `no audio stream` (file dirender bisu sesuai desain `film_silent` tanpa narasi/BGM; audio diukur secara teknis tanpa diputar).
- **Render MP4 (`out.mp4`):** Terverifikasi via `ffprobe`: `1920×1080`, `30 fps`, durasi `25.000000s`, codec `h264`, ukuran `1.942.773 byte`. Frame terdekode pada `12.5s` dan `22.5s` lolos inspeksi visual.

## Warning yang Dipertahankan dengan Sengaja
1. `film_silent`: Tutorial dibuat sebagai presentasi visual & materi pratinjau/deck bisu (audio/musik/voiceover dapat ditambahkan di `<audio>` jika diinginkan nanti).
2. `line_unread` pada cuplikan kode `scene-3-motion.html`: Cuplikan kode `useCurrentFrame()` (22 kata) berada pada slot 5 detik untuk mendemonstrasikan struktur kode secara visual bersama grafik kurva di sebelahnya; dalam mode `hyperframes present`, presenter dapat berhenti di fragmen `10.5` / `13.8` selama yang diperlukan.

## Bagian Terlemah & Potensi Peningkatan
- `scene-3-motion.html` padat secara informasi jika diputar otomatis pada kecepatan video 5 detik; memperpanjang slotnya menjadi 7–8 detik atau menambah narasi suara akan memberi ruang baca lebih longgar untuk cuplikan kode.
