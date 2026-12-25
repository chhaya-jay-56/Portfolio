"use client";

import { TARANG_CENTER, TARANG_LAYER_COLORS, TARANG_NODES, TarangLayerId, TarangNode } from "@/data/tarang";
import styles from "./TarangNodeGraph.module.css";

interface TarangGraphEdgesProps {
  activeLayer: TarangLayerId;
  effectiveNodeId: string;
}

function buildEdgePath(node: TarangNode): string {
  const dx = node.x - TARANG_CENTER.x;
  const dy = node.y - TARANG_CENTER.y;
  const dist = Math.hypot(dx, dy) || 1;
  const mx = TARANG_CENTER.x + dx * 0.5;
  const my = TARANG_CENTER.y + dy * 0.5;
  const px = -dy / dist;
  const py = dx / dist;
  const curve = 48;
  return `M ${node.x} ${node.y} Q ${(mx + px * curve).toFixed(1)} ${(my + py * curve).toFixed(1)} ${TARANG_CENTER.x} ${TARANG_CENTER.y}`;
}

export function TarangGraphEdges({ activeLayer, effectiveNodeId }: TarangGraphEdgesProps) {
  return (
    <g aria-hidden="true">
      {TARANG_NODES.map((node, idx) => {
        const pathD = buildEdgePath(node);
        const color = TARANG_LAYER_COLORS[node.layer];
        const matchesLayer = activeLayer === "all" || node.layer === activeLayer;
        const isActive = node.id === effectiveNodeId;
        const pathId = `tarang-edge-${node.id}`;

        return (
          <g key={node.id} opacity={matchesLayer ? 1 : 0.16} className={styles.edgeGroup}>
            <path
              id={pathId}
              d={pathD}
              fill="none"
              stroke={isActive ? color : "var(--border-active)"}
              strokeWidth={isActive ? 2.4 : 1.15}
              strokeOpacity={isActive ? 0.95 : 0.45}
              filter={isActive ? "url(#nodeGlow)" : undefined}
            />
            {matchesLayer && (
              <circle
                r={isActive ? 4 : 2.5}
                fill={color}
                opacity={isActive ? 1 : 0.72}
                className={styles.pulseDot}
              >
                <animateMotion
                  dur={isActive ? "2.4s" : `${3.4 + (idx % 3) * 0.7}s`}
                  begin={`${-(idx * 0.45)}s`}
                  repeatCount="indefinite"
                >
                  <mpath href={`#${pathId}`} />
                </animateMotion>
              </circle>
            )}
          </g>
        );
      })}
    </g>
  );
}
