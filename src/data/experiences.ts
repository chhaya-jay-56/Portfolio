export interface ExperienceItem {
  company: string;
  role: string;
  period: string;
  location?: string;
  logoUrl?: string;
  isEmblem?: boolean;
  highlightTag?: string;
  description?: string;
  skills?: string[];
  companyUrl?: string;
  caseStudyUrl?: string;
  caseStudyLabel?: string;
}

export const EXPERIENCES: ExperienceItem[] = [
  {
    company: "Tarang",
    role: "Founder & Lead Architect",
    period: "2026 – Present",
    location: "Remote",
    logoUrl: "/images/tarang-emblem.png",
    isEmblem: true,
    highlightTag: "1,000+ registered users",
    caseStudyUrl: "/tarang",
    caseStudyLabel: "Explore Tarang Case Study",
    description:
      "Building Tarang, a production-grade AI studio for voice cloning at scale. Architected the system with distributed Celery workers, FastAPI backend, Redis, and Cloudflare R2 storage. Handles voice synthesis, complex job state machines, and distributed task queues.",
    skills: [
      "Next.js",
      "FastAPI",
      "Celery",
      "PostgreSQL",
      "Cloudflare R2",
      "Redis",
      "Serverless GPU Management",
    ],
  },
  {
    company: "Girganga Parivar Trust Official",
    role: "Societal Intern",
    period: "Jun 2026",
    location: "Rajkot, Gujarat · On-site",
    logoUrl: "/images/gir_ganga.jpg",
    description:
      "Collaborated with multiple teams during my societal internship at Gir Ganga Parivar Trust, sharpening team coordination. Approached strangers to raise donations, which pushed me to build quick trust and communicate persuasively. This strengthened both my communication and collaboration skills through hands-on social work.",
    skills: ["Team Leadership", "Team Coordination", "Communication"],
  },
  {
    company: "Just Web Digital",
    role: "Java Intern",
    period: "May 2024 – Jun 2024",
    location: "Jamnagar, Gujarat · On-site",
    logoUrl: "/images/Just_web_digital.png",
    description:
      "Developed and optimized backend server solutions using Java and Spring MVC patterns.",
    skills: ["Java", "Spring MVC"],
  },
  {
    company: "Miracle TechnoLabs",
    role: "Web Development & Digital Marketing Intern",
    period: "Aug 2023",
    location: "Jamnagar, Gujarat · On-site",
    logoUrl: "/images/miracle.jpg",
    description:
      "Focused on search engine optimization (SEO) techniques and custom web design architectures.",
    skills: ["SEO", "Web Design"],
  },
  {
    company: "YouTube Channel",
    role: "Creator (10,000+ Subscribers)",
    period: "2020 – 2022",
    location: "Jamnagar, Gujarat · Remote",
    logoUrl: "/images/Youtube.png",
    description:
      "Grew a YouTube channel from 0 to 10,000+ subscribers on my own at age 14, with no formal training. Channel is no longer active, but the skills carried forward into everything I build now. Learned SEO, video editing, and thumbnail/graphic design through hands-on experimentation. Studied the platform's recommendation algorithm to understand watch time, retention, and discoverability. Built early instincts for audience growth and content strategy.",
    skills: ["SEO", "Video Editing", "Graphic Design"],
    companyUrl: "https://www.youtube.com/@MrDarkYT56",
  },
];
