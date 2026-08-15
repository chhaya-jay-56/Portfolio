import styles from "./blogs.module.css";
import { ExternalLink } from "lucide-react";

interface BlogPost {
  title: string;
  subtitle: string;
  date: string;
  readTime: string;
  platform: string;
  url: string;
}

const BLOGS: BlogPost[] = [
  {
    title: "Architecting Voice Cloning Pipelines at Scale: Celery, R2, & FastAPI",
    subtitle:
      "Deep dive into state machines, worker pools, and async job queues built for Tarang AI.",
    date: "August 2025",
    readTime: "8 min read",
    platform: "Engineering Blog",
    url: "https://github.com/chhaya-jay-56",
  },
  {
    title: "Deterministic Event-Sourced Queues for High-Throughput Microservices",
    subtitle:
      "Handling thousands of events per second with low p99 latency using Redis and Python.",
    date: "May 2025",
    readTime: "6 min read",
    platform: "Dev.to",
    url: "https://github.com/chhaya-jay-56",
  },
  {
    title: "Why System Design Comes Before Code: Lessons from Building Tarang",
    subtitle:
      "Design the system first. Code is just the translation layer for executing your architecture.",
    date: "March 2025",
    readTime: "5 min read",
    platform: "Medium",
    url: "https://github.com/chhaya-jay-56",
  },
  {
    title: "Orchestrating Anime Dubbing Pipelines: WhisperX + Pyannote Diarization",
    subtitle:
      "Extracting word-level timestamps, speaker diarization, and emotion tags for TTS lip-sync.",
    date: "November 2024",
    readTime: "10 min read",
    platform: "Hashnode",
    url: "https://github.com/chhaya-jay-56/WhisperX",
  },
];

export default function BlogsPage() {
  return (
    <div className="section">
      <div className="container">
        <div className={styles.headerBox}>
          <h1 className={styles.pageTitle}>blogs</h1>
          <p className={styles.pageSubtitle}>
            Thoughts on backend architecture, AI systems, and engineering lessons.
          </p>
        </div>

        <div className={styles.blogsList}>
          {BLOGS.map((post, idx) => (
            <a
              key={idx}
              href={post.url}
              target="_blank"
              rel="noopener noreferrer"
              className={styles.blogCard}
            >
              <div className={styles.cardTop}>
                <span className={styles.platformBadge}>{post.platform}</span>
                <span className={styles.meta}>
                  {post.date} • {post.readTime}
                </span>
              </div>

              <h2 className={styles.blogTitle}>
                {post.title} <ExternalLink size={18} className={styles.linkIcon} />
              </h2>
              <p className={styles.blogSubtitle}>{post.subtitle}</p>
            </a>
          ))}
        </div>
      </div>
    </div>
  );
}
