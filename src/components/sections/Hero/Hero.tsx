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
          {profile.bio.map((para, idx) => (
            <p key={idx}>{para}</p>
          ))}
        </div>
      </div>
    </section>
  );
}
