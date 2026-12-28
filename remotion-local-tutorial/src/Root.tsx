import React from "react";
import { Composition, Folder, Still } from "remotion";
import { Scene01Install } from "./scenes/Scene01Install";
import { Scene02Anatomy } from "./scenes/Scene02Anatomy";
import { Scene03FrameMath } from "./scenes/Scene03FrameMath";
import { Scene04Studio } from "./scenes/Scene04Studio";
import { Scene05Render } from "./scenes/Scene05Render";
import { PresentationSlide } from "./slides/PresentationSlide";
import { TutorialVideo } from "./TutorialVideo";

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Composition
        id="RemotionLocalTutorial"
        component={TutorialVideo}
        durationInFrames={750}
        fps={30}
        width={1920}
        height={1080}
      />

      <Folder name="Scenes">
        <Composition
          id="Scene01-Install"
          component={Scene01Install}
          durationInFrames={150}
          fps={30}
          width={1920}
          height={1080}
          defaultProps={{
            title: "Mulai Remotion di Lokal",
            subtitle: "Cukup satu perintah CLI untuk membuat proyek video berbasis React.",
          }}
        />
        <Composition
          id="Scene02-Anatomy"
          component={Scene02Anatomy}
          durationInFrames={180}
          fps={30}
          width={1920}
          height={1080}
          defaultProps={{
            title: "4 File Utama Remotion",
          }}
        />
        <Composition
          id="Scene03-FrameMath"
          component={Scene03FrameMath}
          durationInFrames={180}
          fps={30}
          width={1920}
          height={1080}
          defaultProps={{
            title: "Frame-Driven Motion dengan interpolate()",
          }}
        />
        <Composition
          id="Scene04-Studio"
          component={Scene04Studio}
          durationInFrames={150}
          fps={30}
          width={1920}
          height={1080}
          defaultProps={{
            title: "Pratinjau Real-Time di Remotion Studio",
          }}
        />
        <Composition
          id="Scene05-Render"
          component={Scene05Render}
          durationInFrames={150}
          fps={30}
          width={1920}
          height={1080}
          defaultProps={{
            title: "Render Lokal ke MP4 & Slide",
          }}
        />
      </Folder>

      <Folder name="Presentasi">
        <Still
          id="Slide01-Cover"
          component={PresentationSlide}
          width={1920}
          height={1080}
          defaultProps={{
            slideNumber: "01 / 06",
            tag: "Panduan Remotion Lokal",
            headline: "Buat Video Motion Graphics dengan React",
            subtitle:
              "Desain, animasikan, pratinjau di Studio, dan render MP4 langsung di komputer lokal.",
            points: [
              "Berbasis React + TypeScript yang familiar",
              "Setiap frame dihitung deterministik",
              "Ekspor video MP4 atau slide PNG via CLI",
            ],
            codeSnippet: `npx create-video@latest --blank my-video\ncd my-video\nnpm run dev`,
            accentColor: "#2346E6",
          }}
        />
        <Still
          id="Slide02-Prasyarat"
          component={PresentationSlide}
          width={1920}
          height={1080}
          defaultProps={{
            slideNumber: "02 / 06",
            tag: "Persiapan Sistem",
            headline: "Prasyarat & Instalasi Awal",
            subtitle:
              "Pastikan Node.js dan FFmpeg aktif sebelum menjalankan render lokal.",
            points: [
              "Node.js 20.19+ atau 22+ & npm",
              "FFmpeg + FFprobe terpasang di PATH",
              "Tambah modul via npx remotion add <pkg>",
            ],
            codeSnippet: `node -v\nffmpeg -version\nnpx remotion add @remotion/transitions`,
            accentColor: "#15803D",
          }}
        />
        <Still
          id="Slide03-StrukturProyek"
          component={PresentationSlide}
          width={1920}
          height={1080}
          defaultProps={{
            slideNumber: "03 / 06",
            tag: "Struktur Standar",
            headline: "Anatomi Direktori Proyek",
            subtitle:
              "Pisahkan registrasi komposisi, scene animasi, dan aset statis agar rapi.",
            points: [
              "src/index.ts — entry registerRoot()",
              "src/Root.tsx — daftar <Composition> & <Still>",
              "public/ — folder aset gambar, audio, video",
            ],
            codeSnippet: `<Composition\n  id="RemotionLocalTutorial"\n  component={TutorialVideo}\n  durationInFrames={750}\n  fps={30}\n  width={1920}\n  height={1080}\n/>`,
            accentColor: "#D9482B",
          }}
        />
        <Still
          id="Slide04-AnimasiFrame"
          component={PresentationSlide}
          width={1920}
          height={1080}
          defaultProps={{
            slideNumber: "04 / 06",
            tag: "Motion Graphics",
            headline: "Animasi Berbasis Frame",
            subtitle:
              "Gunakan useCurrentFrame() dan interpolate(); hindari CSS transition/animation.",
            points: [
              "Hitung waktu pakai fps dari useVideoConfig()",
              "Gunakan Easing.bezier() & Easing.spring()",
              "Gabungkan antar-scene lewat TransitionSeries",
            ],
            codeSnippet: `const frame = useCurrentFrame();\nconst { fps } = useVideoConfig();\nconst opacity = interpolate(\n  frame, [0, 0.5 * fps], [0, 1]\n);`,
            accentColor: "#2346E6",
          }}
        />
        <Still
          id="Slide05-RemotionStudio"
          component={PresentationSlide}
          width={1920}
          height={1080}
          defaultProps={{
            slideNumber: "05 / 06",
            tag: "Workflow Preview",
            headline: "Edit & Cek Langsung di Studio",
            subtitle:
              "Remotion Studio menyediakan timeline scrubber, props editor, dan hot-reload.",
            points: [
              "Buka http://localhost:3000 lewat npm run dev",
              "Ubah defaultProps langsung dari panel kanan",
              "Gunakan <Folder> untuk merapikan sidebar",
            ],
            codeSnippet: `npx remotion studio\n# atau pilih port tertentu:\nnpx remotion studio --port=3000`,
            accentColor: "#7C3AED",
          }}
        />
        <Still
          id="Slide06-RenderLokal"
          component={PresentationSlide}
          width={1920}
          height={1080}
          defaultProps={{
            slideNumber: "06 / 06",
            tag: "Ekspor Output",
            headline: "Render MP4 & Slide PNG",
            subtitle:
              "Selalu sertakan ID komposisi saat memanggil remotion render atau still.",
            points: [
              "Cek semua ID: npx remotion compositions",
              "Ekspor video MP4: npx remotion render",
              "Ekspor slide gambar: npx remotion still",
            ],
            codeSnippet: `npx remotion render RemotionLocalTutorial out/video.mp4\nnpx remotion still Slide01-Cover out/slide01.png`,
            accentColor: "#D9482B",
          }}
        />
      </Folder>
    </>
  );
};
