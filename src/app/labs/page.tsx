"use client";

import { motion } from "framer-motion";
import { ArrowLeft, Beaker, AlertTriangle, FlaskConical } from "lucide-react";
import Link from "next/link";

export default function LabsPage() {
  return (
    <div className="min-h-screen pt-24 pb-16">
      <div className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] rounded-full bg-amber-500/5 blur-[100px] pointer-events-none" />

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
            <Beaker className="w-6 h-6 text-amber-400" />
            <h1 className="text-3xl md:text-4xl font-bold text-gradient">
              Labs
            </h1>
          </div>

          <div className="glass rounded-2xl p-6 mb-8 flex items-start gap-4">
            <AlertTriangle className="w-5 h-5 text-amber-400 shrink-0 mt-0.5" />
            <div>
              <p className="text-sm text-white/70 font-medium mb-1">
                Experimental Zone
              </p>
              <p className="text-sm text-white/40">
                These projects are prototypes, experiments, and &quot;what if&quot; ideas.
                They might work. They might set your computer on fire.
                They might be abandoned next week. You have been warned.
              </p>
            </div>
          </div>

          <div className="text-center py-20">
            <FlaskConical className="w-12 h-12 text-white/10 mx-auto mb-4" />
            <p className="text-white/30 text-lg mb-2">Nothing cooking right now</p>
            <p className="text-white/20 text-sm">
              We&apos;re experimenting in stealth mode.
              <br />
              Check back when we&apos;ve blown something up (figuratively, probably).
            </p>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
