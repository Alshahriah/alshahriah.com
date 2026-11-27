import { useEffect, useRef, useState } from "react";
import {
  formatZoneClock,
  PORTFOLIO_DATA,
  type ProjectItem,
  type SkillIconItem,
  type SocialItem,
} from "~/data/portfolio";

export function useLiveClock(initialTime: string, timeZone: string) {
  const [clock, setClock] = useState(initialTime);

  useEffect(() => {
    const update = () => setClock(formatZoneClock(new Date(), timeZone));
    update();
    const id = window.setInterval(update, 1000);
    return () => window.clearInterval(id);
  }, [timeZone]);

  return clock;
}

export function useCopyText(text: string) {
  const [copied, setCopied] = useState(false);
  const timerRef = useRef<number | null>(null);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      // Clipboard API may be restricted in non-HTTPS contexts; still show feedback
    }
    setCopied(true);
    if (timerRef.current) window.clearTimeout(timerRef.current);
    timerRef.current = window.setTimeout(() => setCopied(false), 1800);
  };

  useEffect(() => {
    return () => {
      if (timerRef.current) window.clearTimeout(timerRef.current);
    };
  }, []);

  return { copied, copy };
}

export function PortraitAvatar({ className = "" }: { className?: string }) {
  return (
    <div
      className={`ppf-portrait-box relative overflow-clip select-none bg-[#e7dfd1] group ${className}`}
    >
      <img
        src={PORTFOLIO_DATA.photo}
        alt={PORTFOLIO_DATA.name}
        width={108}
        height={108}
        className="block size-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
      />
      <div
        aria-hidden="true"
        className="ppf-glint pointer-events-none absolute inset-y-0 w-10 bg-gradient-to-r from-transparent via-white/25 to-transparent -skew-x-12"
      />
    </div>
  );
}

