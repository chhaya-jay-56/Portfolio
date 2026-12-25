"use client";

import { useState, useCallback } from "react";
import Link from "next/link";
import { ArrowLeft, ArrowUpRight, Play } from "lucide-react";
import { TARANG_LINKS } from "@/data/tarang";
import styles from "./TarangDemo.module.css";

export function TarangDemo() {
  const [playing, setPlaying] = useState(false);

  const handlePlay = useCallback(() => {
    setPlaying(true);
  }, []);

  return (
    <>
      <section className={styles.section} id="demo">
        <div className={styles.header}>
          <span className={styles.kicker}>Walkthrough</span>
          <h2 className={styles.heading}>See Tarang in motion</h2>
        </div>

        <div className={styles.mediaShell}>
          {playing ? (
            <iframe
              src={`https://www.youtube.com/embed/${TARANG_LINKS.youtubeId}?autoplay=1&rel=0`}
              title="Tarang AI Voice Studio Demo"
              className={styles.iframe}
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            />
          ) : (
            <button
              type="button"
              onClick={handlePlay}
              className={styles.thumbBtn}
              aria-label="Play Tarang demo video"
            >
              <img
                src={TARANG_LINKS.thumbnail}
                alt="Tarang studio landing preview"
                className={styles.thumbImg}
              />
              <span className={styles.playOverlay}>
                <span className={styles.playCircle}>
                  <Play size={20} style={{ marginLeft: "2px" }} />
                </span>
                <span className={styles.playLabel}>Play Demo</span>
              </span>
            </button>
          )}
        </div>
      </section>

      <section className={styles.ctaSection}>
        <div className={styles.ctaCard}>
          <div>
            <h2 className={styles.ctaHeading}>Experience Tarang live</h2>
            <p className={styles.ctaText}>
              Try expressive voice cloning, multilingual TTS, and voice design directly on trytarang.app.
            </p>
          </div>
          <div className={styles.ctaActions}>
            <a
              href={TARANG_LINKS.site}
              target="_blank"
              rel="noopener noreferrer"
              className={styles.primaryBtn}
            >
              Launch trytarang.app
              <ArrowUpRight size={15} />
            </a>
            <Link href="/projects" className={styles.secondaryBtn}>
              <ArrowLeft size={14} />
              All proof-of-work
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
