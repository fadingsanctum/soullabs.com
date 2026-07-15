"use client";

import { motion } from "framer-motion";
import { ArrowLeft, Newspaper } from "lucide-react";
import { projects } from "@/data/projects";
import { cn } from "@/lib/utils";

export default function ChangelogPage() {
  const allUpdates = projects
    .filter((p) => p.versions)
    .flatMap((p) =>
      p.versions!.map((v) => ({
        projectName: p.name,
        projectIcon: p.icon,
        projectColor: p.color,
        projectType: p.type,
        ...v,
      }))
    )
    .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());

  // For now, show timeline entries as updates
  const allTimeline = projects
    .filter((p) => p.timeline)
    .flatMap((p) =>
      p.timeline!.map((t) => ({
        projectName: p.name,
        projectIcon: p.icon,
        projectColor: p.color,
        projectType: p.type,
        ...t,
      }))
    )
    .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());

  return (
    <div className="min-h-screen pt-24 pb-16">
      <div className="fixed top-0 right-0 w-[400px] h-[400px] rounded-full bg-green-500/10 blur-[120px] pointer-events-none" />

      <div className="max-w-3xl mx-auto px-6">
        <motion.a
          href="/"
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="inline-flex items-center gap-1.5 text-sm text-white/30 hover:text-white/60 transition-colors mb-8"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          Back to dashboard
        </motion.a>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        >
          <div className="flex items-center gap-3 mb-4">
            <Newspaper className="w-6 h-6 text-green-400" />
            <h1 className="text-3xl md:text-4xl font-bold text-gradient">
              Updates
            </h1>
          </div>
          <p className="text-white/40 mb-10">
            Changelogs, releases, and developer ramblings. We try to keep this updated.
            Emphasis on &quot;try.&quot;
          </p>

          {/* Timeline */}
          <div className="relative">
            <div className="absolute left-[15px] top-2 bottom-2 w-px bg-white/[0.06]" />

            <div className="space-y-6">
              {allTimeline.map((event, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.02, duration: 0.4 }}
                  className="relative pl-10"
                >
                  <div
                    className="absolute left-[7px] top-1.5 w-[17px] h-[17px] rounded-full flex items-center justify-center"
                    style={{
                      backgroundColor: `${event.projectColor}22`,
                      borderColor: event.projectColor,
                    }}
                  >
                    <div
                      className="w-[5px] h-[5px] rounded-full"
                      style={{ backgroundColor: event.projectColor }}
                    />
                  </div>

                  <div className="glass rounded-2xl p-4 hover:bg-glass-hover transition-all">
                    <div className="flex items-center gap-2 mb-2">
                      <span className="text-base">{event.projectIcon}</span>
                      <span className="text-xs font-medium text-white/60">
                        {event.projectName}
                      </span>
                      <span
                        className={cn(
                          "text-[10px] px-1.5 py-0.5 rounded-full font-mono uppercase",
                          event.projectType === "software"
                            ? "bg-purple-500/15 text-purple-300"
                            : "bg-cyan-500/15 text-cyan-300"
                        )}
                      >
                        {event.projectType}
                      </span>
                    </div>
                    <h3 className="text-sm font-medium text-white mb-0.5">
                      {event.title}
                    </h3>
                    <p className="text-xs text-white/40">{event.description}</p>
                    <span className="text-[10px] text-white/20 font-mono mt-2 block">
                      {new Date(event.date).toLocaleDateString("en-US", {
                        year: "numeric",
                        month: "long",
                        day: "numeric",
                      })}
                    </span>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          {allTimeline.length === 0 && (
            <div className="text-center py-20 glass rounded-2xl">
              <p className="text-white/30">No updates yet. We&apos;ve been busy coding.</p>
            </div>
          )}
        </motion.div>
      </div>
    </div>
  );
}
