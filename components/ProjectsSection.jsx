"use client";

import React, { useEffect, useState } from "react";
import { motion, AnimatePresence, useReducedMotion } from "motion/react";
import { completedProjects } from "@/data/portfolio";
import Mascot from "./Mascot";

/**
 * 8-slot soft pastel palette matching BentoCapabilities.jsx so up to 8 projects
 * automatically feel cohesive, balanced, and crafted.
 */
const CARD_THEMES = [
  { bg: "var(--tray-sage)", accent: "var(--proj-sage)", tag: "go · grpc" },
  { bg: "var(--tray-coral)", accent: "var(--proj-coral)", tag: "node · mongodb" },
  { bg: "var(--tray-ochre)", accent: "var(--proj-ochre)", tag: "c++23 · cli" },
  { bg: "var(--tray-sky)", accent: "var(--proj-sky)", tag: "c++23 · qt" },
  { bg: "var(--tray-plum)", accent: "var(--proj-plum)", tag: "systems" },
  { bg: "var(--tray-moss)", accent: "var(--proj-moss)", tag: "infra" },
  { bg: "var(--tray-walnut)", accent: "var(--proj-walnut)", tag: "backend" },
  { bg: "var(--tray-teal)", accent: "var(--proj-teal)", tag: "tooling" },
];

const HALOMAIL_SLOTS = [
  { time: "10:00", room: "meet.google.com/hm-10a" },
  { time: "11:30", room: "meet.google.com/hm-11b" },
  { time: "14:00", room: "meet.google.com/hm-14c" },
  { time: "16:30", room: "meet.google.com/hm-16d" },
];

const UNIGO_STAGES = [
  {
    key: "order",
    label: "Order",
    lines: [
      "auth:    Google OAuth2 + stateless JWT verified",
      "rbac:    customer role scoped to campus tenant",
      "status:  cart locked -> awaiting payment event",
    ],
    note: "Handles 1,000+ concurrent student sessions without sticky server state.",
  },
  {
    key: "webhook",
    label: "Webhook",
    lines: [
      "source:  Razorpay signed webhook payload",
      "verify:  HMAC-SHA256 signature matched",
      "action:  transition queued asynchronously",
    ],
    note: "Payment confirmation never relies solely on the browser callback.",
  },
  {
    key: "lock",
    label: "Lock",
    lines: [
      "event:   evt_pay_98f2a (dedup key checked)",
      "guard:   idempotent state transition applied",
      "retry:   duplicate delivery safely ignored",
    ],
    note: "Prevents double-charges or duplicate kitchen orders on webhook retries.",
  },
  {
    key: "vendor",
    label: "Vendor",
    lines: [
      "query:   indexed MongoDB aggregation pipeline",
      "impact:  dashboard query latency cut by 40%",
      "feed:    vendor queue updated immediately",
    ],
    note: "Fast live order breakdowns for campus kitchens during peak hours.",
  },
];

const BOOK_COMMANDS = [
  {
    key: "list",
    label: "book list",
    lines: [
      "workspaces (3 indexed)",
      "  halomail/        Go · gRPC · 6 services",
      "  unigo-delivery/  Node · Express · MongoDB",
      "  harbor/          C++23 · Qt · SQLite",
    ],
    note: "Instant workspace lookup from a persistent local state file.",
  },
  {
    key: "index",
    label: "book index",
    lines: [
      "scan:    <filesystem> recursive iterator",
      "entries: 10,412 files indexed cleanly",
      "router:  O(1) std::unordered_map (<2ms)",
    ],
    note: "Zero external dependencies — pure C++23 and the standard library.",
  },
  {
    key: "build",
    label: "book build",
    lines: [
      "checks:  std::error_code preconditions ok",
      "target:  native CMake toolchain invoked",
      "result:  complete · 0 subprocess crashes",
    ],
    note: "Ships with native CMake, Bash, and PowerShell installers.",
  },
];

