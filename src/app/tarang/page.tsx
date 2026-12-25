import type { Metadata } from "next";
import { TarangCaseStudy } from "@/components/tarang/TarangCaseStudy/TarangCaseStudy";

export const metadata: Metadata = {
  title: "Tarang: Architecture & Case Study | Jay Chhaya",
  description:
    "Inside Tarang: an interactive architecture constellation and founder's log covering voice cloning pipelines, Celery workers, Redis queues, FastAPI, Cloudflare R2, and serverless GPUs.",
  openGraph: {
    title: "Tarang: Architecture & Case Study",
    description:
      "Interactive system topology and engineering story behind Tarang, a production AI voice studio.",
    type: "article",
  },
};

export default function TarangPage() {
  return <TarangCaseStudy />;
}
