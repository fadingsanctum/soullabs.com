"use client";

import { useParams } from "next/navigation";
import { motion } from "framer-motion";
import { ArrowLeft } from "lucide-react";
import { projects } from "@/data/projects";
import Link from "next/link";
import { ProjectDetail } from "@/components/project-detail";

export default function ProjectDetailPage() {
  const params = useParams();
  const project = projects.find((p) => p.id === params.slug && p.type === "software");

  if (!project) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-4xl font-bold text-gradient mb-4">
            Project not found
          </h1>
          <p className="text-white/40 mb-8">
            This project either doesn&apos;t exist or we deleted it by accident.
            <br />
            (It was probably an accident.)
          </p>
          <Link
            href="/software"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-xl glass text-white/80 hover:text-white transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to Software
          </Link>
        </div>
      </div>
    );
  }

  return <ProjectDetail project={project} />;
}
