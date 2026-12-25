"use client";

import { motion } from "framer-motion";
import { TARANG_CAPABILITIES, TARANG_EXPERIENCE_CHAPTERS } from "@/data/tarang";
import styles from "./TarangStory.module.css";

export function TarangStory() {
  return (
    <>
      <section className={styles.section} id="capabilities">
        <div className={styles.header}>
          <span className={styles.kicker}>Product Surface</span>
          <h2 className={styles.heading}>What Tarang ships to creators</h2>
          <p className={styles.lead}>
            Capabilities powering the live platform at trytarang.app and studio.trytarang.app.
          </p>
        </div>

        <div className={styles.capGrid}>
          {TARANG_CAPABILITIES.map((cap) => (
            <div key={cap.title} className={styles.capCard}>
              <div className={styles.capTitleRow}>
                <h3 className={styles.capTitle}>{cap.title}</h3>
                {cap.tag && <span className={styles.newBadge}>{cap.tag}</span>}
              </div>
              <p className={styles.capDesc}>{cap.description}</p>
            </div>
          ))}
        </div>
      </section>

      <section className={styles.section} id="experience">
        <div className={styles.header}>
          <span className={styles.kicker}>Founder&apos;s Log</span>
          <h2 className={styles.heading}>My experience building Tarang</h2>
          <p className={styles.lead}>
            First-hand notes from architecting and shipping a full-stack AI voice studio solo.
          </p>
        </div>

        <div className={styles.chaptersList}>
          {TARANG_EXPERIENCE_CHAPTERS.map((chapter, idx) => (
            <motion.article
              key={chapter.index}
              className={styles.chapter}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45, delay: idx * 0.06, ease: [0.16, 1, 0.3, 1] }}
            >
              <span className={styles.chapterIndex}>{chapter.index}</span>
              <div className={styles.chapterBody}>
                <h3 className={styles.chapterHeading}>{chapter.heading}</h3>
                <p className={styles.chapterText}>{chapter.body}</p>
              </div>
            </motion.article>
          ))}
        </div>
      </section>
    </>
  );
}
