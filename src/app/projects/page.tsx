"use client";

import { useState, useMemo, useCallback, useRef, Fragment } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { projects, Project, ProjectTier, TIER_LABELS, TIER_ICONS } from "@/data/projects";
import { GithubIcon, LinkedinIcon } from "@/components/common/Icons/Icons";
import styles from "./projects.module.css";
import Link from "next/link";
import { ExternalLink, X, Trophy, ArrowUpRight } from "lucide-react";

export default function ProjectsPage() {
  const [activeTier, setActiveTier] = useState<string>("all");
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [playingVideo, setPlayingVideo] = useState<string | null>(null);

  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end end"],
  });

  const pathLength = useTransform(scrollYProgress, [0.05, 0.95], [0, 1]);

  const filteredProjects = useMemo(() => {
    return activeTier === "all" ? projects : projects.filter((p: Project) => p.tier === activeTier);
  }, [activeTier]);

  const closeModal = useCallback(() => {
    setSelectedProject(null);
  }, []);

  return (
    <div className="section" ref={containerRef}>
      <style dangerouslySetInnerHTML={{ __html: `
        .pageFrame {
          max-width: 1200px !important;
        }
      `}} />
      <div className="container" style={{ position: "relative" }}>
        {/* Header */}
        <div className={styles.headerBox}>
          <h1 className={styles.pageTitle}>proof-of-work</h1>
          <p className={styles.pageSubtitle}>
            Projects, experiments, and production systems built from scratch.
          </p>
        </div>

        {/* Filter Pills */}
        <div className={styles.filterRow}>
          <button
            className={`${styles.filterBtn} ${activeTier === "all" ? styles.activeFilter : ""}`}
            onClick={() => setActiveTier("all")}
          >
            All Quests ({projects.length})
          </button>
          <button
            className={`${styles.filterBtn} ${activeTier === "boss-battle" ? styles.activeFilter : ""}`}
            onClick={() => setActiveTier("boss-battle")}
          >
            👑 Boss Battles
          </button>
          <button
            className={`${styles.filterBtn} ${activeTier === "main-quest" ? styles.activeFilter : ""}`}
            onClick={() => setActiveTier("main-quest")}
          >
            ⚔️ Main Quests
          </button>
          <button
            className={`${styles.filterBtn} ${activeTier === "side-quest" ? styles.activeFilter : ""}`}
            onClick={() => setActiveTier("side-quest")}
          >
            🎯 Side Quests
          </button>
        </div>

        {/* Projects Grid Utilizing 3-Column Layout */}
        <div className={styles.projectsContainer}>
          <div className={styles.projectsGrid}>
            {filteredProjects.map((project: Project) => {
              const isBoss = project.tier === "boss-battle";

              return (
                <div
                  key={project.slug}
                  className={`${styles.projectCard} ${isBoss ? styles.bossCard : ""}`}
                  onClick={() => setSelectedProject(project)}
                >
                  {/* Media Showcase Block */}
                  <div className={styles.mediaBox}>
                    {project.youtubeId && playingVideo === project.slug ? (
                      <iframe
                        src={`https://www.youtube.com/embed/${project.youtubeId}?autoplay=1&rel=0`}
                        title={project.title}
                        className={styles.mediaIframe}
                        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                        allowFullScreen
                      />
                    ) : project.youtubeId ? (
                      <div className={styles.videoThumbnailWrapper}>
                        <img
                          src={project.thumbnail || "/images/subtheme/li_fi.jpg"}
                          alt={project.title}
                          className={styles.mediaBoxImage}
                        />
                        <div
                          className={styles.playButtonOverlay}
                          onClick={(e) => {
                            e.stopPropagation();
                            setPlayingVideo(project.slug);
                          }}
                        >
                          <div className={styles.playIcon}>
                            <span style={{ marginLeft: "3px" }}>▶</span>
                          </div>
                          <span className={styles.demoLabel}>Play Demo</span>
                        </div>
                      </div>
                    ) : project.galleryImages ? (
                      <div className={styles.marqueeContainer}>
                        <div className={styles.horizontalMarquee}>
                          {[...project.galleryImages, ...project.galleryImages].map((img, i) => (
                            <img
                              key={i}
                              src={img}
                              alt={`${project.title} screenshot ${i}`}
                              className={styles.marqueeImage}
                            />
                          ))}
                        </div>
                      </div>
                    ) : project.thumbnail ? (
                      <img
                        src={project.thumbnail}
                        alt={project.title}
                        className={styles.mediaBoxImage}
                        style={{ width: "100%", height: "100%", objectFit: "cover" }}
                      />
                    ) : project.slug === "screen-flow" ? (
                      <div className={styles.terminalMockup}>
                        <div className={styles.terminalHeader}>
                          <span className={styles.terminalDot} style={{ background: "#ef4444" }} />
                          <span className={styles.terminalDot} style={{ background: "#f59e0b" }} />
                          <span className={styles.terminalDot} style={{ background: "#10b981" }} />
                          <span className={styles.terminalTitle}>Maven Compiler</span>
                        </div>
                        <div className={styles.terminalBody}>
                          <p className={styles.terminalLine}>
                            <span className={styles.terminalPrompt}>$</span> mvn spring-boot:run
                          </p>
                          <p className={styles.terminalLog}>[INFO] Starting Screen-Flow application...</p>
                          <p className={styles.terminalLog}>[INFO] Tomcat initialized on port 8080</p>
                          <p className={styles.terminalSuccess}>✓ Started ScreenFlowApplication in 1.48 seconds</p>
                        </div>
                      </div>
                    ) : project.slug === "nodelay" ? (
                      <div className={styles.browserMockup}>
                        <div className={styles.browserHeader}>
                          <span className={styles.browserDot} style={{ background: "#ef4444" }} />
                          <span className={styles.browserDot} style={{ background: "#f59e0b" }} />
                          <span className={styles.browserDot} style={{ background: "#10b981" }} />
                          <span className={styles.browserUrl}>localhost:3000</span>
                        </div>
                        <div className={styles.browserBody}>
                          <div className={styles.browserStatsRow}>
                            <div className={styles.browserStat}>
                              <span className={styles.browserStatLabel}>Framework</span>
                              <span className={styles.browserStatValue} style={{ color: "#a855f7" }}>Next.js 15</span>
                            </div>
                            <div className={styles.browserStat}>
                              <span className={styles.browserStatLabel}>Runtime</span>
                              <span className={styles.browserStatValue} style={{ color: "#f43f5e" }}>Bun v1.1</span>
                            </div>
                          </div>
                          <div className={styles.browserConsole}>
                            <span style={{ color: "#22c55e" }}>▶ bun run dev</span>
                            <span style={{ color: "#94a3b8" }}> - ready in 12ms</span>
                          </div>
                        </div>
                      </div>
                    ) : project.slug === "net-shade" ? (
                      <div className={styles.linkedinMockup}>
                        <div className={styles.linkedinHeader}>
                          <span className={styles.linkedinLogo}>in</span>
                          <span className={styles.linkedinSearch}>Search feed...</span>
                        </div>
                        <div className={styles.linkedinBody}>
                          <div className={styles.linkedinPost} style={{ opacity: 0.4, textDecoration: "line-through" }}>
                            <span className={styles.adLabel}>Promoted Ad</span>
                            <div className={styles.adLine} />
                          </div>
                          <div className={styles.cleanIndicator}>
                            <span className={styles.cleanIcon}>🛡️</span>
                            <span>Ads Cleaned by Net-Shade</span>
                          </div>
                        </div>
                      </div>
                    ) : (
                      <div style={{
                        width: "100%",
                        height: "100%",
                        background: "linear-gradient(135deg, rgba(168, 85, 247, 0.1) 0%, rgba(234, 179, 8, 0.05) 100%)"
                      }} />
                    )}
                  </div>

                  {/* Title Row */}
                  <div className={styles.cardTitleRow}>
                    <h3 className={styles.cardTitle}>{project.title}</h3>
                    <span className={styles.xpBadge}>+{project.xpGained} XP</span>
                  </div>

                  {/* More Info Row */}
                  <div className={styles.moreInfoRow}>
                    <span className={styles.moreInfoText}>More Info →</span>
                    <div className={styles.cardQuickLinks} onClick={(e) => e.stopPropagation()}>
                      {project.liveUrl && (
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className={styles.cardIconLink}
                          title="Live Site"
                        >
                          <ExternalLink size={14} />
                        </a>
                      )}
                      {project.linkedinPostUrl && (
                        <a
                          href={project.linkedinPostUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className={styles.cardIconLink}
                          title="LinkedIn Post"
                        >
                          <LinkedinIcon size={14} />
                        </a>
                      )}
                      {project.githubUrl && (
                        <a
                          href={project.githubUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className={styles.cardIconLink}
                          title="GitHub Repository"
                        >
                          <GithubIcon size={14} />
                        </a>
                      )}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Modal Drawer Details View */}
        {selectedProject && (
          <div className={styles.modalBackdrop} onClick={closeModal}>
            <div className={styles.modalCard} onClick={(e) => e.stopPropagation()}>
              <button className={styles.closeBtn} onClick={closeModal} title="Close">
                <X size={18} />
              </button>

              <div className={styles.modalHeader}>
                <span className={styles.tierBadge}>
                  {TIER_ICONS[selectedProject.tier as ProjectTier]} {TIER_LABELS[selectedProject.tier as ProjectTier]}
                </span>
                {selectedProject.achievement && (
                  <span className={styles.achievementBadge}>
                    <Trophy size={14} /> {selectedProject.achievement}
                  </span>
                )}
              </div>

              <h2 className={styles.modalTitle}>{selectedProject.title}</h2>
              <p className={styles.modalSubtitle}>{selectedProject.subtitle}</p>

              <div className={styles.modalBody}>
                <h4>Overview</h4>
                <p>{selectedProject.description}</p>

                <h4>Key Engineering Learnings</h4>
                <ul className={styles.learningsList}>
                  {selectedProject.learnings.map((learning: string, i: number) => (
                    <li key={i}>{learning}</li>
                  ))}
                </ul>

                <h4>Technologies Used</h4>
                <div className={styles.techPills}>
                  {selectedProject.techStack.map((tech: string) => (
                    <span key={tech} className={styles.techTag}>
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              <div className={styles.modalFooter}>
                {selectedProject.slug === "tarang" && (
                  <Link href="/tarang" className={styles.modalPrimaryBtn}>
                    Explore Case Study <ArrowUpRight size={14} />
                  </Link>
                )}
                {selectedProject.liveUrl && (
                  <a
                    href={selectedProject.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={
                      selectedProject.slug === "tarang"
                        ? styles.modalSecondaryBtn
                        : styles.modalPrimaryBtn
                    }
                  >
                    View Live Project <ExternalLink size={14} />
                  </a>
                )}
                {selectedProject.linkedinPostUrl && (
                  <a
                    href={selectedProject.linkedinPostUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={styles.modalSecondaryBtn}
                  >
                    View LinkedIn Post <LinkedinIcon size={14} />
                  </a>
                )}
                {selectedProject.githubUrl && (
                  <a
                    href={selectedProject.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={styles.modalSecondaryBtn}
                  >
                    GitHub Source <GithubIcon size={14} />
                  </a>
                )}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
