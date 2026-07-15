"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { cn } from "@/lib/utils";

interface BentoItem {
  id: string;
  icon?: React.ReactNode;
  title: string;
  description: string;
  color?: string;
  gradient?: string;
  span?: "1x1" | "2x1" | "1x2" | "2x2";
  className?: string;
  children?: React.ReactNode;
}

interface BentoGridProps {
  items: BentoItem[];
  className?: string;
}

const spanMap = {
  "1x1": "col-span-1 row-span-1",
  "2x1": "col-span-1 md:col-span-2 row-span-1",
  "1x2": "col-span-1 row-span-1 md:row-span-2",
  "2x2": "col-span-1 md:col-span-2 row-span-1 md:row-span-2",
};

export function BentoCard({ item, index = 0 }: { item: BentoItem; index?: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-10%" });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 30, scale: 0.95 }}
      animate={isInView ? { opacity: 1, y: 0, scale: 1 } : {}}
      transition={{
        delay: index * 0.08,
        duration: 0.6,
        ease: [0.16, 1, 0.3, 1],
      }}
      className={cn(
        "group relative overflow-hidden rounded-3xl border border-white/[0.06] p-6 md:p-8",
        "bg-white/[0.03] hover:bg-white/[0.06] transition-all duration-500",
        spanMap[item.span || "1x1"],
        item.className
      )}
      style={{
        ...(item.gradient && {
          background: `linear-gradient(135deg, ${item.color}15, transparent 60%)`,
        }),
      }}
    >
      {/* Hover glow */}
      <div
        className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none"
        style={{
          background: item.color
            ? `radial-gradient(600px circle at 50% 50%, ${item.color}15, transparent 60%)`
            : undefined,
        }}
      />

      {/* Content */}
      <div className="relative z-10 h-full flex flex-col">
        {item.icon && (
          <div
            className="w-10 h-10 rounded-xl flex items-center justify-center mb-4 text-lg"
            style={item.color ? { backgroundColor: `${item.color}20`, color: item.color } : undefined}
          >
            {item.icon}
          </div>
        )}
        <h3 className="text-lg font-semibold text-white/90 mb-2">{item.title}</h3>
        <p className="text-sm text-white/40 leading-relaxed">{item.description}</p>
        {item.children && <div className="mt-auto pt-4">{item.children}</div>}
      </div>
    </motion.div>
  );
}

export function BentoGrid({ items, className }: BentoGridProps) {
  return (
    <div className={cn("grid grid-cols-1 md:grid-cols-3 gap-4 auto-rows-auto", className)}>
      {items.map((item, i) => (
        <BentoCard key={item.id} item={item} index={i} />
      ))}
    </div>
  );
}
