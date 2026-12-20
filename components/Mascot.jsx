"use client";

import React, { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "motion/react";

const VARIANTS = {
  bramble: {
    src: "/art/crew/bramble-wave.webp",
    alt: "Bramble the engineer bear waving hello with a brass wrench",
    w: 398,
    h: 584,
    quips: ["wrench ready!", "chai is hot", "zero 3 AM alerts", "scroll for the story ↓"],
    bob: true,
    hover: { y: -5, rotate: -1.5 },
  },
  dispatch: {
    src: "/art/crew/bramble-dispatch.webp",
    alt: "Bramble holding a wax-sealed envelope ready to send",
    w: 398,
    h: 588,
    quips: ["sealed & stamped!", "goes straight to inbox", "say hello anytime", "no spam, ever"],
    bob: true,
    hover: { y: -5, rotate: 1.5 },
  },
  motherboard: {
    src: "/art/crew/bramble-motherboard.webp",
    alt: "Bramble and Bolt inspecting a green circuit board on the workbench",
    w: 548,
    h: 485,
    quips: ["pass the capacitor!", "tracing the bug...", "built from scratch", "click any card ↓"],
    bob: false,
    hover: { y: -4, rotate: -1 },
  },
  cables: {
    src: "/art/crew/bramble-cables.webp",
    alt: "Bramble routing braided patch cables with a brass plug",
    w: 438,
    h: 503,
    quips: ["clean routes only", "plugging into prod", "onward & upward!", "low latency ahead"],
    bob: false,
    hover: { y: -4, rotate: 1 },
  },
  pip: {
    src: "/art/crew/pip-mail.webp",
    alt: "Pip the debug owlet carrying a wax-sealed paper-plane patch",
    w: 388,
    h: 298,
    quips: ["special delivery!", "patch incoming", "merged!", "zero warnings"],
    bob: true,
    hover: { y: -6, rotate: 3 },
  },
  peek: {
    src: "/art/crew/crew-peek-plank.webp",
    alt: "Bramble and Pip perched on a wooden ledge above the open-source notebook",
    w: 528,
    h: 288,
    quips: ["diff looks clean!", "Pip spotted a fix", "ready to merge", "check the PRs ↓"],
    bob: false,
    hover: { y: -4, rotate: -0.8 },
  },
};

/**
 * Interactive wrapper for Ashish's original watercolor workshop cast:
 * Bramble (Engineer Bear), Pip (Debug Owlet), and Bolt (Clockwork Mouse).
 */
export default function Mascot({
  variant = "bramble",
  className = "",
  interactive = true,
  eager = false,
}) {
  const key = variant === "wave" ? "bramble" : variant === "laptop" ? "motherboard" : variant;
  const meta = VARIANTS[key] || VARIANTS.bramble;
  const [quipIdx, setQuipIdx] = useState(0);
  const [showQuip, setShowQuip] = useState(false);
  const timerRef = useRef(null);

  useEffect(() => {
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, []);

  const handleClick = () => {
    if (!interactive) return;
    if (timerRef.current) clearTimeout(timerRef.current);
    setQuipIdx((prev) => (prev + 1) % meta.quips.length);
    setShowQuip(true);
    timerRef.current = setTimeout(() => setShowQuip(false), 5000);
  };

  return (
    <motion.div
      onClick={handleClick}
      whileHover={interactive ? meta.hover : undefined}
      whileTap={interactive ? { scale: 0.96, y: 2 } : undefined}
      transition={{ type: "spring", stiffness: 260, damping: 20 }}
      className={`relative select-none ${interactive ? "cursor-pointer" : ""} ${className}`}
      title={interactive ? "Click to say hi!" : undefined}
    >
      <AnimatePresence>
        {showQuip && (
          <motion.div
            key={quipIdx}
            initial={{ opacity: 0, y: 6, scale: 0.92 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -4, scale: 0.92 }}
            className="absolute -top-9 left-1/2 z-30 -translate-x-1/2 whitespace-nowrap rounded-full border border-ink/20 bg-paper-card px-3 py-1 font-sans text-xs font-medium text-ink shadow-sm"
          >
            {meta.quips[quipIdx]}
          </motion.div>
        )}
      </AnimatePresence>

      <img
        src={meta.src}
        alt={meta.alt}
        width={meta.w}
        height={meta.h}
        loading={eager ? "eager" : "lazy"}
        decoding={eager ? "sync" : "async"}
        className={`${meta.bob ? "animate-gentle-bob " : ""}block h-auto w-full select-none`}
        draggable={false}
      />
    </motion.div>
  );
}
