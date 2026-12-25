"use client";

import {
  TARANG_CENTER,
  TARANG_LAYER_COLORS,
  TARANG_NODES,
  TarangLayerId,
} from "@/data/tarang";
import { TarangGraphEdges } from "./TarangGraphEdges";
import { TarangGraphHub } from "./TarangGraphHub";
import { TarangGraphNode } from "./TarangGraphNode";
import styles from "./TarangNodeGraph.module.css";

interface TarangGraphCanvasProps {
  activeLayer: TarangLayerId;
  effectiveNodeId: string;
  onSelectNode: (id: string) => void;
  onHoverNode: (id: string | null) => void;
}

export function TarangGraphCanvas({
  activeLayer,
  effectiveNodeId,
  onSelectNode,
  onHoverNode,
}: TarangGraphCanvasProps) {
  const activeNode =
    TARANG_NODES.find((n) => n.id === effectiveNodeId) ?? TARANG_NODES[0];
  const hubGlow = TARANG_LAYER_COLORS[activeNode.layer];

  return (
    <div className={styles.canvasWrap}>
      <svg
        viewBox="0 0 1000 680"
        className={styles.svg}
        role="img"
        aria-label="Interactive architecture diagram connecting Tarang system nodes to the central Tarang logo"
      >
        <defs>
          <radialGradient id="tarangHubGlow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor={hubGlow} stopOpacity="0.28" />
            <stop offset="55%" stopColor={hubGlow} stopOpacity="0.06" />
            <stop offset="100%" stopColor={hubGlow} stopOpacity="0" />
          </radialGradient>
          <filter id="nodeGlow" x="-60%" y="-60%" width="220%" height="220%">
            <feGaussianBlur stdDeviation="4" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        {/* Acoustic concentric wave ripples emanating from Tarang center */}
        <ellipse cx={TARANG_CENTER.x} cy={TARANG_CENTER.y} rx="145" ry="100" className={styles.orbitRing} />
        <ellipse cx={TARANG_CENTER.x} cy={TARANG_CENTER.y} rx="250" ry="170" className={styles.orbitRingDashed} />
        <ellipse cx={TARANG_CENTER.x} cy={TARANG_CENTER.y} rx="350" ry="235" className={styles.orbitRing} />

        {/* Ambient radial aura reacting to selected node layer */}
        <circle cx={TARANG_CENTER.x} cy={TARANG_CENTER.y} r="195" fill="url(#tarangHubGlow)" className={styles.hubAura} />

        <TarangGraphEdges activeLayer={activeLayer} effectiveNodeId={effectiveNodeId} />
        <TarangGraphHub hubGlow={hubGlow} />

        {TARANG_NODES.map((node) => (
          <TarangGraphNode
            key={node.id}
            node={node}
            matchesLayer={activeLayer === "all" || node.layer === activeLayer}
            isActive={node.id === effectiveNodeId}
            onSelectNode={onSelectNode}
            onHoverNode={onHoverNode}
          />
        ))}
      </svg>
    </div>
  );
}
