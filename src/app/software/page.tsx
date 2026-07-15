"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Filter, Package, ArrowLeft, Sparkles, Download } from "lucide-react";
import { ProjectPreviewCard } from "@/components/project-preview-card";
import { projects, categories } from "@/data/projects";
import { cn } from "@/lib/utils";
import { ScrollReveal, RevealText } from "@/components/reveal-text";
import { CountUp } from "@/components/sticky-section";
import type { ProjectCategory, ProjectStatus } from "@/data/projects";

export default function SoftwarePage() {
  const [selectedCategory, setSelectedCategory] = useState<ProjectCategory | "all">("all");
  const [selectedStatus, setSelectedStatus] = useState<ProjectStatus | "all">("all");

  const softwareProjects = projects.filter((p) => p.type === "software");

  const filtered = softwareProjects.filter((p) => {
    const catMatch = selectedCategory === "all" || p.category === selectedCategory;
    const statusMatch = selectedStatus === "all" || p.status === selectedStatus;
    return catMatch && statusMatch;
  });

  const totalDownloads = softwareProjects.reduce((sum, p) => sum + (p.downloads || 0), 0);

  return (
    <div className="min-h-screen pt-24 pb-16">
      {/* Background effects */}
      <div className="fixed top-0 right-0 w-[600px] h-[600px] rounded-full bg-purple-500/10 blur-[150px] pointer-events-none" />
      <div className="fixed bottom-0 left-0 w-[400px] h-[400px] rounded-full bg-cyan-500/5 blur-[100px] pointer-events-none" />

      <div className="max-w-6xl mx-auto px-6">
        {/* Back link */}
        <motion.a
          href="/"
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="inline-flex items-center gap-1.5 text-sm text-white/30 hover:text-white/60 transition-colors mb-8"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          Back to dashboard
        </motion.a>

        {/* Header */}
        <ScrollReveal>
          <div className="mb-12">
            <div className="flex items-center gap-3 mb-4">
              <Package className="w-6 h-6 text-purple-400" />
              <RevealText
                text="Software"
                as="h1"
                className="text-3xl md:text-4xl font-bold text-gradient"
              />
            </div>
            <p className="text-white/40 max-w-2xl">
              Free software we built because existing options annoyed us. Open source.
              No subscriptions. No premium editions. Just software.
            </p>

            {/* Stats bar */}
            <div className="flex flex-wrap gap-6 mt-6">
              <div className="flex items-center gap-2 text-sm text-white/30">
                <Package className="w-4 h-4" />
                <span><CountUp end={softwareProjects.length} /> projects</span>
              </div>
              <div className="flex items-center gap-2 text-sm text-white/30">
                <Download className="w-4 h-4" />
                <span><CountUp end={totalDownloads} /> total downloads</span>
              </div>
              <div className="flex items-center gap-2 text-sm text-white/30">
                <Sparkles className="w-4 h-4" />
                <span>100% open source</span>
              </div>
            </div>

            {/* Platform notice */}
            <div className="mt-6 px-5 py-4 rounded-2xl clay text-sm text-white/50">
              We&apos;re still expanding beyond Windows.
              <br />
              Mac and Linux users... please don&apos;t throw tomatoes at us yet 🍅
            </div>
          </div>
        </ScrollReveal>

        {/* Filters */}
        <ScrollReveal delay={0.1}>
          <div className="flex flex-wrap items-center gap-3 mb-10">
            <Filter className="w-4 h-4 text-white/30" />
            <button
              onClick={() => setSelectedCategory("all")}
              className={cn(
                "px-3 py-1.5 rounded-lg text-xs font-medium transition-all",
                selectedCategory === "all"
                  ? "bg-white/10 text-white"
                  : "text-white/40 hover:text-white/70 bg-white/5 hover:bg-white/10"
              )}
            >
              All
            </button>
            {categories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setSelectedCategory(cat.id)}
                className={cn(
                  "px-3 py-1.5 rounded-lg text-xs font-medium transition-all",
                  selectedCategory === cat.id
                    ? "bg-white/10 text-white"
                    : "text-white/40 hover:text-white/70 bg-white/5 hover:bg-white/10"
                )}
              >
                {cat.label}
              </button>
            ))}

            <div className="w-px h-5 bg-white/10 mx-1" />

            {["completed", "in progress", "early access", "archived", "newly added", "constant updates"].map((status) => (
              <button
                key={status}
                onClick={() =>
                  setSelectedStatus(selectedStatus === status ? "all" : status as ProjectStatus)
                }
                className={cn(
                  "px-3 py-1.5 rounded-lg text-xs font-medium transition-all",
                  selectedStatus === status
                    ? "bg-white/10 text-white"
                    : "text-white/30 hover:text-white/50 bg-transparent"
                )}
              >
                {status === "in progress" ? "In Progress" : status.charAt(0).toUpperCase() + status.slice(1)}
              </button>
            ))}
          </div>
        </ScrollReveal>

        {/* Results */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="text-xs text-white/20 mb-6"
        >
          {filtered.length} project{filtered.length !== 1 ? "s" : ""} found
        </motion.p>

        {/* Project grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {filtered.map((project, index) => (
            <ProjectPreviewCard key={project.id} project={project} index={index} />
          ))}
        </div>

        {/* Empty state */}
        {filtered.length === 0 && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center py-20"
          >
            {softwareProjects.length === 0 ? (
              <>
                <p className="text-white/30 text-lg">No software projects yet.</p>
                <p className="text-white/20 text-sm mt-2">
                  Check back soon — we&apos;re building something.
                </p>
              </>
            ) : (
              <>
                <p className="text-white/30 text-lg">No projects match your filters.</p>
                <button
                  onClick={() => {
                    setSelectedCategory("all");
                    setSelectedStatus("all");
                  }}
                  className="mt-4 text-sm text-purple-400 hover:text-purple-300 transition-colors"
                >
                  Clear filters
                </button>
              </>
            )}
          </motion.div>
        )}
      </div>
    </div>
  );
}
