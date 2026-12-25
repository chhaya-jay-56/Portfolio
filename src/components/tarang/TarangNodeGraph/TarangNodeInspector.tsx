"use client";

import { ChevronLeft, ChevronRight } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { TARANG_LAYER_COLORS, TARANG_NODES, TarangNode } from "@/data/tarang";
import styles from "./TarangNodeGraph.module.css";

interface TarangNodeInspectorProps {
  node: TarangNode;
  onSelectNode: (id: string) => void;
}

const LAYER_LABELS = {
  client: "Client & Edge Layer",
  orchestration: "Orchestration Layer",
  inference: "Inference & Data Layer",
} as const;

export function TarangNodeInspector({
  node,
  onSelectNode,
}: TarangNodeInspectorProps) {
  const accent = TARANG_LAYER_COLORS[node.layer];
  const currentIdx = TARANG_NODES.findIndex((n) => n.id === node.id);
  const prevNode =
    TARANG_NODES[(currentIdx - 1 + TARANG_NODES.length) % TARANG_NODES.length];
  const nextNode = TARANG_NODES[(currentIdx + 1) % TARANG_NODES.length];

  return (
    <aside className={styles.inspector} aria-live="polite">
      <div className={styles.inspectorHeader}>
        <span className={styles.inspectorStep}>
          NODE {String(node.order).padStart(2, "0")} /{" "}
          {String(TARANG_NODES.length).padStart(2, "0")}
        </span>
        <div className={styles.navBtns}>
          <button
            type="button"
            className={styles.stepBtn}
            onClick={() => onSelectNode(prevNode.id)}
            aria-label={`Previous node: ${prevNode.label}`}
          >
            <ChevronLeft size={15} />
          </button>
          <button
            type="button"
            className={styles.stepBtn}
            onClick={() => onSelectNode(nextNode.id)}
            aria-label={`Next node: ${nextNode.label}`}
          >
            <ChevronRight size={15} />
          </button>
        </div>
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={node.id}
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -6 }}
          transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
          className={styles.inspectorBody}
        >
          <div className={styles.layerBadge} style={{ color: accent }}>
            <span className={styles.layerDot} style={{ background: accent }} />
            {LAYER_LABELS[node.layer]}
          </div>

          <h3 className={styles.nodeTitle}>{node.label}</h3>
          <p className={styles.nodeRole}>{node.role}</p>
          <p className={styles.nodeSummary}>{node.summary}</p>

          <ul className={styles.respList}>
            {node.responsibilities.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>

          <div className={styles.stackRow}>
            {node.stack.map((tech) => (
              <span key={tech} className={styles.stackChip}>
                {tech}
              </span>
            ))}
          </div>
        </motion.div>
      </AnimatePresence>
    </aside>
  );
}
