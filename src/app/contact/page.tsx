"use client";

import { motion } from "framer-motion";
import { ArrowLeft, Mail, MessageCircle, Github, Twitter } from "lucide-react";
import Link from "next/link";

export default function ContactPage() {
  return (
    <div className="min-h-screen pt-24 pb-16">
      <div className="fixed top-0 left-0 w-[400px] h-[400px] rounded-full bg-blue-500/10 blur-[120px] pointer-events-none" />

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
          <h1 className="text-3xl md:text-4xl font-bold text-gradient mb-6">
            Get in Touch
          </h1>
          <p className="text-white/50 mb-10">
            We don&apos;t have a fancy contact form. Here are better ways to reach us.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {[
              {
                icon: <Github className="w-5 h-5" />,
                title: "GitHub Issues",
                desc: "Bug reports, feature requests, or just saying hi",
                color: "text-white",
                href: "https://github.com/soul-labs",
              },
              {
                icon: <MessageCircle className="w-5 h-5" />,
                title: "Discord (soon)",
                desc: "Chat with the community and the devs",
                color: "text-indigo-400",
                href: "#",
                comingSoon: true,
              },
              {
                icon: <Mail className="w-5 h-5" />,
                title: "Email",
                desc: "For serious inquiries and fan mail",
                color: "text-amber-400",
                href: "mailto:hello@soul-labs.com",
              },
              {
                icon: <Twitter className="w-5 h-5" />,
                title: "Twitter / X",
                desc: "We post memes and release announcements",
                color: "text-sky-400",
                href: "#",
              },
            ].map((method, i) => (
              <motion.a
                key={i}
                href={method.href}
                target={method.href.startsWith("http") ? "_blank" : undefined}
                rel={method.href.startsWith("http") ? "noopener noreferrer" : undefined}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 + i * 0.1 }}
                className="glass rounded-2xl p-5 hover:bg-glass-hover transition-all group"
              >
                <div className="flex items-center gap-3 mb-3">
                  <div className={`${method.color} group-hover:scale-110 transition-transform`}>
                    {method.icon}
                  </div>
                  <h3 className="text-sm font-semibold text-white group-hover:text-white transition-colors">
                    {method.title}
                    {method.comingSoon && (
                      <span className="ml-2 text-[10px] text-yellow-400 bg-yellow-500/10 px-1.5 py-0.5 rounded-full">
                        Soon
                      </span>
                    )}
                  </h3>
                </div>
                <p className="text-xs text-white/40">{method.desc}</p>
              </motion.a>
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.6 }}
            className="mt-12 glass rounded-2xl p-6 text-center"
          >
            <p className="text-sm text-white/50">
              We reply to everything. Eventually. If we don&apos;t reply, nudge us.
              <br />
              We&apos;re probably just deep in a coding rabbit hole and forgot about the outside world.
            </p>
          </motion.div>
        </motion.div>
      </div>
    </div>
  );
}
