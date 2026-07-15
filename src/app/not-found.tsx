"use client";

import { motion } from "framer-motion";
import { ArrowLeft } from "lucide-react";
import Link from "next/link";

export default function NotFound() {
  return (
    <div className="min-h-screen flex items-center justify-center p-6">
      <div className="absolute inset-0 bg-gradient-to-br from-purple-500/5 via-transparent to-cyan-500/5 pointer-events-none" />

      <div className="relative z-10 text-center max-w-lg">
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        >
          <span className="text-8xl block mb-6">🔍</span>
          <h1 className="text-6xl font-bold text-gradient mb-4">404</h1>
          <p className="text-xl text-white/50 mb-2">
            This page doesn&apos;t exist.
          </p>
          <p className="text-sm text-white/30 mb-8 leading-relaxed">
            Either someone moved it, we deleted it by accident,
            <br />
            or you&apos;re exploring places you shouldn&apos;t.
            <br />
            (We respect the curiosity though 🗿)
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
            <Link
              href="/"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-white text-black font-medium text-sm hover:scale-[1.02] transition-transform"
            >
              <ArrowLeft className="w-4 h-4" />
              Take me home
            </Link>
            <Link
              href="/software"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl glass text-white/80 hover:text-white text-sm transition-all"
            >
              Browse Software
            </Link>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
