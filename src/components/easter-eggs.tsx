"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const KONAMI_CODE = [
  "ArrowUp", "ArrowUp", "ArrowDown", "ArrowDown",
  "ArrowLeft", "ArrowRight", "ArrowLeft", "ArrowRight",
  "b", "a",
];

export function EasterEggs() {
  const [konamiIndex, setKonamiIndex] = useState(0);
  const [konamiActivated, setKonamiActivated] = useState(false);
  const [showDuck, setShowDuck] = useState(false);
  const [ducks, setDucks] = useState<{ id: number; x: number; y: number }[]>([]);

  useEffect(() => {
    // Konami code listener
    const onKeyDown = (e: KeyboardEvent) => {
      const key = e.key;
      if (key === KONAMI_CODE[konamiIndex]) {
        const nextIndex = konamiIndex + 1;
        setKonamiIndex(nextIndex);
        if (nextIndex === KONAMI_CODE.length) {
          setKonamiActivated(true);
          setKonamiIndex(0);
          // Spawn ducks!
          const newDucks = Array.from({ length: 10 }, (_, i) => ({
            id: Date.now() + i,
            x: Math.random() * window.innerWidth * 0.8,
            y: Math.random() * window.innerHeight * 0.8,
          }));
          setDucks(newDucks);
          setTimeout(() => setDucks([]), 5000);
          setTimeout(() => setKonamiActivated(false), 4000);
        }
      } else {
        setKonamiIndex(0);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [konamiIndex]);

  // Console messages
  useEffect(() => {
    console.log(
      "%c🔍 SOUL Labs",
      "font-size: 24px; font-weight: bold; color: #a855f7;"
    );
    console.log(
      "%c👀 You found the console. Nice.",
      "font-size: 14px; color: #c084fc;"
    );
    console.log(
      "%c🦆 Try the Konami Code (↑↑↓↓←→←→BA). Trust us.",
      "font-size: 14px; color: #22c55e;"
    );
    console.log(
      "%c💜 This website is open source. Check the GitHub repo!",
      "font-size: 12px; color: #6366f1;"
    );
    console.log(
      "%c☕ Built with love, caffeine, and questionable decisions.",
      "font-size: 12px; color: #f59e0b;"
    );
  }, []);

  return (
    <>
      {/* Konami activation toast */}
      <AnimatePresence>
        {konamiActivated && (
          <motion.div
            initial={{ opacity: 0, y: -50, scale: 0.8 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -50, scale: 0.8 }}
            className="fixed top-8 left-1/2 -translate-x-1/2 z-[9999] glass-strong rounded-2xl px-8 py-4 text-center shadow-2xl"
          >
            <div className="text-3xl mb-2">🦆🦆🦆</div>
            <p className="text-white font-medium">Achievement Unlocked: Duck Hunt</p>
            <p className="text-white/50 text-sm">You found the ducks! They'll be gone in 5 seconds.</p>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Ducks! */}
      <AnimatePresence>
        {ducks.map((duck) => (
          <motion.div
            key={duck.id}
            initial={{ opacity: 0, scale: 0, x: duck.x, y: duck.y }}
            animate={{
              opacity: 1,
              scale: 1,
              x: duck.x + (Math.random() - 0.5) * 200,
              y: duck.y - 50,
            }}
            exit={{ opacity: 0, scale: 0, y: -100 }}
            transition={{ duration: 2 + Math.random() * 2, ease: "easeOut" }}
            className="fixed top-0 left-0 text-4xl pointer-events-none z-[9999] select-none"
            style={{ transform: `translate(${duck.x}px, ${duck.y}px)` }}
          >
            🦆
          </motion.div>
        ))}
      </AnimatePresence>
    </>
  );
}
