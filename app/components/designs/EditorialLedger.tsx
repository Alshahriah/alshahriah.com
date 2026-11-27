import { useEffect, useRef, useState } from "react";
import { flushSync } from "react-dom";
import { PORTFOLIO_DATA, type BlogPost } from "~/data/portfolio";
import {
  ArrowRightIcon,
  ArrowUpRightIcon,
  CrazyProjectStage,
  PortraitAvatar,
  SKILL_THEME,
  SkillIcon,
  SOCIAL_THEME,
  SocialIcon,
  useCopyText,
  useLiveClock,
} from "~/components/shared/PortfolioPrimitives";

export function EditorialLedger({ initialTime }: { initialTime: string }) {
  const [selectedProjectId, setSelectedProjectId] = useState<string>(
    PORTFOLIO_DATA.projects[0].id,
  );
  const [activePost, setActivePost] = useState<BlogPost | null>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);

  const clock = useLiveClock(initialTime, PORTFOLIO_DATA.timeZone);
  const { copied, copy } = useCopyText(PORTFOLIO_DATA.email);

  const selectedIndex = PORTFOLIO_DATA.projects.findIndex(
    (p) => p.id === selectedProjectId,
  );
  const selectedProject =
    PORTFOLIO_DATA.projects[selectedIndex] ?? PORTFOLIO_DATA.projects[0];

  const stepProject = (delta: -1 | 1) => {
    const len = PORTFOLIO_DATA.projects.length;
    const nextIdx = ((selectedIndex === -1 ? 0 : selectedIndex) + delta + len) % len;
    setSelectedProjectId(PORTFOLIO_DATA.projects[nextIdx].id);
  };

  const openPost = (post: BlogPost) => {
    flushSync(() => setActivePost(post));
    dialogRef.current?.showModal();
  };

  const closePost = () => {
    dialogRef.current?.close();
  };

  // Fallback for browsers without native <dialog closedby="any"> support (e.g. Safari)
  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    const handleNativeClose = () => {
      dialog.returnValue = "";
      setActivePost(null);
    };
    dialog.addEventListener("close", handleNativeClose);

    if ("closedBy" in HTMLDialogElement.prototype) {
      return () => dialog.removeEventListener("close", handleNativeClose);
    }

    const isOutside = (e: PointerEvent) => {
      const r = dialog.getBoundingClientRect();
      return (
        e.clientX < r.left ||
        e.clientX > r.right ||
        e.clientY < r.top ||
        e.clientY > r.bottom
      );
    };

    let pressedOutside = false;
    const onPointerDown = (e: PointerEvent) => {
      pressedOutside = isOutside(e);
    };
    const onPointerUp = (e: PointerEvent) => {
      if (pressedOutside && isOutside(e)) dialog.close();
      pressedOutside = false;
    };

    dialog.addEventListener("pointerdown", onPointerDown);
    dialog.addEventListener("pointerup", onPointerUp);

    return () => {
      dialog.removeEventListener("close", handleNativeClose);
      dialog.removeEventListener("pointerdown", onPointerDown);
      dialog.removeEventListener("pointerup", onPointerUp);
    };
  }, []);

  return (
    <div className="ppf-container bg-[#F4EFE6] text-[#181615] font-sans antialiased min-h-dvh">
      <div className="ppf-shell">
        {/* Left Sticky Rail: Nav + Complete Profile Brief */}
        <aside className="ppf-col-left" aria-label="Profile overview">
          <nav
            aria-label="Brief sections"
            className="bg-[#FFFDF9] border border-[#181615]/10 rounded-full px-2.5 py-2 flex items-center justify-between gap-1.5 sticky top-3 z-10"
          >
            <a
              href="#top"
              title="Back to top"
              aria-label="Al Shahriah home"
              className="size-8 rounded-[10px] overflow-clip grid place-items-center hover:rotate-6 transition-transform duration-300 shrink-0"
            >
              <svg
                viewBox="0 0 64 64"
                className="size-full"
                aria-hidden="true"
              >
                <rect width="64" height="64" rx="16" fill="#181615" />
                <path d="M16 46V20c0-2.2 1.8-4 4-4h12L24 46h-8Z" fill="#1E40FF" />
                <path d="M24 46 34 16h10L34 46H24Z" fill="#FFFDF9" />
                <circle cx="45" cy="40" r="6.5" fill="#C86446" />
              </svg>
            </a>

            <div className="flex items-center gap-1 flex-wrap justify-end">
              {[
                { href: "#experience", label: "Exp" },
                { href: "#blogs", label: "Blogs" },
                { href: "#projects", label: "Lab" },
                { href: "#contact", label: "Contact" },
              ].map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  className="inline-flex items-center h-8 px-2.5 rounded-full text-xs font-medium bg-[#ECE6DC] text-[#181615] hover:bg-[#1E40FF] hover:text-white transition-colors"
                >
                  {item.label}
                </a>
              ))}
            </div>
          </nav>

          {/* Profile Brief Card */}
          <section
            id="top"
            aria-label="Profile brief"
            className="bg-[#FFFDF9] border border-[#181615]/10 rounded-[20px] p-4 flex flex-col gap-4"
          >
            <div className="flex items-start justify-between gap-3">
              <PortraitAvatar className="size-[104px] rounded-[14px] border border-[#181615]/10 shrink-0" />

              <div className="text-right min-w-0 flex flex-col items-end justify-between gap-2 self-stretch">
                <span className="font-serif italic text-xs text-[#4A4540]">
                  {PORTFOLIO_DATA.location} ·{" "}
                  <time suppressHydrationWarning className="tabular-nums">
                    {clock.slice(0, 5)}
                  </time>
                </span>

                <div className="flex items-center gap-1.5">
                  {PORTFOLIO_DATA.socials
                    .filter((s) => s.id !== "twitter")
                    .map((s) => {
                      const theme = SOCIAL_THEME[s.id];
                      return (
                        <a
                          key={s.id}
                          href={s.href}
                          target="_blank"
                          rel="noreferrer"
                          aria-label={s.label}
                          title={s.label}
                          style={{
                            backgroundColor: theme.bg,
                            color: theme.fg,
                          }}
                          className="size-8 rounded-full grid place-items-center transition-transform duration-200 hover:scale-105"
                        >
                          <SocialIcon id={s.id} className="size-3.5" />
                        </a>
                      );
                    })}
                </div>

                <a
                  href={PORTFOLIO_DATA.agency.href}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 text-[11px] font-medium px-2.5 py-1 rounded-full bg-[#FCE8E1] text-[#A84326] hover:bg-[#C86446] hover:text-white transition-colors"
                >
                  <span>{PORTFOLIO_DATA.agency.badge}</span>
                  <ArrowUpRightIcon className="size-3" />
                </a>
              </div>
            </div>

            <div>
              <h1 className="text-[22px] leading-[1.15] tracking-[-0.02em] font-medium text-pretty">
                <span className="font-serif italic font-normal text-[27px] tracking-normal text-[#1E40FF] block">
                  {PORTFOLIO_DATA.editorialLead}
                </span>
                {PORTFOLIO_DATA.editorialRest}
              </h1>
              <p className="text-xs leading-relaxed text-[#5C554E] mt-2 text-pretty">
                {PORTFOLIO_DATA.bio}
              </p>
            </div>

            {/* Key Metrics Strip */}
            <div className="grid grid-cols-3 gap-1.5">
              {PORTFOLIO_DATA.stats.map((stat, idx) => (
                <div
                  key={stat.label}
                  className={`rounded-[12px] px-2.5 py-2 text-center border border-[#181615]/8 ${
                    idx === 0
                      ? "bg-[#F4EFE6]"
                      : idx === 1
                        ? "bg-[#E0E7FF]/55"
                        : "bg-[#FCE8E1]/70"
                  }`}
                >
                  <span className="block text-base font-semibold tracking-tight tabular-nums text-[#181615]">
                    {stat.value}
                  </span>
                  <span className="block text-[10px] text-[#5C554E] font-medium">
                    {stat.label}
                  </span>
                </div>
              ))}
            </div>

            {/* Skill Icons */}
            <div>
              <span className="block text-[10.5px] font-medium uppercase tracking-wider text-[#6E6760] mb-2">
                Core Stack
              </span>
              <div
                role="list"
                aria-label="Technical stack"
                className="flex flex-wrap gap-1.5"
              >
                {PORTFOLIO_DATA.services.map((skill) => {
                  const theme = SKILL_THEME[skill.id];
                  return (
                    <span
                      key={skill.id}
                      role="listitem"
                      title={skill.label}
                      aria-label={skill.label}
                      style={{
                        backgroundColor: theme.bg,
                        color: theme.fg,
                      }}
                      className="size-8 rounded-full grid place-items-center transition-transform duration-200 hover:scale-105"
                    >
                      <SkillIcon id={skill.id} className="size-4" />
                    </span>
                  );
                })}
              </div>
            </div>

            {/* Quick Availability + Copy Email */}
            <div className="pt-3 border-t border-[#181615]/10 flex items-center justify-between gap-2">
              <span className="inline-flex items-center gap-1.5 text-[11px] font-medium text-[#3F3A35]">
                <span className="size-2 rounded-full bg-[#16A34A]" />
                <span>{PORTFOLIO_DATA.bookingLabel}</span>
              </span>

              <button
                type="button"
                onClick={copy}
                className="text-[11px] font-medium px-2.5 py-1 rounded-full bg-[#ECE6DC] text-[#181615] hover:bg-[#1E40FF] hover:text-white transition-colors cursor-pointer"
              >
                {copied ? "Copied email ✓" : "Copy email"}
              </button>
            </div>
          </section>
        </aside>

        {/* Right Editorial Feed: Marquee + Projects + Blogs + Experience + Contact */}
        <main className="ppf-col-right">
          {/* Moving Skills Bar */}
          <div
            aria-label="Technical stack marquee"
            className="bg-[#FFFDF9] border border-[#181615]/10 rounded-[20px] h-[52px] flex items-center overflow-clip ppf-mask-x"
          >
            <div className="ppf-marquee-track flex items-center w-max">
              {[...PORTFOLIO_DATA.marqueeItems, ...PORTFOLIO_DATA.marqueeItems].map(
                (item, idx) => {
                  const theme = SKILL_THEME[item.id];
                  return (
                    <span
                      key={`${item.id}-${idx}`}
                      className="inline-flex items-center gap-2 px-5 text-xs tracking-[0.14em] uppercase whitespace-nowrap text-[#181615] font-medium"
                    >
                      <span
                        style={{ color: theme.fg }}
                        className="inline-flex items-center"
                      >
                        <SkillIcon id={item.id} className="size-3.5 shrink-0" />
                      </span>
                      <span>{item.label}</span>
                    </span>
                  );
                },
              )}
            </div>
          </div>

          {/* 1. Experience Timeline */}
          <section
            id="experience"
            aria-label="Work experience"
            className="bg-[#FFFDF9] border border-[#181615]/10 rounded-[20px] p-4 flex flex-col gap-3 scroll-mt-5"
          >
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-baseline gap-2">
                <h2 className="text-base font-semibold tracking-tight">
                  Experience
                </h2>
                <span className="font-serif italic text-xs text-[#6E6760]">
                  Roles & shipped systems
                </span>
              </div>
              <span className="text-[11px] font-medium px-2.5 py-0.5 rounded-full bg-[#FCE8E1] text-[#A84326]">
                2024 — Present
              </span>
            </div>

            <div className="divide-y divide-[#181615]/10 border-t border-[#181615]/10">
              {PORTFOLIO_DATA.experience.map((exp) => (
                <article
                  key={exp.role}
                  className="py-3.5 grid grid-cols-1 sm:grid-cols-[132px_1fr] gap-2 sm:gap-4 items-start"
                >
                  <span className="inline-flex w-fit text-[11px] font-medium px-2.5 py-1 rounded-full bg-[#F4EFE6] text-[#4A4540] tabular-nums">
                    {exp.period}
                  </span>

                  <div className="min-w-0">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <h3 className="text-sm font-semibold text-[#181615]">
                        {exp.role}
                      </h3>
                      {exp.href ? (
                        <a
                          href={exp.href}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-0.5 text-xs font-medium text-[#1E40FF] hover:underline"
                        >
                          <span>{exp.org}</span>
                          <ArrowUpRightIcon className="size-3" />
                        </a>
                      ) : (
                        <span className="text-xs font-medium text-[#6E6760]">
                          {exp.org}
                        </span>
                      )}
                    </div>
                    <p className="text-xs leading-relaxed text-[#5C554E] mt-1.5 text-pretty">
                      {exp.description}
                    </p>
                  </div>
                </article>
              ))}
            </div>
          </section>

          {/* 2. Blogs & Writing */}
          <section
            id="blogs"
            aria-label="Writing and blog essays"
            className="bg-[#FFFDF9] border border-[#181615]/10 rounded-[20px] p-4 flex flex-col gap-3 scroll-mt-5"
          >
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-baseline gap-2">
                <h2 className="text-base font-semibold tracking-tight">
                  Writing & Notes
                </h2>
                <span className="font-serif italic text-xs text-[#6E6760]">
                  Engineering essays
                </span>
              </div>
              <span className="text-[11px] text-[#6E6760]">
                {PORTFOLIO_DATA.blogs.length} posts
              </span>
            </div>

            <div className="divide-y divide-[#181615]/10 border-t border-[#181615]/10">
              {PORTFOLIO_DATA.blogs.map((post) => (
                <button
                  key={post.id}
                  type="button"
                  onClick={() => openPost(post)}
                  className="w-full text-left py-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-3 group cursor-pointer hover:bg-[#F4EFE6]/50 px-2 -mx-2 rounded-[12px] transition-colors"
                >
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-2 mb-1">
                      <span className="text-[11px] font-mono text-[#6E6760]">
                        {post.index}
                      </span>
                      <span
                        style={{
                          backgroundColor: post.tagBg,
                          color: post.tagFg,
                        }}
                        className="text-[10.5px] font-medium px-2 py-0.5 rounded-full"
                      >
                        {post.tag}
                      </span>
                      <span className="text-[11px] text-[#6E6760]">
                        {post.date} · {post.readTime}
                      </span>
                    </div>
                    <h3 className="text-sm font-semibold text-[#181615] group-hover:text-[#1E40FF] transition-colors">
                      {post.title}
                    </h3>
                    <p className="text-xs text-[#5C554E] mt-1 line-clamp-2 text-pretty">
                      {post.excerpt}
                    </p>
                  </div>

                  <span className="inline-flex items-center gap-1 text-xs font-medium text-[#1E40FF] shrink-0">
                    <span>Read</span>
                    <ArrowRightIcon className="size-3.5 transition-transform group-hover:translate-x-0.5" />
                  </span>
                </button>
              ))}
            </div>
          </section>

          {/* 3. Compact & Kinetic Projects Lab */}
          <section
            id="projects"
            aria-label="Selected projects"
            className="bg-[#FFFDF9] border border-[#181615]/10 rounded-[20px] p-4 flex flex-col gap-3 scroll-mt-5"
          >
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-baseline gap-2">
                <h2 className="text-base font-semibold tracking-tight">
                  Builds Lab
                </h2>
                <span className="font-serif italic text-xs text-[#6E6760]">
                  Interactive snapshots
                </span>
              </div>

              <div className="flex items-center gap-1">
                <button
                  type="button"
                  onClick={() => stepProject(-1)}
                  aria-label="Previous project"
                  className="size-7 rounded-full bg-[#ECE6DC] text-[#181615] grid place-items-center hover:bg-[#1E40FF] hover:text-white transition-colors cursor-pointer"
                >
                  <ArrowRightIcon className="size-3.5 rotate-180" />
                </button>
                <button
                  type="button"
                  onClick={() => stepProject(1)}
                  aria-label="Next project"
                  className="size-7 rounded-full bg-[#ECE6DC] text-[#181615] grid place-items-center hover:bg-[#1E40FF] hover:text-white transition-colors cursor-pointer"
                >
                  <ArrowRightIcon className="size-3.5" />
                </button>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-[215px_1fr] gap-3 items-stretch">
              {/* Kinetic Selector Deck */}
              <div className="flex flex-col gap-1.5 justify-between">
                {PORTFOLIO_DATA.projects.map((project, idx) => {
                  const isSelected = project.id === selectedProject.id;
                  const accentColor =
                    idx === 0
                      ? "#1E40FF"
                      : idx === 1
                        ? "#C86446"
                        : "#10B981";
                  return (
                    <button
                      key={project.id}
                      type="button"
                      aria-pressed={isSelected}
                      onClick={() => setSelectedProjectId(project.id)}
                      className={`group relative text-left rounded-[13px] px-3 py-2.5 border transition-all duration-200 cursor-pointer flex items-center justify-between gap-2 ${
                        isSelected
                          ? "bg-[#181615] text-[#FFFDF9] border-[#181615] -translate-y-0.5 shadow-md"
                          : "bg-[#F4EFE6]/70 text-[#181615] border-[#181615]/10 hover:border-[#181615]/30 hover:-rotate-[0.6deg]"
                      }`}
                    >
                      <span
                        aria-hidden="true"
                        style={{ backgroundColor: accentColor }}
                        className={`w-1 self-stretch rounded-full shrink-0 transition-opacity ${
                          isSelected ? "opacity-100" : "opacity-45 group-hover:opacity-100"
                        }`}
                      />
                      <div className="min-w-0 flex-1">
                        <div className="flex items-center justify-between gap-1">
                          <span className="text-xs font-semibold truncate">
                            {project.title}
                          </span>
                          <span
                            className={`text-[10px] font-mono ${
                              isSelected ? "text-white/60" : "text-[#6E6760]"
                            }`}
                          >
                            {project.index}
                          </span>
                        </div>
                        <span
                          className={`block text-[10.5px] truncate mt-0.5 ${
                            isSelected ? "text-white/75" : "text-[#6E6760]"
                          }`}
                        >
                          {project.role}
                        </span>
                      </div>
                    </button>
                  );
                })}
              </div>

              {/* Live Animated Stage + Compact Action Strip */}
              <div className="rounded-[16px] bg-[#F4EFE6]/75 border border-[#181615]/10 p-2.5 flex flex-col gap-2.5 justify-between min-w-0">
                <div className="h-[172px] w-full">
                  <CrazyProjectStage art={selectedProject.art} />
                </div>

                <div className="flex flex-wrap items-center justify-between gap-2 px-1">
                  <p className="text-[11.5px] leading-snug text-[#4A4540] min-w-0 flex-1 text-pretty">
                    {selectedProject.summary}
                  </p>

                  <div className="flex items-center gap-1.5 shrink-0">
                    <a
                      href={selectedProject.href}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1 h-7 px-3 rounded-full bg-[#1E40FF] text-white text-[11px] font-medium hover:bg-[#1631CC] transition-colors"
                    >
                      <span>{selectedProject.ctaLabel}</span>
                      <ArrowRightIcon className="size-3" />
                    </a>
                    {selectedProject.github &&
                      selectedProject.github !== selectedProject.href && (
                        <a
                          href={selectedProject.github}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-1 h-7 px-2.5 rounded-full bg-[#FFFDF9] border border-[#181615]/12 text-[#181615] text-[11px] font-medium hover:border-[#1E40FF] transition-colors"
                        >
                          <span>Code</span>
                          <ArrowUpRightIcon className="size-2.5" />
                        </a>
                      )}
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* 4. Contact & Studio Split */}
          <section
            id="contact"
            aria-label="Contact and studio"
            className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 scroll-mt-5"
          >
            {/* Direct Contact */}
            <div className="bg-[#FFFDF9] border border-[#181615]/10 rounded-[20px] p-4 flex flex-col justify-between gap-4">
              <div className="flex items-center justify-between gap-2">
                <h2 className="text-sm font-semibold">Contact</h2>
                <span className="inline-flex items-center gap-1.5 text-[11px] font-medium px-2 py-0.5 rounded-full bg-[#D1FAE5] text-[#047857]">
                  <span className="size-1.5 rounded-full bg-[#16A34A]" />
                  <span>{PORTFOLIO_DATA.bookingLabel}</span>
                </span>
              </div>

              <div>
                <button
                  type="button"
                  onClick={copy}
                  className="text-left text-[19px] font-medium tracking-tight hover:text-[#1E40FF] transition-colors cursor-pointer break-all"
                >
                  {PORTFOLIO_DATA.email}
                </button>
                <span className="block text-[11px] text-[#6E6760] mt-0.5">
                  {copied ? "Copied to clipboard ✓" : "Click to copy email"}
                </span>
              </div>

              <ul className="divide-y divide-[#181615]/10 border-t border-[#181615]/10 text-xs">
                {PORTFOLIO_DATA.socials.map((s) => {
                  const theme = SOCIAL_THEME[s.id];
                  return (
                    <li key={s.label}>
                      <a
                        href={s.href}
                        target="_blank"
                        rel="noreferrer"
                        className="py-2 flex items-center justify-between hover:text-[#1E40FF] transition-colors"
                      >
                        <span className="inline-flex items-center gap-2">
                          <span
                            style={{ color: theme.fg }}
                            className="inline-flex items-center"
                          >
                            <SocialIcon id={s.id} className="size-3.5" />
                          </span>
                          <span>{s.label}</span>
                        </span>
                        <ArrowUpRightIcon className="size-3.5" />
                      </a>
                    </li>
                  );
                })}
              </ul>
            </div>

            {/* Sky High Management Studio Card */}
            <div className="bg-[#FFFDF9] border border-[#181615]/10 rounded-[20px] p-4 flex flex-col justify-between gap-4">
              <div className="flex items-center justify-between gap-2">
                <span className="text-[11px] font-medium px-2.5 py-0.5 rounded-full bg-[#FCE8E1] text-[#A84326]">
                  Agency
                </span>
                <span className="font-serif italic text-xs text-[#6E6760]">
                  We ship fast
                </span>
              </div>

              <div>
                <h2 className="text-lg font-semibold tracking-tight text-[#181615]">
                  Need a product built?
                </h2>
                <p className="text-xs leading-relaxed text-[#5C554E] mt-1.5 text-pretty">
                  {PORTFOLIO_DATA.agency.name} partners with founders and teams
                  to ship production web, mobile, and desktop software.
                </p>
              </div>

              <div className="flex flex-col gap-2">
                <a
                  href={PORTFOLIO_DATA.agency.href}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center justify-center gap-1.5 h-9 px-4 rounded-full bg-[#C86446] text-white text-xs font-medium hover:bg-[#AE4E32] transition-colors"
                >
                  <span>Visit {PORTFOLIO_DATA.agency.name}</span>
                  <ArrowUpRightIcon className="size-3.5" />
                </a>
                <p className="text-[10px] text-[#8A8279] text-right">
                  © 2026 {PORTFOLIO_DATA.domain}
                </p>
              </div>
            </div>
          </section>
        </main>
      </div>

      {/* Native Blog Reader Modal (<dialog closedby="any">) */}
      <dialog
        ref={dialogRef}
        closedby="any"
        aria-labelledby="blog-dialog-title"
        className="ppf-dialog m-auto max-w-[600px] w-[calc(100%-24px)] rounded-[22px] bg-[#FFFDF9] text-[#181615] border border-[#181615]/15 p-0 shadow-2xl"
      >
        {activePost && (
          <article className="p-5 sm:p-6 flex flex-col gap-4">
            <div className="flex items-center justify-between gap-3">
              <div className="flex items-center gap-2">
                <span
                  style={{
                    backgroundColor: activePost.tagBg,
                    color: activePost.tagFg,
                  }}
                  className="text-[11px] font-medium px-2.5 py-0.5 rounded-full"
                >
                  {activePost.tag}
                </span>
                <span className="text-xs text-[#6E6760]">
                  {activePost.date} · {activePost.readTime}
                </span>
              </div>

              <button
                type="button"
                onClick={closePost}
                autoFocus
                aria-label="Close essay"
                className="h-8 px-3 rounded-full bg-[#ECE6DC] text-xs font-medium text-[#181615] hover:bg-[#1E40FF] hover:text-white transition-colors cursor-pointer"
              >
                Close
              </button>
            </div>

            <h1
              id="blog-dialog-title"
              className="text-2xl leading-tight font-semibold tracking-tight text-pretty"
            >
              {activePost.title}
            </h1>

            <div className="space-y-3 text-sm leading-relaxed text-[#3F3A35] border-t border-[#181615]/10 pt-3">
              {activePost.body.map((paragraph, i) => (
                <p key={i} className="text-pretty">
                  {paragraph}
                </p>
              ))}
            </div>
          </article>
        )}
      </dialog>
    </div>
  );
}
