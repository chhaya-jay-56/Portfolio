export type TarangLayerId = "all" | "client" | "orchestration" | "inference";

export interface TarangLayerMeta {
  id: TarangLayerId;
  label: string;
  color: string;
  description: string;
}

export interface TarangNode {
  id: string;
  label: string;
  shortLabel: string;
  layer: Exclude<TarangLayerId, "all">;
  role: string;
  x: number;
  y: number;
  icon: "layout" | "shield" | "server" | "git-branch" | "layers" | "cpu" | "zap" | "database" | "cloud";
  summary: string;
  responsibilities: string[];
  stack: string[];
  order: number;
}

export interface TarangPipelineStage {
  step: string;
  title: string;
  nodeId: string;
  detail: string;
}

export interface TarangCapability {
  title: string;
  tag?: string;
  description: string;
}

export interface TarangChapter {
  index: string;
  heading: string;
  body: string;
}

export const TARANG_LINKS = {
  site: "https://trytarang.app",
  studio: "https://studio.trytarang.app/voiceover-director",
  github: "https://github.com/chhaya-jay-56",
  youtubeId: "pP76XZasvq8",
  thumbnail: "/images/projects/Tarang/Screenshot 2026-08-15 151640.png",
  emblem: "/images/tarang-emblem.png",
};

export const TARANG_CENTER = { x: 500, y: 340 };

export const TARANG_SPECS = [
  { label: "Coverage", value: "100+ Languages" },
  { label: "Execution", value: "Async Queues" },
  { label: "Compute", value: "Serverless GPUs" },
  { label: "Role", value: "Founder & Architect" },
];

export const TARANG_LAYERS: TarangLayerMeta[] = [
  {
    id: "all",
    label: "All Nodes",
    color: "#ffffff",
    description: "Complete distributed topology connected to Tarang.",
  },
  {
    id: "client",
    label: "Client & Edge",
    color: "#a855f7",
    description: "Creator studio UI, voice direction, and type-safe auth boundaries.",
  },
  {
    id: "orchestration",
    label: "Orchestration",
    color: "#f59e0b",
    description: "API gateway, deterministic state machines, broker, and worker pools.",
  },
  {
    id: "inference",
    label: "Inference & Data",
    color: "#10b981",
    description: "Containerized GPU inference, relational metadata, and object storage.",
  },
];

export const TARANG_LAYER_COLORS: Record<Exclude<TarangLayerId, "all">, string> = {
  client: "#a855f7",
  orchestration: "#f59e0b",
  inference: "#10b981",
};

