"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { cn } from "@/lib/utils";
import { ArrowUpRight } from "lucide-react";

interface MasonryItem {
  id: string;
  type?: "software" | "web";
  icon: string;
  title: string;
  tagline: string;
  color: string;
  gradient: string;
  status: string;
  size?: "small" | "medium" | "large";
}

interface MasonryGridProps {
  items: MasonryItem[];
  className?: string;
}

export function MasonryGrid({ items, className }: MasonryGridProps) {
  return (
    <div
      className={cn(
        "grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-4",
        className
      )}
    >
      {items.map((item, i) => (
        <MasonryCard key={item.id} item={item} index={i} />
      ))}
    </div>
  );
}

function MasonryCard({ item, index }: { item: MasonryItem; index: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-50px" });

  const heights = {
    small: "h-48",
    medium: "h-64",
    large: "h-80 md:h-96",
  };

  const href = `/${item.type === "web" ? "web-projects" : "software"}/${item.id}`;

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 40 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{
        delay: index * 0.05,
        duration: 0.6,
        ease: [0.16, 1, 0.3, 1],
      }}
      className={cn(
        "group relative overflow-hidden rounded-2xl border border-white/[0.06] bg-white/[0.02]",
        "hover:border-white/[0.15] transition-all duration-500 cursor-pointer",
        heights[item.size || "medium"]
      )}
      onClick={() => window.location.href = href}
    >
      {/* Gradient overlay */}
      <div
        className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-700"
        style={{
          background: `linear-gradient(135deg, ${item.color}25, transparent 60%)`,
        }}
      />

      {/* Bottom gradient */}
      <div className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-black/80 via-black/40 to-transparent" />

      {/* Content */}
      <div className="relative z-10 h-full flex flex-col justify-end p-5">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="text-xl">{item.icon}</span>
            <div>
              <h3 className="text-sm font-semibold text-white/90 group-hover:text-white transition-colors">
                {item.title}
              </h3>
              <span
                className={cn(
                  "text-[10px] px-1.5 py-0.5 rounded-full uppercase font-mono font-medium inline-block mt-0.5",
                  item.status === "completed" && "bg-green-500/15 text-green-400",
                  item.status === "in progress" && "bg-blue-500/15 text-blue-400",
                  item.status === "early access" && "bg-amber-500/15 text-amber-400",
                  item.status === "archived" && "bg-white/10 text-white/40",
                  item.status === "newly added" && "bg-indigo-500/15 text-indigo-400",
                  item.status === "boredom" && "bg-pink-500/15 text-pink-400",
                  item.status === "constant updates" && "bg-cyan-500/15 text-cyan-400"
                )}
              >
                {item.status}
              </span>
            </div>
          </div>
          <ArrowUpRight className="w-4 h-4 text-white/20 group-hover:text-white/60 transition-all group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
        </div>
        <p className="text-xs text-white/40 mt-1 line-clamp-1">{item.tagline}</p>
      </div>
    </motion.div>
  );
}
