export type Category = "Full-Stack" | "AI & Bots" | "Client Work";
export interface Project {
  id: string;
  domain: string;
  name: string;
  subtitle: string;
  categories: Category[];
  status: string;
  tagline: string;
  summary: string;
  callout: string;
  specs: [string, string][];
  tags: string[];
  live?: string;
  code?: string;
  architecture: string;
  challenges: string;
  privateRepo?: boolean;
}

// Add the missing Mesob live/source URLs and TurfPass source URL when available.
// Empty links are intentionally omitted from the interface.
export const projects: Project[] = [
  {
    id: "01",
    domain: "Booking & marketplace",
    name: "TurfPass Addis (Meda Pass)",
    subtitle: "Sports Venue Booking Platform",
    categories: ["Full-Stack"],
    status: "Live on Cloudflare",
    tagline: "Edge-rendered booking across all 11 Addis Ababa subcities.",
    summary:
      "Multi-role pitch booking marketplace with no-flash bilingual English/Amharic SSR, signed cookie sessions, Google OAuth, and automated cron maintenance.",
    callout: "Edge SSR on Workers + D1",
    specs: [
      ["Framework", "Next.js 16 (vinext)"],
      ["Runtime & DB", "Cloudflare Workers + D1"],
      ["Auth & Roles", "PBKDF2, Google OAuth, Player/Owner/Ops/Admin"],
      ["Automation", "5-min Cloudflare Cron + 12 seeded venues"],
    ],
    tags: [
      "Next.js",
      "Cloudflare Workers",
      "D1 SQLite",
      "Bilingual i18n",
      "OAuth",
    ],
    architecture:
      "Edge SSR via force-dynamic with mp_lang cookie + localStorage sync to prevent language flash; signed HTTP-only mp_session cookies; dedicated /owner, /ops, /admin, /bookings, and /saved role routes; D1 schema with owner pitch onboarding and admin approval queues.",
    challenges:
      "Built custom patch-wrangler build scripting for Cloudflare Workers compatibility, IP-based rate limiting on auth/password-reset endpoints, and admin-assisted reset links to handle email deliverability constraints during sandbox mode.",
    live: "https://turfpass-addis.turfpass.workers.dev",
  },
  {
    id: "02",
    domain: "School automation",
    name: "ClassLedger Parent Delivery",
    subtitle: "Automated School Report Card System",
    categories: ["AI & Bots", "Full-Stack"],
    status: "Production",
    tagline: "Bridging legacy school records with instant Telegram delivery.",
    summary:
      "Multi-service delivery pipeline that pairs a Next.js + grammY Telegram bot and /admin dashboard with a Dockerized PHP 8.4/SQLite backend to issue parent access codes and deliver student PDF report cards.",
    callout: "Telegram → school PDF bridge",
    specs: [
      ["Bot & Admin", "Next.js + grammY on Vercel"],
      ["Bot State DB", "Supabase PostgreSQL (parent_delivery schema)"],
      ["School Bridge", "PHP 8.4 + SQLite (parent-bridge.php)"],
      ["Container", "Docker on Railway w/ persistent volume"],
    ],
    tags: ["Next.js", "grammY", "Supabase", "PHP 8.4", "Docker", "Railway"],
    architecture:
      "Decoupled two-service architecture: Vercel hosts the webhook-driven Telegram bot and admin UI backed by Supabase PostgreSQL (links, attempts, updates tables with scoped delivery_app role), communicating with a containerized PHP 8.4 service on Railway mounted to a persistent /var/www/html/storage volume for SQLite reliability.",
    challenges:
      "Migrated the PHP backend to Railway with persistent disk storage after evaluating stateless free tiers that wiped SQLite state; resolved Apache MPM container startup conflicts (AH00534) in the Dockerfile to stabilize production deploys.",
    live: "https://bot-bice-phi.vercel.app",
    code: "https://github.com/Abirving/classledger-parent-delivery",
  },
  {
    id: "03",
    domain: "Campaign intelligence",
    name: "Mesob Studio Campaign Planner",
    subtitle: "Serverless Python AI Web App",
    categories: ["AI & Bots"],
    status: "Serverless ready",
    tagline: "Refactored from local SQLite prototype to cloud serverless.",
    summary:
      "AI-assisted campaign planning web application powered by the Gemini API, engineered for zero-server deployment on Vercel with pluggable PostgreSQL persistence and workspace passcode gating.",
    callout: "Stateless Python on Vercel",
    specs: [
      ["Backend", "Python Serverless APIs (Vercel)"],
      ["AI Engine", "Gemini API (GEMINI_API_KEY)"],
      ["Persistence", "Optional Cloud PostgreSQL (DATABASE_URL)"],
      ["Security", "Workspace Passcode (STUDIO_PASSCODE)"],
    ],
    tags: ["Python", "Vercel Serverless", "Gemini API", "PostgreSQL"],
    architecture:
      "Converted a local Python HTTP server + SQLite app (data/studio.db) into stateless Vercel serverless API routes with optional Neon/Supabase PostgreSQL backing and environment-driven passcode protection.",
    challenges:
      "Eliminated local filesystem write dependencies so the planner runs cleanly in ephemeral serverless containers while preserving a simple single-command deployment workflow.",
  },
  {
    id: "04",
    domain: "Education platform",
    name: "Emebet Academy",
    subtitle: "Online Course Platform & Paywall Security",
    categories: ["Client Work"],
    status: "Client system",
    tagline: "Hardening digital course access from client-side bypasses.",
    summary:
      "Client e-learning web application at academy.emebet.net with a focus on server-side enrollment verification, payment webhook validation, and protected media delivery.",
    callout: "Server-verified course access",
    specs: [
      ["Domain", "academy.emebet.net"],
      ["Focus", "Paywall & Enrollment Security"],
      ["Access Control", "Server-side authorization checks"],
      ["Media", "Private / signed content URLs"],
    ],
    tags: ["Web Security", "Auth", "Webhooks", "EdTech"],
    architecture:
      "Enforced server-side enrollment checks prior to serving course modules, paired with payment gateway webhook verification and signed/private media URLs to prevent direct link sharing.",
    challenges:
      "Audited and closed paywall bypass vectors where unauthenticated or unpaid requests could access gated course routes.",
    live: "https://academy.emebet.net",
    privateRepo: true,
  },
  {
    id: "05",
    domain: "Financial markets",
    name: "Ticker.et",
    subtitle: "Ethiopian Securities Exchange Market Platform",
    categories: ["Full-Stack"],
    status: "In development",
    tagline:
      "Market data, fundamentals, and analytics for the Ethiopian Securities Exchange.",
    summary:
      "Modular, data-driven market platform that ingests live Ethiopian Securities Exchange prices alongside company disclosures and financial statements, computes fundamental and performance analytics, and presents them through an AI-assisted multilingual Progressive Web App.",
    callout: "ESX market data + analytics PWA",
    specs: [
      ["Market data", "Ethiopian Securities Exchange prices"],
      ["Fundamentals", "Company disclosures & financial statements"],
      ["Analytics", "Market cap, P/E, dividend yield, trends"],
      ["Delivery", "Responsive multilingual Progressive Web App"],
    ],
    tags: [
      "PWA",
      "Financial Data",
      "Analytics",
      "Data Visualization",
      "AI Insights",
    ],
    architecture:
      "Layered, data-driven architecture: a market ingestion tier pulls live prices from the Ethiopian Securities Exchange while company disclosures and financial statements feed fundamental analysis; an analytics layer derives market capitalization, price-to-earnings ratios, dividend yields, historical trends, and other performance indicators; a responsive multilingual Progressive Web App presents interactive charts, company profiles, watchlists, browser-based price alerts, AI-assisted insights, and downloadable financial reports.",
    challenges:
      "Safeguarding data reliability around an external exchange feed by combining market status indicators, update timestamps, and historical fallback data whenever the live Ethiopian Securities Exchange source is unavailable.",
  },
];

