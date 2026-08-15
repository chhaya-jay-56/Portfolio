"use client";

import { useMemo, useState, useEffect } from "react";
import styles from "./GitHubHeatmap.module.css";

export function GitHubHeatmap() {
  const fallbackGrid = useMemo(() => {
    const weeks = 48;
    const days = 7;
    const result = [];
    let seed = 1337;

    const pseudoRandom = () => {
      seed = (seed * 9301 + 49297) % 233280;
      return seed / 233280;
    };

    for (let w = 0; w < weeks; w++) {
      const weekDays = [];
      for (let d = 0; d < days; d++) {
        const val = pseudoRandom();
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
  }, []);

  const fallbackLabels = useMemo(() => {
    const labels = [];
    const monthNames = ["Aug", "Sep", "Oct", "Nov", "Dec", "Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul"];
    for (let i = 0; i < 12; i++) {
      labels.push({ label: monthNames[i], index: i * 4 });
    }
    return labels;
  }, []);

  const [gridData, setGridData] = useState<number[][]>(fallbackGrid);
  const [monthLabels, setMonthLabels] = useState<{ label: string; index: number }[]>(fallbackLabels);
  const [totalCount, setTotalCount] = useState<number>(417);

  useEffect(() => {
    Promise.all([
      fetch("https://github-contributions-api.jogruber.de/v4/chhaya-jay-56?y=2025").then((res) => res.json()),
      fetch("https://github-contributions-api.jogruber.de/v4/chhaya-jay-56?y=2026").then((res) => res.json())
    ])
      .then(([d5, d6]) => {
        if (d5 && d5.contributions && d6 && d6.contributions) {
          const todayStr = new Date().toISOString().split("T")[0];
          const idx = d6.contributions.findIndex((d: any) => d.date === todayStr);
          // Combine 2025 and 2026 contributions up to today's date
          const upToToday = [
            ...d5.contributions,
            ...d6.contributions.slice(0, idx !== -1 ? idx + 1 : d6.contributions.length)
          ];

          // Sum the last 365 days for rolling last year contributions
          const total = upToToday.slice(-365).reduce((sum: number, d: any) => sum + d.count, 0);
          setTotalCount(total);

          // Get last 48 weeks (336 days)
          const last336 = upToToday.slice(-336);
          const grid = [];
          for (let i = 0; i < last336.length; i += 7) {
            const week = last336.slice(i, i + 7).map((d: any) => d.level);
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
          for (let w = 0; w < 48; w++) {
            const dayIdx = w * 7;
            if (dayIdx < last336.length) {
              const day = last336[dayIdx];
              const dateParts = day.date.split("-");
              if (dateParts.length === 3) {
                const monthNum = parseInt(dateParts[1], 10);
                const monthNames = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
                const monthStr = monthNames[monthNum - 1];
                if (monthStr !== lastMonth) {
                  labels.push({ label: monthStr, index: w });
                  lastMonth = monthStr;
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

  return (
    <section className={styles.heatmapSection} id="github">
      <div className="container">
        <h2 className={styles.title}>
          GitHub Contributions <span className={styles.handle}>@chhaya-jay-56</span>
        </h2>

        <div className={styles.heatmapContainer}>
          {/* Scrollable Container just for the Grid and Month Header */}
          <div className={styles.scrollContainer}>
            <div className={styles.scrollInner}>
              {/* Months header */}
              <div className={styles.monthsRow}>
                {monthLabels.map((m, idx) => (
                  <span
                    key={`${m.label}-${idx}`}
                    className={styles.monthLabel}
                    style={{ left: `${m.index * 13}px` }}
                  >
                    {m.label}
                  </span>
                ))}
              </div>

              {/* Contribution Cells Grid */}
              <div className={styles.gridWrapper}>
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
