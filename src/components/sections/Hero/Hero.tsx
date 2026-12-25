"use client";

import { Mail } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "@/components/common/Icons/Icons";
import styles from "./Hero.module.css";
import { profile } from "@/data/profile";

export function Hero() {
  return (
    <section className={styles.heroSection}>
      <div className="container">
        {/* Banner Card */}
        <div className={styles.bannerCard} />

        {/* Overlapping Profile Avatar */}
        <div className={styles.avatarWrapper}>
          <div className={styles.avatarPlaceholder} title="Profile Avatar">
            <img src="/images/Profile.jpeg" alt={profile.name} className={styles.avatarImage} />
          </div>
        </div>

        {/* Profile Name & Social Icons Row */}
        <div className={styles.headerRow}>
          <div>
            <h1 className={styles.nameTitle}>{profile.name}</h1>
            <p className={styles.subtitle}>{profile.tagline}</p>
          </div>

          <div className={styles.socialRow}>
            <a
              href={profile.links.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className={styles.socialIconBtn}
              title="LinkedIn"
              aria-label="LinkedIn Profile"
            >
              <LinkedinIcon size={18} />
            </a>
            <a
              href={profile.links.github}
              target="_blank"
              rel="noopener noreferrer"
              className={styles.socialIconBtn}
              title="GitHub"
              aria-label="GitHub Profile"
            >
              <GithubIcon size={18} />
            </a>
            <a
              href={`mailto:${profile.links.email}`}
              className={styles.socialIconBtn}
              title="Email"
              aria-label="Email Jay Chhaya"
            >
              <Mail size={18} />
            </a>
          </div>
        </div>

        {/* Bio Narrative */}
        <div className={styles.bioText}>
          <p>
            I&apos;m a <strong>systems architect</strong> obsessed with building
            production-grade infrastructure and scaling AI workloads.
          </p>
          <p>
            From designing early networking utilities to orchestrating complex
            MLOps pipelines my approach always centers on{" "}
            <strong>rigorous system architecture</strong> before writing a single
            line of code.
          </p>
          <p>
            My technical focus lies at the intersection of backend engineering
            and GPU infrastructure. I specialize in building custom containerized
            environments for heavy machine learning models, optimizing VRAM
            thresholds, and configuring automated,{" "}
            <strong>serverless GPU deployments</strong> with advanced caching
            strategies on platforms like Modal.
          </p>
          <p>
            Currently building{" "}
            <a
              href="https://trytarang.app"
              target="_blank"
              rel="noopener noreferrer"
              className={styles.bioLink}
            >
              Tarang
            </a>
            , a full-stack AI studio that handles voice cloning at scale using
            distributed workers, async queues, and highly optimized inference
            infrastructure.
          </p>
        </div>
      </div>
    </section>
  );
}
