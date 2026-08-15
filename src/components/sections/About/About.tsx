"use client";

import { motion } from "framer-motion";
import { Cpu, Server, Mic, Network, Code2 } from "lucide-react";
import { profile } from "@/data/profile";
import styles from "./About.module.css";

const FOCUS_AREAS = [
  {
    icon: Server,
    title: "Backend Architecture",
    desc: "Designing distributed backends, REST/tRPC APIs, async queues with Celery & Redis.",
  },
  {
    icon: Cpu,
    title: "AI Pipelines",
    desc: "Orchestrating multi-model pipelines with WhisperX, Pyannote, Gemini, and custom Voice AI models.",
  },
  {
    icon: Mic,
    title: "Voice Synthesis",
    desc: "Building production voice cloning studios handling real-time audio processing and rendering.",
  },
  {
    icon: Network,
    title: "System Design",
    desc: "First-principles architecture — database modeling, caching strategies, and state machines.",
  },
];

export function About() {
  return (
    <section className={`section ${styles.about}`} id="about">
      <div className="container">
        <div className={styles.grid}>
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <div className={styles.sectionHeader}>
              <span className={styles.sectionTag}>About Me</span>
              <h2 className={styles.sectionTitle}>The Architectural Philosophy</h2>
            </div>

            <div className={styles.bioText}>
              {profile.bio.map((paragraph, idx) => (
                <p key={idx}>{paragraph}</p>
              ))}
            </div>
          </motion.div>

          <motion.div
            className={styles.focusGrid}
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            {FOCUS_AREAS.map((area, idx) => {
              const IconComponent = area.icon;
              return (
                <div key={idx} className={`${styles.focusCard} glass`}>
                  <div className={styles.focusIcon}>
                    <IconComponent size={20} />
                  </div>
                  <h3 className={styles.focusTitle}>{area.title}</h3>
                  <p className={styles.focusDesc}>{area.desc}</p>
                </div>
              );
            })}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
