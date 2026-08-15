export type ProjectTier = "side-quest" | "main-quest" | "boss-battle";
export type ProjectPhase = "diploma" | "growth" | "production";

export interface Project {
  slug: string;
  title: string;
  subtitle: string;
  tier: ProjectTier;
  phase: ProjectPhase;
  phaseOrder: number;
  accentColor: string;
  description: string;
  techStack: string[];
  learnings: string[];
  xpGained: number;
  githubUrl: string;
  liveUrl?: string;
  youtubeId?: string;
  linkedinPostUrl?: string;
  galleryImages?: string[];
  achievement?: string;
  thumbnail?: string;
}

export const PHASE_COLORS: Record<ProjectPhase, string> = {
  diploma: "var(--color-diploma)",
  growth: "var(--color-growth)",
  production: "var(--color-production)",
};

export const PHASE_LABELS: Record<ProjectPhase, string> = {
  diploma: "The Diploma Arc",
  growth: "Leveling Up",
  production: "Production Arc",
};

export const TIER_LABELS: Record<ProjectTier, string> = {
  "side-quest": "Side Quest",
  "main-quest": "Main Quest",
  "boss-battle": "Boss Battle",
};

export const TIER_ICONS: Record<ProjectTier, string> = {
  "side-quest": "🎯",
  "main-quest": "⚔️",
  "boss-battle": "👑",
};

