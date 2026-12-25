"use client";

import { useState, useCallback } from "react";
import {
  TARANG_LAYER_COLORS,
  TARANG_LAYERS,
  TARANG_NODES,
  TarangLayerId,
} from "@/data/tarang";
import { TarangGraphCanvas } from "./TarangGraphCanvas";
import { TarangNodeInspector } from "./TarangNodeInspector";
import styles from "./TarangNodeGraph.module.css";

interface TarangNodeGraphProps {
  activeNodeId: string;
  onSelectNode: (id: string) => void;
}

export function TarangNodeGraph({
  activeNodeId,
  onSelectNode,
}: TarangNodeGraphProps) {
  const [activeLayer, setActiveLayer] = useState<TarangLayerId>("all");
  const [hoveredNodeId, setHoveredNodeId] = useState<string | null>(null);

  const effectiveNodeId = hoveredNodeId ?? activeNodeId;
  const activeNode =
    TARANG_NODES.find((n) => n.id === effectiveNodeId) ?? TARANG_NODES[0];

  const handleLayerChange = useCallback(
    (layerId: TarangLayerId) => {
      setActiveLayer(layerId);
      if (layerId !== "all") {
        const firstMatch = TARANG_NODES.find((n) => n.layer === layerId);
        if (firstMatch) onSelectNode(firstMatch.id);
      }
    },
    [onSelectNode]
  );

  return (
    <section className={styles.section} id="architecture">
      <div className={styles.headerRow}>
        <div>
          <span className={styles.kicker}>System Constellation</span>
          <h2 className={styles.heading}>Every node orbiting Tarang</h2>
          <p className={styles.lead}>
            Click or hover any node to trace how requests, queues, GPU inference,
            and object storage converge around the core studio. Click the center
            emblem to visit trytarang.app.
          </p>
        </div>

        <div className={styles.filterPills} role="tablist" aria-label="Filter system layers">
          {TARANG_LAYERS.map((layer) => {
            const isSelected = activeLayer === layer.id;
            return (
              <button
                key={layer.id}
                type="button"
                role="tab"
                aria-selected={isSelected}
                className={`${styles.filterPill} ${isSelected ? styles.filterPillActive : ""}`}
                onClick={() => handleLayerChange(layer.id)}
              >
                {layer.id !== "all" && (
                  <span
                    className={styles.pillDot}
                    style={{ background: layer.color }}
                  />
                )}
                {layer.label}
              </button>
            );
          })}
        </div>
      </div>

      <div className={styles.topologyGrid}>
        <TarangGraphCanvas
          activeLayer={activeLayer}
          effectiveNodeId={effectiveNodeId}
          onSelectNode={onSelectNode}
          onHoverNode={setHoveredNodeId}
        />
        <TarangNodeInspector node={activeNode} onSelectNode={onSelectNode} />
      </div>

      {/* Quick node selector chips for effortless scanning & mobile navigation */}
      <div className={styles.nodeStrip}>
        {TARANG_NODES.filter(
          (n) => activeLayer === "all" || n.layer === activeLayer
        ).map((node) => {
          const isActive = node.id === activeNodeId;
          return (
            <button
              key={node.id}
              type="button"
              onClick={() => onSelectNode(node.id)}
              className={`${styles.nodeChip} ${isActive ? styles.nodeChipActive : ""}`}
              style={
                isActive
                  ? { borderColor: TARANG_LAYER_COLORS[node.layer] }
                  : undefined
              }
            >
              <span
                className={styles.pillDot}
                style={{ background: TARANG_LAYER_COLORS[node.layer] }}
              />
              {node.label}
            </button>
          );
        })}
      </div>
    </section>
  );
}