export function ArrowRightIcon({ className = "size-3.5" }: { className?: string }) {
  return (
    <svg viewBox="0 0 16 16" fill="none" className={className} aria-hidden="true">
      <path
        d="M3 8h9.5M8.5 4l4 4-4 4"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function ArrowUpRightIcon({ className = "size-3.5" }: { className?: string }) {
  return (
    <svg viewBox="0 0 16 16" fill="none" className={className} aria-hidden="true">
      <path
        d="M4.5 11.5L11.5 4.5M5.5 4.5h6v6"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export const SKILL_THEME: Record<
  SkillIconItem["id"],
  { fg: string; bg: string }
> = {
  react: { fg: "#0284C7", bg: "#E0F2FE" },
  nextjs: { fg: "#1E293B", bg: "#E2E8F0" },
  expo: { fg: "#4338CA", bg: "#E0E7FF" },
  tauri: { fg: "#D97706", bg: "#FEF3C7" },
  rust: { fg: "#C86446", bg: "#FCE8E1" },
  hono: { fg: "#EA580C", bg: "#FFEDD5" },
  fastify: { fg: "#059669", bg: "#D1FAE5" },
  bun: { fg: "#DB2777", bg: "#FCE7F3" },
  typescript: { fg: "#1E40FF", bg: "#E0E7FF" },
  cloudflare: { fg: "#EA580C", bg: "#FFEDD5" },
};

export const SOCIAL_THEME: Record<
  SocialItem["id"],
  { fg: string; bg: string }
> = {
  github: { fg: "#181615", bg: "#ECE6DC" },
  linkedin: { fg: "#0A66C2", bg: "#E1EFFC" },
  instagram: { fg: "#DB2777", bg: "#FCE7F3" },
  twitter: { fg: "#181615", bg: "#ECE6DC" },
};

export function SocialIcon({
  id,
  className = "size-3.5",
}: {
  id: SocialItem["id"];
  className?: string;
}) {
  switch (id) {
    case "github":
      return (
        <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
          <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0 1 12 6.844a9.59 9.59 0 0 1 2.504.337c1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.02 10.02 0 0 0 22 12.017C22 6.484 17.522 2 12 2Z" />
        </svg>
      );
    case "linkedin":
      return (
        <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
          <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77Z" />
        </svg>
      );
    case "instagram":
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
          <rect x="3" y="3" width="18" height="18" rx="5" />
          <circle cx="12" cy="12" r="4" />
          <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
        </svg>
      );
    case "twitter":
      return (
        <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
          <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231 5.45-6.231Zm-1.161 17.52h1.833L7.084 4.126H5.117L17.083 19.77Z" />
        </svg>
      );
  }
}

export function SkillIcon({
  id,
  className = "size-4",
}: {
  id: SkillIconItem["id"];
  className?: string;
}) {
  switch (id) {
    case "react":
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" className={className} aria-hidden="true">
          <circle cx="12" cy="12" r="2" fill="currentColor" stroke="none" />
          <ellipse cx="12" cy="12" rx="9" ry="3.8" />
          <ellipse cx="12" cy="12" rx="9" ry="3.8" transform="rotate(60 12 12)" />
          <ellipse cx="12" cy="12" rx="9" ry="3.8" transform="rotate(120 12 12)" />
        </svg>
      );
    case "nextjs":
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" className={className} aria-hidden="true">
          <circle cx="12" cy="12" r="9" />
          <path d="M9 15.5V8.5l7.5 9.5M15 8.5v4.2" />
        </svg>
      );
    case "expo":
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
          <path d="M4.5 18.5 11 5.8a1.1 1.1 0 0 1 2 0l6.5 12.7c.4.8-.4 1.6-1.2 1.2L12 15.2l-6.3 4.5c-.8.4-1.6-.4-1.2-1.2Z" />
        </svg>
      );
    case "tauri":
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" className={className} aria-hidden="true">
          <circle cx="8.5" cy="8.5" r="2.5" />
          <circle cx="15.5" cy="15.5" r="2.5" />
          <path d="M13 6.5a6.5 6.5 0 0 1 4.5 4.5M11 17.5a6.5 6.5 0 0 1-4.5-4.5" />
        </svg>
      );
    case "rust":
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
          <circle cx="12" cy="12" r="7.5" />
          <path d="M9.5 15.5v-7h3.2a2 2 0 0 1 0 4H9.5m3 0 2.5 3" />
        </svg>
      );
    case "hono":
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
          <path d="M12.5 3.5c1.5 3-1 5 1.5 7.5 1.2-1 2-2.4 2-4 2.2 2 3.5 4.6 3.5 7.2a7.5 7.5 0 1 1-15 0c0-3.7 2.5-6.9 5.5-8.7.5 2 1.5 3.2 2.5 4" />
        </svg>
      );
    case "fastify":
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
          <path d="M13.5 3 5.5 13h6l-1 8 8-10h-6l1-8Z" />
        </svg>
      );
    case "bun":
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
          <path d="M4.5 13.5c0-4.2 3.4-7.5 7.5-7.5s7.5 3.3 7.5 7.5c0 3.1-3.1 5-7.5 5s-7.5-1.9-7.5-5Z" />
          <circle cx="9.5" cy="12.5" r="1" fill="currentColor" stroke="none" />
          <circle cx="14.5" cy="12.5" r="1" fill="currentColor" stroke="none" />
          <path d="M10.5 15c.9.7 2.1.7 3 0" />
        </svg>
      );
    case "typescript":
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
          <rect x="3.5" y="3.5" width="17" height="17" rx="3" />
          <path d="M7.5 11h4M9.5 11v5.5M16.5 11.7c-.4-.5-1-.7-1.6-.7-.9 0-1.5.5-1.5 1.2 0 .8.6 1.1 1.6 1.4 1.1.3 1.7.7 1.7 1.6 0 1-.8 1.6-2 1.6-.9 0-1.6-.3-2-.9" />
        </svg>
      );
    case "cloudflare":
      return (
        <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
          <path d="M18.6 16.5H5.2a3.7 3.7 0 0 1-.4-7.4A5 5 0 0 1 14.3 7.5a4 4 0 0 1 4.9 3.6 2.8 2.8 0 0 1-.6 5.4Z" />
        </svg>
      );
  }
}

