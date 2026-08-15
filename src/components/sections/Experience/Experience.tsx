"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import styles from "./Experience.module.css";

interface ExperienceItem {
  company: string;
  role: string;
  period: string;
  location?: string;
  logoUrl?: string;
  description?: string;
  skills?: string[];
  companyUrl?: string;
}

const EXPERIENCES: ExperienceItem[] = [
  {
    company: "Tarang",
    role: "Founder & Lead Architect",
    period: "2026 – Present",
    location: "Remote",
    logoUrl: "/images/Tarang.jpeg",
    description: "Building Tarang, a production-grade AI studio for voice cloning at scale. Architected the system with distributed Celery workers, FastAPI backend, Redis, and Cloudflare R2 storage. Handles voice synthesis, complex job state machines, and distributed task queues.",
    skills: ["Next.js", "FastAPI", "Celery", "PostgreSQL", "Cloudflare R2", "Redis", "Serverless GPU Management"],
  },
  {
    company: "Girganga Parivar Trust Official",
    role: "Societal Intern",
    period: "Jun 2026",
    location: "Rajkot, Gujarat · On-site",
    logoUrl: "/images/gir_ganga.jpg",
    description: "Collaborated with multiple teams during my societal internship at Gir Ganga Parivar Trust, sharpening team coordination. Approached strangers to raise donations, which pushed me to build quick trust and communicate persuasively. This strengthened both my communication and collaboration skills through hands-on social work.",
    skills: ["Team Leadership", "Team Coordination", "Communication"],
  },
  {
    company: "Just Web Digital",
    role: "Java Intern",
    period: "May 2024 – Jun 2024",
    location: "Jamnagar, Gujarat · On-site",
    logoUrl: "/images/Just_web_digital.png",
    description: "Developed and optimized backend server solutions using Java and Spring MVC patterns.",
    skills: ["Java", "Spring MVC"],
  },
  {
    company: "Miracle TechnoLabs",
    role: "Web Development & Digital Marketing Intern",
    period: "Aug 2023",
    location: "Jamnagar, Gujarat · On-site",
    logoUrl: "/images/miracle.jpg",
    description: "Focused on search engine optimization (SEO) techniques and custom web design architectures.",
    skills: ["SEO", "Web Design"],
  },
  {
    company: "YouTube Channel",
    role: "Creator (10,000+ Subscribers)",
    period: "2020 – 2022",
    location: "Jamnagar, Gujarat · Remote",
    logoUrl: "/images/Youtube.png",
    description: "Grew a YouTube channel from 0 to 10,000+ subscribers on my own at age 14, with no formal training. Channel is no longer active, but the skills carried forward into everything I build now. Learned SEO, video editing, and thumbnail/graphic design through hands-on experimentation. Studied the platform's recommendation algorithm to understand watch time, retention, and discoverability. Built early instincts for audience growth and content strategy.",
    skills: ["SEO", "Video Editing", "Graphic Design"],
    companyUrl: "https://www.youtube.com/@MrDarkYT56",
  },
];

export function Experience() {
  const [expandedIndex, setExpandedIndex] = useState<number | null>(null);

  const toggleExpand = (idx: number) => {
    setExpandedIndex(expandedIndex === idx ? null : idx);
  };

  return (
    <section className={styles.experienceSection} id="experience">
      <div className="container">
        {/* Section Header */}
        <div className={styles.sectionHeader}>
          <h2 className={styles.title}>Professional Experience</h2>
        </div>

        {/* List of items */}
        <div className={styles.experienceList}>
          {EXPERIENCES.map((item, idx) => {
            const isExpanded = expandedIndex === idx;
            return (
              <div key={idx} className={styles.experienceCard}>
                <div className={styles.itemRow}>
                  <div className={styles.itemLeft}>
                    <div className={styles.logoCirclePlaceholder}>
                      {item.logoUrl ? (
                        <img src={item.logoUrl} alt={`${item.company} Logo`} className={styles.logoImage} />
                      ) : (
                        <div className={styles.logoFallback}>{item.company[0]}</div>
                      )}
                    </div>
                    <div className={styles.companyMeta}>
                      <span className={styles.companyName}>
                        {item.companyUrl ? (
                          <a
                            href={item.companyUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            style={{ textDecoration: "underline", textUnderlineOffset: "3px" }}
                          >
                            {item.company}
                          </a>
                        ) : (
                          item.company
                        )}
                      </span>
                      <span className={styles.role}>{item.role}</span>
                    </div>
                  </div>
                  <div className={styles.itemRight}>
                    <span className={styles.period}>{item.period}</span>
                    {item.location && <span className={styles.location}>{item.location}</span>}
                    {(item.description || item.skills) && (
                      <button
                        className={styles.expandBtn}
                        onClick={() => toggleExpand(idx)}
                        aria-expanded={isExpanded}
                        aria-label={isExpanded ? `Hide details for ${item.company}` : `Read more details for ${item.company}`}
                      >
                        {isExpanded ? "Hide Details ▴" : "Read More ▾"}
                      </button>
                    )}
                  </div>
                </div>

                <AnimatePresence initial={false}>
                  {isExpanded && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                      className={styles.detailsContent}
                    >
                      {item.description && (
                        <p className={styles.description}>{item.description}</p>
                      )}

                      {item.skills && item.skills.length > 0 && (
                        <div className={styles.skillsList}>
                          {item.skills.map((skill) => (
                            <span key={skill} className={styles.skillBadge}>
                              {skill}
                            </span>
                          ))}
                        </div>
                      )}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
