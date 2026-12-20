"use client";

import React, { useState } from "react";
import Mascot from "./Mascot";
import FooterWordmarkScene from "./FooterWordmarkScene";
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
      <div className="relative px-[clamp(20px,5vw,72px)] pb-4 pt-6 text-center">
        <p className="mx-auto max-w-4xl text-balance font-display text-[clamp(1.45rem,2.4vw,2.1rem)] font-semibold leading-[1.22] tracking-[-0.025em] text-ink">
          Cranky backend, tangled system, or a wild OSS idea?{" "}
          <span className="statement-mark">Let&apos;s talk</span> before it pages someone.
        </p>
      </div>

      {/* Main 2-Column Footer Area (autter.dev 5fr / 7fr grid) */}
      <div className="relative mx-auto grid max-w-[1440px] gap-12 px-4 pb-10 pt-[clamp(40px,6vw,84px)] sm:px-[clamp(20px,5vw,72px)] lg:grid-cols-[5fr_7fr] lg:gap-[clamp(36px,5vw,80px)]">
        {/* Left: Bramble Dispatch Counter + Compact Contact Form */}
        <div className="grid items-start gap-5 sm:grid-cols-[124px_1fr]">
          <div className="mx-auto flex w-28 flex-col items-center sm:mx-0 sm:w-full">
            <Mascot variant="dispatch" interactive />
          </div>

          <div className="min-w-0">
            <h2 className="font-display text-[clamp(1.65rem,2.3vw,2.1rem)] font-semibold leading-[1.1] tracking-[-0.025em] text-ink">
              Send a quick dispatch
            </h2>
            <p className="mt-3 max-w-[400px] text-[0.96rem] leading-[1.55] text-ink-soft/80">
              Drop a message straight to my inbox, or write anytime to{" "}
              <a
                href={`mailto:${profile.email}`}
                className="font-medium text-ink underline decoration-line-strong underline-offset-4 hover:decoration-ink"
              >
                {profile.email}
              </a>
              .
            </p>

            <form onSubmit={handleSubmit} className="mt-5 max-w-[430px] space-y-2.5">
              <div className="flex flex-col gap-2.5 sm:flex-row">
                <input
                  type="email"
                  name="email"
                  required
                  placeholder="you@domain.com"
                  className="min-w-0 flex-1 rounded-lg border border-line-strong bg-white px-3.5 py-2.5 text-[0.95rem] text-ink placeholder:text-muted focus:border-ink focus:outline-none focus:ring-2 focus:ring-accent/40"
                />
                <button
                  type="submit"
                  disabled={status.state === "sending"}
                  className="shrink-0 rounded-lg bg-accent px-5 py-2.5 text-[0.95rem] font-semibold text-on-ink transition hover:brightness-110 disabled:opacity-60"
                >
                  {status.state === "sending" ? "Sending..." : "Send"}
                </button>
              </div>
              <input
                type="text"
                name="name"
                required
                placeholder="Your name"
                className="w-full rounded-lg border border-line-strong bg-white px-3.5 py-2 text-[0.9rem] text-ink placeholder:text-muted focus:border-ink focus:outline-none focus:ring-2 focus:ring-accent/40"
              />
              <textarea
                name="message"
                rows={2}
                required
                placeholder="Tell me what you're building..."
                className="w-full rounded-lg border border-line-strong bg-white px-3.5 py-2 text-[0.9rem] text-ink placeholder:text-muted focus:border-ink focus:outline-none focus:ring-2 focus:ring-accent/40"
              />
              {status.message && (
                <p className="text-sm font-medium text-ink">{status.message}</p>
              )}
            </form>
          </div>
        </div>

        {/* Right: 4-Column Link Directory + Corner Crate Vignette */}
        <div className="relative flex flex-col justify-between">
          <div className="grid grid-cols-2 gap-8 sm:grid-cols-4 sm:gap-6">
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

          {/* Minimal Social Icons */}
          <ul className="flex items-center gap-3.5 text-ink/70">
            <li>
              <a
                href="https://github.com/DrDead0"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub"
                className="inline-flex transition hover:text-accent"
              >
                <svg className="h-[17px] w-[17px]" fill="currentColor" viewBox="0 0 24 24">
                  <path
                    fillRule="evenodd"
                    d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"
                    clipRule="evenodd"
                  />
                </svg>
              </a>
            </li>
            <li>
              <a
                href="https://www.linkedin.com/in/ashish0x/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="inline-flex transition hover:text-accent"
              >
                <svg className="h-[17px] w-[17px]" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
                </svg>
              </a>
            </li>
            <li>
              <a
                href="https://x.com/I_Am_Mr_Ashu"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="X (Twitter)"
                className="inline-flex transition hover:text-accent"
              >
                <svg className="h-[17px] w-[17px]" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                </svg>
              </a>
            </li>
          </ul>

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