export const identity = {
  name: "Hailegebriel Samuel",
  role: "Full-Stack Developer & AI Engineer",
  location: "Addis Ababa, Ethiopia",
  email: "hailegebrielsamuel@gmail.com",
  phone: "+251 945 239 422",
  tel: "tel:+251945239422",
  github: "https://github.com/Abirving",
  marketing: "https://hailegebrielsamuel.vercel.app/",
  // Optional personal profiles. Add real URLs to display these links.
  telegram: "https://t.me/ab_kyrie_irving11",
  telegramHandle: "@ab_kyrie_irving11",
  linkedin: "",
};
export const navigation = [
  ["Projects", "#projects"],
  ["About", "#about"],
  ["Stack", "#capabilities"],
  ["Principles", "#principles"],
  ["Featured tool", "#tool"],
] as const;
export const coreStack = [
  "Next.js",
  "TypeScript",
  "Cloudflare Workers",
  "Python",
  "Supabase",
  "PHP / Docker",
];
export const domains = [
  "Marketplaces & Booking",
  "EdTech",
  "AI & Bot Automation",
  "Creator & Agency Tools",
];
export const pipeline = [
  ["Next.js / vinext", "Workers + D1"],
  ["grammY Telegram bot", "Vercel + Supabase"],
  ["Python AI planner", "Serverless + Gemini"],
];
export const capabilities = [
  {
    name: "Full-Stack Web Apps",
    body: "Responsive TypeScript applications with clean state management and bilingual interfaces.",
    tags: ["Next.js", "React", "TypeScript", "Tailwind CSS"],
  },
  {
    name: "Edge, Backend & Databases",
    body: "APIs and cloud databases designed for low latency and predictable operating costs.",
    tags: [
      "Cloudflare Workers & D1",
      "Supabase / PostgreSQL",
      "PHP 8.4 / Docker",
      "Railway",
    ],
  },
  {
    name: "AI & Telegram Automations",
    body: "Production Telegram bots, language-model workflows, scrapers, and scheduled jobs.",
    tags: ["grammY", "Gemini API", "Apify", "Cron & Webhooks"],
  },
  {
    name: "Auth, Security & DevOps",
    body: "Signed sessions, OAuth flows, paywall authorization, and deployment automation.",
    tags: ["Google OAuth", "Signed Cookies", "Rate Limiting", "Vercel CI/CD"],
  },
];
export const principles = [
  [
    "Ship End-to-End",
    "Own the path from database schema and API routes to deployment and monitoring.",
  ],
  [
    "Pragmatic Architecture",
    "Use edge SQLite for fast, local reads. Choose PostgreSQL when relationships and queries grow.",
  ],
  [
    "Security by Default",
    "Check authorization on the server. Sign session cookies, deduplicate webhooks, and rate-limit sensitive actions.",
  ],
  [
    "Built for Real Users",
    "Design mobile-first flows and bilingual English and Amharic interfaces people can use on their first visit.",
  ],
];
export const featured = {
  title: "Addis Growth AI",
  handle: "@AddisSocialStrategistBot",
  dashboard: "https://social-pulse-telegram-bot.vercel.app/",
  source: "https://github.com/Abirving/social-pulse-telegram-bot",
  highlights: [
    [
      "Resilient webhooks",
      "Next.js after() and update_id deduplication handle Telegram retries.",
    ],
    [
      "Multi-model AI fallback",
      "Video hook reviews and bilingual scripts use a model fallback chain: gemini-3.5-flash-lite → 3.6-flash → 3.8-flash.",
    ],
    [
      "Multi-tenant data layer",
      "Supabase separates brand profiles, post audits, and video reviews. Apify supplies social data.",
    ],
    [
      "Automated weekly digests",
      "Vercel Cron runs /api/cron/weekly-digest on Mondays at 9:00 AM EAT.",
    ],
  ],
  audit: {
    command: "/audit @yourbrand",
    response: {
      task: "post_audit",
      workspace: "example_brand",
      review: ["opening hook", "audience fit", "next action"],
      language: "EN / AM",
    },
  },
  digest: {
    command: "/digest",
    response: {
      task: "weekly_digest",
      workspace: "example_brand",
      schedule: "Monday · 09:00 EAT",
      sections: ["post reviews", "next steps"],
    },
  },
};
export const inquiries = [
  "Let's explore a project",
  "Full-Stack Web Application",
  "Telegram Bot / Automation",
  "AI Workflow Integration",
  "Backend / API & Cloud Deployment",
  "Security Audit / Bug Fix",
  "Full-Time or Contract Role",
];
