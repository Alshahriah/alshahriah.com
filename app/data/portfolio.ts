export interface ExperienceItem {
  period: string;
  shortYears: string;
  role: string;
  org: string;
  description: string;
  href?: string;
}

export interface ProjectItem {
  id: string;
  index: string;
  title: string;
  year: string;
  role: string;
  tags: string[];
  description: string;
  summary: string;
  art: "blazestack" | "ecomcave" | "immagic";
  href: string;
  ctaLabel: string;
  github?: string;
}

export interface BlogPost {
  id: string;
  index: string;
  title: string;
  date: string;
  readTime: string;
  tag: string;
  tagBg: string;
  tagFg: string;
  excerpt: string;
  body: string[];
}

export interface SkillIconItem {
  id:
    | "react"
    | "nextjs"
    | "expo"
    | "tauri"
    | "rust"
    | "hono"
    | "fastify"
    | "bun"
    | "typescript"
    | "cloudflare";
  label: string;
}

export interface SocialItem {
  id: "github" | "linkedin" | "instagram" | "twitter";
  label: string;
  handle: string;
  href: string;
}

export const PORTFOLIO_DATA = {
  name: "Al Shahriah",
  domain: "alshahriah.com",
  siteUrl: "https://alshahriah.com",
  email: "hello@alshahriah.com",
  photo: "/shahil.jpeg",
  location: "Delhi | Chennai",
  timeZone: "Asia/Kolkata",
  bookingLabel: "Available for projects",
  editorialLead: "Al Shahriah ships fast",
  editorialRest: "web, mobile & desktop systems.",
  bio: "Co-founder at Sky High Management. Building scalable products across React, Expo, Tauri, and Cloudflare.",
  stats: [
    { value: "3+", label: "Years Exp." },
    { value: "20+", label: "Projects" },
    { value: "15+", label: "Clients" },
  ],
  agency: {
    badge: "Co-founder @ Sky High",
    name: "Sky High Management",
    href: "https://skyhighmanagement.in/",
  },
  services: [
    { id: "react", label: "React" },
    { id: "nextjs", label: "Next.js" },
    { id: "expo", label: "Expo / React Native" },
    { id: "tauri", label: "Tauri" },
    { id: "rust", label: "Rust" },
    { id: "hono", label: "Hono" },
    { id: "typescript", label: "TypeScript" },
    { id: "cloudflare", label: "Cloudflare" },
  ] satisfies SkillIconItem[],
  experience: [
    {
      period: "Feb 2026 — Present",
      shortYears: "2026",
      role: "Co-Founder & Full-Stack Developer",
      org: "Sky High Management",
      description:
        "Leading full-stack product engineering across web, mobile, and desktop platforms for clients worldwide—shipping resilient architectures that scale.",
      href: "https://skyhighmanagement.in/",
    },
    {
      period: "Oct 2025 — Dec 2025",
      shortYears: "2025",
      role: "Full-Stack Engineer",
      org: "Triphlexa",
      description:
        "Built the complete e-commerce platform from scratch, designing UI/UX, payment processing, and a comprehensive inventory and order admin dashboard.",
    },
    {
      period: "Nov 2024 — Aug 2025",
      shortYears: "2024",
      role: "Back-End Developer",
      org: "ISM Corporations",
      description:
        "Developed ISM Sales—a private desktop sales management platform with real-time analytics, inventory tracking, and automated reporting built with Tauri.",
    },
  ] satisfies ExperienceItem[],
  marqueeItems: [
    { id: "react", label: "REACT" },
    { id: "expo", label: "EXPO" },
    { id: "tauri", label: "TAURI" },
    { id: "hono", label: "HONO" },
    { id: "fastify", label: "FASTIFY" },
    { id: "cloudflare", label: "CLOUDFLARE" },
    { id: "typescript", label: "TYPESCRIPT" },
    { id: "bun", label: "BUN" },
  ] satisfies SkillIconItem[],
  projects: [
    {
      id: "blazestack",
      index: "01",
      title: "Blazestack",
      year: "2026",
      role: "Full-Stack Template",
      tags: ["Bun", "Expo", "Hono", "Cloudflare"],
      description: "Bun monorepo for mobile, web & edge APIs.",
      summary:
        "Shared tRPC, Drizzle ORM, and Better Auth across Expo, React Router, and Hono on Cloudflare.",
      art: "blazestack",
      href: "https://blazestack.pages.dev",
      ctaLabel: "Visit live demo",
      github: "https://github.com/alshahriah/blazestack",
    },
    {
      id: "ecomcave",
      index: "02",
      title: "Ecomcave",
      year: "2025",
      role: "Marketplace System",
      tags: ["SvelteKit", "Fastify", "Prisma"],
      description: "Digital marketplace with real-time inventory.",
      summary:
        "Full-featured commerce platform with payment processing, order tracking, and admin console.",
      art: "ecomcave",
      href: "https://github.com/alshahriah/ecomcave",
      ctaLabel: "View on GitHub",
      github: "https://github.com/alshahriah/ecomcave",
    },
    {
      id: "immagic",
      index: "03",
      title: "Immagic",
      year: "2025",
      role: "AI OCR Web App",
      tags: ["React", "Fastify", "Tesseract"],
      description: "Multi-language image & PDF OCR extraction.",
      summary:
        "Intelligent document scanning app powered by Python Tesseract, React, Fastify, and PostgreSQL.",
      art: "immagic",
      href: "https://github.com/alshahriah/immagic",
      ctaLabel: "View on GitHub",
      github: "https://github.com/alshahriah/immagic",
    },
  ] satisfies ProjectItem[],
  blogs: [
    {
      id: "bun-edge-monorepos",
      index: "01",
      title: "One Monorepo for Web, Mobile & Edge APIs",
      date: "Nov 2026",
      readTime: "4 min read",
      tag: "Architecture",
      tagBg: "#E0E7FF",
      tagFg: "#1E40FF",
      excerpt:
        "How sharing tRPC contracts and Drizzle schemas in a Bun workspace cuts cross-platform shipping time in half.",
      body: [
        "When building across React Router on the web, Expo on mobile, and Hono on Cloudflare Workers, the biggest friction isn't UI—it's keeping API contracts, auth sessions, and database types aligned without slow codegen steps.",
        "With Blazestack, workspace packages expose end-to-end typed tRPC procedures and Drizzle schemas directly to every target. A schema change in PostgreSQL or D1 immediately surfaces in your mobile screen props before a single line hits staging.",
        "Pairing Bun's fast workspace resolution with Hono's zero-overhead edge router keeps cold starts invisible while giving small product teams the leverage of a much larger engineering org.",
      ],
    },
    {
      id: "tauri-in-enterprise",
      index: "02",
      title: "Why We Chose Tauri & Rust for Enterprise Desktop",
      date: "Oct 2026",
      readTime: "5 min read",
      tag: "Desktop",
      tagBg: "#FCE8E1",
      tagFg: "#C86446",
      excerpt:
        "Lessons from shipping offline-resilient internal tools like ISM Sales and AI Image Upscaler with lightweight installers.",
      body: [
        "Enterprise teams running inventory dashboards or local AI inference don't want 200 MB Electron bundles eating RAM on modest office laptops. Tauri lets us keep our React UI craft while delegating heavy file I/O, local caching, and compute bridges to Rust.",
        "For ISM Sales, predictable startup times and strict command boundaries between the WebView and Rust backend made automated reporting feel instant even on flaky warehouse connections.",
        "The result is a small binary footprint, native OS ergonomics, and one shared TypeScript design system across browser and desktop.",
      ],
    },
    {
      id: "shipping-fast-sky-high",
      index: "03",
      title: "Shipping Production Software Without Bloat",
      date: "Sep 2026",
      readTime: "3 min read",
      tag: "Craft",
      tagBg: "#D1FAE5",
      tagFg: "#059669",
      excerpt:
        "Notes from co-founding Sky High Management: choosing boring, reliable primitives so every sprint ships real value.",
      body: [
        "At Sky High Management, clients rarely need an over-engineered microservice mesh on day one—they need clean data models, crisp interfaces, and reliable deployments they can iterate on every week.",
        "Our rule of thumb is simple: pick composable primitives (TypeScript, Postgres, Cloudflare Workers, Tailwind), automate type safety across boundaries, and spend the saved complexity budget on speed and UI polish.",
        "Fast software isn't just latency numbers—it's how quickly a founder can turn an idea into something customers can actually use.",
      ],
    },
  ] satisfies BlogPost[],
  socials: [
    {
      id: "github",
      label: "GitHub",
      handle: "alshahriah",
      href: "https://github.com/alshahriah",
    },
    {
      id: "linkedin",
      label: "LinkedIn",
      handle: "in/alshahriah",
      href: "https://linkedin.com/in/alshahriah",
    },
    {
      id: "instagram",
      label: "Instagram",
      handle: "@alshahriah",
      href: "https://instagram.com/alshahriah",
    },
    {
      id: "twitter",
      label: "X / Twitter",
      handle: "@alshahriah",
      href: "https://twitter.com/alshahriah",
    },
  ] satisfies SocialItem[],
};

export function formatZoneClock(date: Date, timeZone: string): string {
  try {
    return new Intl.DateTimeFormat("en-GB", {
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
      hour12: false,
      timeZone,
    }).format(date);
  } catch {
    return new Intl.DateTimeFormat("en-GB", {
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
      hour12: false,
    }).format(date);
  }
}
