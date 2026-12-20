"use client";

import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "motion/react";

/**
 * Chapter 0 preloader: Bramble the Engineer Bear napping against a mini-server
 * while Bolt the mouse nudges him awake for the night shift.
 */
export default function SplashLoader() {
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setVisible(false);
    }, 1350);
    return () => clearTimeout(timer);
  }, []);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="splash"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.45, ease: "easeOut" }}
          onClick={() => setVisible(false)}
          className="fixed inset-0 z-[200] flex cursor-pointer flex-col items-center justify-center gap-5 px-6"
          style={{
            background:
              "radial-gradient(60% 50% at 50% 45%, rgba(154, 111, 6, 0.08), transparent 70%), #f6f3ef",
          }}
          role="status"
          aria-live="polite"
          aria-label="Loading portfolio"
        >
          <motion.div
            initial={{ scale: 0.92, opacity: 0, y: 10 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col items-center"
          >
            <img
              src="/art/crew/bramble-sleep.webp"
              alt="Bramble the engineer bear napping by a mini server while Bolt nudges him awake"
              width={548}
              height={418}
              loading="eager"
              decoding="sync"
              fetchPriority="high"
              className="animate-gentle-bob h-auto w-56 select-none sm:w-64"
              draggable={false}
            />

            <p className="mt-1 font-wordmark text-3xl font-semibold lowercase tracking-tight text-ink">
              ashish<span className="text-accent">.</span>
            </p>
            <p className="mt-1 font-sans text-sm text-muted">
              waking up the workshop...
            </p>
          </motion.div>

          <div
            className="animate-splash-spin h-[24px] w-[24px] rounded-full border-2 border-[#1e2d4a]/15 border-t-[#9a6f06]"
            aria-hidden="true"
          />
        </motion.div>
      )}
    </AnimatePresence>
  );
}
