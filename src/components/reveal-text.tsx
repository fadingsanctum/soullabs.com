"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { cn } from "@/lib/utils";

interface RevealTextProps {
  text: string;
  className?: string;
  as?: "h1" | "h2" | "h3" | "h4" | "p" | "span";
  mode?: "words" | "chars" | "lines";
  delay?: number;
  stagger?: number;
}

export function RevealText({
  text,
  className,
  as: Tag = "p",
  mode = "words",
  delay = 0,
  stagger = 0.04,
}: RevealTextProps) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-10%" });

  if (mode === "words") {
    const words = text.split(" ");
    return (
      <div ref={ref} className={cn("overflow-hidden", className)}>
        <Tag className="inline">
          {words.map((word, i) => (
            <span key={i} className="inline-block overflow-hidden pb-1">
              <motion.span
                className="inline-block"
                initial={{ y: "100%", opacity: 0 }}
                animate={isInView ? { y: 0, opacity: 1 } : {}}
                transition={{
                  duration: 0.5,
                  delay: delay + i * stagger,
                  ease: [0.16, 1, 0.3, 1],
                }}
              >
                {word}
                {i < words.length - 1 && "\u00A0"}
              </motion.span>
            </span>
          ))}
        </Tag>
      </div>
    );
  }

  if (mode === "chars") {
    const chars = text.split("");
    return (
      <div ref={ref} className={cn("overflow-hidden", className)}>
        <Tag className="inline">
          {chars.map((char, i) => (
            <motion.span
              key={i}
              className="inline-block"
              initial={{ y: "100%", opacity: 0, rotateX: -90 }}
              animate={isInView ? { y: 0, opacity: 1, rotateX: 0 } : {}}
              transition={{
                duration: 0.5,
                delay: delay + i * stagger,
                ease: [0.16, 1, 0.3, 1],
              }}
            >
              {char === " " ? "\u00A0" : char}
            </motion.span>
          ))}
        </Tag>
      </div>
    );
  }

  // Lines mode
  const lines = text.split("\n");
  return (
    <div ref={ref} className={cn("overflow-hidden", className)}>
      {lines.map((line, i) => (
        <span key={i} className="block overflow-hidden">
          <motion.span
            className="block"
            initial={{ y: "100%", opacity: 0 }}
            animate={isInView ? { y: 0, opacity: 1 } : {}}
            transition={{
              duration: 0.6,
              delay: delay + i * (stagger * 5),
              ease: [0.16, 1, 0.3, 1],
            }}
          >
            {line || "\u00A0"}
          </motion.span>
        </span>
      ))}
    </div>
  );
}

// Fade + scale reveal for any content
export function ScrollReveal({
  children,
  className,
  delay = 0,
  direction = "up",
}: {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  direction?: "up" | "down" | "left" | "right" | "scale";
}) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-10%" });

  const variants = {
    up: { y: 60, opacity: 0 },
    down: { y: -60, opacity: 0 },
    left: { x: 60, opacity: 0 },
    right: { x: -60, opacity: 0 },
    scale: { scale: 0.8, opacity: 0 },
  };

  return (
    <div ref={ref} className={className}>
      <motion.div
        initial={variants[direction]}
        animate={isInView ? { y: 0, x: 0, scale: 1, opacity: 1 } : {}}
        transition={{
          duration: 0.7,
          delay,
          ease: [0.16, 1, 0.3, 1],
        }}
      >
        {children}
      </motion.div>
    </div>
  );
}
