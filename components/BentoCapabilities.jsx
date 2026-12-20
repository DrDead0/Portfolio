"use client";

import React from "react";
import { motion } from "motion/react";

export default function BentoCapabilities() {
  return (
    <section
      id="capabilities"
      className="scroll-mt-20 bg-paper px-4 pb-[clamp(36px,4vw,60px)] pt-[clamp(44px,5.5vw,76px)] sm:px-[clamp(20px,5vw,72px)]"
    >
      <div className="mx-auto max-w-[1240px]">
        {/* Section Header with vintage open toolbox vignette */}
        <div className="mb-7 flex items-end justify-between gap-6 sm:mb-[clamp(44px,5.2vw,66px)]">
          <div>
            <h2 className="max-w-[24ch] font-display text-[clamp(1.9rem,3.3vw,2.75rem)] font-semibold leading-[1.1] tracking-[-0.025em] text-ink">
              Four engineering surfaces. Built clean from the socket up.
            </h2>
            <p className="mt-3 max-w-[54ch] text-base leading-[1.6] text-muted">
              Designing modular Go and Node.js services, low-latency C++ toolchains, and reliable
              cloud infrastructure.
            </p>
          </div>
          <div className="pointer-events-none hidden w-[112px] shrink-0 md:block lg:w-[132px]" aria-hidden="true">
            <img
              src="/art/crew/prop-toolbox.webp"
              alt=""
              width={488}
              height={450}
              loading="lazy"
              decoding="async"
              className="block h-auto w-full select-none"
              draggable={false}
            />
          </div>
        </div>

        {/* Creative 12-Col Asymmetric Bento Grid (clean Open Sans titles, custom tactile scenes, zero slop pills) */}
        <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
          {/* Card 1: Backend & gRPC Microservices (Wide 7-col) */}
          <motion.article
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            whileHover={{ y: -4, rotate: -0.75 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{ type: "spring", stiffness: 320, damping: 24 }}
            className="lg:col-span-7 flex flex-col justify-between rounded-[26px] border border-line bg-paper-card p-3.5 transition-shadow duration-300 hover:shadow-[0_18px_44px_-24px_rgba(30,45,74,0.22)]"
          >
            <div className="relative flex min-h-[152px] items-center justify-center overflow-hidden rounded-[18px] bg-[#e2efe8] p-3.5 sm:min-h-[195px] sm:p-6">
              {/* Exact SVG path-locked gRPC / Cache flow */}
              <svg viewBox="0 0 460 124" className="w-full max-w-[440px]" fill="none">
                <defs>
                  <path
                    id="grpc-top-path"
                    d="M66 62 C125 62, 132 30, 192 30 L278 30 C328 30, 332 62, 378 62"
                  />
                  <path
                    id="grpc-bottom-path"
                    d="M66 62 C125 62, 132 94, 192 94 L278 94 C328 94, 332 62, 378 62"
                  />
                </defs>

                {/* Base wires */}
                <use href="#grpc-top-path" stroke="#1e2d4a" strokeOpacity="0.22" strokeWidth="2" />
                <use href="#grpc-bottom-path" stroke="#1e2d4a" strokeOpacity="0.22" strokeWidth="2" />

                {/* Subtle flowing directional sheen */}
                <use
                  href="#grpc-top-path"
                  stroke="#b85a1f"
                  strokeOpacity="0.35"
                  strokeWidth="2"
                  strokeDasharray="6 14"
                >
                  <animate attributeName="stroke-dashoffset" from="40" to="0" dur="1.6s" repeatCount="indefinite" />
                </use>
                <use
                  href="#grpc-bottom-path"
                  stroke="#2d6a4f"
                  strokeOpacity="0.35"
                  strokeWidth="2"
                  strokeDasharray="6 14"
                >
                  <animate attributeName="stroke-dashoffset" from="40" to="0" dur="1.9s" repeatCount="indefinite" />
                </use>

                {/* Path-locked terracotta packet (top: Client -> ConnectRPC -> Postgres) */}
                <circle r="7" fill="#b85a1f" fillOpacity="0.22">
                  <animateMotion dur="2.8s" repeatCount="indefinite" keyPoints="0;1" keyTimes="0;1" calcMode="spline" keySplines="0.4 0 0.2 1">
                    <mpath href="#grpc-top-path" />
                  </animateMotion>
                </circle>
                <circle r="4.2" fill="#b85a1f">
                  <animateMotion dur="2.8s" repeatCount="indefinite" keyPoints="0;1" keyTimes="0;1" calcMode="spline" keySplines="0.4 0 0.2 1">
                    <mpath href="#grpc-top-path" />
                  </animateMotion>
                </circle>

                {/* Path-locked sage packet (bottom: Client -> Redis Cache -> Postgres) */}
                <circle r="7" fill="#2d6a4f" fillOpacity="0.2">
                  <animateMotion dur="2.8s" begin="1.4s" repeatCount="indefinite" keyPoints="0;1" keyTimes="0;1" calcMode="spline" keySplines="0.4 0 0.2 1">
                    <mpath href="#grpc-bottom-path" />
                  </animateMotion>
                </circle>
                <circle r="4.2" fill="#2d6a4f">
                  <animateMotion dur="2.8s" begin="1.4s" repeatCount="indefinite" keyPoints="0;1" keyTimes="0;1" calcMode="spline" keySplines="0.4 0 0.2 1">
                    <mpath href="#grpc-bottom-path" />
                  </animateMotion>
                </circle>

                {/* Clean nodes drawn ABOVE wires so lines tuck seamlessly underneath */}
                <rect x="12" y="44" width="66" height="36" rx="10" fill="#fffdf9" stroke="#1e2d4a" strokeOpacity="0.18" />
                <text x="45" y="66" textAnchor="middle" fill="#1e2d4a" fontSize="11.5" fontWeight="600" fontFamily="sans-serif">
                  Client
                </text>

                <rect x="188" y="12" width="94" height="36" rx="10" fill="#1e2d4a" />
                <text x="235" y="34" textAnchor="middle" fill="#f6f3ef" fontSize="11.5" fontWeight="600" fontFamily="sans-serif">
                  ConnectRPC
                </text>

                <rect x="188" y="76" width="94" height="36" rx="10" fill="#fffdf9" stroke="#1e2d4a" strokeOpacity="0.18" />
                <text x="235" y="98" textAnchor="middle" fill="#1e2d4a" fontSize="11.5" fontWeight="600" fontFamily="sans-serif">
                  Redis Cache
                </text>

                <rect x="370" y="44" width="78" height="36" rx="10" fill="#fffdf9" stroke="#1e2d4a" strokeOpacity="0.18" />
                <text x="409" y="66" textAnchor="middle" fill="#1e2d4a" fontSize="11.5" fontWeight="600" fontFamily="sans-serif">
                  Postgres
                </text>
              </svg>
            </div>

            <div className="px-3 pb-3 pt-4 sm:px-4 sm:pb-4 sm:pt-5">
              <h3 className="font-sans text-[1.15rem] font-bold tracking-tight text-ink sm:text-[1.22rem]">
                Modular Go &amp; Node.js Backends
              </h3>
              <p className="mt-1.5 text-[0.95rem] leading-[1.6] text-muted">
                REST and gRPC/ConnectRPC microservices backed by Protocol Buffers, PostgreSQL,
                MongoDB aggregation pipelines, and Redis caching.
              </p>
            </div>
          </motion.article>

          {/* Card 2: Native C++23 & Toolchains (Narrow 5-col) with peeking buddy perched on top edge */}
          <motion.article
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            whileHover={{ y: -4, rotate: 0.9 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{ type: "spring", stiffness: 320, damping: 24 }}
            className="relative lg:col-span-5 flex flex-col justify-between rounded-[26px] border border-line bg-paper-card p-3.5 transition-shadow duration-300 hover:shadow-[0_18px_44px_-24px_rgba(30,45,74,0.22)]"
          >
            <img
              src="/art/crew/pip-mail.webp"
              alt=""
              width={388}
              height={298}
              loading="lazy"
              decoding="async"
              aria-hidden="true"
              className="animate-gentle-bob pointer-events-none absolute bottom-full right-6 z-20 hidden h-auto w-[78px] translate-y-[18%] select-none lg:block xl:right-8 xl:w-[96px]"
              draggable={false}
            />
            <div className="relative flex min-h-[164px] items-center justify-center overflow-hidden rounded-[18px] bg-[#f4ebd0] p-3.5 sm:min-h-[195px] sm:p-5">
              {/* Miniature ink terminal angled cleanly on warm butter paper */}
              <div className="w-full max-w-[320px] -rotate-1 overflow-x-auto rounded-xl border border-ink/20 bg-[#1e2d4a] p-3 font-mono text-[11px] text-[#f6f3ef] shadow-md sm:p-4 sm:text-[12px]">
                <div className="mb-2.5 flex items-center gap-1.5">
                  <span className="h-2 w-2 rounded-full bg-[#e89f7c]" />
                  <span className="h-2 w-2 rounded-full bg-[#ecd58f]" />
                  <span className="h-2 w-2 rounded-full bg-[#a6d9c4]" />
                  <span className="ml-2 text-[10px] text-[#f6f3ef]/60">c++23 · stl</span>
                </div>
                <p className="text-[#ecd58f]">$ book index ./workspace</p>
                <p className="mt-1 text-[#f6f3ef]/90">→ O(1) hash map router</p>
                <p className="text-[#f6f3ef]/70">
                  → 10,400+ files indexed (&lt;2ms)
                  <motion.span
                    animate={{ opacity: [1, 1, 0, 0] }}
                    transition={{ duration: 1, repeat: Infinity, times: [0, 0.49, 0.5, 1] }}
                    className="ml-1 inline-block h-3 w-[6px] translate-y-[2px] bg-[#ecd58f]"
                  />
                </p>
              </div>
            </div>

            <div className="px-3 pb-3 pt-4 sm:px-4 sm:pb-4 sm:pt-5">
              <h3 className="font-sans text-[1.15rem] font-bold tracking-tight text-ink sm:text-[1.22rem]">
                Low-level C++23 &amp; CLI tools
              </h3>
              <p className="mt-1.5 text-[0.95rem] leading-[1.6] text-muted">
                Multithreaded desktop workspaces, RAII resource safety, filesystem indexers, and
                OS-level process managers built in C++ and CMake.
              </p>
            </div>
          </motion.article>

          {/* Card 3: Cloud, Docker & Observability (Narrow 5-col) */}
          <motion.article
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            whileHover={{ y: -4, rotate: -0.9 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{ type: "spring", stiffness: 320, damping: 24 }}
            className="lg:col-span-5 flex flex-col justify-between rounded-[26px] border border-line bg-paper-card p-3.5 transition-shadow duration-300 hover:shadow-[0_18px_44px_-24px_rgba(30,45,74,0.22)]"
          >
            <div className="relative flex min-h-[168px] items-center justify-center overflow-hidden rounded-[18px] bg-[#e2ecf4] p-4 sm:min-h-[195px] sm:p-6">
              {/* Concentric Kubernetes / Telemetry visual */}
              <div className="relative flex h-36 w-36 items-center justify-center">
                <motion.div
                  animate={{ rotate: 360 }}
                  transition={{ duration: 24, repeat: Infinity, ease: "linear" }}
                  className="absolute inset-0 rounded-full border border-dashed border-ink/30"
                >
                  <span className="absolute -top-1.5 left-1/2 h-3 w-3 -translate-x-1/2 rounded-full bg-[#b85a1f]" />
                </motion.div>
                <div className="absolute inset-5 rounded-full border border-ink/15 bg-paper-card/85 shadow-sm" />
                <div className="relative text-center font-sans text-[11.5px] font-semibold leading-tight text-ink">
                  <span className="block">Docker · K8s</span>
                  <span className="mt-0.5 block text-[10px] font-normal text-muted">
                    OTel + Grafana
                  </span>
                </div>
              </div>
            </div>

            <div className="px-3 pb-3 pt-4 sm:px-4 sm:pb-4 sm:pt-5">
              <h3 className="font-sans text-[1.15rem] font-bold tracking-tight text-ink sm:text-[1.22rem]">
                Kubernetes, CI/CD &amp; Telemetry
              </h3>
              <p className="mt-1.5 text-[0.95rem] leading-[1.6] text-muted">
                AWS &amp; GCP infrastructure, VPC networking, automated release pipelines, and
                live observability via OpenTelemetry, Prometheus, and Grafana.
              </p>
            </div>
          </motion.article>

          {/* Card 4: Real-Time Streams & Payment Webhooks (Wide 7-col) */}
          <motion.article
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            whileHover={{ y: -4, rotate: 0.75 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{ type: "spring", stiffness: 320, damping: 24 }}
            className="lg:col-span-7 flex flex-col justify-between rounded-[26px] border border-line bg-paper-card p-3.5 transition-shadow duration-300 hover:shadow-[0_18px_44px_-24px_rgba(30,45,74,0.22)]"
          >
            <div className="relative flex min-h-[156px] items-center justify-center overflow-hidden rounded-[18px] bg-[#f4dfd6] p-3.5 sm:min-h-[195px] sm:p-6">
              {/* Exact path-locked bi-directional WebSocket / SSE wave */}
              <div className="flex w-full max-w-[440px] items-center">
                <div className="relative z-10 shrink-0 rounded-xl border border-ink/10 bg-paper-card px-2.5 py-2 font-sans text-[10.5px] font-semibold text-ink shadow-sm sm:px-4 sm:py-2.5 sm:text-xs">
                  WebSockets / SSE
                </div>

                <div className="relative -mx-1.5 min-w-[48px] flex-1 sm:-mx-2">
                  <svg viewBox="0 0 184 52" className="block w-full" fill="none">
                    <defs>
                      <path
                        id="ws-wave-path"
                        d="M0 26 C20 6, 42 6, 62 26 C82 46, 102 46, 122 26 C142 6, 164 6, 184 26"
                      />
                    </defs>

                    <use
                      href="#ws-wave-path"
                      stroke="#b85a1f"
                      strokeOpacity="0.28"
                      strokeWidth="2.2"
                      strokeLinecap="round"
                    />
                    <use
                      href="#ws-wave-path"
                      stroke="#b85a1f"
                      strokeWidth="2.2"
                      strokeLinecap="round"
                      strokeDasharray="12 18"
                    >
                      <animate attributeName="stroke-dashoffset" from="60" to="0" dur="1.8s" repeatCount="indefinite" />
                    </use>

                    {/* Forward event packet (exact on curve) */}
                    <circle r="7.5" fill="#1e2d4a" fillOpacity="0.18">
                      <animateMotion dur="2.2s" repeatCount="indefinite" calcMode="linear">
                        <mpath href="#ws-wave-path" />
                      </animateMotion>
                    </circle>
                    <circle r="4.5" fill="#1e2d4a">
                      <animateMotion dur="2.2s" repeatCount="indefinite" calcMode="linear">
                        <mpath href="#ws-wave-path" />
                      </animateMotion>
                    </circle>

                    {/* Return acknowledgement packet (exact reverse along curve) */}
                    <circle r="6" fill="#b85a1f" fillOpacity="0.22">
                      <animateMotion dur="2.2s" begin="1.1s" repeatCount="indefinite" keyPoints="1;0" keyTimes="0;1" calcMode="linear">
                        <mpath href="#ws-wave-path" />
                      </animateMotion>
                    </circle>
                    <circle r="3.6" fill="#b85a1f">
                      <animateMotion dur="2.2s" begin="1.1s" repeatCount="indefinite" keyPoints="1;0" keyTimes="0;1" calcMode="linear">
                        <mpath href="#ws-wave-path" />
                      </animateMotion>
                    </circle>
                  </svg>
                </div>

                <div className="relative z-10 shrink-0 rounded-xl bg-[#1e2d4a] px-2.5 py-2 font-sans text-[10.5px] font-semibold text-[#f6f3ef] shadow-sm sm:px-4 sm:py-2.5 sm:text-xs">
                  Idempotent State
                </div>
              </div>
            </div>

            <div className="px-4 pb-4 pt-5">
              <h3 className="font-sans text-[1.22rem] font-bold tracking-tight text-ink">
                Real-time streams &amp; fault-tolerant flows
              </h3>
              <p className="mt-1.5 text-[0.95rem] leading-[1.6] text-muted">
                Live Docker event streams over SSE/WebSockets, Google OAuth2 integrations,
                idempotent Razorpay checkout webhooks, and signed audit logs.
              </p>
            </div>
          </motion.article>
        </div>
      </div>
    </section>
  );
}
