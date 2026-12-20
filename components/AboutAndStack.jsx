"use client";

import React, { useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "motion/react";
import { profile, stackTools } from "@/data/portfolio";

const ROW_ONE = stackTools.slice(0, Math.ceil(stackTools.length / 2));
const ROW_TWO = stackTools.slice(Math.ceil(stackTools.length / 2));

const SKILL_GROUPS = [
  {
    id: "backend",
    label: "Backend",
    bg: "var(--tray-sage-soft)",
    items: [
      "Go",
      "Gin",
      "Node.js",
      "Express",
      "TypeScript",
      "gRPC / REST",
      "PostgreSQL",
      "MongoDB",
      "Redis",
      "RabbitMQ",
    ],
  },
  {
    id: "systems",
    label: "Systems",
    bg: "var(--tray-ochre-soft)",
    items: ["C", "C++", "Linux", "Bash", "Networking", "Concurrency", "CMake", "Git"],
  },
  {
    id: "infra",
    label: "Infra",
    bg: "var(--tray-sky-soft)",
    items: [
      "Docker",
      "Kubernetes",
      "Nginx",
      "AWS",
      "GCP",
      "Terraform",
      "Prometheus",
      "Grafana",
      "CI/CD",
    ],
  },
];

const HOBBY_TAGS = [
  "Unreal Engine",
  "C++",
  "Game Servers",
  "Dedicated Servers",
  "UDP / Sockets",
  "Tick Sync",
  "Replication",
  "Matchmaking",
];

export default function AboutAndStack() {
  const [activeGroupId, setActiveGroupId] = useState("backend");
  const activeGroup = SKILL_GROUPS.find((g) => g.id === activeGroupId) || SKILL_GROUPS[0];

  return (
    <section
      id="about"
      className="scroll-mt-20 overflow-x-clip bg-paper pb-[clamp(24px,3vw,40px)] pt-10 lg:pt-[clamp(76px,9vw,112px)]"
    >
      {/* Responsive Bento About: 1 col phone -> 2 col balanced tablet -> 3 col desktop */}
      <div className="mx-auto max-w-[1240px] px-4 sm:px-[clamp(20px,5vw,72px)]">
        <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-[0.88fr_1.18fr_1.16fr]">
          {/* Card 1: Clean Portrait Card (true 4:5 portrait framing on phones like Nothing 3a) */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            whileHover={{ y: -4, rotate: -1 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{ type: "spring", stiffness: 320, damping: 24 }}
            className="mx-auto w-full max-w-[400px] rounded-[24px] border border-line bg-paper-card p-3 transition-shadow duration-300 hover:shadow-[0_18px_36px_-22px_rgba(30,45,74,0.22)] md:mx-0 md:max-w-none"
          >
            <div className="relative aspect-[4/5] w-full overflow-hidden rounded-[16px] bg-[#ebe5db] md:aspect-auto md:h-full md:min-h-[340px] lg:min-h-[310px]">
              <img
                src="/art/ashish-portrait.jpg"
                alt={profile.name}
                className="h-full w-full object-cover object-[50%_16%]"
              />
              <div className="absolute inset-x-3 bottom-3 rounded-xl bg-[#fffdf9]/95 px-4 py-2.5 text-center shadow-[0_6px_18px_-10px_rgba(30,45,74,0.28)] backdrop-blur-sm">
                <p className="font-sans text-[14px] font-bold leading-tight text-ink">
                  {profile.name}
                </p>
                <p className="mt-0.5 font-sans text-[12px] text-muted">
                  Gorakhpur, IN · VIT &apos;26
                </p>
              </div>
            </div>
          </motion.div>

          {/* Card 2: Witty, honest About card (zero job/company mentions) */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            whileHover={{ y: -4, rotate: 0.8 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{ type: "spring", stiffness: 320, damping: 24 }}
            className="flex flex-col justify-between rounded-[24px] border border-line bg-paper-card p-6 transition-shadow duration-300 hover:shadow-[0_18px_36px_-22px_rgba(30,45,74,0.22)] sm:p-7"
          >
            <div>
              <h2 className="font-display text-[clamp(1.65rem,2.35vw,2.1rem)] font-semibold leading-[1.12] tracking-[-0.025em] text-ink">
                I build the stuff you only notice when it breaks.
              </h2>

              <p className="mt-4 font-sans text-[0.94rem] leading-[1.68] text-ink-soft">
                I&apos;m Ashish — a Backend &amp; Systems Engineer who spends most days convincing
                Go services, databases, and Kubernetes pods to stay calm so nobody wakes up to a
                3 AM alert.
              </p>

              <p className="mt-3 font-sans text-[0.92rem] leading-[1.65] text-muted">
                Also: turning caffeine into slightly fewer milliseconds of latency is basically my
                love language.
              </p>
            </div>

            <div className="mt-6 flex flex-wrap items-center justify-center gap-x-4 gap-y-2 border-t border-line/70 pt-4 text-center font-sans text-[13px] font-semibold">
              {profile.socials.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="whitespace-nowrap text-ink underline decoration-line-strong underline-offset-4 transition hover:text-accent hover:decoration-accent"
                >
                  {s.label === "Twitter / X" ? "X" : s.label} ↗
                </a>
              ))}
              <a
                href={profile.resumeUrl}
                download
                className="whitespace-nowrap text-accent underline decoration-accent/40 underline-offset-4 transition hover:decoration-accent"
              >
                Resume ↓
              </a>
            </div>
          </motion.div>

          {/* Column 3: Two snug stacked cards on phone/desktop, balanced 2-col row on tablet */}
          <div className="flex flex-col gap-5 md:col-span-2 md:grid md:grid-cols-2 md:gap-5 lg:col-span-1 lg:flex lg:flex-col">
            {/* Top Box: Main Stack Switcher (3 tabs, snug pastel tray) */}
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              whileHover={{ y: -4, rotate: -0.8 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ type: "spring", stiffness: 320, damping: 24 }}
              className="relative flex flex-1 flex-col rounded-[24px] border border-line bg-paper-card p-3 transition-shadow duration-300 hover:shadow-[0_18px_36px_-22px_rgba(30,45,74,0.22)]"
            >
              {/* Chai mug & sketchbook tilted right on top of the Backend box border — tilts with the card on hover */}
              <img
                src="/art/crew/prop-tea-sketch.webp"
                alt=""
                width={468}
                height={452}
                loading="lazy"
                decoding="async"
                aria-hidden="true"
                className="pointer-events-none absolute bottom-full left-6 z-20 hidden w-[82px] -rotate-[7deg] translate-y-[6px] select-none lg:block"
                draggable={false}
              />
              <div
                className="grid grid-cols-3 gap-1 px-1 pb-2.5 pt-1"
                role="tablist"
                aria-label="Core engineering stack"
              >
                {SKILL_GROUPS.map((group) => {
                  const active = group.id === activeGroupId;
                  return (
                    <button
                      key={group.id}
                      type="button"
                      role="tab"
                      aria-selected={active}
                      onClick={() => setActiveGroupId(group.id)}
                      className="relative rounded-lg py-1.5 text-center font-sans text-[12.5px] font-semibold transition-colors"
                    >
                      {active && (
                        <motion.span
                          layoutId="about-stack-tab"
                          transition={{ type: "spring", stiffness: 420, damping: 34 }}
                          className="absolute inset-0 rounded-lg bg-ink"
                        />
                      )}
                      <span
                        className={`relative z-10 whitespace-nowrap ${
                          active ? "text-on-ink" : "text-ink-soft hover:text-ink"
                        }`}
                      >
                        {group.label}
                      </span>
                    </button>
                  );
                })}
              </div>

              <motion.div
                animate={{ backgroundColor: activeGroup.bg }}
                transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                className="flex flex-1 items-center rounded-[16px] p-4"
              >
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeGroup.id}
                    initial={{ opacity: 0, y: 4 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -4 }}
                    transition={{ duration: 0.16, ease: [0.22, 1, 0.36, 1] }}
                    className="flex flex-wrap gap-2"
                  >
                    {activeGroup.items.map((skill) => (
                      <span
                        key={skill}
                        className="rounded-lg bg-[#fffdf9] px-2.5 py-1.5 font-sans text-[12px] font-semibold text-ink shadow-[0_1px_2px_rgba(30,45,74,0.06)]"
                      >
                        {skill}
                      </span>
                    ))}
                  </motion.div>
                </AnimatePresence>
              </motion.div>
            </motion.div>

            {/* Bottom Box: Dedicated Hobby Card (Game Servers & Unreal Engine) */}
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              whileHover={{ y: -4, rotate: 1 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ type: "spring", stiffness: 320, damping: 24 }}
              className="rounded-[24px] border border-line bg-paper-card p-3 transition-shadow duration-300 hover:shadow-[0_18px_36px_-22px_rgba(30,45,74,0.22)]"
            >
              <div className="rounded-[16px] bg-[#f3e6df] p-4">
                <div className="flex flex-wrap items-baseline justify-between gap-x-2 gap-y-0.5">
                  <h3 className="font-sans text-[13.5px] font-bold text-ink">
                    Side hobby · Game dev &amp; servers
                  </h3>
                  <span className="shrink-0 font-sans text-[11px] font-semibold text-accent">
                    not my main job
                  </span>
                </div>

                <div className="mt-3 flex flex-wrap gap-1.5">
                  {HOBBY_TAGS.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-md bg-[#fffdf9] px-2.5 py-1 font-sans text-[11.5px] font-semibold text-ink shadow-[0_1px_2px_rgba(30,45,74,0.05)]"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}

/**
 * Languages & tools marquee placed directly beneath the About section.
 */
export function ToolRibbon() {
  return (
    <section className="overflow-x-clip bg-paper pb-[clamp(24px,3vw,40px)] pt-[clamp(16px,2vw,28px)]">
      <div>
        <div className="mx-auto mb-5 flex max-w-[1240px] items-end justify-center gap-6 px-4 sm:px-6">
          <img
            src="/art/crew/prop-toolbox.webp"
            alt=""
            width={488}
            height={450}
            loading="lazy"
            decoding="async"
            aria-hidden="true"
            className="hidden h-auto w-[84px] select-none sm:block"
            draggable={false}
          />
          <p className="mb-2 text-center font-sans text-xs font-semibold uppercase tracking-[0.14em] text-muted">
            Languages &amp; tools across my stack
          </p>
          <img
            src="/art/crew/prop-tea-sketch.webp"
            alt=""
            width={468}
            height={452}
            loading="lazy"
            decoding="async"
            aria-hidden="true"
            className="hidden h-auto w-[72px] select-none sm:block"
            draggable={false}
          />
        </div>

        <div className="marquee-mask space-y-4 overflow-hidden py-2 sm:space-y-5">
          <div className="marquee-track gap-6 pr-6 sm:gap-10 sm:pr-10">
            {[...ROW_ONE, ...ROW_ONE].map((tool, i) => (
              <div
                key={`r1-${tool.name}-${i}`}
                className="inline-flex shrink-0 items-center gap-2.5 text-ink-soft/85 transition hover:text-ink sm:gap-3"
              >
                <Image
                  src={tool.icon}
                  alt={tool.name}
                  className="h-6 w-6 object-contain opacity-90 sm:h-7 sm:w-7"
                />
                <span className="font-sans text-[0.95rem] font-semibold tracking-tight sm:text-[1.05rem]">
                  {tool.name}
                </span>
              </div>
            ))}
          </div>

          <div className="marquee-track-reverse gap-6 pr-6 sm:gap-10 sm:pr-10">
            {[...ROW_TWO, ...ROW_TWO].map((tool, i) => (
              <div
                key={`r2-${tool.name}-${i}`}
                className="inline-flex shrink-0 items-center gap-2.5 text-ink-soft/85 transition hover:text-ink sm:gap-3"
              >
                <Image
                  src={tool.icon}
                  alt={tool.name}
                  className="h-6 w-6 object-contain opacity-90 sm:h-7 sm:w-7"
                />
                <span className="font-sans text-[0.95rem] font-semibold tracking-tight sm:text-[1.05rem]">
                  {tool.name}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
