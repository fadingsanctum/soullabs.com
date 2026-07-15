"use client";

import { motion } from "framer-motion";
import {
  ArrowLeft,
  Github,
  Download,
  ExternalLink,
  Check,
  Sparkles,
} from "lucide-react";
import { projects, type Project } from "@/data/projects";
import Link from "next/link";
import { ProjectGallery } from "./project-gallery";
import { TechnologyGroups } from "./technology-groups";

interface ProjectDetailProps {
  project: Project;
}

export function ProjectDetail({ project }: ProjectDetailProps) {
  const backHref = `/${project.type === "web" ? "web-projects" : "software"}`;
  const backLabel = project.type === "web" ? "Web Projects" : "Software";

  // Related projects
  const related = projects
    .filter(
      (p) =>
        p.id !== project.id &&
        p.type === project.type &&
        (p.category === project.category ||
          p.platforms.some((pl) => project.platforms.includes(pl)))
    )
    .slice(0, 3);

  return (
    <div className="min-h-screen pt-24 pb-16">
      {/* Background glow */}
      <div
        className="fixed top-0 right-0 w-[600px] h-[600px] rounded-full blur-[150px] pointer-events-none"
        style={{
          background: `radial-gradient(circle, ${project.color}22, transparent 70%)`,
        }}
      />

      <div className="max-w-4xl mx-auto px-6">
        {/* Back link */}
        <motion.a
          href={backHref}
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="inline-flex items-center gap-1.5 text-sm text-white/30 hover:text-white/60 transition-colors mb-8"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          Back to {backLabel}
        </motion.a>

        {/* Gallery */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        >
          <ProjectGallery
            images={project.gallery}
            projectColor={project.color}
            projectIcon={project.icon}
          />
        </motion.div>

        {/* Title */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="mt-8 mb-10"
        >
          <h1 className="text-3xl md:text-4xl font-bold text-white mb-3">
            {project.name}
          </h1>
          <p className="text-lg text-white/50">{project.tagline}</p>
        </motion.div>

        {/* Content grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main content */}
          <div className="lg:col-span-2 space-y-8">
            {/* Long description */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.15 }}
              className="glass rounded-2xl p-6"
            >
              <h2 className="text-lg font-semibold text-white mb-4">
                About this project
              </h2>
              <div className="text-white/60 text-sm leading-relaxed space-y-3">
                {project.longDescription.split("\n\n").map((para, i) => (
                  <p key={i}>{para}</p>
                ))}
              </div>
            </motion.div>

            {/* Features */}
            {project.features.length > 0 && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                className="glass rounded-2xl p-6"
              >
                <h2 className="text-lg font-semibold text-white mb-4">
                  Features
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {project.features.map((feature, i) => (
                    <div key={i} className="flex items-start gap-2.5 text-sm text-white/60">
                      <Check className="w-4 h-4 text-green-400 mt-0.5 shrink-0" />
                      <span>{feature}</span>
                    </div>
                  ))}
                </div>
              </motion.div>
            )}
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Action buttons */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.15 }}
              className="space-y-3"
            >
              {project.type === "web" && project.demoUrl && (
                <a
                  href={project.demoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-white text-black text-sm font-medium hover:scale-[1.02] transition-transform"
                >
                  <ExternalLink className="w-4 h-4" />
                  Visit Website
                </a>
              )}
              {project.type === "software" && project.downloadUrl && (
                <a
                  href={project.downloadUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-white text-black text-sm font-medium hover:scale-[1.02] transition-transform"
                >
                  <Download className="w-4 h-4" />
                  Download (.exe)
                </a>
              )}
              {project.githubUrl && (
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl glass text-white/80 hover:text-white hover:bg-glass-hover text-sm transition-all"
                >
                  <Github className="w-4 h-4" />
                  View Source Code
                </a>
              )}
            </motion.div>

            {/* Things Used */}
            {project.technologies.length > 0 && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                className="glass rounded-2xl p-5"
              >
                <h3 className="text-xs font-semibold text-white/50 uppercase tracking-wider mb-4">
                  Things Used in Making It
                </h3>
                <TechnologyGroups groups={project.technologies} />
              </motion.div>
            )}

            {/* What It Mainly Focuses On */}
            {project.focusAreas.length > 0 && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.25 }}
                className="glass rounded-2xl p-5"
              >
                <h3 className="text-xs font-semibold text-white/50 uppercase tracking-wider mb-4">
                  What It Mainly Focuses On
                </h3>
                <div className="flex flex-wrap gap-2">
                  {project.focusAreas.map((area) => (
                    <span
                      key={area.label}
                      className="inline-flex items-center gap-1.5 text-xs px-3 py-2 rounded-lg bg-purple-500/10 text-purple-300 border border-purple-500/20"
                    >
                      {area.icon && <span>{area.icon}</span>}
                      {area.label}
                    </span>
                  ))}
                </div>
              </motion.div>
            )}

            {/* Details card */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="glass rounded-2xl p-5"
            >
              <h3 className="text-xs font-semibold text-white/50 uppercase tracking-wider mb-4">
                Details
              </h3>
              <div className="space-y-3 text-sm">
                <div className="flex justify-between">
                  <span className="text-white/40">Status</span>
                  <span className="text-white/80 capitalize">{project.status}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-white/40">Category</span>
                  <span className="text-white/80 capitalize">{project.category}</span>
                </div>
                {project.type === "software" && project.latestVersion && (
                  <div className="flex justify-between">
                    <span className="text-white/40">Version</span>
                    <span className="text-white/80 font-mono">v{project.latestVersion}</span>
                  </div>
                )}
              </div>
            </motion.div>
          </div>
        </div>

        {/* Related projects */}
        {related.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="mt-12"
          >
            <h2 className="text-lg font-semibold text-white mb-6">
              Related Projects
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {related.map((p) => (
                <Link
                  key={p.id}
                  href={`/${p.type === "web" ? "web-projects" : "software"}/${p.id}`}
                  className="glass rounded-2xl p-5 hover:bg-glass-hover transition-all group"
                >
                  {p.coverImage ? (
                    <img
                      src={p.coverImage}
                      alt={p.name}
                      className="w-full aspect-video object-cover rounded-lg mb-3"
                    />
                  ) : (
                    <div
                      className="w-full aspect-video rounded-lg mb-3 flex items-center justify-center"
                      style={{ background: `linear-gradient(135deg, ${p.color}22, ${p.color}44)` }}
                    >
                      <span className="text-2xl">{p.icon}</span>
                    </div>
                  )}
                  <h3 className="text-sm font-medium text-white/90 group-hover:text-white transition-colors">
                    {p.name}
                  </h3>
                  <p className="text-xs text-white/40 mt-1 line-clamp-2">
                    {p.tagline}
                  </p>
                </Link>
              ))}
            </div>
          </motion.div>
        )}
      </div>
    </div>
  );
}
