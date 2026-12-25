"use client";

import { useCallback, KeyboardEvent } from "react";
import {
  Layout,
  ShieldCheck,
  Server,
  GitBranch,
  Layers,
  Cpu,
  Zap,
  Database,
  Cloud,
} from "lucide-react";
import { TARANG_CENTER, TARANG_LAYER_COLORS, TarangNode } from "@/data/tarang";
import styles from "./TarangNodeGraph.module.css";

interface TarangGraphNodeProps {
  node: TarangNode;
  matchesLayer: boolean;
  isActive: boolean;
  onSelectNode: (id: string) => void;
  onHoverNode: (id: string | null) => void;
}

const ICON_MAP = {
  layout: Layout,
  shield: ShieldCheck,
  server: Server,
  "git-branch": GitBranch,
  layers: Layers,
  cpu: Cpu,
  zap: Zap,
  database: Database,
  cloud: Cloud,
} as const;

export function TarangGraphNode({
  node,
  matchesLayer,
  isActive,
  onSelectNode,
  onHoverNode,
}: TarangGraphNodeProps) {
  const IconComp = ICON_MAP[node.icon];
  const color = TARANG_LAYER_COLORS[node.layer];
  const labelY = node.y < TARANG_CENTER.y ? node.y - 42 : node.y + 49;

  const handleClick = useCallback(() => onSelectNode(node.id), [onSelectNode, node.id]);
  const handleEnter = useCallback(() => onHoverNode(node.id), [onHoverNode, node.id]);
  const handleLeave = useCallback(() => onHoverNode(null), [onHoverNode]);
  const handleKeyDown = useCallback(
    (e: KeyboardEvent<SVGGElement>) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        onSelectNode(node.id);
      }
    },
    [onSelectNode, node.id]
  );

  return (
    <g
      role="button"
      tabIndex={0}
      aria-label={`Inspect ${node.label}: ${node.role}`}
      aria-pressed={isActive}
      opacity={matchesLayer ? 1 : 0.28}
      className={styles.nodeGroup}
      onClick={handleClick}
      onMouseEnter={handleEnter}
      onMouseLeave={handleLeave}
      onKeyDown={handleKeyDown}
    >
      {isActive && (
        <circle
          cx={node.x}
          cy={node.y}
          r="35"
          fill="none"
          stroke={color}
          strokeWidth="1.2"
          strokeOpacity="0.55"
          className={styles.activeHalo}
        />
      )}
      <circle
        cx={node.x}
        cy={node.y}
        r="26"
        fill="var(--bg-secondary)"
        stroke={isActive ? color : "var(--border-hover)"}
        strokeWidth={isActive ? 2 : 1.25}
      />
      <IconComp
        x={node.x - 10}
        y={node.y - 10}
        width={20}
        height={20}
        color={isActive ? color : "var(--text-primary)"}
        strokeWidth={1.75}
      />
      <text
        x={node.x}
        y={labelY}
        textAnchor="middle"
        className={`${styles.nodeLabel} ${isActive ? styles.nodeLabelActive : ""}`}
      >
        {node.shortLabel}
      </text>
    </g>
  );
}
