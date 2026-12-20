"use client";

import React, { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";
import { flushSync } from "react-dom";
import { AnimatePresence, motion } from "motion/react";
import { profile } from "@/data/portfolio";
import SocialIcons from "./SocialIcons";

const NAV_LINKS = [
  { label: "About", href: "#about", id: "about" },
  { label: "Projects", href: "#projects", id: "projects" },
  { label: "Open Source", href: "#open-source", id: "open-source" },
  { label: "Experience", href: "#experience", id: "experience" },
  { label: "Systems", href: "#capabilities", id: "capabilities" },
];

export default function HeaderNav() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [isBrown, setIsBrown] = useState(false);
  const [activeId, setActiveId] = useState("");
  const [hoveredId, setHoveredId] = useState(null);
  const [marker, setMarker] = useState({ left: 0, width: 0, visible: false, instant: true });
  const navRef = useRef(null);
  const linkRefs = useRef({});
  const wasVisibleRef = useRef(false);
  const themeAnimatingRef = useRef(false);

  useEffect(() => {
    setIsBrown(document.documentElement.classList.contains("theme-brown"));
  }, []);

  const toggleTheme = (e) => {
    if (themeAnimatingRef.current) return;
    const next = !isBrown;
    const root = document.documentElement;

    const applyTheme = () => {
      flushSync(() => setIsBrown(next));
      root.classList.toggle("theme-brown", next);
    };

    const persistTheme = () => {
      try {
        localStorage.setItem("theme", next ? "brown" : "light");
      } catch {}
    };

    const reducedMotion = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
    const isMobileLike =
      window.innerWidth < 768 ||
      Boolean(window.matchMedia?.("(pointer: coarse)").matches);

    if (typeof document.startViewTransition !== "function" || reducedMotion) {
      applyTheme();
      persistTheme();
      return;
    }

    // Exact origin point at the center of the clicked moon/sun button
    const btn = e?.currentTarget;
    const rect = btn?.getBoundingClientRect();
    const x = Math.round(rect ? rect.left + rect.width / 2 : window.innerWidth / 2);
    const y = Math.round(rect ? rect.top + rect.height / 2 : 36);
    const maxRadius = Math.ceil(
      Math.hypot(Math.max(x, window.innerWidth - x), Math.max(y, window.innerHeight - y))
    );

    themeAnimatingRef.current = true;
    root.classList.add("is-theme-switching");

    let vt;
    try {
      vt = document.startViewTransition(() => {
        applyTheme();
      });
    } catch {
      root.classList.remove("is-theme-switching");
      themeAnimatingRef.current = false;
      applyTheme();
      persistTheme();
      return;
    }

    vt.ready
      .then(() => {
        // Mobile GPUs (120Hz OLED / Brave Android) stay silky with pure opacity fade;
        // desktop gets the circular Lamplight Eclipse clip-path reveal.
        if (isMobileLike) {
          root.animate(
            { opacity: [0, 1] },
            {
              duration: 240,
              easing: "cubic-bezier(0.22, 1, 0.36, 1)",
              pseudoElement: "::view-transition-new(root)",
            }
          );
          return;
        }
        root.animate(
          {
            clipPath: [
              `circle(0px at ${x}px ${y}px)`,
              `circle(${maxRadius}px at ${x}px ${y}px)`,
            ],
          },
          {
            duration: 520,
            easing: "cubic-bezier(0.32, 0.72, 0, 1)",
            pseudoElement: "::view-transition-new(root)",
          }
        );
      })
      .catch(() => {});

    vt.finished
      .catch(() => {})
      .finally(() => {
        root.classList.remove("is-theme-switching");
        themeAnimatingRef.current = false;
        persistTheme();
      });
  };

  // Measure the active/hovered link directly inside <nav> (no sticky layoutId bugs)
  const measureMarker = useCallback((id) => {
    const el = id ? linkRefs.current[id] : null;
    if (!id || !el) {
      wasVisibleRef.current = false;
      setMarker((prev) => (prev.visible ? { ...prev, visible: false, instant: false } : prev));
      return;
    }

    const left = el.offsetLeft + 6;
    const width = Math.max(el.offsetWidth - 12, 0);
    const shouldSnap = !wasVisibleRef.current;
    wasVisibleRef.current = true;
    setMarker({ left, width, visible: true, instant: shouldSnap });
  }, []);

  useEffect(() => {
    let rafId = 0;

    const getScrollTop = () =>
      window.scrollY || window.pageYOffset || document.documentElement.scrollTop || 0;

    const updateActive = () => {
      rafId = 0;
      const y = getScrollTop();
      setScrolled(y > 14);

      const probe = Math.min(Math.max(window.innerHeight * 0.35, 160), 300);

      // Clear highlight completely whenever we are back on the first page (Hero)
      const aboutEl = document.getElementById(NAV_LINKS[0].id);
      if (y < 80 || (aboutEl && aboutEl.getBoundingClientRect().top > probe)) {
        setActiveId("");
        return;
      }

      let current = "";
      for (const item of NAV_LINKS) {
        const el = document.getElementById(item.id);
        if (!el) continue;
        if (el.getBoundingClientRect().top <= probe) {
          current = item.id;
        }
      }

      // Near the bottom of the page, highlight the final nav section
      const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
      if (maxScroll > 0 && y >= maxScroll - 60) {
        current = NAV_LINKS[NAV_LINKS.length - 1].id;
      }

      setActiveId(current);
    };

    const onScroll = () => {
      // Clear sticky mouse hover while scrolling so the highlighter never stays trapped on one link
      setHoveredId((prev) => (prev !== null ? null : prev));
      if (!rafId) rafId = window.requestAnimationFrame(updateActive);
    };

    updateActive();
    const settleTimer = window.setTimeout(updateActive, 200);
    window.addEventListener("scroll", onScroll, { passive: true });
    document.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    window.addEventListener("hashchange", updateActive, { passive: true });

    return () => {
      window.clearTimeout(settleTimer);
      window.removeEventListener("scroll", onScroll);
      document.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      window.removeEventListener("hashchange", updateActive);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, []);

  const highlightedId = hoveredId || activeId;

  useLayoutEffect(() => {
    measureMarker(highlightedId);
  }, [highlightedId, measureMarker]);

  useEffect(() => {
    const onResize = () => measureMarker(highlightedId);
    window.addEventListener("resize", onResize, { passive: true });
    if (document.fonts?.ready) {
      document.fonts.ready.then(onResize).catch(() => {});
    }
    return () => window.removeEventListener("resize", onResize);
  }, [highlightedId, measureMarker]);

  return (
    <header
      className={`sticky top-0 z-40 h-[72px] transition-all duration-200 backdrop-blur-[16px] backdrop-saturate-[1.4] ${
        scrolled
          ? "bg-paper/90 shadow-[0_1px_16px_rgba(30,45,74,0.08)]"
          : "bg-paper/80"
      }`}
    >
      <div className="mx-auto grid h-full max-w-[1440px] grid-cols-2 items-center px-4 sm:px-[clamp(20px,5vw,72px)] lg:grid-cols-[1fr_auto_1fr]">
        <a
          href="#"
          onClick={() => {
            setHoveredId(null);
            setActiveId("");
          }}
          className="inline-flex w-fit items-baseline font-wordmark text-[26px] font-semibold lowercase tracking-tight text-ink transition-opacity hover:opacity-75 sm:text-[30px]"
        >
          <span>ashish</span>
          <span className="text-accent">.</span>
        </a>

        {/* Direct DOM-measured gliding highlighter (desktop lg+ to prevent cramped tablet nav) */}
        <nav
          ref={navRef}
          className="relative hidden items-center justify-self-center gap-1 lg:flex"
          aria-label="Site"
          onMouseLeave={() => setHoveredId(null)}
        >
          <motion.span
            aria-hidden="true"
            initial={false}
            animate={{
              opacity: marker.visible ? 1 : 0,
              x: marker.left,
              width: marker.width,
              scaleX: marker.visible ? 1 : 0.72,
              rotate: -0.8,
            }}
            transition={
              marker.instant
                ? {
                    x: { duration: 0 },
                    width: { duration: 0 },
                    opacity: { duration: 0.18 },
                    scaleX: { duration: 0.18 },
                  }
                : {
                    x: { type: "spring", stiffness: 420, damping: 34 },
                    width: { type: "spring", stiffness: 420, damping: 34 },
                    opacity: { duration: 0.16 },
                    scaleX: { duration: 0.18 },
                  }
            }
            className="pointer-events-none absolute bottom-[7px] left-0 h-[10px] rounded-[3px] bg-[#fbdcae]"
          />

          {NAV_LINKS.map((item) => {
            const isHighlighted = highlightedId === item.id;
            const isCurrent = activeId === item.id;
            return (
              <a
                key={item.href}
                href={item.href}
                ref={(el) => {
                  linkRefs.current[item.id] = el;
                }}
                onMouseEnter={() => setHoveredId(item.id)}
                onClick={() => {
                  setHoveredId(null);
                  setActiveId(item.id);
                }}
                className={`relative px-3.5 py-2 font-sans text-[14.5px] font-semibold transition-colors duration-200 ${
                  isHighlighted || isCurrent ? "text-ink" : "text-ink/70 hover:text-ink"
                }`}
              >
                <span className="relative z-10 whitespace-nowrap">{item.label}</span>
              </a>
            );
          })}
        </nav>

        <div className="flex items-center justify-self-end gap-3">
          {/* Warm Espresso Brown / Paper theme toggle with spinning moon <-> sun morph */}
          <button
            type="button"
            onClick={toggleTheme}
            aria-label={isBrown ? "Switch to light paper mode" : "Switch to brown dark mode"}
            title={isBrown ? "Light paper mode" : "Brown dark mode"}
            className="relative inline-flex h-[36px] w-[36px] shrink-0 items-center justify-center overflow-hidden rounded-full border border-ink/20 bg-paper-card text-ink transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-[1px] hover:border-accent/50 hover:text-accent active:scale-[0.9] focus:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-paper"
          >
            <AnimatePresence mode="wait" initial={false}>
              {isBrown ? (
                <motion.svg
                  key="sun"
                  initial={{ rotate: -140, scale: 0.35, opacity: 0 }}
                  animate={{ rotate: 0, scale: 1, opacity: 1 }}
                  exit={{ rotate: 140, scale: 0.35, opacity: 0 }}
                  transition={{ duration: 0.28, ease: [0.32, 0.72, 0, 1] }}
                  className="h-[16px] w-[16px] text-ochre"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <circle cx="12" cy="12" r="4.2" />
                  <path d="M12 2.5v2.2M12 19.3v2.2M4.9 4.9l1.6 1.6M17.5 17.5l1.6 1.6M2.5 12h2.2M19.3 12h2.2M4.9 19.1l1.6-1.6M17.5 6.5l1.6-1.6" />
                </motion.svg>
              ) : (
                <motion.svg
                  key="moon"
                  initial={{ rotate: 140, scale: 0.35, opacity: 0 }}
                  animate={{ rotate: 0, scale: 1, opacity: 1 }}
                  exit={{ rotate: -140, scale: 0.35, opacity: 0 }}
                  transition={{ duration: 0.28, ease: [0.32, 0.72, 0, 1] }}
                  className="h-[15px] w-[15px]"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M20.5 14.5A8.5 8.5 0 0 1 9.5 3.5a8.5 8.5 0 1 0 11 11Z" />
                </motion.svg>
              )}
            </AnimatePresence>
          </button>

          {/* Resume — Tactile stacked paper slip with a terracotta paperclip */}
          <a
            href={profile.resumeUrl}
            download
            className="group relative hidden h-[36px] items-center rounded-[6px] focus:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-paper sm:inline-flex"
          >
            <span
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 rounded-[6px] border border-ink/15 bg-[#e8e0d2] transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] rotate-[2.5deg] translate-x-[2px] translate-y-[2.5px] group-hover:rotate-[5.5deg] group-hover:translate-x-[4px] group-hover:translate-y-[3.5px] group-active:rotate-[2deg] group-active:translate-x-[1px] group-active:translate-y-[1px]"
            />

            <span className="relative z-10 inline-flex h-full items-center gap-2 rounded-[6px] border border-ink/20 bg-[#fffdf9] pl-4 pr-3.5 font-sans text-[13.5px] font-semibold text-ink shadow-[0_1px_2px_rgba(30,45,74,0.06)] transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:-translate-x-[0.5px] group-hover:-translate-y-[1.5px] group-hover:border-ink/35 group-hover:bg-[#fffaf0] group-active:translate-x-0 group-active:translate-y-0">
              <span>Resume</span>
              <svg
                className="h-[14px] w-[14px] overflow-visible text-accent"
                viewBox="0 0 14 14"
                fill="none"
                aria-hidden="true"
              >
                <path
                  d="M7 1.75v6.5m0 0L4.4 5.65M7 8.25l2.6-2.6"
                  stroke="currentColor"
                  strokeWidth="1.65"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-y-[1.75px]"
                />
                <path
                  d="M2.5 11.75h9"
                  stroke="currentColor"
                  strokeWidth="1.65"
                  strokeLinecap="round"
                  className="opacity-70 transition-opacity duration-200 group-hover:opacity-100"
                />
              </svg>
            </span>

            <svg
              aria-hidden="true"
              viewBox="0 0 14 22"
              fill="none"
              className="pointer-events-none absolute -top-[7px] left-[5px] z-20 h-[17px] w-[11px] -rotate-[8deg] text-accent transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:-translate-y-[1.5px] group-hover:-rotate-[13deg]"
            >
              <path
                d="M10.5 7.5v8.5a3.5 3.5 0 0 1-7 0V5.5a2.25 2.25 0 0 1 4.5 0v9a1 1 0 0 1-2 0V8"
                stroke="currentColor"
                strokeWidth="1.75"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </a>

          {/* Say hello — Deep navy ink stamp pill with rising terracotta fill & flying paper plane */}
          <a
            href="#contact"
            className="group relative hidden h-[38px] items-center gap-2 overflow-hidden rounded-full bg-ink pl-4 pr-3.5 font-sans text-[13.5px] font-semibold text-on-ink shadow-[0_8px_18px_-10px_rgba(30,45,74,0.55)] transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-[1.5px] hover:shadow-[0_10px_22px_-8px_rgba(184,90,31,0.5)] active:translate-y-0 active:scale-[0.97] focus:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-paper sm:inline-flex"
          >
            <span
              aria-hidden="true"
              className="pointer-events-none absolute -left-[30%] top-[104%] h-[300%] w-[160%] rounded-[50%] bg-accent transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:-translate-y-[62%]"
            />

            <span className="relative z-10 inline-flex items-center gap-2">
              <span className="say-hello-dot h-[6px] w-[6px] rounded-full bg-[#fbdcae] transition-transform duration-300 group-hover:scale-125" />
              <span className="relative grid h-[18px] overflow-hidden text-center leading-[18px]">
                <span className="col-start-1 row-start-1 whitespace-nowrap transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:-translate-y-full">
                  Say hello
                </span>
                <span
                  aria-hidden="true"
                  className="col-start-1 row-start-1 translate-y-full whitespace-nowrap transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-y-0"
                >
                  Let&apos;s talk
                </span>
              </span>
              <span className="relative inline-flex h-[14px] w-[14px] items-center justify-center overflow-hidden">
                <svg
                  className="h-[14px] w-[14px] transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:-translate-y-[15px] group-hover:translate-x-[15px]"
                  viewBox="0 0 16 16"
                  fill="none"
                  aria-hidden="true"
                >
                  <path
                    d="M14.2 1.8 7.1 8.9m7.1-7.1-4.5 12.4-2.6-5.3-5.3-2.6L14.2 1.8Z"
                    stroke="currentColor"
                    strokeWidth="1.45"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
                <svg
                  className="absolute h-[14px] w-[14px] -translate-x-[15px] translate-y-[15px] transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-0 group-hover:translate-y-0"
                  viewBox="0 0 16 16"
                  fill="none"
                  aria-hidden="true"
                >
                  <path
                    d="M14.2 1.8 7.1 8.9m7.1-7.1-4.5 12.4-2.6-5.3-5.3-2.6L14.2 1.8Z"
                    stroke="currentColor"
                    strokeWidth="1.45"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </span>
            </span>
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-ink/20 bg-[#fffdf9]/80 text-ink transition hover:border-ink/40 lg:hidden"
            aria-label="Toggle navigation menu"
            aria-expanded={mobileOpen}
          >
            <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              {mobileOpen ? (
                <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" d="M4 7h16M4 12h16M4 17h16" />
              )}
            </svg>
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="max-h-[calc(100svh-72px)] overflow-y-auto border-b border-line bg-paper px-5 py-4 shadow-lg lg:hidden">
          <nav className="flex flex-col gap-1">
            {NAV_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="rounded-lg px-3 py-2.5 text-base font-semibold text-ink hover:bg-[#11120f]/5"
              >
                {item.label}
              </a>
            ))}
            <div className="mt-3 flex gap-3 border-t border-line pt-4">
              <a
                href={profile.resumeUrl}
                download
                onClick={() => setMobileOpen(false)}
                className="relative inline-flex flex-1 items-center justify-center gap-1.5 rounded-[6px] border border-ink/20 bg-[#fffdf9] py-2.5 text-sm font-semibold text-ink shadow-[2px_2px_0_#e8e0d2]"
              >
                <span>Resume</span>
                <span className="text-accent" aria-hidden="true">↓</span>
              </a>
              <a
                href="#contact"
                onClick={() => setMobileOpen(false)}
                className="inline-flex flex-1 items-center justify-center gap-2 rounded-full bg-ink py-2.5 text-sm font-semibold text-on-ink"
              >
                <span className="say-hello-dot h-1.5 w-1.5 rounded-full bg-[#fbdcae]" />
                <span>Say hello</span>
              </a>
            </div>
            <div className="mt-4 flex justify-center border-t border-line/70 pt-3">
              <SocialIcons variant="pill" includeEmail />
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