export const TARANG_NODES: TarangNode[] = [
  {
    id: "nextjs",
    label: "Next.js Studio",
    shortLabel: "Next.js",
    layer: "client",
    role: "Creator Workspace & Audio UI",
    x: 275,
    y: 160,
    icon: "layout",
    order: 1,
    summary:
      "The full-stack frontend studio where creators direct sentence-level emotions, preview cloned voices, browse the voice library, and inspect job progress in real time.",
    responsibilities: [
      "Voiceover Director, Instant Voice Clone, and Voice Design workflows",
      "Real-time job status polling & resilient upload UX for reference samples",
      "Broadcast-grade WAV / MP3 playback and waveform studio controls",
    ],
    stack: ["Next.js", "TypeScript", "React"],
  },
  {
    id: "trpc",
    label: "tRPC & Auth",
    shortLabel: "tRPC / Auth",
    layer: "client",
    role: "Type-Safe API & Access Layer",
    x: 155,
    y: 299,
    icon: "shield",
    order: 2,
    summary:
      "Enforces end-to-end typed contracts between the creator interface and backend services while guarding user sessions, CORS boundaries, and credit-based usage flows.",
    responsibilities: [
      "End-to-end type safety across studio mutations and voice metadata queries",
      "Auth flows, scoped resource ownership, and strict CORS handling",
      "Credit-aware request validation before dispatching heavy GPU jobs",
    ],
    stack: ["tRPC", "Auth Flows", "CORS"],
  },
  {
    id: "fastapi",
    label: "FastAPI Core",
    shortLabel: "FastAPI",
    layer: "orchestration",
    role: "Async Ingestion Gateway",
    x: 197,
    y: 458,
    icon: "server",
    order: 3,
    summary:
      "High-throughput Python API gateway that validates audio uploads, normalizes multilingual synthesis requests, signs storage access, and hands work off asynchronously.",
    responsibilities: [
      "Non-blocking request intake decoupled from slow ML inference latency",
      "Webhook ingestion, idempotent request checks, and structured error handling",
      "Signed URL orchestration for direct browser uploads and audio retrieval",
    ],
    stack: ["FastAPI", "Python", "Webhooks"],
  },
  {
    id: "state-machine",
    label: "State Machine",
    shortLabel: "State Machine",
    layer: "orchestration",
    role: "Job Lifecycle Orchestrator",
    x: 380,
    y: 561,
    icon: "git-branch",
    order: 4,
    summary:
      "Every cloning and synthesis job moves through explicit, validated states so retries, partial failures, and webhook callbacks never corrupt user-facing progress.",
    responsibilities: [
      "Deterministic transitions across queued, processing, retrying, completed, and failed",
      "Exponential backoff retry logic protecting against transient worker failures",
      "Audit-friendly job history for debugging distributed race conditions",
    ],
    stack: ["State Machines", "Retry Logic", "Idempotency"],
  },
  {
    id: "redis",
    label: "Redis Broker",
    shortLabel: "Redis",
    layer: "orchestration",
    role: "Queue Broker & Status Cache",
    x: 620,
    y: 561,
    icon: "zap",
    order: 5,
    summary:
      "In-memory backbone bridging FastAPI and distributed workers, buffering traffic bursts, storing ephemeral progress metadata, and powering low-latency state reads.",
    responsibilities: [
      "Task queue brokering between ingestion API and Celery worker pools",
      "Fast status caching to shield PostgreSQL from hot polling traffic",
      "Graceful burst absorption during concurrent voice synthesis jobs",
    ],
    stack: ["Redis", "Task Queues", "Caching"],
  },
  {
    id: "celery",
    label: "Celery Workers",
    shortLabel: "Celery",
    layer: "orchestration",
    role: "Distributed Async Worker Pools",
    x: 803,
    y: 458,
    icon: "layers",
    order: 6,
    summary:
      "Dedicated async worker pools execute multi-stage audio pipelines, from preprocessing reference clips and separating vocals to orchestrating long-form TTS batches.",
    responsibilities: [
      "Independent worker queues isolating fast API tasks from heavy audio jobs",
      "Coordinated preprocessing, inference dispatch, and post-render verification",
      "Failure isolation and safe task redelivery without blocking the studio UI",
    ],
    stack: ["Celery", "Python", "Distributed Queues"],
  },
  {
    id: "gpu",
    label: "Serverless GPUs",
    shortLabel: "Modal GPUs",
    layer: "inference",
    role: "Containerized Model Inference",
    x: 725,
    y: 160,
    icon: "cpu",
    order: 7,
    summary:
      "Custom containerized ML environments running voice cloning and emotion-steered TTS on demand, tuned for VRAM thresholds, cold-start caching, and regional phonetics.",
    responsibilities: [
      "Custom Docker / container images tailored for heavy voice AI weights",
      "VRAM threshold optimization and automated model caching strategies on Modal",
      "Cross-lingual synthesis preserving speaker timbre across 100+ languages",
    ],
    stack: ["Modal", "Docker", "VRAM Tuning"],
  },
  {
    id: "postgres",
    label: "PostgreSQL",
    shortLabel: "PostgreSQL",
    layer: "inference",
    role: "Relational Source of Truth",
    x: 845,
    y: 299,
    icon: "database",
    order: 8,
    summary:
      "Persists user workspaces, custom voice profiles, job audit trails, credit ledgers, and asset pointers with strict relational integrity.",
    responsibilities: [
      "Normalized schemas for voice profiles, multi-speaker projects, and job records",
      "Transactional consistency across job creation and state-machine updates",
      "Indexed lookup paths for studio libraries and generation histories",
    ],
    stack: ["PostgreSQL", "SQL", "Schema Design"],
  },
  {
    id: "r2",
    label: "Cloudflare R2",
    shortLabel: "Cloudflare R2",
    layer: "inference",
    role: "Zero-Egress Audio Object Storage",
    x: 500,
    y: 105,
    icon: "cloud",
    order: 9,
    summary:
      "Global object storage serving reference audio recordings, separated vocal stems, and uncompressed synthesized WAV/MP3 outputs without egress bottlenecks.",
    responsibilities: [
      "Direct storage of user-uploaded voice samples and generated audio artifacts",
      "Decoupled asset delivery keeping FastAPI and database servers lightweight",
      "Cost-efficient retention for broadcast-grade audio streams",
    ],
    stack: ["Cloudflare R2", "S3 API", "Object Storage"],
  },
];

