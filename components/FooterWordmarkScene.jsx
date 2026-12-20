"use client";

import React from "react";

/**
 * Chapter 9 — Grounded footer wordmark scene.
 * Normal static terracotta dot on "ashish.", CRT/server nook & Bolt on the left,
 * and Bramble & Bolt cleanly seated at the PCB workbench on the right (no floating
 * wobble). Ready to swap directly to the seamless hand-painted Nano Banana
 * "fix PCB -> wipe sweat -> back to PCB" sprite strip once quota resets (~17:48 IST).
 */
export default function FooterWordmarkScene() {
  return (
    <div className="footer-stage relative w-full overflow-x-clip px-[clamp(20px,5vw,72px)] pb-[clamp(26px,3.2vw,44px)] pt-[clamp(64px,9vw,124px)]">
      <div className="relative mx-auto flex max-w-[1440px] flex-wrap items-end justify-between gap-6">
        {/* Left & Center: CRT/Server Nook + Giant "ashish." Wordmark */}
        <div className="flex items-end">
          <div
            className="pointer-events-none relative hidden shrink-0 self-end pb-1 md:block"
            aria-hidden="true"
          >
            <div
              className="animate-lantern-glow absolute left-[52%] top-[24%] h-12 w-12 rounded-full"
              style={{
                background:
                  "radial-gradient(circle, rgba(244, 219, 146, 0.78) 0%, transparent 72%)",
              }}
            />
            <img
              src="/art/crew/hero-desk-corner.webp"
              alt=""
              width={568}
              height={499}
              loading="lazy"
              decoding="async"
              className="relative z-10 block h-auto w-[clamp(118px,12.5vw,178px)] select-none"
              draggable={false}
            />
          </div>

          <span
            className="block select-none font-wordmark text-[clamp(3.6rem,16.8cqw,15.5rem)] font-semibold lowercase leading-[0.76] tracking-[-0.04em] md:ml-[clamp(10px,1.8vw,28px)]"
            style={{ color: "#e8dfc8" }}
          >
            ashish<span className="text-accent">.</span>
          </span>
        </div>

        {/* Right: Bramble & Bolt seated cleanly at the motherboard workbench */}
        <div className="pointer-events-none ml-auto shrink-0 self-end" aria-hidden="true">
          <img
            src="/art/crew/bramble-motherboard.webp"
            alt=""
            width={548}
            height={485}
            loading="lazy"
            decoding="async"
            className="block h-auto w-[clamp(192px,20vw,286px)] select-none"
            draggable={false}
          />
        </div>
      </div>
    </div>
  );
}
