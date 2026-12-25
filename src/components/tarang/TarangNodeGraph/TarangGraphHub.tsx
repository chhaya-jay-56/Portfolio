"use client";

import { TARANG_CENTER, TARANG_LINKS } from "@/data/tarang";
import styles from "./TarangNodeGraph.module.css";

interface TarangGraphHubProps {
  hubGlow: string;
}

export function TarangGraphHub({ hubGlow }: TarangGraphHubProps) {
  return (
    <a
      href={TARANG_LINKS.site}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Open trytarang.app in a new tab"
      className={styles.hubLink}
    >
      <circle
        cx={TARANG_CENTER.x}
        cy={TARANG_CENTER.y}
        r="68"
        className={styles.hubOuterRing}
        stroke={hubGlow}
      />
      <circle
        cx={TARANG_CENTER.x}
        cy={TARANG_CENTER.y}
        r="56"
        className={styles.hubBase}
      />
      <image
        href={TARANG_LINKS.emblem}
        x={TARANG_CENTER.x - 36}
        y={TARANG_CENTER.y - 36}
        width="72"
        height="72"
        preserveAspectRatio="xMidYMid meet"
        className={styles.hubEmblem}
      />
      <text
        x={TARANG_CENTER.x}
        y={TARANG_CENTER.y + 88}
        textAnchor="middle"
        className={styles.hubCaption}
      >
        trytarang.app ↗
      </text>
    </a>
  );
}
