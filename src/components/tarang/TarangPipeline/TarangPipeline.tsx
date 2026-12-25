"use client";

import { TARANG_LAYER_COLORS, TARANG_NODES, TARANG_PIPELINE } from "@/data/tarang";
import styles from "./TarangPipeline.module.css";

interface TarangPipelineProps {
  activeNodeId: string;
  onSelectStage: (nodeId: string) => void;
}

export function TarangPipeline({
  activeNodeId,
  onSelectStage,
}: TarangPipelineProps) {
  return (
    <section className={styles.section} id="pipeline">
      <div className={styles.header}>
        <span className={styles.kicker}>Request Lifecycle</span>
        <h2 className={styles.heading}>How a voice job moves end-to-end</h2>
        <p className={styles.lead}>
          Select any stage to highlight its owning node inside the constellation above.
        </p>
      </div>

      <div className={styles.grid}>
        {TARANG_PIPELINE.map((stage) => {
          const targetNode = TARANG_NODES.find((n) => n.id === stage.nodeId);
          const accent = targetNode
            ? TARANG_LAYER_COLORS[targetNode.layer]
            : "var(--text-primary)";
          const isActive = stage.nodeId === activeNodeId;

          return (
            <button
              key={stage.step}
              type="button"
              className={`${styles.stageCard} ${isActive ? styles.stageCardActive : ""}`}
              style={isActive ? { borderColor: accent } : undefined}
              onClick={() => onSelectStage(stage.nodeId)}
            >
              <span className={styles.stepNum} style={{ color: isActive ? accent : undefined }}>
                {stage.step}
              </span>
              <h3 className={styles.stageTitle}>{stage.title}</h3>
              <p className={styles.stageDetail}>{stage.detail}</p>
            </button>
          );
        })}
      </div>
    </section>
  );
}
