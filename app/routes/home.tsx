import type { Route } from "./+types/home";
import { EditorialLedger } from "~/components/designs/EditorialLedger";
import { formatZoneClock, PORTFOLIO_DATA } from "~/data/portfolio";

export function meta({}: Route.MetaArgs) {
  const title = `${PORTFOLIO_DATA.name} | Full-Stack Developer — React, Expo, Tauri, Cloudflare`;
  const description =
    "Al Shahriah is a full-stack developer and Co-founder at Sky High Management (Delhi & Chennai), building scalable web, mobile, and desktop apps with React, Expo, Tauri, Hono, and Cloudflare.";
  const keywords =
    "Al Shahriah, Full-Stack Developer, React, Next.js, Expo, React Native, Tauri, Rust, Hono, Fastify, TypeScript, Bun, Cloudflare, Sky High Management, Delhi, Chennai";
  const ogImage = `${PORTFOLIO_DATA.siteUrl}/og-image.png`;

  return [
    { title },
    { name: "description", content: description },
    { name: "keywords", content: keywords },
    { name: "author", content: PORTFOLIO_DATA.name },
    {
      name: "robots",
      content:
        "index, follow, max-snippet:-1, max-image-preview:large, max-video-preview:-1",
    },
    { name: "googlebot", content: "index, follow" },
    { name: "theme-color", content: "#F4EFE6" },
    { tagName: "link", rel: "canonical", href: `${PORTFOLIO_DATA.siteUrl}/` },

    // Open Graph
    { property: "og:type", content: "profile" },
    { property: "og:url", content: `${PORTFOLIO_DATA.siteUrl}/` },
    { property: "og:title", content: title },
    { property: "og:description", content: description },
    { property: "og:image", content: ogImage },
    {
      property: "og:image:alt",
      content: `${PORTFOLIO_DATA.name} — Full-Stack Developer & Co-Founder`,
    },
    { property: "og:image:width", content: "1200" },
    { property: "og:image:height", content: "630" },
    { property: "og:site_name", content: `${PORTFOLIO_DATA.name} Portfolio` },
    { property: "og:locale", content: "en_US" },

    // Twitter / X
    { name: "twitter:card", content: "summary_large_image" },
    { name: "twitter:url", content: `${PORTFOLIO_DATA.siteUrl}/` },
    { name: "twitter:title", content: title },
    { name: "twitter:description", content: description },
    { name: "twitter:image", content: ogImage },
    { name: "twitter:creator", content: "@alshahriah" },

    // Structured Data (@graph)
    {
      "script:ld+json": {
        "@context": "https://schema.org",
        "@graph": [
          {
            "@type": "Person",
            "@id": `${PORTFOLIO_DATA.siteUrl}/#person`,
            name: PORTFOLIO_DATA.name,
            jobTitle: "Full-Stack Developer & Co-Founder",
            description,
            url: `${PORTFOLIO_DATA.siteUrl}/`,
            image: `${PORTFOLIO_DATA.siteUrl}${PORTFOLIO_DATA.photo}`,
            email: `mailto:${PORTFOLIO_DATA.email}`,
            address: {
              "@type": "PostalAddress",
              addressLocality: "Delhi | Chennai",
              addressCountry: "IN",
            },
            sameAs: PORTFOLIO_DATA.socials.map((s) => s.href),
            knowsAbout: [
              "React",
              "Next.js",
              "React Native",
              "Expo",
              "Tauri",
              "Rust",
              "Hono",
              "Fastify",
              "TypeScript",
              "Bun",
              "Cloudflare Workers",
            ],
            worksFor: {
              "@type": "Organization",
              name: PORTFOLIO_DATA.agency.name,
              url: PORTFOLIO_DATA.agency.href,
            },
          },
          {
            "@type": "WebSite",
            "@id": `${PORTFOLIO_DATA.siteUrl}/#website`,
            url: `${PORTFOLIO_DATA.siteUrl}/`,
            name: `${PORTFOLIO_DATA.name} — ${PORTFOLIO_DATA.domain}`,
            description,
            publisher: { "@id": `${PORTFOLIO_DATA.siteUrl}/#person` },
          },
          {
            "@type": "ProfilePage",
            "@id": `${PORTFOLIO_DATA.siteUrl}/#profile`,
            url: `${PORTFOLIO_DATA.siteUrl}/`,
            name: title,
            isPartOf: { "@id": `${PORTFOLIO_DATA.siteUrl}/#website` },
            mainEntity: { "@id": `${PORTFOLIO_DATA.siteUrl}/#person` },
          },
          {
            "@type": "ItemList",
            name: "Featured Projects",
            itemListElement: PORTFOLIO_DATA.projects.map((project, idx) => ({
              "@type": "ListItem",
              position: idx + 1,
              item: {
                "@type": "SoftwareSourceCode",
                name: project.title,
                description: project.summary,
                url: project.href,
                codeRepository: project.github ?? project.href,
                programmingLanguage: project.tags,
                author: { "@id": `${PORTFOLIO_DATA.siteUrl}/#person` },
              },
            })),
          },
          {
            "@type": "Blog",
            name: "Writing & Notes",
            author: { "@id": `${PORTFOLIO_DATA.siteUrl}/#person` },
            blogPost: PORTFOLIO_DATA.blogs.map((post) => ({
              "@type": "BlogPosting",
              headline: post.title,
              description: post.excerpt,
              articleSection: post.tag,
              author: { "@id": `${PORTFOLIO_DATA.siteUrl}/#person` },
            })),
          },
        ],
      },
    },
  ];
}

export function loader() {
  return {
    initialTime: formatZoneClock(new Date(), PORTFOLIO_DATA.timeZone),
  };
}

export default function Home({ loaderData }: Route.ComponentProps) {
  return <EditorialLedger initialTime={loaderData.initialTime} />;
}