export function CrazyProjectStage({ art }: { art: ProjectItem["art"] }) {
  if (art === "blazestack") {
    return (
      <div className="relative size-full overflow-clip rounded-[14px] bg-[#1429B8] text-[#FFFDF9] p-3.5 flex flex-col justify-between select-none">
        <div className="flex items-center justify-between text-[10px] font-medium tracking-wider uppercase opacity-90">
          <span className="inline-flex items-center gap-1.5">
            <span className="size-1.5 rounded-full bg-[#C8FF29] animate-pulse" />
            <span>Edge Monorepo Mesh</span>
          </span>
          <span className="px-2 py-0.5 rounded-full bg-white/15 tabular-nums">
            9.4ms PoP
          </span>
        </div>

        <svg
          viewBox="0 0 320 130"
          className="w-full h-[116px] my-1"
          aria-hidden="true"
        >
          <defs>
            <pattern id="blaze-grid" width="16" height="16" patternUnits="userSpaceOnUse">
              <circle cx="2" cy="2" r="0.8" fill="rgba(255,253,249,0.2)" />
            </pattern>
          </defs>
          <rect width="320" height="130" fill="url(#blaze-grid)" rx="8" />

          {/* Animated packet paths */}
          <path
            d="M52 36 C105 36, 110 65, 160 65"
            fill="none"
            stroke="#93C5FD"
            strokeWidth="2"
            className="ppf-dash-flow"
          />
          <path
            d="M52 94 C105 94, 110 65, 160 65"
            fill="none"
            stroke="#C8FF29"
            strokeWidth="2"
            className="ppf-dash-flow"
          />
          <path
            d="M160 65 C210 65, 215 44, 268 44"
            fill="none"
            stroke="#FFFDF9"
            strokeWidth="2"
            className="ppf-dash-flow"
          />
          <path
            d="M160 65 C210 65, 215 88, 268 88"
            fill="none"
            stroke="#FCA5A5"
            strokeWidth="2"
            className="ppf-dash-flow"
          />

          {/* Nodes */}
          <rect x="14" y="22" width="66" height="28" rx="8" fill="#FFFDF9" />
          <text x="47" y="40" textAnchor="middle" fontSize="10" fontWeight="700" fill="#1429B8">
            EXPO
          </text>

          <rect x="14" y="80" width="66" height="28" rx="8" fill="#FFFDF9" />
          <text x="47" y="98" textAnchor="middle" fontSize="10" fontWeight="700" fill="#1429B8">
            ROUTER
          </text>

          <rect x="122" y="46" width="76" height="38" rx="11" fill="#C86446" className="ppf-float-slow" />
          <text x="160" y="69" textAnchor="middle" fontSize="11" fontWeight="700" fill="#FFFDF9">
            HONO tRPC
          </text>

          <rect x="242" y="30" width="64" height="26" rx="8" fill="#C8FF29" />
          <text x="274" y="47" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#181615">
            DRIZZLE
          </text>

          <rect x="242" y="74" width="64" height="26" rx="8" fill="rgba(255,253,249,0.18)" stroke="rgba(255,253,249,0.45)" />
          <text x="274" y="91" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#FFFDF9">
            AUTH
          </text>
        </svg>

        <div className="flex items-center justify-between text-[10px] text-white/80">
          <span>Shared types across client & worker</span>
          <span className="font-mono">bun workspaces</span>
        </div>
      </div>
    );
  }

  if (art === "ecomcave") {
    return (
      <div className="relative size-full overflow-clip rounded-[14px] bg-[#C86446] text-[#FFFDF9] p-3.5 flex flex-col justify-between select-none">
        <div className="flex items-center justify-between text-[10px] font-medium tracking-wider uppercase">
          <span className="inline-flex items-center gap-1.5">
            <span className="size-1.5 rounded-full bg-[#FFFDF9] animate-pulse" />
            <span>Live Inventory Pulse</span>
          </span>
          <span className="px-2 py-0.5 rounded-full bg-[#181615] text-[#FFFDF9] tabular-nums">
            +142 Orders/hr
          </span>
        </div>

        <svg
          viewBox="0 0 320 130"
          className="w-full h-[116px] my-1"
          aria-hidden="true"
        >
          {/* Equalizer / revenue bars */}
          {[
            { x: 20, h: 42 },
            { x: 48, h: 66 },
            { x: 76, h: 52 },
            { x: 104, h: 84 },
            { x: 132, h: 60 },
            { x: 160, h: 92 },
            { x: 188, h: 74 },
            { x: 216, h: 98 },
          ].map((bar, i) => (
            <rect
              key={bar.x}
              x={bar.x}
              y={114 - bar.h}
              width="18"
              height={bar.h}
              rx="5"
              fill={i % 2 === 0 ? "rgba(255,253,249,0.28)" : "#FFFDF9"}
            />
          ))}

          {/* Animated flow curve */}
          <path
            d="M24 88 C68 50, 108 92, 148 48 C184 12, 224 66, 296 24"
            fill="none"
            stroke="#181615"
            strokeWidth="3.5"
            strokeLinecap="round"
            className="ppf-dash-flow"
          />

          {/* Floating order chip */}
          <g className="ppf-float-slow">
            <rect x="218" y="12" width="88" height="30" rx="9" fill="#181615" />
            <text x="262" y="31" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="#FFFDF9">
              PAID · $240
            </text>
          </g>
        </svg>

        <div className="flex items-center justify-between text-[10px] text-white/90">
          <span>SvelteKit storefront + Fastify engine</span>
          <span className="font-mono">prisma + pg</span>
        </div>
      </div>
    );
  }

  // Immagic OCR Scanner
  return (
    <div className="relative size-full overflow-clip rounded-[14px] bg-[#1D242B] text-[#FFFDF9] p-3.5 flex flex-col justify-between select-none">
      <div className="flex items-center justify-between text-[10px] font-medium tracking-wider uppercase">
        <span className="inline-flex items-center gap-1.5">
          <span className="size-1.5 rounded-full bg-[#10B981] animate-pulse" />
          <span>Multi-Lang OCR Pass</span>
        </span>
        <span className="px-2 py-0.5 rounded-full bg-[#10B981]/20 text-[#6EE7B7] font-mono">
          EN · BN · PDF
        </span>
      </div>

      <div className="relative my-1 h-[116px] rounded-[10px] bg-[#13181D] border border-white/10 p-3 overflow-clip">
        {/* Sweeping laser scan beam */}
        <div
          aria-hidden="true"
          className="ppf-scan-beam pointer-events-none absolute inset-x-2 h-0.5 bg-gradient-to-r from-transparent via-[#34D399] to-transparent shadow-[0_0_12px_2px_rgba(52,211,153,0.75)]"
        />

        {/* Detected text bounding boxes */}
        <div className="space-y-2.5">
          <div className="flex items-center gap-2">
            <span className="h-3 w-20 rounded bg-[#1E40FF]/50 border border-[#60A5FA]/60" />
            <span className="h-3 w-28 rounded bg-white/10" />
            <span className="ml-auto text-[9px] font-mono text-[#6EE7B7]">99.2%</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="h-3 w-32 rounded bg-[#10B981]/25 border border-[#34D399]/60" />
            <span className="h-3 w-16 rounded bg-white/10" />
          </div>
          <div className="flex items-center gap-2">
            <span className="h-3 w-14 rounded bg-white/10" />
            <span className="h-3 w-36 rounded bg-[#C86446]/35 border border-[#FCA5A5]/60" />
          </div>
          <div className="pt-1 flex items-center justify-between text-[10px] font-mono text-white/60">
            <span>tesseract_extract(&quot;invoice_03.pdf&quot;)</span>
            <span className="text-[#6EE7B7]">READY</span>
          </div>
        </div>
      </div>

      <div className="flex items-center justify-between text-[10px] text-white/75">
        <span>React scanner + Fastify worker</span>
        <span className="font-mono">python ocr</span>
      </div>
    </div>
  );
}
