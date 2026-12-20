"use client";

import React, { useEffect, useState } from "react";
import { motion, AnimatePresence, useReducedMotion } from "motion/react";

const QUOTES = [
  { text: "Nothing lasts longer than a temporary hotfix.", author: "Ops proverb" },
  { text: "Weeks of coding can save you hours of planning.", author: "Every engineer" },
  { text: "There is no place like 127.0.0.1.", author: "Localhost" },
  { text: "It works on my container.", author: "Famous last words" },
  { text: "A cache solves one problem and invents three funnier ones.", author: "Backend folklore" },
  { text: "99 little bugs in the code. Fix one, 127 left.", author: "Friday deploy" },
];

export default function DevQuoteStrip() {
  const reduced = useReducedMotion();
  const [idx, setIdx] = useState(0);
  const current = QUOTES[idx];

  // Auto-cycle every 4.2s; resets cleanly whenever the user clicks
  useEffect(() => {
    if (reduced) return;
    const id = setTimeout(() => {
      setIdx((prev) => (prev + 1) % QUOTES.length);
    }, 4200);
    return () => clearTimeout(id);
  }, [idx, reduced]);

  return (
    <section className="bg-paper px-4 pb-2 pt-4 text-center sm:px-[clamp(20px,5vw,72px)]">
      <button
        type="button"
        onClick={() => setIdx((prev) => (prev + 1) % QUOTES.length)}
        title="Click for next quote"
        className="mx-auto flex min-h-[108px] w-full max-w-3xl cursor-pointer items-center justify-center py-2 focus:outline-none sm:min-h-[82px]"
      >
        <AnimatePresence mode="wait">
          <motion.div
            key={idx}
            initial={{ opacity: 0, y: 5 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -5 }}
            transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
            className="w-full"
          >
            <p className="font-display text-[clamp(1.25rem,2.1vw,1.7rem)] font-medium leading-[1.28] tracking-[-0.02em] text-ink">
              &ldquo;{current.text}&rdquo;
            </p>
            <p className="mt-1.5 font-sans text-xs font-medium text-muted">
              — {current.author}
            </p>
          </motion.div>
        </AnimatePresence>
      </button>
    </section>
  );
}
