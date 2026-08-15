import styles from "./art.module.css";
import { Sparkles, Palette, Music, Cpu } from "lucide-react";

interface ArtWork {
  title: string;
  category: string;
  description: string;
  icon: typeof Palette;
  gradient: string;
}

const ART_WORKS: ArtWork[] = [
  {
    title: "Tarang Audio Waveforms & Spectrum Studio",
    category: "Audio UI & Visuals",
    description:
      "Real-time audio frequency visualizers, oscilloscope canvas components, and spectrogram generators built for sound synthesis.",
    icon: Music,
    gradient: "linear-gradient(135deg, #8b5cf6, #ec4899)",
  },
  {
    title: "Cinematic Dark Mode Design System",
    category: "UI/UX Design",
    description:
      "Custom CSS variables, glassmorphic capsule navigation, and HSL accent palettes engineered for high-contrast dark mode interfaces.",
    icon: Palette,
    gradient: "linear-gradient(135deg, #3b82f6, #8b5cf6)",
  },
  {
    title: "Generative Audio & Soundscape Experiments",
    category: "Sound Design",
    description:
      "Ambient synth soundscapes, web audio API synthesis nodes, and procedural background music for developer focus.",
    icon: Sparkles,
    gradient: "linear-gradient(135deg, #10b981, #3b82f6)",
  },
  {
    title: "Distributed Worker Topology Visuals",
    category: "3D & Interactive Data",
    description:
      "Interactive 3D graph representation of Celery task queues, Redis memory pipelines, and Cloudflare R2 edge locations.",
    icon: Cpu,
    gradient: "linear-gradient(135deg, #f59e0b, #ec4899)",
  },
];

export default function ArtPage() {
  return (
    <div className="section">
      <div className="container">
        <div className={styles.headerBox}>
          <h1 className={styles.pageTitle}>art</h1>
          <p className={styles.pageSubtitle}>
            Visual designs, 3D experiments, UI concepts, and soundscapes.
          </p>
        </div>

        <div className={styles.artGrid}>
          {ART_WORKS.map((art, idx) => {
            const IconComp = art.icon;
            return (
              <div key={idx} className={styles.artCard}>
                <div
                  className={styles.bannerContainer}
                  style={{ background: art.gradient }}
                >
                  <IconComp size={36} className={styles.bannerIcon} />
                </div>
                <div className={styles.cardContent}>
                  <span className={styles.categoryBadge}>{art.category}</span>
                  <h3 className={styles.artTitle}>{art.title}</h3>
                  <p className={styles.artDesc}>{art.description}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
