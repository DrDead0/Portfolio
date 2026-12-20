"use client";

import React, { useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import { profile } from "@/data/portfolio";
import Mascot from "./Mascot";

const MILESTONES = [
  {
    id: "intern",
    title: profile.experience[1].company,
    role: profile.experience[1].role,
    period: profile.experience[1].period,
    dot: "#2d6a4f",
    current: false,
    bodyParts: [
      { text: "Engineered Node.js microservices cutting query latency by " },
      { text: "15%", mark: true },
      { text: " across " },
      { text: "10,000+ daily queries", mark: true },
      { text: ", automated AWS/K8s CI/CD, and added Prometheus/Grafana monitoring." },
    ],
    skills: "Node.js, AWS, K8s, Prometheus, Grafana",
  },
  {
    id: "suju",
    title: profile.experience[0].company,
    role: profile.experience[0].role,
    period: profile.experience[0].period,
    dot: "#b85a1f",
    current: true,
    bodyParts: [
      { text: "Designing " },
      { text: "system architecture", mark: true },
      { text: ", writing scalable " },
      { text: "REST & gRPC APIs", mark: true },
      { text: ", building " },
      { text: "data pipelines", mark: true },
      { text: ", and managing databases, caching, and queues. Owning " },
      { text: "CI/CD pipelines", mark: true },
      { text: ", Docker & Kubernetes, " },
      { text: "cloud infra & VPC", mark: true },
      { text: " networking, load balancing, and production observability." },
    ],
    skills:
      "APIs & gRPC, System Arch, Data Pipelines, DB & Caching, CI/CD, Docker & K8s, Cloud & VPC, Observability",
  },
];

// Exact curve endpoints matched to the 20% / 36% / 44% desktop grid columns (viewBox 1200 x 140)
const MAIN_ARC = "M 18 118 C 98 118, 178 72, 258 72 C 402 72, 546 26, 690 26";
const AREA_FILL = `${MAIN_ARC} L 690 140 L 18 140 Z`;
const FUTURE_ARC = "M 690 26 C 854 26, 1018 12, 1182 12";

export default function StatementBand() {
  const reduced = useReducedMotion();
  const [hoveredId, setHoveredId] = useState(null);

  return (
    <section
      id="experience"
      className="scroll-mt-20 overflow-x-clip bg-paper px-4 py-[clamp(48px,6vw,84px)] sm:px-[clamp(20px,5vw,72px)]"
    >
      <div className="mx-auto max-w-[1220px]">
        {/* Section heading with Bramble routing braided patch cables toward the climb */}
        <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div className="max-w-2xl">
            <h2 className="font-display text-[clamp(1.9rem,3.2vw,2.7rem)] font-semibold leading-[1.1] tracking-[-0.025em] text-ink">
              Experience
            </h2>
            <p className="mt-2 font-sans text-base leading-[1.6] text-muted">
              Backend APIs, cloud infrastructure, and production systems — where I&apos;ve worked so far.
            </p>
          </div>
          <div className="hidden w-[124px] shrink-0 md:block lg:w-[148px]">
            <Mascot variant="cables" interactive />
          </div>
        </div>

        {/* Desktop: Clean Ascending Career Graph (zero boxes, zero pulsing slop, zero mono clutter) */}
        <div className="hidden md:block">
          <div className="relative h-[140px] w-full">
            <svg
              viewBox="0 0 1200 140"
              preserveAspectRatio="none"
              className="h-full w-full overflow-visible"
              fill="none"
              aria-hidden="true"
            >
              <defs>
                <linearGradient id="career-arc-stroke" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="#9a6f06" />
                  <stop offset="38%" stopColor="#2d6a4f" />
                  <stop offset="100%" stopColor="#b85a1f" />
                </linearGradient>
                <linearGradient id="career-arc-fill" x1="0%" y1="0%" x2="0%" y2="100%">
                  <stop offset="0%" stopColor="#fbdcae" stopOpacity="0.32" />
                  <stop offset="100%" stopColor="#f6f3ef" stopOpacity="0" />
                </linearGradient>
              </defs>

              <motion.path
                d={AREA_FILL}
                fill="url(#career-arc-fill)"
                initial={reduced ? { opacity: 1 } : { opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.85, delay: 0.25 }}
              />

              <motion.path
                d={MAIN_ARC}
                stroke="url(#career-arc-stroke)"
                strokeWidth="2.6"
                strokeLinecap="round"
                initial={reduced ? { pathLength: 1 } : { pathLength: 0 }}
                whileInView={{ pathLength: 1 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 1.0, ease: [0.22, 1, 0.36, 1] }}
              />

              <motion.path
                d={FUTURE_ARC}
                stroke="#b85a1f"
                strokeOpacity="0.35"
                strokeWidth="1.8"
                strokeDasharray="6 7"
                strokeLinecap="round"
                initial={reduced ? { opacity: 1 } : { opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.6, delay: 0.9 }}
              />
            </svg>

            {/* Vertical stems connecting each curve node straight down to its column */}
            <span
              aria-hidden="true"
              className="pointer-events-none absolute bottom-0 left-[1.5%] top-[84.3%] w-[1.5px] -translate-x-1/2 border-l border-dashed border-[#9a6f06]/45"
            />
            <span
              aria-hidden="true"
              className="pointer-events-none absolute bottom-0 left-[21.5%] top-[51.4%] w-[1.5px] -translate-x-1/2 border-l border-dashed border-[#2d6a4f]/45"
            />
            <span
              aria-hidden="true"
              className="pointer-events-none absolute bottom-0 left-[57.5%] top-[18.6%] w-[1.5px] -translate-x-1/2 border-l border-dashed border-[#b85a1f]/50"
            />

            {/* Clean non-stretched solid nodes pinned on the curve (no ping slop) */}
            <div className="pointer-events-none absolute left-[1.5%] top-[84.3%] -translate-x-1/2 -translate-y-1/2">
              <span className="block h-3 w-3 rounded-full bg-[#9a6f06] ring-4 ring-paper" />
            </div>

            <div className="pointer-events-none absolute left-[21.5%] top-[51.4%] -translate-x-1/2 -translate-y-1/2">
              <span
                className="block h-3.5 w-3.5 rounded-full bg-[#2d6a4f] ring-4 ring-paper transition-transform duration-200"
                style={{ transform: hoveredId === "intern" ? "scale(1.25)" : "scale(1)" }}
              />
            </div>

            <div className="pointer-events-none absolute left-[57.5%] top-[18.6%] -translate-x-1/2 -translate-y-1/2">
              <span
                className="block h-3.5 w-3.5 rounded-full bg-accent ring-4 ring-paper transition-transform duration-200"
                style={{ transform: hoveredId === "suju" ? "scale(1.25)" : "scale(1)" }}
              />
            </div>

            {/* Quiet Open Sans phase labels above each node */}
            <span
              aria-hidden="true"
              className="pointer-events-none absolute left-[1.5%] top-[61%] -translate-x-1 font-sans text-[11px] font-bold tracking-[0.06em] text-[#9a6f06]"
            >
              Start
            </span>
            <span
              aria-hidden="true"
              className="pointer-events-none absolute left-[21.5%] top-[28%] -translate-x-1 font-sans text-[11px] font-bold tracking-[0.04em] text-[#2d6a4f]"
            >
              Apr 2026
            </span>
            <span
              aria-hidden="true"
              className="pointer-events-none absolute left-[57.5%] top-[-4%] -translate-x-1 font-sans text-[11px] font-bold tracking-[0.04em] text-accent"
            >
              Present
            </span>
            <span
              aria-hidden="true"
              className="pointer-events-none absolute right-[1%] top-[13%] font-sans text-[11px] font-medium text-muted/80"
            >
              next →
            </span>
          </div>

          {/* Aligned 3-Column Content directly beneath each curve stem */}
          <div className="grid grid-cols-[20%_36%_44%] pt-2.5">
            <div className="min-w-0 pr-3 lg:pr-5">
              <p className="font-sans text-[13.5px] font-bold text-ink">Career start</p>
              <p className="mt-1 font-sans text-[13px] leading-[1.55] text-muted">
                Foundations to production systems.
              </p>
            </div>

            {MILESTONES.map((item, idx) => {
              const isHovered = hoveredId === item.id;
              return (
                <div
                  key={item.id}
                  onMouseEnter={() => setHoveredId(item.id)}
                  onMouseLeave={() => setHoveredId(null)}
                  className={idx === 0 ? "min-w-0 pl-[4%] pr-4 lg:pr-8" : "min-w-0 pl-[3.4%]"}
                >
                  <p className="font-sans text-[12.5px] font-semibold text-accent">
                    {item.period}
                  </p>
                  <h3 className="mt-0.5 font-sans text-[1.18rem] font-bold tracking-[-0.015em] text-ink">
                    {item.title}
                  </h3>
                  <p className="mt-0.5 font-sans text-[13.5px] font-semibold text-ink-soft">
                    {item.role}
                  </p>

                  <p className="mt-2.5 font-sans text-[0.93rem] leading-[1.66] text-muted">
                    {item.bodyParts.map((part, i) =>
                      part.mark ? (
                        <span
                          key={i}
                          className="rounded-[3px] font-semibold transition-all duration-300"
                          style={{
                            color: isHovered ? "var(--ink)" : "var(--ink-soft)",
                            backgroundImage: "linear-gradient(var(--hl), var(--hl))",
                            backgroundRepeat: "no-repeat",
                            backgroundPosition: "0 72%",
                            backgroundSize: isHovered ? "100% 78%" : "0% 78%",
                            paddingInline: isHovered ? "2px" : "0px",
                          }}
                        >
                          {part.text}
                        </span>
                      ) : (
                        <React.Fragment key={i}>{part.text}</React.Fragment>
                      )
                    )}
                  </p>

                  <p className="mt-2.5 font-sans text-[12.5px] font-medium leading-[1.6] text-ink-soft/80">
                    {item.skills}
                  </p>
                </div>
              );
            })}
          </div>
        </div>

        {/* Mobile: Clean unboxed bottom-to-top list */}
        <div className="space-y-8 md:hidden">
          {[...MILESTONES].reverse().map((item) => (
            <div key={item.id}>
              <p className="font-sans text-[12.5px] font-semibold text-accent">
                {item.period}
              </p>
              <h3 className="mt-0.5 font-sans text-[1.12rem] font-bold text-ink">
                {item.title}
              </h3>
              <p className="font-sans text-[13.5px] font-semibold text-ink-soft">
                {item.role}
              </p>
              <p className="mt-2 font-sans text-[0.92rem] leading-[1.62] text-muted">
                {item.bodyParts.map((part, i) =>
                  part.mark ? (
                    <span key={i} className="font-semibold text-ink">
                      {part.text}
                    </span>
                  ) : (
                    <React.Fragment key={i}>{part.text}</React.Fragment>
                  )
                )}
              </p>
              <p className="mt-2 font-sans text-[12px] font-medium text-ink-soft/80">
                {item.skills}
              </p>
            </div>
          ))}
          <p className="font-sans text-[13px] font-semibold text-muted">
            Career start
          </p>
        </div>
      </div>
    </section>
  );
}
