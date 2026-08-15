"use client";

import { Mail } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "@/components/common/Icons/Icons";
import { profile } from "@/data/profile";
import styles from "./Contact.module.css";

const PLATFORMS = [
  { name: "GitHub", href: profile.links.github, Icon: GithubIcon },
  { name: "LinkedIn", href: profile.links.linkedin, Icon: LinkedinIcon },
  { name: "Mail", href: `mailto:${profile.links.email}`, Icon: Mail },
];

export function Contact() {
  return (
    <section className={styles.connectSection} id="contact">
      <div className="container">
        <h2 className={styles.title}>Let&apos;s connect</h2>
        <p className={styles.subtitle}>Find me on these platforms</p>

        <div className={styles.socialRow}>
          {PLATFORMS.map((platform) => {
            const IconComponent = platform.Icon;
            return (
              <a
                key={platform.name}
                href={platform.href}
                target="_blank"
                rel="noopener noreferrer"
                className={styles.socialItem}
              >
                <IconComponent size={15} style={{ opacity: 0.9 }} />
                <span>{platform.name}</span>
              </a>
            );
          })}
        </div>
      </div>
    </section>
  );
}