export const TARANG_PIPELINE: TarangPipelineStage[] = [
  {
    step: "01",
    title: "Capture & Direction",
    nodeId: "nextjs",
    detail: "Creator uploads a reference clip or scripts multi-sentence emotion cues inside the studio.",
  },
  {
    step: "02",
    title: "Validate & Enqueue",
    nodeId: "fastapi",
    detail: "FastAPI checks auth boundaries, persists metadata, and registers a deterministic job state.",
  },
  {
    step: "03",
    title: "Async Dispatch",
    nodeId: "celery",
    detail: "Redis brokers the job to isolated Celery worker pools with retry policies and backoff.",
  },
  {
    step: "04",
    title: "GPU Synthesis",
    nodeId: "gpu",
    detail: "Cached Modal containers run voice cloning and context-aware TTS within tuned VRAM budgets.",
  },
  {
    step: "05",
    title: "Store & Stream",
    nodeId: "r2",
    detail: "Rendered WAV/MP3 artifacts land in Cloudflare R2 and stream straight back to the creator.",
  },
];

export const TARANG_CAPABILITIES: TarangCapability[] = [
  {
    title: "Expressive Voiceover Director",
    tag: "NEW",
    description:
      "Steer line-by-line delivery (whispers, laughter, pauses, and shifts in tone) without losing speaker identity.",
  },
  {
    title: "Instant Voice Cloning",
    description:
      "Clone a voice from a short clean recording you own and carry its timbre across scripts and languages.",
  },
  {
    title: "100+ Languages & Regional Depth",
    description:
      "Native-sounding synthesis spanning global languages plus Indian languages like Hindi, Gujarati, Tamil, Telugu, Marathi, Bengali, Kannada, and Malayalam.",
  },
  {
    title: "Voice Design",
    tag: "NEW",
    description:
      "Craft bespoke vocal profiles straight from natural-language prompts when no reference recording exists.",
  },
  {
    title: "Voice Separation",
    description:
      "Isolate clean vocals from background music and instrumentals as a built-in creator utility.",
  },
  {
    title: "Voice Library & Insight",
    description:
      "Curated preset voices alongside custom profiles, plus early voice analysis tooling for creators.",
  },
];

export const TARANG_EXPERIENCE_CHAPTERS: TarangChapter[] = [
  {
    index: "01",
    heading: "Why I built Tarang",
    body: "After years of shipping smaller utilities, from a networking app to a Chrome extension used by real people, I wanted a flagship system that forced me to solve real production constraints. Tarang began with a simple goal: build an AI voice studio that treats regional Indian languages and expressive human emotion as first-class engineering problems, not afterthoughts.",
  },
  {
    index: "02",
    heading: "Designing the architecture before code",
    body: "My rule on Tarang was strict: design the system first, write code second. Voice cloning cannot survive inside a synchronous request-response cycle. So I mapped explicit job state machines, webhook callbacks, retry policies, and queue boundaries before implementing endpoints, turning a fragile ML demo into a dependable multi-stage pipeline.",
  },
  {
    index: "03",
    heading: "Wrangling containers & serverless GPUs",
    body: "Heavy voice models punish careless infrastructure. A large part of my hands-on time went into building custom containerized environments, tuning VRAM thresholds, and configuring serverless GPU deployments with smart caching strategies on Modal so cold starts and idle GPU burn stay under control.",
  },
  {
    index: "04",
    heading: "What shipping Tarang taught me",
    body: "Building solo from 0→1 sharpened instincts no tutorial teaches: diagnosing distributed race conditions across Celery and Redis, handling auth and CORS cleanly across studio subdomains, storing broadcast-grade audio cleanly on Cloudflare R2, and keeping long-form emotional prosody coherent from the first word to the last.",
  },
];
