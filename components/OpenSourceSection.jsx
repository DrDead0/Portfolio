"use client";

import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import Mascot from "./Mascot";

const OSS_GROUPS = [
  {
    id: "openship",
    fullName: "oblien/openship",
    repo: "openship",
    org: "Oblien",
    repoUrl: "https://github.com/oblien/openship",
    whatItIs: "Self-hosted deployment platform for automated repository builds.",
    defaults: {
      stars: 15612,
      forks: 1438,
      language: "TypeScript",
      license: "Apache-2.0",
    },
    prs: [
      {
        number: "#897",
        status: "Merged",
        plainSummary: "Auto-refreshed webmail inbox live using Server-Sent Events (SSE).",
        url: "https://github.com/oblien/openship/pull/897",
      },
      {
        number: "#874",
        status: "Merged",
        plainSummary: "Fixed missing git submodules during automated build checkouts.",
        url: "https://github.com/oblien/openship/pull/874",
      },
    ],
  },
  {
    id: "docksight",
    fullName: "Open-Source-Kigali/docksight",
    repo: "docksight",
    org: "Open-Source-Kigali",
    repoUrl: "https://github.com/Open-Source-Kigali/docksight",
    whatItIs: "Docker container management & observability dashboard with Go agents.",
    defaults: {
      stars: 9,
      forks: 35,
      language: "TypeScript",
      license: "MIT",
    },
    prs: [
      {
        number: "#181",
        status: "Merged",
        plainSummary: "Streamed real-time container state changes directly from Docker events.",
        url: "https://github.com/Open-Source-Kigali/docksight/pull/181",
      },
      {
        number: "#153",
        status: "Merged",
        plainSummary: "Added an admin endpoint to remove hosts inactive for 7+ days.",
        url: "https://github.com/Open-Source-Kigali/docksight/pull/153",
      },
    ],
  },
  {
    id: "neon-js",
    fullName: "neondatabase/neon-js",
    repo: "neon-js",
    org: "Neon",
    repoUrl: "https://github.com/neondatabase/neon-js",
    whatItIs: "Official JavaScript / TypeScript SDK for Neon Auth and Data API.",
    defaults: {
      stars: 20,
      forks: 22,
      language: "TypeScript",
      license: "Apache-2.0",
    },
    prs: [
      {
        number: "#225",
        status: "Proposed",
        plainSummary:
          "Proposed a localStorage fallback so PWAs keep user sessions when default storage fails.",
        url: "https://github.com/neondatabase/neon-js/pull/225",
      },
    ],
  },
];

const FILTERS = ["All", "Merged", "Proposed"];

function formatCount(n) {
  if (n >= 1000) {
    return `${(n / 1000).toFixed(1).replace(/\.0$/, "")}k`;
  }
  return n.toLocaleString("en-US");
}

function StarIcon() {
  return (
    <svg className="h-3.5 w-3.5 text-[#9a6f06]" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M12 2l2.92 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l7.08-1.01L12 2z" />
    </svg>
  );
}

function ForkIcon() {
  return (
    <svg
      className="h-3.5 w-3.5 text-[#5c5952]"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <circle cx="12" cy="18" r="3" />
      <circle cx="6" cy="6" r="3" />
      <circle cx="18" cy="6" r="3" />
      <path d="M18 9v1a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2V9" />
      <path d="M12 12v3" />
    </svg>
  );
}

function GitBranchGlyph() {
  return (
    <svg
      className="h-4 w-4 text-accent"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <circle cx="6" cy="6" r="2.5" />
      <circle cx="6" cy="18" r="2.5" />
      <circle cx="18" cy="8" r="2.5" />
      <path d="M6 8.5v7" />
      <path d="M18 10.5c0 4.5-6 4-12 5" />
    </svg>
  );
}

/**
 * Subtle SVG merge glyph seated beside each PR row inside the notebook.
 */
function PrBranchTrack({ merged }) {
  return (
    <svg
      viewBox="0 0 24 40"
      className="h-[40px] w-[24px] shrink-0 overflow-visible"
      fill="none"
      aria-hidden="true"
    >
      <line x1="6" y1="0" x2="6" y2="40" stroke="#1e2d4a" strokeOpacity="0.16" strokeWidth="1.6" />
      {merged ? (
        <>
          <path
            d="M6 5 C15 7, 18 13, 18 20 C18 27, 15 33, 6 35"
            stroke="#2d6a4f"
            strokeWidth="1.75"
            strokeLinecap="round"
          />
          <circle cx="18" cy="20" r="3.4" fill="#2d6a4f" />
        </>
      ) : (
        <>
          <path
            d="M6 7 C15 9, 18 14, 18 21"
            stroke="#b85a1f"
            strokeWidth="1.75"
            strokeDasharray="3 3"
            strokeLinecap="round"
          />
          <circle cx="18" cy="21" r="3.4" fill="#fffdf9" stroke="#b85a1f" strokeWidth="1.8" />
        </>
      )}
    </svg>
  );
}

