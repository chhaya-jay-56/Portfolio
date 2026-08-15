"use client";

import { motion } from "framer-motion";
import { projects, PHASE_COLORS, TIER_ICONS, TIER_LABELS } from "@/data/projects";
import styles from "./Journey.module.css";

export function Journey() {
  return (
    <section className={`section ${styles.journey}`} id="journey">
      <div className="container">
        <div className={styles.sectionHeader}>
          <span className={styles.sectionTag}>Progression Tree</span>
          <h2 className={styles.sectionTitle}>The Development Arc</h2>
        </div>

        <div className={styles.timeline}>
          {projects.map((project, idx) => {
            const nodeColor = PHASE_COLORS[project.phase];
            return (
              <motion.div
                key={project.slug}
                className={styles.timelineItem}
                style={{ "--node-color": nodeColor } as React.CSSProperties}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
              >
                <div className={styles.nodeMarker}>
                  {TIER_ICONS[project.tier]}
                </div>

                <div className={`${styles.card} glass`}>
                  <div className={styles.phaseHeader}>
                    <span className={styles.phaseTag}>
                      {TIER_LABELS[project.tier]} • {project.phase}
                    </span>
                    <span className={styles.xp}>+{project.xpGained} XP</span>
                  </div>

                  <h3 className={styles.projectTitle}>{project.title}</h3>
                  <p className={styles.subtitle}>{project.subtitle}</p>
                  <p className={styles.description}>{project.description}</p>

                  <div className={styles.techList}>
                    {project.techStack.map((tech) => (
                      <span key={tech} className={styles.techBadge}>
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