const HARBOR_MODULES = [
  {
    key: "discover",
    label: "Discover",
    lines: [
      "scan:    std::filesystem project detector",
      "markers: CMakeLists.txt · package.json · go.mod",
      "more:    Cargo.toml · pyproject.toml · .git/",
    ],
    note: "Links project-management metadata directly to source folders on your machine.",
  },
  {
    key: "git",
    label: "Git",
    lines: [
      "repo:    detection, current & available branches",
      "status:  working-tree state & changed files",
      "history: recent commits & repository activity",
    ],
    note: "Keeps repository context right beside tasks and local builds.",
  },
  {
    key: "tasks",
    label: "Tasks",
    lines: [
      "fields:  title, status, priority & assignee",
      "teams:   project assignments & member activity",
      "storage: local SQLite persistence across sessions",
    ],
    note: "Projects, tasks, teams, notifications, and activity logs persist locally in SQLite.",
  },
  {
    key: "run",
    label: "Build / Run",
    lines: [
      "actions: Build · Test · Run · Custom Commands",
      "capture: stdout, stderr & process running state",
      "status:  exit codes & pass/fail execution events",
    ],
    note: "Native process management keeps execution inside the same Qt desktop workspace.",
  },
];

function getTheme(idx, project) {
  const base = CARD_THEMES[idx % CARD_THEMES.length];
  return {
    ...base,
    tag: project.stack?.slice(0, 2).join(" · ").toLowerCase() || base.tag,
  };
}

/* -------------------------------------------------------------------------- */
/*  Compact living card previews (match BentoCapabilities.jsx visual grammar) */
/* -------------------------------------------------------------------------- */

function HaloMailMini() {
  const reduced = useReducedMotion();
  return (
    <svg viewBox="0 0 380 116" className="w-full max-w-[380px]" fill="none" aria-hidden="true">
      <defs>
        <path id="proj-hm-in" d="M88 58 H144" />
        <path id="proj-hm-top" d="M236 58 C264 58, 266 32, 294 32" />
        <path id="proj-hm-bot" d="M236 58 C264 58, 266 84, 294 84" />
      </defs>

      {/* Base wires */}
      <use href="#proj-hm-in" stroke="#1e2d4a" strokeOpacity="0.2" strokeWidth="2" />
      <use href="#proj-hm-top" stroke="#1e2d4a" strokeOpacity="0.2" strokeWidth="2" />
      <use href="#proj-hm-bot" stroke="#1e2d4a" strokeOpacity="0.2" strokeWidth="2" />

      {/* Subtle directional dashes + smooth path-locked packets */}
      {!reduced && (
        <>
          <use href="#proj-hm-in" stroke="#2d6a4f" strokeOpacity="0.4" strokeWidth="2" strokeDasharray="5 9">
            <animate attributeName="stroke-dashoffset" from="28" to="0" dur="1.4s" repeatCount="indefinite" />
          </use>
          <use href="#proj-hm-top" stroke="#2d6a4f" strokeOpacity="0.4" strokeWidth="2" strokeDasharray="5 9">
            <animate attributeName="stroke-dashoffset" from="28" to="0" dur="1.6s" repeatCount="indefinite" />
          </use>
          <use href="#proj-hm-bot" stroke="#b85a1f" strokeOpacity="0.4" strokeWidth="2" strokeDasharray="5 9">
            <animate attributeName="stroke-dashoffset" from="28" to="0" dur="1.8s" repeatCount="indefinite" />
          </use>

          <circle r="3.8" fill="#2d6a4f">
            <animateMotion dur="2s" repeatCount="indefinite">
              <mpath href="#proj-hm-in" />
            </animateMotion>
          </circle>
          <circle r="3.5" fill="#2d6a4f">
            <animateMotion dur="2s" begin="0.7s" repeatCount="indefinite">
              <mpath href="#proj-hm-top" />
            </animateMotion>
          </circle>
          <circle r="3.5" fill="#b85a1f">
            <animateMotion dur="2s" begin="1.1s" repeatCount="indefinite">
              <mpath href="#proj-hm-bot" />
            </animateMotion>
          </circle>
        </>
      )}

      {/* Nodes drawn above wires */}
      <rect x="8" y="38" width="84" height="40" rx="10" fill="#fffdf9" stroke="#1e2d4a" strokeOpacity="0.16" />
      <text x="50" y="56" textAnchor="middle" fill="#1e2d4a" fontSize="10.5" fontWeight="600" fontFamily="sans-serif">
        Booking
      </text>
      <text x="50" y="69" textAnchor="middle" fill="#69665f" fontSize="8.5" fontFamily="monospace">
        11:30 IST
      </text>

      <rect x="142" y="36" width="96" height="44" rx="11" fill="#1e2d4a" />
      <text x="190" y="56" textAnchor="middle" fill="#f6f3ef" fontSize="10.5" fontWeight="600" fontFamily="sans-serif">
        ConnectRPC
      </text>
      <text x="190" y="69" textAnchor="middle" fill="#fbdcae" fontSize="8.5" fontFamily="monospace">
        6 Go svcs
      </text>

      <rect x="292" y="14" width="80" height="36" rx="10" fill="#fffdf9" stroke="#1e2d4a" strokeOpacity="0.16" />
      <text x="332" y="36" textAnchor="middle" fill="#1e2d4a" fontSize="10.5" fontWeight="600" fontFamily="sans-serif">
        Meet OAuth
      </text>

      <rect x="292" y="66" width="80" height="36" rx="10" fill="#fffdf9" stroke="#1e2d4a" strokeOpacity="0.16" />
      <text x="332" y="88" textAnchor="middle" fill="#1e2d4a" fontSize="10.5" fontWeight="600" fontFamily="sans-serif">
        Webhook
      </text>
    </svg>
  );
}

