"use client";

import styles from "./TechStack.module.css";

const STACK_ITEMS = [
  { name: "Next.js", iconUrl: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/nextjs/nextjs-original.svg" },
  { name: "Python", iconUrl: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/python/python-original.svg" },
  { name: "FastAPI", iconUrl: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/fastapi/fastapi-original.svg" },
  { name: "JavaScript", iconUrl: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/javascript/javascript-original.svg" },
  { name: "TypeScript", iconUrl: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/typescript/typescript-original.svg" },
  { name: "Tailwind CSS", iconUrl: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/tailwindcss/tailwindcss-original.svg" },
  { name: "Google Cloud", iconUrl: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/googlecloud/googlecloud-original.svg" },
  { name: "NeonDB", iconUrl: "https://cdn.simpleicons.org/neon/00E599" },
  { name: "PostgreSQL", iconUrl: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/postgresql/postgresql-original.svg" },
  { name: "Cloudflare", iconUrl: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/cloudflare/cloudflare-original.svg" },
  { name: "Git", iconUrl: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/git/git-original.svg" },
  { name: "Docker", iconUrl: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/docker/docker-original.svg" },
];

export function TechStack() {
  return (
    <section className={styles.techSection} id="stack">
      <div className="container">
        <h2 className={styles.title}>Stack I use</h2>
        <p className={styles.subtitle}>
          Technologies I work with to build products that solve real problems
        </p>

        <div className={styles.marqueeContainer}>
          <div className={styles.marqueeTrack}>
            <div className={styles.marqueeGroup}>
              {STACK_ITEMS.map((item, idx) => (
                <div key={`g1-${item.name}-${idx}`} className={styles.techItem}>
                  <div className={styles.iconBox}>
                    <img src={item.iconUrl} alt={item.name} className={styles.techIcon} />
                  </div>
                  <span className={styles.techLabel}>{item.name}</span>
                </div>
              ))}
            </div>
            <div className={styles.marqueeGroup} aria-hidden="true">
              {STACK_ITEMS.map((item, idx) => (
                <div key={`g2-${item.name}-${idx}`} className={styles.techItem}>
                  <div className={styles.iconBox}>
                    <img src={item.iconUrl} alt={item.name} className={styles.techIcon} />
                  </div>
                  <span className={styles.techLabel}>{item.name}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
