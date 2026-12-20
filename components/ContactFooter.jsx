"use client";

import React, { useState } from "react";
import Mascot from "./Mascot";
import FooterWordmarkScene from "./FooterWordmarkScene";
import SocialIcons from "./SocialIcons";
import { profile } from "@/data/portfolio";

export default function ContactFooter() {
  const [status, setStatus] = useState({ state: "idle", message: "" });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus({ state: "sending", message: "Sending..." });

    const formData = new FormData(e.target);
    formData.append("access_key", profile.web3formsKey);

    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        body: formData,
      });
      const data = await response.json();

      if (data.success) {
        setStatus({ state: "success", message: "Thanks! Note delivered." });
        e.target.reset();
      } else {
        setStatus({
          state: "error",
          message: data.message || "Could not send right now.",
        });
      }
    } catch {
      setStatus({
        state: "error",
        message: "Network error. Feel free to email directly.",
      });
    }
  };

  return (
    <footer
      id="contact"
      className="scroll-mt-20 overflow-x-clip bg-paper text-ink"
    >
      {/* Top Editorial Strapline */}
      <div className="relative px-4 pb-4 pt-6 text-center sm:px-[clamp(20px,5vw,72px)]">
        <p className="mx-auto max-w-[1380px] text-balance font-display text-[clamp(1.35rem,2.35vw,2.28rem)] font-semibold leading-[1.2] tracking-[-0.025em] text-ink lg:whitespace-nowrap">
          Cranky backend, tangled system, or wild idea?{" "}
          <span className="statement-mark">Let&apos;s talk</span> before 3 AM.
        </p>
      </div>

      {/* Main 2-Column Footer Area (autter.dev 5fr / 7fr grid) */}
      <div className="relative mx-auto grid max-w-[1440px] gap-12 px-4 pb-10 pt-[clamp(40px,6vw,84px)] sm:px-[clamp(20px,5vw,72px)] lg:grid-cols-[5fr_7fr] lg:gap-[clamp(36px,5vw,80px)]">
        {/* Left: Bramble Dispatch Counter + Compact Contact Form */}
        <div className="grid items-start gap-5 sm:grid-cols-[124px_1fr]">
          <div className="mx-auto flex w-24 flex-col items-center sm:mx-0 sm:w-full">
            <Mascot variant="dispatch" interactive />
          </div>

          <div className="min-w-0">
            <h2 className="font-display text-[clamp(1.65rem,2.3vw,2.1rem)] font-semibold leading-[1.1] tracking-[-0.025em] text-ink">
              Send a quick dispatch
            </h2>
            <p className="mt-3 max-w-[420px] text-[0.95rem] leading-[1.55] text-ink-soft/80">
              Drop a message straight to my inbox, or write anytime to{" "}
              <a
                href={`mailto:${profile.email}`}
                className="font-medium text-ink underline decoration-line-strong underline-offset-4 hover:decoration-ink"
              >
                {profile.email}
              </a>
              .
            </p>

            <form onSubmit={handleSubmit} className="mt-5 w-full space-y-2.5 sm:max-w-[430px]">
              <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                <input
                  type="text"
                  name="name"
                  required
                  placeholder="Your name"
                  className="min-w-0 w-full rounded-lg border border-line-strong bg-white px-3.5 py-2.5 text-base text-ink placeholder:text-muted focus:border-ink focus:outline-none focus:ring-2 focus:ring-accent/40 sm:text-[0.92rem]"
                />
                <input
                  type="email"
                  name="email"
                  required
                  placeholder="you@domain.com"
                  className="min-w-0 w-full rounded-lg border border-line-strong bg-white px-3.5 py-2.5 text-base text-ink placeholder:text-muted focus:border-ink focus:outline-none focus:ring-2 focus:ring-accent/40 sm:text-[0.92rem]"
                />
              </div>
              <textarea
                name="message"
                rows={3}
                required
                placeholder="Tell me what you're building..."
                className="w-full resize-none rounded-lg border border-line-strong bg-white px-3.5 py-2.5 text-base text-ink placeholder:text-muted focus:border-ink focus:outline-none focus:ring-2 focus:ring-accent/40 sm:text-[0.92rem]"
              />
              <div className="flex flex-col gap-2.5 pt-0.5 sm:flex-row sm:items-center sm:justify-between">
                <button
                  type="submit"
                  disabled={status.state === "sending"}
                  className="w-full shrink-0 rounded-lg bg-accent px-6 py-2.5 text-[0.95rem] font-semibold text-on-ink transition hover:brightness-110 active:scale-[0.99] disabled:opacity-60 sm:w-auto"
                >
                  {status.state === "sending" ? "Sending..." : "Send message"}
                </button>
                {status.message && (
                  <p className="text-sm font-medium text-ink">{status.message}</p>
                )}
              </div>
            </form>
          </div>
        </div>

        {/* Right: 4-Column Link Directory + Corner Crate Vignette */}
        <div className="relative flex flex-col justify-between">
          <div className="grid grid-cols-2 gap-x-6 gap-y-8 sm:grid-cols-4 sm:gap-6">
            <div>
              <h3 className="font-sans text-xs font-semibold uppercase tracking-[0.08em] text-ink/60">
                Work
              </h3>
              <ul className="mt-4 space-y-2.5 text-[0.94rem]">
                <li>
                  <a href="#projects" className="text-ink hover:text-accent">
                    Projects
                  </a>
                </li>
                <li>
                  <a href="#open-source" className="text-ink hover:text-accent">
                    Open Source
                  </a>
                </li>
                <li>
                  <a href="#experience" className="text-ink hover:text-accent">
                    Experience
                  </a>
                </li>
                <li>
                  <a href="#capabilities" className="text-ink hover:text-accent">
                    Systems
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="font-sans text-xs font-semibold uppercase tracking-[0.08em] text-ink/60">
                Open Source
              </h3>
              <ul className="mt-4 space-y-2.5 text-[0.94rem]">
                <li>
                  <a
                    href="https://github.com/Open-Source-Kigali/docksight/pull/181"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-ink hover:text-accent"
                  >
                    DockSight
                  </a>
                </li>
                <li>
                  <a
                    href="https://github.com/neondatabase/neon-js/pull/225"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-ink hover:text-accent"
                  >
                    Neon JS
                  </a>
                </li>
                <li>
                  <a
                    href="https://github.com/oblien/openship/pull/897"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-ink hover:text-accent"
                  >
                    Openship
                  </a>
                </li>
                <li>
                  <a
                    href="https://github.com/DrDead0"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-ink hover:text-accent"
                  >
                    @DrDead0
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="font-sans text-xs font-semibold uppercase tracking-[0.08em] text-ink/60">
                Profile
              </h3>
              <ul className="mt-4 space-y-2.5 text-[0.94rem]">
                <li>
                  <a href="#about" className="text-ink hover:text-accent">
                    About Me
                  </a>
                </li>
                <li>
                  <a href={profile.resumeUrl} download className="text-ink hover:text-accent">
                    Resume (PDF)
                  </a>
                </li>
                <li>
                  <span className="text-muted">VIT CSE</span>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="font-sans text-xs font-semibold uppercase tracking-[0.08em] text-ink/60">
                Connect
              </h3>
              <ul className="mt-4 space-y-2.5 text-[0.94rem]">
                {profile.socials.map((s) => (
                  <li key={s.label}>
                    <a
                      href={s.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-ink hover:text-accent"
                    >
                      {s.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="pointer-events-none mt-8 hidden justify-end sm:flex" aria-hidden="true">
            <img
              src="/art/crew/prop-tea-sketch.webp"
              alt=""
              width={468}
              height={452}
              loading="lazy"
              decoding="async"
              className="block h-auto w-[108px] select-none"
              draggable={false}
            />
          </div>
        </div>
      </div>

      {/* Giant "ashish." Wordmark Stage with Articulated Walk-and-Kick Mascot */}
      <FooterWordmarkScene />

      {/* Clean Editorial Colophon Bar */}
      <div className="mx-auto flex max-w-[1440px] flex-col items-center justify-between gap-4 px-4 pb-[max(2.25rem,env(safe-area-inset-bottom))] pt-4 font-sans text-[13px] text-muted sm:flex-row sm:px-[clamp(20px,5vw,72px)]">
        <p>
          © {new Date().getFullYear()} <span className="font-semibold text-ink">{profile.name}</span> · Gorakhpur, India
        </p>

        <div className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2">
          <a href={`mailto:${profile.email}`} className="text-ink-soft transition hover:text-accent">
            {profile.email}
          </a>

          {/* Minimal Social Icons (GitHub, LinkedIn, X, Instagram) */}
          <SocialIcons variant="bare" />

          <a
            href="#"
            className="rounded-full bg-[#e9e3d8] px-3 py-1 text-xs font-semibold text-ink transition hover:bg-ink hover:text-on-ink"
          >
            Top ↑
          </a>
        </div>
      </div>
    </footer>
  );
}
