"use client";

import { motion } from "framer-motion";

interface InfiniteMarqueeProps {
  items: string[];
  direction?: "left" | "right";
  speed?: number;
  className?: string;
}

export function InfiniteMarquee({
  items,
  direction = "left",
  speed = 20,
  className = "",
}: InfiniteMarqueeProps) {
  return (
    <div className={`relative overflow-hidden py-8 ${className}`}>
      <motion.div
        className="flex gap-8 whitespace-nowrap"
        animate={{
          x: direction === "left" ? ["0%", "-50%"] : ["-50%", "0%"],
        }}
        transition={{
          x: {
            duration: speed,
            repeat: Infinity,
            ease: "linear",
          },
        }}
      >
        {/* Double the items for seamless loop */}
        {[...items, ...items].map((item, i) => (
          <span
            key={i}
            className="inline-flex items-center gap-8 text-6xl md:text-7xl font-bold text-white/[0.04] hover:text-white/[0.08] transition-colors duration-500 select-none"
          >
            <span>{item}</span>
            <span className="w-4 h-4 rounded-full bg-purple-500/20" />
          </span>
        ))}
      </motion.div>
    </div>
  );
}
