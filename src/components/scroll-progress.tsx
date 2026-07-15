"use client";

import { motion, useScroll, useSpring } from "framer-motion";

export function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001,
  });

  return (
    <>
      {/* Progress bar */}
      <motion.div
        className="fixed top-0 left-0 right-0 h-[2px] z-[9999] origin-left"
        style={{
          scaleX,
          background: "linear-gradient(90deg, #6366f1, #a855f7, #ec4899, #06b6d4)",
        }}
      />
      {/* Glow */}
      <motion.div
        className="fixed top-0 left-0 right-0 h-[6px] z-[9998] origin-left blur-sm opacity-50"
        style={{
          scaleX,
          background: "linear-gradient(90deg, #6366f1, #a855f7, #ec4899, #06b6d4)",
        }}
      />
    </>
  );
}
