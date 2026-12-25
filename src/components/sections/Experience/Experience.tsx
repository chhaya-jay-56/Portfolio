"use client";

import { useState, useCallback } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { EXPERIENCES } from "@/data/experiences";
import styles from "./Experience.module.css";

export function Experience() {
  const [expandedIndex, setExpandedIndex] = useState<number | null>(null);

  const toggleExpand = useCallback((idx: number) => {
    setExpandedIndex((prev) => (prev === idx ? null : idx));
  }, []);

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
            const logoContent = item.logoUrl ? (
              <img
                src={item.logoUrl}
                alt={`${item.company} Logo`}
                className={`${styles.logoImage} ${item.isEmblem ? styles.emblemImage : ""}`}
              />
            ) : (
              <div className={styles.logoFallback}>{item.company[0]}</div>
            );

            return (
              <div key={item.company} className={styles.experienceCard}>
                <div className={styles.itemRow}>
                  <div className={styles.itemLeft}>
                    <div
                      className={`${styles.logoCirclePlaceholder} ${item.isEmblem ? styles.emblemCircle : ""}`}
                    >
                      {logoContent}
                    </div>
                    <div className={styles.companyMeta}>
                      <span className={styles.companyName}>
                        {item.companyUrl ? (
                          <a
                            href={item.companyUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className={styles.companyLink}
                          >
                            {item.company}
                          </a>
                        ) : (
                          item.company
                        )}
                      </span>
                      <span className={styles.role}>{item.role}</span>
                      {item.highlightTag && (
                        <span className={styles.highlightTag}>
                          <span className={styles.highlightDot} />
                          {item.highlightTag}
                        </span>
                      )}
                    </div>
                  </div>
                  <div className={styles.itemRight}>
                    <div className={styles.dateLocation}>
                      <span className={styles.period}>{item.period}</span>
                      {item.location && <span className={styles.location}>{item.location}</span>}
                    </div>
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
                      <div className={styles.detailsInner}>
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

                        {item.caseStudyUrl && (
                          <div className={styles.caseStudyRow}>
                            <Link href={item.caseStudyUrl} className={styles.caseStudyLink}>
                              {item.caseStudyLabel || `Explore ${item.company} Case Study`}
                              <ArrowUpRight size={14} />
                            </Link>
                          </div>
                        )}
                      </div>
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
