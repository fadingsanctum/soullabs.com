"use client";

import { motion } from "framer-motion";
import { Globe, ArrowLeft } from "lucide-react";
import { ProjectPreviewCard } from "@/components/project-preview-card";
import { projects } from "@/data/projects";

export default function WebProjectsPage() {
  const webProjects = projects.filter((p) => p.type === "web");

  return (
    <div className="min-h-screen pt-24 pb-16">
      {/* Background glow */}
      <div className="fixed top-0 left-0 w-[400px] h-[400px] rounded-full bg-cyan-500/10 blur-[120px] pointer-events-none" />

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
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="mb-12"
        >
          <div className="flex items-center gap-3 mb-4">
            <Globe className="w-6 h-6 text-cyan-400" />
            <h1 className="text-3xl md:text-4xl font-bold text-gradient">
              Web Projects
            </h1>
          </div>
          <p className="text-white/40 max-w-2xl">
            Websites and web applications we&apos;ve built. Not downloadable — but
            every single one is open source.
          </p>
        </motion.div>

        {/* Projects grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {webProjects.map((project, index) => (
            <ProjectPreviewCard key={project.id} project={project} index={index} />
          ))}
        </div>

        {webProjects.length === 0 && (
          <div className="text-center py-20">
            <p className="text-white/30 text-lg">No web projects yet.</p>
            <p className="text-white/20 text-sm mt-2">
              We&apos;re working on something. Check back soon.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