function UnigoMini() {
  const reduced = useReducedMotion();
  const nodes = [
    { x: 6, w: 66, label: "Order", active: false },
    { x: 106, w: 74, label: "Webhook", active: true },
    { x: 214, w: 62, label: "Lock", active: false },
    { x: 308, w: 66, label: "Vendor", active: false },
  ];
  return (
    <svg viewBox="0 0 380 96" className="w-full max-w-[380px]" fill="none" aria-hidden="true">
      <defs>
        <path id="proj-unigo-line" d="M39 48 H341" />
      </defs>
      <use href="#proj-unigo-line" stroke="#1e2d4a" strokeOpacity="0.2" strokeWidth="2" />
      {!reduced && (
        <>
          <use href="#proj-unigo-line" stroke="#b85a1f" strokeOpacity="0.38" strokeWidth="2" strokeDasharray="5 10">
            <animate attributeName="stroke-dashoffset" from="30" to="0" dur="1.8s" repeatCount="indefinite" />
          </use>
          <circle r="6.5" fill="#b85a1f" fillOpacity="0.2">
            <animateMotion dur="3.4s" repeatCount="indefinite">
              <mpath href="#proj-unigo-line" />
            </animateMotion>
          </circle>
          <circle r="3.6" fill="#b85a1f">
            <animateMotion dur="3.4s" repeatCount="indefinite">
              <mpath href="#proj-unigo-line" />
            </animateMotion>
          </circle>
        </>
      )}
      {nodes.map((n) => (
        <g key={n.label}>
          <rect
            x={n.x}
            y="29"
            width={n.w}
            height="38"
            rx="10"
            fill={n.active ? "#1e2d4a" : "#fffdf9"}
            stroke="#1e2d4a"
            strokeOpacity={n.active ? "0" : "0.16"}
          />
          <text
            x={n.x + n.w / 2}
            y="52"
            textAnchor="middle"
            fill={n.active ? "#f6f3ef" : "#1e2d4a"}
            fontSize="10.5"
            fontWeight="600"
            fontFamily="sans-serif"
          >
            {n.label}
          </text>
        </g>
      ))}
    </svg>
  );
}

function BookCliMini() {
  return (
    <div className="terminal-surface w-full max-w-[348px] -rotate-[1deg] overflow-x-auto rounded-xl bg-ink px-3 py-3 font-mono text-[10.5px] leading-[1.68] text-[#f6f3ef] shadow-[0_12px_26px_-16px_rgba(30,45,74,0.55)] transition-transform duration-300 ease-out group-hover:rotate-0 sm:px-4 sm:py-3.5 sm:text-[11px]">
      <p className="text-[#fbdcae]">
        book&gt; index ./repo
        <span className="ml-1 inline-block h-[11px] w-[5.5px] translate-y-[1.5px] bg-[#fbdcae] opacity-85 animate-pulse" />
      </p>
      <p className="mt-0.5 text-[#f6f3ef]/80">10,412 files · &lt;filesystem&gt;</p>
      <p className="text-[#a6d9c4]">O(1) unordered_map · &lt;2ms dispatch</p>
    </div>
  );
}