export const projects: Project[] = [
  {
    slug: "tarang",
    title: "Tarang",
    subtitle: "AI Voice studio. Voice cloning at scale.",
    tier: "boss-battle",
    phase: "production",
    phaseOrder: 7,
    accentColor: "var(--color-boss)",
    description:
      "A production-grade AI studio with voice cloning, Celery async workers, Cloudflare R2 storage, and a FastAPI backend. Not a tutorial project, a real platform handling voice synthesis, job state machines, and distributed task queues. Shipping real products at 18.",
    techStack: [
      "Next.js",
      "FastAPI",
      "Celery",
      "PostgreSQL",
      "Cloudflare R2",
      "tRPC",
      "Voice Cloning",
      "Redis",
      "serverless GPU mgmt"
    ],
    learnings: [
      "Distributed system architecture",
      "Async task queues & state machines",
      "Voice cloning AI pipelines",
      "Production infrastructure at scale",
      "Webhooks, retry logic, CORS, auth flows",
    ],
    xpGained: 5000,
    githubUrl: "https://github.com/chhaya-jay-56",
    liveUrl: "https://trytarang.app",
    youtubeId: "pP76XZasvq8",
    achievement: "Shipping real products at 18",
    thumbnail: "/images/projects/Tarang/Screenshot 2026-08-15 151640.png",
  },
  {
    slug: "nodelay",
    title: "Nodelay",
    subtitle: "Next.js experiment. It is something.",
    tier: "main-quest",
    phase: "growth",
    phaseOrder: 5,
    accentColor: "var(--color-growth)",
    description:
      "A Next.js application exploring modern React patterns, TypeScript, and the App Router. Built with Bun for blazing-fast development. Sometimes you build to learn, not to ship.",
    techStack: ["Next.js", "TypeScript", "Bun", "React"],
    learnings: [
      "Next.js App Router patterns",
      "TypeScript in production",
      "Modern bundling with Bun",
    ],
    xpGained: 1000,
    githubUrl: "https://github.com/chhaya-jay-56/Nodelay",
    liveUrl: "https://nodelay.netlify.app/",
    thumbnail: "/images/projects/Nodelay/Screenshot 2026-08-15 151853.png",
  },
  {
    slug: "net-shade",
    title: "Net-Shade",
    subtitle: "Chrome extension to clean your LinkedIn. Shipped to real users.",
    tier: "main-quest",
    phase: "growth",
    phaseOrder: 4,
    accentColor: "var(--color-growth)",
    description:
      "A lightweight Chrome extension that removes 'Promoted' and 'Card Ads' from your LinkedIn feed. 19 commits of iteration, shipped with a YouTube installation tutorial. My first product that real people used.",
    techStack: ["JavaScript", "Chrome Extension API", "HTML", "CSS"],
    learnings: [
      "Browser extension architecture (manifest, background, content scripts)",
      "DOM manipulation at scale",
      "Shipping a product to real users",
      "Creating documentation & tutorials",
    ],
    xpGained: 1500,
    githubUrl: "https://github.com/chhaya-jay-56/Net-Shade",
    thumbnail: "/images/projects/Net-shade/Screenshot 2026-08-15 151513.png",
  },
  {
    slug: "screen-flow",
    title: "Screen-Flow",
    subtitle: "Spring Boot application. First taste of enterprise Java.",
    tier: "main-quest",
    phase: "diploma",
    phaseOrder: 3,
    accentColor: "var(--color-diploma)",
    description:
      "A full Spring Boot application. 16 commits of learning enterprise-grade Java, MVC patterns, and deployment pipelines. The leap from scripts to structured backend engineering.",
    techStack: ["Spring Boot", "Java", "CSS", "Maven"],
    learnings: [
      "Spring MVC architecture",
      "Enterprise Java patterns",
      "Build tools (Maven)",
    ],
    xpGained: 1200,
    githubUrl: "https://github.com/chhaya-jay-56/Screen-Flow",
    thumbnail: "/images/projects/ScreenFlow/Screenshot 2026-08-15 152109.png",
  },
  {
    slug: "gift-grab",
    title: "Gift-Grab",
    subtitle: "A Python game connected to a database. In 3rd semester.",
    tier: "main-quest",
    phase: "diploma",
    phaseOrder: 2,
    accentColor: "var(--color-diploma)",
    description:
      "A Pygame-based gift-Protecting game with sprite animations, scoring, and — the kicker — a database connection in 3rd semester of diploma. Most students were still writing hello world.",
    techStack: ["Python", "Pygame", "OracleDB"],
    learnings: [
      "Game loop architecture",
      "Sprite management & collision detection",
      "Database integration in unexpected places",
      "Asset management (sprites, backgrounds, UI)",
    ],
    xpGained: 800,
    githubUrl: "https://github.com/chhaya-jay-56/Gift-Grab",
    galleryImages: [
      "/images/projects/Gift-grab/Screenshot 2026-08-15 142916.png",
      "/images/projects/Gift-grab/Screenshot 2026-08-15 142936.png",
      "/images/projects/Gift-grab/Screenshot 2026-08-15 143006.png",
    ],
    achievement: "Connected a game to a database in 3rd sem",
  },
  {
    slug: "net-ip",
    title: "Net-IP",
    subtitle: "The first app. Where it all started.",
    tier: "side-quest",
    phase: "diploma",
    phaseOrder: 1,
    accentColor: "var(--color-diploma)",
    description:
      "My very first project — a simple networking utility that sparked the obsession with building things. The origin of everything that followed.",
    techStack: ["Java - Android Studio"],
    learnings: ["First real project", "Understanding networking basics", "Git fundamentals"],
    xpGained: 200,
    githubUrl: "https://github.com/chhaya-jay-56/Net-IP",
    galleryImages: [
      "/images/projects/Net-IP/Net_IP-images-0.jpg",
      "/images/projects/Net-IP/Net_IP-images-1.jpg",
      "/images/projects/Net-IP/Net_IP-images-2.jpg",
      "/images/projects/Net-IP/Net_IP-images-3.jpg",
      "/images/projects/Net-IP/Net_IP-images-4.jpg",
    ],
  },
];

export function getProjectsByPhase(phase: ProjectPhase): Project[] {
  return projects
    .filter((p) => p.phase === phase)
    .sort((a, b) => a.phaseOrder - b.phaseOrder);
}

export function getFeaturedProjects(): Project[] {
  return projects.filter(
    (p) => p.tier === "boss-battle" || p.tier === "main-quest"
  ).slice(-4);
}

export function getProjectBySlug(slug: string): Project | undefined {
  return projects.find((p) => p.slug === slug);
}
