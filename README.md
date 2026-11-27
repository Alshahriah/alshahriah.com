# alshahriah.com

Personal portfolio and editorial brief for **Al Shahriah** — Full-Stack Developer & Co-founder at [Sky High Management](https://skyhighmanagement.in/).

Built with **React Router**, **React 19**, **Tailwind CSS v4**, **TypeScript**, and **Cloudflare Workers**.

## Scripts

```bash
# Install dependencies
bun install

# Start local dev server
bun run dev

# Generate types & typecheck
bun run typecheck

# Build client & SSR Worker bundles
bun run build

# Preview production build locally
bun run preview

# Deploy to Cloudflare Workers
bun run deploy
```

## Structure

- `app/routes/home.tsx` — Main editorial brief route with SSR clock initialization, Open Graph, and `@graph` JSON-LD metadata
- `app/routes/not-found.tsx` — Custom HTTP `404` catch-all route
- `app/components/designs/EditorialLedger.tsx` — Sticky profile rail, experience timeline, writing modal reader, builds lab, and contact cards
- `app/components/shared/PortfolioPrimitives.tsx` — Portrait, stack/social icons, and animated project stages
- `app/data/portfolio.ts` — Portfolio profile, experience, essays, projects, and social links
- `workers/app.ts` — Cloudflare Workers SSR fetch handler with security headers
- `public/` — Favicons (`favicon.svg`, `favicon.ico`, `apple-touch-icon.png`), `og-image.png`, `robots.txt`, `sitemap.xml`, and `site.webmanifest`