function HarborMini() {
  const reduced = useReducedMotion();
  return (
    <svg viewBox="0 0 380 116" className="w-full max-w-[380px]" fill="none" aria-hidden="true">
      <defs>
        <path id="proj-hb-tl" d="M98 30 C130 30, 128 58, 152 58" />
        <path id="proj-hb-bl" d="M98 86 C130 86, 128 58, 152 58" />
        <path id="proj-hb-tr" d="M282 30 C250 30, 252 58, 228 58" />
        <path id="proj-hb-br" d="M282 86 C250 86, 252 58, 228 58" />
      </defs>

      {/* Symmetrical workspace wires */}
      <use href="#proj-hb-tl" stroke="#1e2d4a" strokeOpacity="0.2" strokeWidth="1.8" />
      <use href="#proj-hb-bl" stroke="#1e2d4a" strokeOpacity="0.2" strokeWidth="1.8" />
      <use href="#proj-hb-tr" stroke="#1e2d4a" strokeOpacity="0.2" strokeWidth="1.8" />
      <use href="#proj-hb-br" stroke="#1e2d4a" strokeOpacity="0.2" strokeWidth="1.8" />

      {!reduced && (
        <>
          <circle r="3.4" fill="#2c5d85">
            <animateMotion dur="2.6s" repeatCount="indefinite">
              <mpath href="#proj-hb-tl" />
            </animateMotion>
          </circle>
          <circle r="3.4" fill="#2c5d85">
            <animateMotion dur="2.6s" begin="0.65s" repeatCount="indefinite">
              <mpath href="#proj-hb-bl" />
            </animateMotion>
          </circle>
          <circle r="3.4" fill="#b85a1f">
            <animateMotion dur="2.6s" begin="1.3s" repeatCount="indefinite">
              <mpath href="#proj-hb-tr" />
            </animateMotion>
          </circle>
          <circle r="3.4" fill="#2d6a4f">
            <animateMotion dur="2.6s" begin="1.95s" repeatCount="indefinite">
              <mpath href="#proj-hb-br" />
            </animateMotion>
          </circle>
        </>
      )}

      {/* Outer module cards */}
      <rect x="10" y="12" width="88" height="36" rx="10" fill="#fffdf9" stroke="#1e2d4a" strokeOpacity="0.16" />
      <text x="54" y="34" textAnchor="middle" fill="#1e2d4a" fontSize="10.5" fontWeight="600" fontFamily="sans-serif">
        Projects
      </text>

      <rect x="10" y="68" width="88" height="36" rx="10" fill="#fffdf9" stroke="#1e2d4a" strokeOpacity="0.16" />
      <text x="54" y="90" textAnchor="middle" fill="#1e2d4a" fontSize="10.5" fontWeight="600" fontFamily="sans-serif">
        Tasks · SQLite
      </text>

      <rect x="282" y="12" width="88" height="36" rx="10" fill="#fffdf9" stroke="#1e2d4a" strokeOpacity="0.16" />
      <text x="326" y="34" textAnchor="middle" fill="#1e2d4a" fontSize="10.5" fontWeight="600" fontFamily="sans-serif">
        Git Repo
      </text>

      <rect x="282" y="68" width="88" height="36" rx="10" fill="#fffdf9" stroke="#1e2d4a" strokeOpacity="0.16" />
      <text x="326" y="90" textAnchor="middle" fill="#1e2d4a" fontSize="10.5" fontWeight="600" fontFamily="sans-serif">
        Build / Run
      </text>

      {/* Center Harbor Core */}
      <rect x="148" y="36" width="84" height="44" rx="11" fill="#1e2d4a" />
      <text x="190" y="56" textAnchor="middle" fill="#f6f3ef" fontSize="11" fontWeight="600" fontFamily="sans-serif">
        Harbor
      </text>
      <text x="190" y="69" textAnchor="middle" fill="#fbdcae" fontSize="8.5" fontFamily="monospace">
        C++23 · Qt
      </text>
    </svg>
  );
}

