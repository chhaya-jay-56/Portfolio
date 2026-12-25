"use client";

import { useState, useEffect } from "react";
import styles from "./GitHubHeatmap.module.css";

const MONTH_NAMES = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

function createFallbackGrid(): number[][] {
  const weeks = 52;
  const days = 7;
  const result: number[][] = [];
  let seed = 1337;

  for (let w = 0; w < weeks; w++) {
    const weekDays: number[] = [];
    for (let d = 0; d < days; d++) {
      seed = (seed * 9301 + 49297) % 233280;
      const val = seed / 233280;
      let level = 0;
      if (val > 0.84) level = 4;
      else if (val > 0.68) level = 3;
      else if (val > 0.50) level = 2;
      else if (val > 0.32) level = 1;
      weekDays.push(level);
    }
    result.push(weekDays);
  }
  return result;
}

const FALLBACK_GRID = createFallbackGrid();
const FALLBACK_LABELS = MONTH_NAMES.map((label, i) => ({
  label,
  index: Math.round(i * (52 / 12)),
}));

export function GitHubHeatmap() {
  const [gridData, setGridData] = useState<number[][]>(FALLBACK_GRID);
  const [monthLabels, setMonthLabels] = useState<{ label: string; index: number }[]>(FALLBACK_LABELS);
  const [totalCount, setTotalCount] = useState<number>(417);

  useEffect(() => {
    Promise.all([
      fetch("https://github-contributions-api.jogruber.de/v4/chhaya-jay-56?y=2025").then((res) => res.json()),
      fetch("https://github-contributions-api.jogruber.de/v4/chhaya-jay-56?y=2026").then((res) => res.json())
    ])
      .then(([d5, d6]) => {
        if (d5 && d5.contributions && d6 && d6.contributions) {
          const todayStr = new Date().toISOString().split("T")[0];
          const idx = d6.contributions.findIndex((d: { date: string; count: number; level: number }) => d.date === todayStr);
          // Combine 2025 and 2026 contributions up to today's date
          const upToToday = [
            ...d5.contributions,
            ...d6.contributions.slice(0, idx !== -1 ? idx + 1 : d6.contributions.length)
          ];

          // Sum the last 365 days for rolling last year contributions
          const total = upToToday.slice(-365).reduce((sum: number, d: { count: number }) => sum + d.count, 0);
          setTotalCount(total);

          // Get full past year (52 weeks = 364 days)
          const last364 = upToToday.slice(-364);
          const grid = [];
          for (let i = 0; i < last364.length; i += 7) {
            const week = last364.slice(i, i + 7).map((d: { level: number }) => d.level);
            if (week.length === 7) {
              grid.push(week);
            }
          }
          if (grid.length > 0) {
            setGridData(grid);
          }

          // Calculate dynamic month labels aligned with week indices
          const labels: { label: string; index: number }[] = [];
          let lastMonth = "";
          let lastLabelIdx = -4;
          for (let w = 0; w < grid.length; w++) {
            const dayIdx = w * 7;
            if (dayIdx < last364.length) {
              const day = last364[dayIdx];
              const dateParts = day.date.split("-");
              if (dateParts.length === 3) {
                const monthNum = parseInt(dateParts[1], 10);
                const monthStr = MONTH_NAMES[monthNum - 1];
                if (monthStr !== lastMonth && w - lastLabelIdx >= 3) {
                  labels.push({ label: monthStr, index: w });
                  lastMonth = monthStr;
                  lastLabelIdx = w;
                }
              }
            }
          }
          if (labels.length > 0) {
            setMonthLabels(labels);
          }
        }
      })
      .catch((err) => console.error("Error fetching GitHub contributions:", err));
  }, []);

  const weekCount = gridData.length || 52;

  return (
    <section className={styles.heatmapSection} id="github">
      <div className="container">
        <h2 className={styles.title}>
          GitHub Contributions <span className={styles.handle}>@chhaya-jay-56</span>
        </h2>

        <div className={styles.heatmapContainer}>
          <div className={styles.gridArea}>
            {/* Months header */}
            <div className={styles.monthsRow}>
              {monthLabels.map((m, idx) => (
                <span
                  key={`${m.label}-${idx}`}
                  className={styles.monthLabel}
                  style={{ left: `${(m.index / weekCount) * 100}%` }}
                >
                  {m.label}
                </span>
              ))}
            </div>

            {/* Contribution Cells Grid - fits full year with no horizontal scroll */}
            <div
              className={styles.gridWrapper}
              style={{ gridTemplateColumns: `repeat(${weekCount}, minmax(0, 1fr))` }}
            >
              {gridData.map((week, wIdx) => (
                <div key={wIdx} className={styles.weekCol}>
                  {week.map((lvl, dIdx) => (
                    <div
                      key={dIdx}
                      className={`${styles.cell} ${styles[`level${lvl}`]}`}
                    />
                  ))}
                </div>
              ))}
            </div>
          </div>

          {/* Footer stats line (fixed below the scrollable grid) */}
          <div className={styles.footerRow}>
            <span>{totalCount} contributions in the last year</span>
            <div className={styles.legend}>
              <span>Less</span>
              <div className={`${styles.legendCell} ${styles.level0}`} />
              <div className={`${styles.legendCell} ${styles.level1}`} />
              <div className={`${styles.legendCell} ${styles.level2}`} />
              <div className={`${styles.legendCell} ${styles.level3}`} />
              <div className={`${styles.legendCell} ${styles.level4}`} />
              <span>More</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
