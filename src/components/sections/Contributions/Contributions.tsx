"use client";

import Link from "next/link";
import styles from "./Contributions.module.css";

export function Contributions() {
  return (
    <section className={styles.narrativeSection} id="narrative">
      <div className="container">
        <p className={styles.introPara}>
          I&apos;ve spent the past few years building systems and products, bridging the gap between digital marketing, backend engineering, and AI pipelines.
        </p>

        <div className={styles.narrativeList}>
          <p>
            Starting at age 14, I grew a personal <a href="https://www.youtube.com/@MrDarkYT56" target="_blank" rel="noopener noreferrer" style={{ fontStyle: "normal", textDecoration: "none", color: "var(--text-primary)", fontWeight: 500 }}>YouTube Channel</a> to over 10,000+ subscribers, learning the ins and outs of SEO, content strategy, and digital retention purely through hands-on experimentation.
          </p>

          <p>
            Later, during my internship at <strong>Miracle TechnoLabs</strong>, I designed search engine optimization models and modern web layouts, while at <strong>Just Web Digital</strong> I scaled enterprise-grade Java web backends using Spring MVC.
          </p>

          <p>
            In my societal internship at <strong>Girganga Parivar Trust Official</strong>, I coordinated multi-team fund-raising drives, building immediate interpersonal trust and strengthening collaboration skills in real-world social environments.
          </p>

          <p>
            Most recently, I&apos;ve been architecting <a href="https://trytarang.app" target="_blank" rel="noopener noreferrer" style={{ fontStyle: "normal", textDecoration: "none", color: "var(--text-primary)", fontWeight: 500 }}>Tarang</a>, a production-level AI Voice Studio. I engineered its entire distributed workflow using FastAPI, Next.js, Celery, and Redis, integrating serverless GPU management and Cloudflare R2 storage to process voice cloning at scale.{" "}
            <Link href="/tarang" style={{ color: "var(--text-primary)", textDecoration: "underline", textUnderlineOffset: "3px", textDecorationColor: "var(--border-active)", fontWeight: 500 }}>Read the case study →</Link>
          </p>
        </div>

        <div className={styles.taglineBox}>
          <span className={styles.zeroToOne}>0→100</span>
          <span>systems and ideas building what I want to see exist.</span>
        </div>
      </div>
    </section>
  );
}
