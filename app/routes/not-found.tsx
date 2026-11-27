import { data, Link } from "react-router";
import type { Route } from "./+types/not-found";
import { ArrowRightIcon } from "~/components/shared/PortfolioPrimitives";
import { PORTFOLIO_DATA } from "~/data/portfolio";

export function meta({}: Route.MetaArgs) {
  return [
    { title: `404 — Page Not Found | ${PORTFOLIO_DATA.name}` },
    { name: "robots", content: "noindex, follow" },
    {
      name: "description",
      content: `The requested page could not be found on ${PORTFOLIO_DATA.domain}.`,
    },
  ];
}

export function loader() {
  return data(null, { status: 404 });
}

export default function NotFound() {
  return (
    <main className="min-h-dvh bg-[#F4EFE6] text-[#181615] font-sans antialiased grid place-items-center p-4">
      <section
        aria-labelledby="not-found-heading"
        className="w-full max-w-[480px] bg-[#FFFDF9] border border-[#181615]/10 rounded-[24px] p-6 sm:p-8 flex flex-col gap-5 shadow-xs"
      >
        <div className="flex items-center justify-between gap-3">
          <Link
            to="/"
            aria-label="Back to home"
            className="size-9 rounded-[10px] overflow-clip grid place-items-center hover:rotate-6 transition-transform duration-300"
          >
            <svg viewBox="0 0 64 64" className="size-full" aria-hidden="true">
              <rect width="64" height="64" rx="16" fill="#181615" />
              <path d="M16 46V20c0-2.2 1.8-4 4-4h12L24 46h-8Z" fill="#1E40FF" />
              <path d="M24 46 34 16h10L34 46H24Z" fill="#FFFDF9" />
              <circle cx="45" cy="40" r="6.5" fill="#C86446" />
            </svg>
          </Link>

          <span className="text-[11px] font-mono font-medium px-2.5 py-1 rounded-full bg-[#FCE8E1] text-[#A84326]">
            ERROR 404
          </span>
        </div>

        <div>
          <h1
            id="not-found-heading"
            className="text-3xl leading-tight font-medium tracking-tight text-pretty"
          >
            <span className="font-serif italic font-normal text-4xl text-[#1E40FF] block">
              Off the ledger —
            </span>
            this page doesn&apos;t exist.
          </h1>
          <p className="text-xs leading-relaxed text-[#5C554E] mt-2.5 text-pretty">
            The route you requested isn&apos;t indexed on{" "}
            <span className="font-medium text-[#181615]">
              {PORTFOLIO_DATA.domain}
            </span>
            . Jump back to the main brief or explore a section directly.
          </p>
        </div>

        <div className="flex flex-wrap gap-1.5">
          {[
            { to: "/", label: "Full Brief" },
            { to: "/#experience", label: "Experience" },
            { to: "/#blogs", label: "Writing" },
            { to: "/#projects", label: "Builds Lab" },
          ].map((item, idx) => (
            <Link
              key={item.to}
              to={item.to}
              className={`inline-flex items-center gap-1.5 h-9 px-4 rounded-full text-xs font-medium transition-colors ${
                idx === 0
                  ? "bg-[#1E40FF] text-white hover:bg-[#1631CC]"
                  : "bg-[#ECE6DC] text-[#181615] hover:bg-[#181615] hover:text-white"
              }`}
            >
              <span>{item.label}</span>
              {idx === 0 && <ArrowRightIcon className="size-3.5" />}
            </Link>
          ))}
        </div>

        <div className="pt-3 border-t border-[#181615]/10 flex items-center justify-between text-[11px] text-[#6E6760]">
          <span>{PORTFOLIO_DATA.name}</span>
          <span>© 2026 {PORTFOLIO_DATA.domain}</span>
        </div>
      </section>
    </main>
  );
}
