"use client";

import { motion } from "framer-motion";
import { ExternalLink, Crown } from "lucide-react";
import { GithubIcon } from "@/components/common/Icons/Icons";
import { projects, PHASE_COLORS, TIER_ICONS, TIER_LABELS } from "@/data/projects";
import styles from "./Projects.module.css";

export function Projects() {
  const bossProject = projects.find((p) => p.tier === "boss-battle");
  const questProjects = projects.filter((p) => p.tier !== "boss-battle");

  return (
    <section className={`section ${styles.projects}`} id="projects">
      <div className="container">
        <div className={styles.sectionHeader}>
          <div>
            <span className={styles.sectionTag}>Project Showcase</span>
            <h2 className={styles.sectionTitle}>Quests &amp; Boss Battles</h2>
          </div>
        </div>

        {/* --- Boss Battle Section --- */}
        {bossProject && (
          <motion.div
            className={styles.bossCard}
            initial={{ opacity: 0, scale: 0.98 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className={styles.bossHeader}>
              <span className={styles.bossBadge}>
                <Crown size={14} /> Boss Battle
              </span>
              <span className={styles.bossXp}>+{bossProject.xpGained} XP</span>
            </div>

            <h3 className={styles.bossTitle}>{bossProject.title}</h3>
            <p className={styles.bossSubtitle}>{bossProject.subtitle}</p>
            <p className={styles.bossDescription}>{bossProject.description}</p>

            <div className={styles.bossTechList}>
              {bossProject.techStack.map((tech) => (
                <span key={tech} className={styles.bossTech}>
                  {tech}
                </span>
              ))}
            </div>

            <div className={styles.bossActions}>
              {bossProject.liveUrl && (
                <a
                  href={bossProject.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={styles.btnPrimary}
                >
                  <ExternalLink size={16} /> Live Platform
                </a>
              )}
              <a
                href={bossProject.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className={styles.btnSecondary}
              >
                <GithubIcon size={16} /> Source Code
              </a>
            </div>
          </motion.div>
        )}

        {/* --- Quest Cards Grid --- */}
        <div className={styles.grid}>
          {questProjects.map((project, idx) => {
            const phaseColor = PHASE_COLORS[project.phase];
            return (
              <motion.div
                key={project.slug}
                className={`${styles.card} glass`}
                style={{ "--phase-color": phaseColor } as React.CSSProperties}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: idx * 0.08 }}
              >
                <div>
                  <div className={styles.cardHeader}>
                    <span className={styles.tierTag}>
                      {TIER_ICONS[project.tier]} {TIER_LABELS[project.tier]}
                    </span>
                    <span className={styles.xpTag}>+{project.xpGained} XP</span>
                  </div>

                  <h4 className={styles.cardTitle}>{project.title}</h4>
                  <p className={styles.cardSubtitle}>{project.subtitle}</p>
                  <p className={styles.cardDesc}>{project.description}</p>
                </div>

                <div className={styles.cardFooter}>
                  <div className={styles.cardTech}>
                    {project.techStack.slice(0, 3).map((tech) => (
                      <span key={tech} className={styles.techTag}>
                        {tech}
                      </span>
                    ))}
                  </div>

                  <div className={styles.links}>
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={styles.iconLink}
                      title="View GitHub Repository"
                    >
                      <GithubIcon size={18} />
                    </a>
                    {project.liveUrl && (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={styles.iconLink}
                        title="View Live Demo"
                      >
                        <ExternalLink size={18} />
                      </a>
                    )}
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
