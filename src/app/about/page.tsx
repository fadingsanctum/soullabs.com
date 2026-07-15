"use client";

import { motion } from "framer-motion";
import { ArrowLeft, Heart, Code2, Coffee } from "lucide-react";
import Link from "next/link";
import { projects } from "@/data/projects";

export default function AboutPage() {
  const softwareCount = projects.filter((p) => p.type === "software").length;
  return (
    <div className="min-h-screen pt-24 pb-16">
      <div className="fixed top-1/2 left-0 w-[400px] h-[400px] rounded-full bg-purple-500/5 blur-[100px] pointer-events-none" />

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
          <h1 className="text-4xl md:text-5xl font-bold mb-6">
            <span className="text-gradient">About</span>{" "}
            <span className="text-gradient-accent">SOUL Labs</span>
          </h1>

          <div className="space-y-6 text-white/60 text-sm leading-relaxed">
            <p>
              SOUL Labs is an independent software studio. We build free, open-source
              software because we believe good tools shouldn&apos;t come with
              subscription fees, data collection, or corporate nonsense.
            </p>
            <p>
              We started because we were annoyed. Annoyed that good software costs
              a monthly fee. Annoyed that &quot;free&quot; always meant &quot;your
              data is the product.&quot; Annoyed that open-source alternatives
              often looked like they were designed in 1998.
            </p>
            <p>
              So we decided to build the software we wanted to use. Audio mixers
              that don&apos;t crash. Image editors that open in under 2 seconds.
              Terminal emulators that respect your GPU. AI tools that don&apos;t
              require a cloud subscription.
            </p>
            <p>
              Everything we make is free. Open source. No ads. No telemetry.
              No &quot;upgrade to premium&quot; buttons. Just software that works.
            </p>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 my-10">
            {[
              { icon: "📦", value: `${softwareCount}+`, label: "Projects" },
              { icon: "⭐", value: "100%", label: "Open Source" },
              { icon: "☕", value: "∞", label: "Coffee Consumed" },
              { icon: "💜", value: "0", label: "Corporate BS" },
            ].map((stat, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 + i * 0.1 }}
                className="glass rounded-2xl p-4 text-center"
              >
                <span className="text-2xl block mb-2">{stat.icon}</span>
                <div className="text-xl font-bold text-white">{stat.value}</div>
                <div className="text-xs text-white/40 mt-1">{stat.label}</div>
              </motion.div>
            ))}
          </div>

          {/* Values */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 my-10">
            {[
              {
                icon: <Heart className="w-5 h-5 text-pink-400" />,
                title: "Made with Love",
                desc: "And questionable life choices. But mostly love.",
              },
              {
                icon: <Code2 className="w-5 h-5 text-purple-400" />,
                title: "Open Source",
                desc: "Every line of code is public. Steal it. Improve it. Share it.",
              },
              {
                icon: <Coffee className="w-5 h-5 text-amber-400" />,
                title: "Caffeine Powered",
                desc: "We run on coffee and spite. Donations fund both.",
              },
            ].map((value, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 + i * 0.1 }}
                className="glass rounded-2xl p-5"
              >
                <div className="mb-3">{value.icon}</div>
                <h3 className="text-sm font-semibold text-white/90 mb-1">
                  {value.title}
                </h3>
                <p className="text-xs text-white/50">{value.desc}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  );
}
