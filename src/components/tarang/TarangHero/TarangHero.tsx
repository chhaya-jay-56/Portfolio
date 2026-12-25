"use client";

import Link from "next/link";
import { ArrowLeft, ArrowUpRight, Play } from "lucide-react";
import { motion } from "framer-motion";
import { TARANG_LINKS, TARANG_SPECS } from "@/data/tarang";
import styles from "./TarangHero.module.css";

interface TarangHeroProps {
  onJumpToDemo: () => void;
}

export function TarangHero({ onJumpToDemo }: TarangHeroProps) {
  return (
    <header className={styles.hero}>
      <div className={styles.topBar}>
        <Link href="/" className={styles.backLink}>
          <ArrowLeft size={14} />
          Back to Portfolio
        </Link>
        <span className={styles.statusPill}>
          <span className={styles.statusDot} />
          PRODUCTION · 2026 – PRESENT
        </span>
      </div>

      <motion.div
        className={styles.heroGrid}
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
      >
        <div className={styles.brandRow}>
          <a
            href={TARANG_LINKS.site}
            target="_blank"
            rel="noopener noreferrer"
            className={styles.emblemLink}
            aria-label="Visit trytarang.app"
            title="Open trytarang.app"
          >
            <img
              src={TARANG_LINKS.emblem}
              alt="Tarang emblem"
              className={styles.emblemImg}
            />
          </a>
          <span className={styles.kicker}>Case Study &amp; System Topology</span>
        </div>

        <h1 className={styles.title}>Tarang</h1>

        <p className={styles.subtitle}>
          A production-grade <strong>AI voice studio</strong> engineered from scratch for{" "}
          <strong>expressive voice cloning at scale</strong>. Architected around distributed
          workers, deterministic job state machines, and serverless GPU inference serving{" "}
          <strong>100+ global and regional Indian languages</strong>.
        </p>

        <div className={styles.ctaRow}>
          <a
            href={TARANG_LINKS.site}
            target="_blank"
            rel="noopener noreferrer"
            className={styles.primaryBtn}
          >
            Visit trytarang.app
            <ArrowUpRight size={15} />
          </a>
          <a
            href={TARANG_LINKS.studio}
            target="_blank"
            rel="noopener noreferrer"
            className={styles.secondaryBtn}
          >
            Open Studio
            <ArrowUpRight size={14} />
          </a>
          <button type="button" onClick={onJumpToDemo} className={styles.ghostBtn}>
            <Play size={13} />
            Watch Demo
          </button>
        </div>
      </motion.div>

      <div className={styles.specsGrid}>
        {TARANG_SPECS.map((spec) => (
          <div key={spec.label} className={styles.specCell}>
            <span className={styles.specLabel}>{spec.label}</span>
            <span className={styles.specValue}>{spec.value}</span>
          </div>
        ))}
      </div>
    </header>
  );
}