function DefaultMini({ project, accent }) {
  return (
    <div className="flex w-full max-w-[340px] flex-wrap items-center justify-center gap-2 rounded-xl border border-ink/10 bg-[#fffdf9] p-4 shadow-[0_8px_20px_-14px_rgba(30,45,74,0.25)]">
      {(project.stack || []).slice(0, 4).map((tech) => (
        <span
          key={tech}
          className="rounded-md bg-[#f6f3ef] px-2.5 py-1 font-mono text-[11px] font-semibold text-ink"
        >
          {tech}
        </span>
      ))}
      <span
        className="h-1.5 w-1.5 rounded-full"
        style={{ backgroundColor: accent }}
        aria-hidden="true"
      />
    </div>
  );
}

const MINI_MAP = {
  halomail: HaloMailMini,
  unigo: UnigoMini,
  bookcli: BookCliMini,
  harbor: HarborMini,
};

/* -------------------------------------------------------------------------- */
/*  Interactive drawer slice (identical form across all projects)             */
/* -------------------------------------------------------------------------- */

function SlicePanel({ items, activeKey, onSelect, accent, tint, layoutId, renderBody, note }) {
  return (
    <div className="space-y-3">
      <div className="flex flex-wrap gap-2">
        {items.map((item) => {
          const active = item.key === activeKey;
          return (
            <button
              key={item.key}
              type="button"
              onClick={() => onSelect(item.key)}
              className="relative rounded-lg bg-[#f4efe6] px-3 py-1.5 font-mono text-[12px] font-semibold transition-colors hover:bg-[#ebe3d5]"
            >
              {active && (
                <motion.span
                  layoutId={layoutId}
                  transition={{ type: "spring", stiffness: 420, damping: 34 }}
                  style={{ backgroundColor: accent }}
                  className="absolute inset-0 rounded-lg"
                />
              )}
              <span className={`relative z-10 ${active ? "text-on-ink" : "text-ink-soft"}`}>
                {item.label}
              </span>
            </button>
          );
        })}
      </div>

      <div className="min-h-[132px] rounded-xl border border-ink/10 bg-[#f6f3ef] px-4 py-3.5 font-mono text-[12.5px] leading-[1.68] text-ink">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeKey}
            initial={{ opacity: 0, y: 4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -4 }}
            transition={{ duration: 0.16, ease: [0.22, 1, 0.36, 1] }}
          >
            {renderBody()}
          </motion.div>
        </AnimatePresence>
      </div>

      <p
        style={{ backgroundColor: tint }}
        className="rounded-lg px-3.5 py-2.5 font-sans text-[12.5px] leading-[1.5] text-ink"
      >
        {note}
      </p>
    </div>
  );
}

