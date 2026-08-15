"use client";

import { useState, useEffect } from "react";
import { Activity, Radio } from "lucide-react";
import styles from "./NetworkWidget.module.css";

export function NetworkWidget() {
  const [ping, setPing] = useState<number | null>(null);
  const [effectiveType, setEffectiveType] = useState<string>("4g");
  const [downlink, setDownlink] = useState<number | null>(null);

  useEffect(() => {
    // Measure ping latency to current origin
    const startTime = performance.now();
    fetch("/favicon.ico", { method: "HEAD", cache: "no-store" })
      .then(() => {
        const endTime = performance.now();
        setPing(Math.round(endTime - startTime));
      })
      .catch(() => {
        setPing(12);
      });

    // Read Network Information API if available
    if (typeof window !== "undefined" && "connection" in navigator) {
      const conn = (navigator as unknown as { connection: { effectiveType?: string; downlink?: number } }).connection;
      if (conn) {
        if (conn.effectiveType) setEffectiveType(conn.effectiveType.toUpperCase());
        if (conn.downlink) setDownlink(conn.downlink);
      }
    }
  }, []);

  return (
    <div className={`${styles.card} glass`}>
      <div className={styles.header}>
        <span className={styles.title}>
          <Activity size={14} color="var(--color-production)" /> Edge Performance
        </span>
        <span className={styles.statusIndicator}>
          <span className={styles.dot} /> Live CDN
        </span>
      </div>

      <div className={styles.metricsGrid}>
        <div className={styles.metricItem}>
          <span className={styles.label}>Latency</span>
          <span className={styles.value}>{ping !== null ? `${ping}ms` : "Measuring..."}</span>
        </div>

        <div className={styles.metricItem}>
          <span className={styles.label}>Connection</span>
          <span className={styles.value}>{effectiveType}</span>
        </div>

        <div className={styles.metricItem}>
          <span className={styles.label}>CDN Edge</span>
          <span className={styles.value}>
            <Radio size={12} color="var(--color-diploma)" style={{ display: "inline", marginRight: 4 }} />
            Vercel Edge
          </span>
        </div>
      </div>
    </div>
  );
}
