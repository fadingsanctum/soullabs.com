"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";

interface HorizontalScrollProps {
  children: React.ReactNode;
  className?: string;
}

export function HorizontalScroll({ children, className = "" }: HorizontalScrollProps) {
  const targetRef = useRef<HTMLDivElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: targetRef,
    offset: ["start end", "end start"],
  });

  const x = useTransform(scrollYProgress, [0, 1], ["0%", "-50%"]);

  return (
    <section ref={targetRef} className={`relative ${className}`}>
      {/* Pin spacer */}
      <div className="h-[200vh]" />

      {/* Sticky container */}
      <div
        ref={containerRef}
        className="sticky top-0 h-screen flex items-center overflow-hidden"
      >
        <motion.div
          style={{ x }}
          className="flex gap-8 px-8"
        >
          {children}
        </motion.div>
      </div>
    </section>
  );
}

export function HorizontalScrollCard({
  children,
  className = "",
  index = 0,
}: {
  children: React.ReactNode;
  className?: string;
  index?: number;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.1, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
      className={`min-w-[400px] md:min-w-[500px] lg:min-w-[600px] h-[500px] glass rounded-3xl p-8 flex flex-col justify-between ${className}`}
    >
      {children}
    </motion.div>
  );
}
