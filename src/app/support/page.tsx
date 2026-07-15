"use client";

import { motion } from "framer-motion";
import { ArrowLeft, Heart, Sparkles } from "lucide-react";
import Link from "next/link";

export default function SupportPage() {
  return (
    <div className="min-h-screen pt-24 pb-16">
      <div className="fixed top-0 right-0 w-[400px] h-[400px] rounded-full bg-pink-500/10 blur-[120px] pointer-events-none" />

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
          className="text-center"
        >
          <div className="flex items-center justify-center gap-3 mb-6">
            <Heart className="w-6 h-6 text-pink-400" />
            <h1 className="text-3xl md:text-4xl font-bold text-gradient">
              Support SOUL Labs
            </h1>
          </div>

          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2, duration: 0.5 }}
            className="glass rounded-3xl p-12 md:p-16 mb-8"
          >
            <motion.div
              animate={{ rotate: [0, -5, 5, -5, 0] }}
              transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
              className="text-6xl md:text-7xl mb-8"
            >
              💜
            </motion.div>

            <p className="text-xl md:text-2xl text-white/80 font-light mb-4 leading-relaxed">
              Nah, don&apos;t worry about it 🙏
            </p>
            <p className="text-lg text-white/50 font-light mb-8 leading-relaxed">
              Just checking your hospitality and loyalty 🫡✨
              <br />
              <span className="text-white/30 text-base">
                (You passed. Both are immaculate. 🏆)
              </span>
            </p>

            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5, duration: 0.4 }}
            >
              <Link
                href="/"
                className="inline-flex items-center gap-2 px-8 py-3.5 rounded-xl glass text-white/80 hover:text-white hover:bg-glass-hover text-sm transition-all group"
              >
                <Sparkles className="w-4 h-4 text-pink-400 group-hover:rotate-12 transition-transform" />
                Head back to the dashboard
                <span className="group-hover:translate-x-1 transition-transform">→</span>
              </Link>
            </motion.div>
          </motion.div>
        </motion.div>
      </div>
    </div>
  );
}
