"use client";

import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { cn } from "@/lib/utils";
import type { Project } from "@/data/projects";

const statusConfig = {
  "completed": { label: "Completed", className: "bg-green-500/15 text-green-400" },
  "in progress": { label: "In Progress", className: "bg-blue-500/15 text-blue-400" },
  "archived": { label: "Archived", className: "bg-white/10 text-white/40" },
  "early access": { label: "Early Access", className: "bg-amber-500/15 text-amber-400" },
  "newly added": { label: "Newly Added", className: "bg-indigo-500/15 text-indigo-400" },
  "boredom": { label: "Boredom", className: "bg-pink-500/15 text-pink-400" },
  "constant updates": { label: "Constant Updates", className: "bg-cyan-500/15 text-cyan-400" },
} as const;

export function ProjectPreviewCard({
  project,
  index = 0,
}: {
  project: Project;
  index?: number;
}) {
  const status = statusConfig[project.status];

  return (
    <motion.a
      href={`/${project.type === "web" ? "web-projects" : "software"}/${project.id}`}
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ delay: index * 0.05, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
      className="group relative block p-[1px] rounded-2xl overflow-hidden"
    >
      {/* Hover border glow */}
      <div
        className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"
        style={{
          background: `linear-gradient(135deg, ${project.color}44, transparent 50%)`,
        }}
      />

      <div className="relative z-10 bg-[#0a0a0f] rounded-2xl h-full border border-white/[0.06] group-hover:border-white/[0.12] transition-all duration-500 overflow-hidden">
        {/* Cover image */}
        <div className="relative aspect-video bg-white/[0.02] overflow-hidden">
          {project.coverImage ? (
            <img
              src={project.coverImage}
              alt={project.name}
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
            />
          ) : (
            <div
              className="w-full h-full flex items-center justify-center"
              style={{ background: `linear-gradient(135deg, ${project.color}22, ${project.color}44)` }}
            >
              <span className="text-5xl opacity-60">{project.icon}</span>
            </div>
          )}
          {/* Gradient overlay */}
          <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0f] via-transparent to-transparent" />
        </div>

        {/* Content */}
        <div className="p-5">
          <div className="flex items-start justify-between gap-3 mb-2">
            <h3 className="font-semibold text-white group-hover:text-white transition-colors">
              {project.name}
            </h3>
            <ArrowUpRight className="w-4 h-4 text-white/20 group-hover:text-white/60 transition-all group-hover:translate-x-0.5 group-hover:-translate-y-0.5 shrink-0 mt-0.5" />
          </div>

          <p className="text-sm text-white/50 leading-relaxed line-clamp-2 mb-3">
            {project.description || project.tagline}
          </p>

          {/* Status badge */}
          <span
            className={cn(
              "inline-block text-[10px] px-2 py-0.5 rounded-full uppercase font-mono font-medium",
              status.className
            )}
          >
            {status.label}
          </span>
        </div>
      </div>
    </motion.a>
  );
}