function HaloMailSlice({ theme }) {
  const [slotTime, setSlotTime] = useState("11:30");
  const current = HALOMAIL_SLOTS.find((s) => s.time === slotTime) || HALOMAIL_SLOTS[0];
  return (
    <SlicePanel
      items={HALOMAIL_SLOTS.map((s) => ({ key: s.time, label: s.time }))}
      activeKey={slotTime}
      onSelect={setSlotTime}
      accent={theme.accent}
      tint={theme.bg}
      layoutId="drawer-halomail"
      note="Typed TypeScript SDK calls 6 Go microservices over ConnectRPC/Protobuf with signed webhooks."
      renderBody={() => (
        <>
          <p className="text-muted">{"// halomail-sdk · booking request"}</p>
          <p className="mt-1">
            <span className="font-semibold text-[#2d6a4f]">await</span> halomail.bookings.create(&#123;
          </p>
          <p className="pl-4">
            slot: <span className="font-semibold text-accent">&quot;{current.time} IST&quot;</span>,
          </p>
          <p className="pl-4">
            meet: <span className="font-semibold text-[#2d6a4f]">&quot;{current.room}&quot;</span>,
          </p>
          <p>&#125;);</p>
        </>
      )}
    />
  );
}

function UnigoSlice({ theme }) {
  const [stageKey, setStageKey] = useState("webhook");
  const current = UNIGO_STAGES.find((s) => s.key === stageKey) || UNIGO_STAGES[0];
  return (
    <SlicePanel
      items={UNIGO_STAGES}
      activeKey={stageKey}
      onSelect={setStageKey}
      accent={theme.accent}
      tint={theme.bg}
      layoutId="drawer-unigo"
      note={current.note}
      renderBody={() => (
        <div className="space-y-1">
          <p className="text-muted">{`// unigo · ${current.label.toLowerCase()}`}</p>
          {current.lines.map((l) => (
            <p key={l}>{l}</p>
          ))}
        </div>
      )}
    />
  );
}

function BookCliSlice({ theme }) {
  const [cmdKey, setCmdKey] = useState("list");
  const current = BOOK_COMMANDS.find((c) => c.key === cmdKey) || BOOK_COMMANDS[0];
  return (
    <SlicePanel
      items={BOOK_COMMANDS}
      activeKey={cmdKey}
      onSelect={setCmdKey}
      accent={theme.accent}
      tint={theme.bg}
      layoutId="drawer-bookcli"
      note={current.note}
      renderBody={() => (
        <div className="space-y-1">
          <p className="font-semibold" style={{ color: theme.accent }}>
            book&gt; {current.label}
          </p>
          {current.lines.map((l) => (
            <p key={l} className="text-ink-soft">
              {l}
            </p>
          ))}
        </div>
      )}
    />
  );
}

function HarborSlice({ theme }) {
  const [modKey, setModKey] = useState("discover");
  const current = HARBOR_MODULES.find((m) => m.key === modKey) || HARBOR_MODULES[0];
  return (
    <SlicePanel
      items={HARBOR_MODULES}
      activeKey={modKey}
      onSelect={setModKey}
      accent={theme.accent}
      tint={theme.bg}
      layoutId="drawer-harbor"
      note={current.note}
      renderBody={() => (
        <div className="space-y-1">
          <p className="text-muted">{`// harbor · ${current.label.toLowerCase()}`}</p>
          {current.lines.map((l) => (
            <p key={l}>{l}</p>
          ))}
        </div>
      )}
    />
  );
}

function DefaultSlice({ project, theme }) {
  const [tab, setTab] = useState("notes");
  return (
    <SlicePanel
      items={[
        { key: "notes", label: "Highlights" },
        { key: "stack", label: "Stack" },
      ]}
      activeKey={tab}
      onSelect={setTab}
      accent={theme.accent}
      tint={theme.bg}
      layoutId={`drawer-${project.id}`}
      note={project.subtitle}
      renderBody={() =>
        tab === "notes" ? (
          <div className="space-y-1">
            {project.highlights.map((h) => (
              <p key={h}>- {h}</p>
            ))}
          </div>
        ) : (
          <p>{project.stack.join("  ·  ")}</p>
        )
      }
    />
  );
}

const SLICE_MAP = {
  halomail: HaloMailSlice,
  unigo: UnigoSlice,
  bookcli: BookCliSlice,
  harbor: HarborSlice,
};

export default function ProjectsSection() {
  const [selectedIdx, setSelectedIdx] = useState(null);
  const count = completedProjects.length;
  const activeProject = selectedIdx !== null ? completedProjects[selectedIdx] : null;
  const activeTheme = activeProject ? getTheme(selectedIdx, activeProject) : null;
  const ActiveSlice = activeProject ? SLICE_MAP[activeProject.id] || DefaultSlice : null;

  useEffect(() => {
    if (selectedIdx === null) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e) => {
      if (e.key === "Escape") setSelectedIdx(null);
      if (e.key === "ArrowRight") setSelectedIdx((i) => (i === null ? 0 : (i + 1) % count));
      if (e.key === "ArrowLeft") setSelectedIdx((i) => (i === null ? 0 : (i - 1 + count) % count));
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKey);
    };
  }, [selectedIdx, count]);

  return (
    <section
      id="projects"
      className="scroll-mt-20 bg-paper px-4 pb-[clamp(48px,6vw,76px)] pt-12 sm:px-[clamp(20px,5vw,72px)]"
    >
      <div className="mx-auto max-w-[1240px]">
        {/* Tight Section Header with Bramble & Bolt fixing the PCB */}
        <div className="mb-7 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <h2 className="font-display text-[clamp(1.9rem,3.3vw,2.75rem)] font-semibold leading-[1.08] tracking-[-0.025em] text-ink">
              Projects
            </h2>
            <p className="mt-2 max-w-[52ch] font-sans text-[0.98rem] leading-[1.55] text-muted">
              Completed builds from my GitHub — click any card to inspect the live architecture.
            </p>
          </div>

          <div className="flex items-end gap-5">
            <a
              href="https://github.com/DrDead0?tab=repositories"
              target="_blank"
              rel="noopener noreferrer"
              className="mb-2 whitespace-nowrap font-sans text-sm font-semibold text-ink underline decoration-line-strong underline-offset-4 transition hover:text-accent hover:decoration-accent"
            >
              All repos on GitHub ↗
            </a>
            <div className="hidden w-[166px] sm:block lg:w-[208px]">
              <Mascot variant="motherboard" interactive />
            </div>
          </div>
        </div>

        {/* Compact 2-Column Gallery Grid (2x2 for 4, scales seamlessly to 2x4 for 8; odd last card spans wide) */}
        <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
          {completedProjects.map((project, idx) => {
            const theme = getTheme(idx, project);
            const MiniVisual = MINI_MAP[project.id] || DefaultMini;
            const spanLastOdd = count % 2 === 1 && idx === count - 1;

            return (
              <motion.article
                key={project.id}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                whileHover={{ y: -4, rotate: idx % 2 === 0 ? -0.85 : 0.85 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ type: "spring", stiffness: 320, damping: 24 }}
                onClick={() => setSelectedIdx(idx)}
                className={`group flex cursor-pointer flex-col justify-between rounded-[24px] border border-line bg-paper-card p-2.5 transition-[box-shadow,border-color] duration-300 hover:border-line-strong hover:shadow-[0_18px_40px_-24px_rgba(30,45,74,0.24)] sm:p-3 ${
                  spanLastOdd ? "md:col-span-2" : ""
                }`}
              >
                {/* Compact Living Scene matching BentoCapabilities */}
                <div
                  style={{ backgroundColor: theme.bg }}
                  className="relative flex h-[132px] items-center justify-center overflow-hidden rounded-[16px] px-3 sm:h-[148px] sm:px-5"
                >
                  <MiniVisual project={project} accent={theme.accent} />
                </div>

                {/* Tight Card Body */}
                <div className="flex flex-1 flex-col justify-between px-2.5 pb-2 pt-4">
                  <div>
                    <div className="flex items-baseline justify-between gap-3">
                      <h3 className="font-sans text-[1.15rem] font-bold tracking-[-0.015em] text-ink">
                        {project.title}
                      </h3>
                      <span className="shrink-0 font-mono text-[11px] font-medium text-muted">
                        {theme.tag}
                      </span>
                    </div>
                    <p className="mt-1.5 line-clamp-2 font-sans text-[0.9rem] leading-[1.55] text-muted">
                      {project.description}
                    </p>
                  </div>

                  <div className="mt-4 flex items-center justify-between gap-3 pt-1">
                    <div
                      className="flex items-center gap-4 font-sans text-[12.5px] font-semibold"
                      onClick={(e) => e.stopPropagation()}
                    >
                      {project.liveUrl && (
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-ink underline decoration-line-strong underline-offset-4 transition hover:text-accent hover:decoration-accent"
                        >
                          Live ↗
                        </a>
                      )}
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-ink-soft underline decoration-line-strong underline-offset-4 transition hover:text-ink hover:decoration-ink"
                      >
                        Source ↗
                      </a>
                    </div>

                    <span
                      style={{ color: theme.accent }}
                      className="inline-flex items-center gap-1 font-sans text-[12.5px] font-semibold transition-transform duration-200 group-hover:translate-x-0.5"
                    >
                      <span>Inspect</span>
                      <span aria-hidden="true">→</span>
                    </span>
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>

      {/* Warm-Paper Slide-Over Project Inspector Drawer */}
      <AnimatePresence>
        {activeProject && activeTheme && ActiveSlice && (
          <div className="fixed inset-0 z-50 flex justify-end" role="dialog" aria-modal="true">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              onClick={() => setSelectedIdx(null)}
              className="absolute inset-0 bg-[#1e2d4a]/25 backdrop-blur-[2px]"
            />

            <motion.aside
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", stiffness: 360, damping: 36 }}
              className="relative z-10 flex h-full w-full max-w-full flex-col overflow-y-auto border-l border-line-strong bg-paper shadow-[-20px_0_60px_-24px_rgba(30,45,74,0.35)] sm:max-w-[540px]"
            >
              {/* Sticky Drawer Top Bar */}
              <div className="sticky top-0 z-10 flex items-center justify-between gap-3 border-b border-line bg-[#f4efe7]/95 px-6 py-4 backdrop-blur-sm">
                <div className="flex items-center gap-2 font-mono text-[12px] text-muted">
                  <span
                    className="h-2.5 w-2.5 rounded-full"
                    style={{ backgroundColor: activeTheme.accent }}
                  />
                  <span>
                    {String(selectedIdx + 1).padStart(2, "0")} / {String(count).padStart(2, "0")}
                  </span>
                </div>

                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    onClick={() => setSelectedIdx((selectedIdx - 1 + count) % count)}
                    aria-label="Previous project"
                    className="flex h-8 w-8 items-center justify-center rounded-lg border border-line bg-[#fffdf9] font-mono text-xs text-ink-soft transition hover:border-ink/30 hover:text-ink"
                  >
                    ←
                  </button>
                  <button
                    type="button"
                    onClick={() => setSelectedIdx((selectedIdx + 1) % count)}
                    aria-label="Next project"
                    className="flex h-8 w-8 items-center justify-center rounded-lg border border-line bg-[#fffdf9] font-mono text-xs text-ink-soft transition hover:border-ink/30 hover:text-ink"
                  >
                    →
                  </button>
                  <button
                    type="button"
                    onClick={() => setSelectedIdx(null)}
                    aria-label="Close project details"
                    className="ml-1 flex h-8 w-8 items-center justify-center rounded-lg border border-line bg-[#fffdf9] font-sans text-sm font-bold text-ink transition hover:border-ink/30 hover:bg-ink hover:text-on-ink"
                  >
                    ×
                  </button>
                </div>
              </div>

              {/* Drawer Body */}
              <div className="flex-1 space-y-6 p-4 sm:p-7">
                <div>
                  <p
                    className="font-sans text-[13px] font-semibold"
                    style={{ color: activeTheme.accent }}
                  >
                    {activeProject.subtitle}
                  </p>
                  <h3 className="mt-1 font-sans text-[clamp(1.7rem,2.8vw,2.15rem)] font-bold leading-[1.12] tracking-[-0.02em] text-ink">
                    {activeProject.title}
                  </h3>
                  <p className="mt-3 font-sans text-[0.95rem] leading-[1.65] text-ink-soft">
                    {activeProject.description}
                  </p>
                </div>

                <div className="rounded-2xl border border-line bg-[#fffdf9] p-4">
                  <p className="mb-3 font-mono text-[11px] font-semibold uppercase tracking-[0.08em] text-muted">
                    Interactive slice
                  </p>
                  <ActiveSlice project={activeProject} theme={activeTheme} />
                </div>

                <div>
                  <p className="mb-2.5 font-mono text-[11px] font-semibold uppercase tracking-[0.08em] text-muted">
                    Key details
                  </p>
                  <ul className="space-y-2 font-sans text-[13.5px] text-ink">
                    {activeProject.highlights.map((h) => (
                      <li key={h} className="flex items-start gap-2.5">
                        <span
                          style={{ backgroundColor: activeTheme.accent }}
                          className="mt-[7px] h-1.5 w-1.5 shrink-0 rounded-full"
                        />
                        <span>{h}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="flex flex-wrap gap-2">
                  {activeProject.stack.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-md border border-line bg-[#fffdf9] px-2.5 py-1 font-mono text-[11.5px] text-ink-soft"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              {/* Sticky Drawer Actions */}
              <div className="sticky bottom-0 flex flex-wrap items-center gap-4 border-t border-line bg-[#f4efe7]/95 px-4 py-4 pb-[max(1rem,env(safe-area-inset-bottom))] backdrop-blur-sm sm:px-6">
                {activeProject.liveUrl && (
                  <a
                    href={activeProject.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-lg bg-ink px-4 py-2.5 font-sans text-[13.5px] font-semibold text-on-ink transition hover:bg-accent"
                  >
                    <span>Visit live site</span>
                    <span aria-hidden="true">↗</span>
                  </a>
                )}
                <a
                  href={activeProject.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-sans text-[13.5px] font-semibold text-ink underline decoration-line-strong underline-offset-4 transition hover:text-accent hover:decoration-accent"
                >
                  Read the source ↗
                </a>
              </div>
            </motion.aside>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}
