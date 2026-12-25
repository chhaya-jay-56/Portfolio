"use client";

import { useState, useCallback } from "react";
import { TarangHero } from "@/components/tarang/TarangHero/TarangHero";
import { TarangNodeGraph } from "@/components/tarang/TarangNodeGraph/TarangNodeGraph";
import { TarangPipeline } from "@/components/tarang/TarangPipeline/TarangPipeline";
import { TarangStory } from "@/components/tarang/TarangStory/TarangStory";
import { TarangDemo } from "@/components/tarang/TarangDemo/TarangDemo";
import styles from "./TarangCaseStudy.module.css";

export function TarangCaseStudy() {
  const [activeNodeId, setActiveNodeId] = useState<string>("celery");

  const handleSelectNode = useCallback((id: string) => {
    setActiveNodeId(id);
  }, []);

  const handleSelectStage = useCallback((nodeId: string) => {
    setActiveNodeId(nodeId);
    const el = document.getElementById("architecture");
    el?.scrollIntoView({ behavior: "smooth", block: "start" });
  }, []);

  const handleJumpToDemo = useCallback(() => {
    const el = document.getElementById("demo");
    el?.scrollIntoView({ behavior: "smooth", block: "start" });
  }, []);

  return (
    <div className={`container ${styles.wrapper}`}>
      <TarangHero onJumpToDemo={handleJumpToDemo} />
      <TarangNodeGraph activeNodeId={activeNodeId} onSelectNode={handleSelectNode} />
      <TarangPipeline activeNodeId={activeNodeId} onSelectStage={handleSelectStage} />
      <TarangStory />
      <TarangDemo />
    </div>
  );
}
