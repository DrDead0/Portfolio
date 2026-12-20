"use client";

import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import Mascot from "./Mascot";
import SocialIcons from "./SocialIcons";
import { heroWords, profile } from "@/data/portfolio";

export default function HeroSection() {
  const [wordIdx, setWordIdx] = useState(0);

  useEffect(() => {
    const id = setInterval(() => {
      setWordIdx((prev) => (prev + 1) % heroWords.length);
    }, 2500);
    return () => clearInterval(id);
  }, []);

  return (
    <section className="relative flex min-h-[min(calc(100svh-72px),780px)] flex-col justify-center overflow-x-clip bg-paper px-4 pb-[clamp(40px,6svh,84px)] pt-[clamp(32px,5svh,76px)] sm:px-[clamp(20px,5vw,72px)]">
      {/* Chapter 1 — Perimeter-framed watercolor workshop (compact on 1024px, full on xl+) */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
        {/* Top-left hanging brass pendant lamp with sage ivy & paper airplane */}
        <div className="animate-lamp-sway absolute left-[clamp(14px,3.2vw,84px)] top-0 hidden origin-top lg:block">
          <div className="relative w-[96px] xl:w-[clamp(132px,11.5vw,160px)]">
            <div
              className="animate-lantern-glow absolute bottom-[8%] left-1/2 h-20 w-20 -translate-x-1/2 rounded-full"
              style={{
                background:
                  "radial-gradient(circle, rgba(244, 219, 146, 0.72) 0%, transparent 72%)",
              }}
            />
            <img
              src="/art/crew/hero-top-lamp.webp"
              alt=""
              width={304}
              height={566}
              loading="eager"
              decoding="sync"
              className="relative z-10 block h-auto w-full select-none"
              draggable={false}
            />
          </div>
        </div>

        {/* Top-right floating wooden workshop shelf with Pip the Debug Owlet */}
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, delay: 0.15 }}
          className="absolute right-[clamp(14px,3.2vw,68px)] top-[clamp(12px,2vw,30px)] hidden w-[178px] lg:block xl:w-[clamp(230px,21.5vw,306px)]"
        >
          <img
            src="/art/crew/hero-top-shelf.webp"
            alt=""
            width={608}
            height={283}
            loading="eager"
            decoding="sync"
            className="block h-auto w-full select-none"
            draggable={false}
          />
        </motion.div>

        {/* Bottom-right vintage CRT/server nook, glowing lamp, fern & Bolt with patch cable */}
        <div className="absolute bottom-4 right-[clamp(14px,3.2vw,68px)] hidden w-[176px] lg:block xl:w-[clamp(220px,20vw,286px)]">
          <div className="relative">
            <div
              className="animate-lantern-glow absolute left-[52%] top-[24%] h-16 w-16 rounded-full"
              style={{
                background:
                  "radial-gradient(circle, rgba(244, 219, 146, 0.72) 0%, transparent 72%)",
              }}
            />
            <img
              src="/art/crew/hero-desk-corner.webp"
              alt=""
              width={568}
              height={499}
              loading="eager"
              decoding="sync"
              className="relative z-10 block h-auto w-full select-none"
              draggable={false}
            />
          </div>
        </div>
      </div>

      {/* Bottom-left interactive Bramble the Engineer Bear */}
      <motion.div
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.25 }}
        className="absolute bottom-4 left-[clamp(16px,3.5vw,72px)] z-20 hidden w-[132px] lg:block xl:w-[clamp(156px,14vw,196px)]"
      >
        <Mascot variant="bramble" interactive eager />
      </motion.div>

      {/* Vertically Centered Editorial Hero Copy (safe open middle lane on 1024px+ laptops) */}
      <div className="relative z-10 mx-auto w-full max-w-[600px] text-center xl:max-w-[860px]">
        <motion.h1
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55 }}
          className="font-display text-ink"
        >
          <span className="block text-[clamp(1.45rem,2.9vw,2.45rem)] font-medium leading-[1.2] tracking-[-0.02em] text-ink/75">
            I build the
          </span>

          <span
            className="my-1 block text-[clamp(2.45rem,11vw,5.75rem)] font-semibold leading-[1.06] tracking-[-0.035em] text-accent sm:text-[clamp(3rem,6.8vw,5.75rem)]"
            style={{ clipPath: "inset(-12% -8% -22% -8%)" }}
          >
            <AnimatePresence mode="wait">
              <motion.span
                key={heroWords[wordIdx]}
                initial={{ rotateX: -65, y: 18, opacity: 0 }}
                animate={{ rotateX: 0, y: 0, opacity: 1 }}
                exit={{ rotateX: 65, y: -18, opacity: 0 }}
                transition={{ duration: 0.34, ease: [0.22, 1, 0.36, 1] }}
                className="inline-block whitespace-nowrap"
              >
                {heroWords[wordIdx]}
              </motion.span>
            </AnimatePresence>
          </span>

          <span className="block text-balance text-[clamp(1.65rem,3.1vw,2.6rem)] font-medium leading-[1.2] tracking-[-0.02em] text-ink sm:whitespace-nowrap">
            everything else runs on.
          </span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.1 }}
          className="mx-auto mt-5 max-w-[740px] text-balance text-[clamp(1rem,1.35vw,1.1rem)] leading-[1.62] text-muted"
        >
          Hey, I&apos;m {profile.name} — a Backend, Systems &amp; DevOps&nbsp;Engineer shipping Go
          microservices, native C++&nbsp;tools, and Kubernetes infrastructure that stays fast under
          load.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.18 }}
          className="mt-6 flex flex-col items-center justify-center gap-3 sm:flex-row sm:flex-wrap sm:gap-4"
        >
          <a
            href="#projects"
            className="group relative inline-flex h-[50px] w-full max-w-[290px] items-center justify-between gap-3 overflow-hidden rounded-[12px] bg-ink pl-4 pr-2 font-sans text-[14.5px] font-semibold text-on-ink shadow-[0_12px_26px_-14px_rgba(30,45,74,0.6)] transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-[2px] hover:shadow-[0_16px_30px_-12px_rgba(184,90,31,0.5)] active:translate-y-0 active:scale-[0.98] focus:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-paper sm:w-auto sm:max-w-none"
          >
            <span
              aria-hidden="true"
              className="pointer-events-none absolute right-[11px] top-1/2 h-[28px] w-[28px] -translate-y-1/2 rounded-[7px] bg-accent transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[18] group-hover:rounded-full"
            />
            <span className="relative z-10 inline-flex items-center gap-2.5">
              <span
                aria-hidden="true"
                className="hero-cta-prompt font-mono text-[14px] font-bold text-[#fbdcae] transition-transform duration-300 group-hover:scale-110"
              >
                $
              </span>
              <span className="relative grid h-[22px] overflow-hidden text-center leading-[22px]">
                <span className="col-start-1 row-start-1 whitespace-nowrap transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:-translate-y-full">
                  See what I&apos;ve built
                </span>
                <span
                  aria-hidden="true"
                  className="col-start-1 row-start-1 translate-y-full whitespace-nowrap font-mono text-[13.5px] font-semibold transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-y-0"
                >
                  cd ./projects
                </span>
              </span>
            </span>
            <span className="hero-cta-badge relative z-10 flex h-[34px] w-[34px] shrink-0 items-center justify-center rounded-[8px] bg-[#fbdcae] text-ink transition-all duration-300 group-hover:rounded-full group-hover:bg-[#fffdf9] group-hover:text-accent">
              <svg
                className="h-[15px] w-[15px] -rotate-45 transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-y-[1px] group-hover:rotate-0"
                viewBox="0 0 16 16"
                fill="none"
                aria-hidden="true"
              >
                <path
                  d="M8 2.75v10m0 0L4 8.75m4 4 4-4"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </span>
          </a>

          <a
            href={profile.resumeUrl}
            download
            className="group relative inline-flex h-[50px] w-full max-w-[290px] items-center justify-between gap-3 overflow-hidden rounded-[12px] border border-ink/20 bg-[#fffdf9] pl-4 pr-2 font-sans text-[14.5px] font-semibold text-ink shadow-[0_8px_20px_-14px_rgba(30,45,74,0.32)] transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-[2px] hover:border-accent/40 hover:shadow-[0_14px_26px_-14px_rgba(184,90,31,0.36)] active:translate-y-0 active:scale-[0.98] focus:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-paper sm:w-auto sm:max-w-none"
          >
            <span
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 -translate-x-full bg-[#faeedc] transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-0"
            />
            <span className="relative z-10 inline-flex items-center gap-2.5">
              <span
                aria-hidden="true"
                className="font-mono text-[15px] font-bold text-accent transition-transform duration-300 group-hover:scale-110"
              >
                ~
              </span>
              <span className="relative grid h-[22px] overflow-hidden text-center leading-[22px]">
                <span className="col-start-1 row-start-1 whitespace-nowrap transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:-translate-y-full">
                  Download resume
                </span>
                <span
                  aria-hidden="true"
                  className="col-start-1 row-start-1 translate-y-full whitespace-nowrap font-mono text-[13.5px] font-semibold text-ink transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-y-0"
                >
                  ./resume.pdf
                </span>
              </span>
            </span>
            <span className="relative z-10 flex h-[34px] w-[34px] shrink-0 items-center justify-center rounded-[8px] bg-[#f1ede4] text-accent transition-all duration-300 group-hover:rounded-full group-hover:bg-accent group-hover:text-on-ink">
              <svg
                className="h-[15px] w-[15px] overflow-visible"
                viewBox="0 0 14 14"
                fill="none"
                aria-hidden="true"
              >
                <path
                  d="M7 1.75v6.5m0 0L4.4 5.65M7 8.25l2.6-2.6"
                  stroke="currentColor"
                  strokeWidth="1.75"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-y-[1.75px]"
                />
                <path
                  d="M2.5 11.75h9"
                  stroke="currentColor"
                  strokeWidth="1.75"
                  strokeLinecap="round"
                  className="opacity-70 transition-opacity duration-200 group-hover:opacity-100"
                />
              </svg>
            </span>
          </a>
        </motion.div>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.25 }}
          className="mt-4 text-sm text-muted"
        >
          Backend &amp; DevOps @ SUJU Digital · VIT &apos;26 · Gorakhpur, India
        </motion.p>

        {/* Visible Social Media Icon Row */}
        <motion.div
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="mt-3"
        >
          <SocialIcons variant="pill" includeEmail />
        </motion.div>

        {/* Mobile / Tablet Scenery Preview */}
        <div className="mt-9 flex items-end justify-center gap-4 lg:hidden">
          <div className="w-28 sm:w-36">
            <Mascot variant="bramble" interactive eager />
          </div>
          <img
            src="/art/crew/hero-desk-corner.webp"
            alt=""
            width={568}
            height={499}
            loading="eager"
            decoding="sync"
            className="h-auto w-40 select-none sm:w-48"
            draggable={false}
          />
        </div>
      </div>
    </section>
  );
}