export default function OpenSourceSection() {
  const [filter, setFilter] = useState("All");
  const [statsMap, setStatsMap] = useState(() =>
    Object.fromEntries(OSS_GROUPS.map((g) => [g.fullName, g.defaults]))
  );

  // Silently refresh live stars & forks from GitHub public API (falls back gracefully to snapshot)
  useEffect(() => {
    let active = true;
    OSS_GROUPS.forEach(async (group) => {
      try {
        const res = await fetch(`https://api.github.com/repos/${group.fullName}`);
        if (!res.ok) return;
        const data = await res.json();
        if (!active) return;
        setStatsMap((prev) => ({
          ...prev,
          [group.fullName]: {
            stars:
              typeof data.stargazers_count === "number"
                ? data.stargazers_count
                : prev[group.fullName].stars,
            forks:
              typeof data.forks_count === "number"
                ? data.forks_count
                : prev[group.fullName].forks,
            language: data.language || prev[group.fullName].language,
            license: data.license?.spdx_id || prev[group.fullName].license,
          },
        }));
      } catch {
        // Keep verified initial snapshot silently if rate-limited or offline
      }
    });
    return () => {
      active = false;
    };
  }, []);

  const visibleGroups = OSS_GROUPS.map((group) => ({
    ...group,
    prs: filter === "All" ? group.prs : group.prs.filter((pr) => pr.status === filter),
  })).filter((group) => group.prs.length > 0);

  const totalCount = OSS_GROUPS.reduce((acc, g) => acc + g.prs.length, 0);
  const mergedCount = OSS_GROUPS.reduce(
    (acc, g) => acc + g.prs.filter((p) => p.status === "Merged").length,
    0
  );
  const proposedCount = totalCount - mergedCount;

  const totalStars = OSS_GROUPS.reduce((acc, g) => acc + (statsMap[g.fullName]?.stars || 0), 0);
  const totalForks = OSS_GROUPS.reduce((acc, g) => acc + (statsMap[g.fullName]?.forks || 0), 0);

  return (
    <section
      id="open-source"
      className="scroll-mt-20 bg-paper px-4 pb-10 pt-6 sm:px-[clamp(20px,5vw,72px)]"
    >
      <div className="mx-auto max-w-[1160px]">
        {/* Section Heading + flying Pip delivering a wax-sealed patch */}
        <div className="mb-2 flex items-end justify-between gap-6">
          <div className="max-w-2xl">
            <h2 className="font-display text-[clamp(1.9rem,3.2vw,2.7rem)] font-semibold leading-[1.1] tracking-[-0.025em] text-ink">
              Open source
            </h2>
            <p className="mt-2 font-sans text-base leading-[1.6] text-muted">
              Pull requests I have merged or proposed in external public projects on{" "}
              <a
                href="https://github.com/DrDead0"
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold text-ink underline decoration-line-strong underline-offset-4 transition hover:text-accent hover:decoration-accent"
              >
                GitHub
              </a>{" "}
              — spanning repositories with{" "}
              <span className="font-semibold text-ink">{formatCount(totalStars)}+ stars</span> and{" "}
              <span className="font-semibold text-ink">{formatCount(totalForks)}+ forks</span>.
            </p>
          </div>
          <div className="hidden w-[112px] shrink-0 md:block lg:w-[132px]">
            <Mascot variant="pip" interactive />
          </div>
        </div>

        {/* Bramble & Pip resting on a hand-painted oak wooden plank mounted across the notebook edge */}
        <div className="relative pt-[84px] sm:pt-[122px]">
          <div className="relative z-10 overflow-visible rounded-[22px] border border-[#d8d3c8] bg-[#fffdf9] shadow-[0_22px_50px_-32px_rgba(30,45,74,0.22)]">
            <div className="pointer-events-auto absolute bottom-full left-1/2 z-20 w-[192px] -translate-x-1/2 translate-y-[10%] drop-shadow-[0_4px_5px_rgba(46,30,18,0.16)] sm:w-[260px]">
              <Mascot variant="peek" interactive />
            </div>

            {/* Warm Notebook Header Bar (rounded top corners explicitly so inner bar clips cleanly) */}
            <div className="flex flex-wrap items-center justify-between gap-3 rounded-t-[21px] border-b border-[#e5dfd4] bg-[#f4efe7] px-4 py-3.5 sm:gap-4 sm:px-7">
              <div className="flex items-center gap-2.5">
                <GitBranchGlyph />
                <span className="font-sans text-sm font-bold text-ink">
                  @DrDead0 · Contribution Log
                </span>
              </div>

              {/* Gliding layoutId filter toggle */}
              <div className="flex items-center gap-1 rounded-lg border border-[#ded8cc] bg-[#fffdf9] p-1">
                {FILTERS.map((tab) => {
                  const count =
                    tab === "All" ? totalCount : tab === "Merged" ? mergedCount : proposedCount;
                  const active = filter === tab;
                  return (
                    <button
                      key={tab}
                      type="button"
                      onClick={() => setFilter(tab)}
                      className="relative whitespace-nowrap rounded-md px-2.5 py-1 font-sans text-xs font-semibold transition-colors sm:px-3"
                    >
                      {active && (
                        <motion.span
                          layoutId="oss-notebook-filter"
                          transition={{ type: "spring", stiffness: 420, damping: 34 }}
                          className="absolute inset-0 rounded-md bg-ink"
                        />
                      )}
                      <span
                        className={`relative z-10 ${
                          active ? "text-on-ink" : "text-muted hover:text-ink"
                        }`}
                      >
                        {tab} <span className="opacity-70">{count}</span>
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Quiet Combined Reach Strip */}
            <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-2 border-b border-[#ede7dc] bg-[#faf7f2] px-4 py-2.5 font-mono text-[11.5px] text-[#5c5952] sm:px-7">
              <div className="flex flex-wrap items-center gap-x-6 gap-y-1.5">
                <span className="inline-flex items-center gap-1.5">
                  <StarIcon />
                  <strong className="font-semibold tabular-nums text-ink">
                    {totalStars.toLocaleString("en-US")}
                  </strong>{" "}
                  combined stars
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <ForkIcon />
                  <strong className="font-semibold tabular-nums text-ink">
                    {totalForks.toLocaleString("en-US")}
                  </strong>{" "}
                  combined forks
                </span>
              </div>
              <div className="flex items-center gap-4">
                <span>
                  <strong className="font-semibold text-[#2d6a4f]">{mergedCount}</strong> merged
                </span>
                <span>
                  <strong className="font-semibold text-[#9a4d17]">{proposedCount}</strong> proposed
                </span>
              </div>
            </div>

            {/* Refined contribution rows with subtle Git branch tracks */}
            <div className="divide-y divide-[#ebe6dc] overflow-hidden rounded-b-[21px]">
              <AnimatePresence mode="popLayout">
                {visibleGroups.map((group) => {
                  const st = statsMap[group.fullName] || group.defaults;
                  return (
                    <motion.div
                      key={group.id}
                      layout
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -6 }}
                      transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
                      className="grid gap-4 px-4 py-5 sm:px-7 md:grid-cols-[240px_1fr] lg:grid-cols-[275px_1fr] md:gap-8"
                    >
                      {/* Left: Project identity + live stats */}
                      <div>
                        <a
                          href={group.repoUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-baseline gap-1.5 font-sans text-[1.08rem] font-bold tracking-[-0.01em] text-ink transition hover:text-accent"
                        >
                          <span>{group.repo}</span>
                          <span className="text-xs font-normal text-muted">↗</span>
                        </a>
                        <p className="font-sans text-xs font-medium text-muted">{group.org}</p>
                        <p className="mt-1.5 font-sans text-[0.88rem] leading-[1.55] text-[#5c5952]">
                          {group.whatItIs}
                        </p>

                        <div className="mt-3 flex flex-wrap items-center gap-x-3.5 gap-y-1 font-mono text-[11.5px] text-[#5c5952]">
                          <span
                            className="inline-flex items-center gap-1 font-semibold tabular-nums text-ink"
                            title="GitHub stars"
                          >
                            <StarIcon />
                            {st.stars.toLocaleString("en-US")}
                          </span>
                          <span
                            className="inline-flex items-center gap-1 tabular-nums"
                            title="GitHub forks"
                          >
                            <ForkIcon />
                            {st.forks.toLocaleString("en-US")}
                          </span>
                          <span className="text-muted">{st.language}</span>
                          {st.license && <span className="text-muted">{st.license}</span>}
                        </div>
                      </div>

                      {/* Right: PR timeline with curved merge / dashed proposed glyphs */}
                      <div className="space-y-1">
                        {group.prs.map((pr) => {
                          const merged = pr.status === "Merged";
                          return (
                            <a
                              key={pr.number}
                              href={pr.url}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="group flex items-center gap-2.5 rounded-xl px-1.5 py-2 transition-colors duration-200 hover:bg-[#f4efe7] sm:gap-3 sm:px-2.5"
                            >
                              <PrBranchTrack merged={merged} />

                              <div className="min-w-0 flex-1">
                                <div className="flex flex-wrap items-center gap-2">
                                  <span className="font-mono text-xs font-bold text-ink">
                                    PR {pr.number}
                                  </span>
                                  <span
                                    className={`rounded-full border px-2 py-0.5 font-sans text-[11px] font-semibold ${
                                      merged
                                        ? "border-[#c8dfd2] bg-[#eaf3ee] text-[#2d6a4f]"
                                        : "border-[#e8cfb9] bg-[#f8ede3] text-[#9a4d17]"
                                    }`}
                                  >
                                    {pr.status}
                                  </span>
                                </div>
                                <p className="mt-1 font-sans text-[0.89rem] leading-snug text-ink-soft">
                                  {pr.plainSummary}
                                </p>
                              </div>

                              <span className="shrink-0 font-sans text-xs font-semibold text-muted transition-all duration-200 group-hover:translate-x-0.5 group-hover:text-ink">
                                <span className="hidden sm:inline">View PR </span>→
                              </span>
                            </a>
                          );
                        })}
                      </div>
                    </motion.div>
                  );
                })}
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
