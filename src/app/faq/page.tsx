"use client";

import { motion } from "framer-motion";
import { ArrowLeft } from "lucide-react";
import Link from "next/link";

const faqs = [
  {
    q: "Is this software really free?",
    a: "Yes. Seriously. No subscriptions, no 'premium' editions, no data selling. We build software because we want to, not because we want to charge you for it.",
  },
  {
    q: "How do you make money then?",
    a: "We don't. We have day jobs. SOUL Labs is a passion project that started because we wanted better free software. Donations help keep the servers running, but they're absolutely optional.",
  },
  {
    q: "Can I contribute?",
    a: "Absolutely. Everything is open source. Fork it, fix bugs, add features, improve documentation. We review all pull requests (eventually — we're busy coding).",
  },
  {
    q: "Why Windows only?",
    a: "Most of us use Windows. We're trying to expand to Mac and Linux, but cross-platform development is... involved. Mac users, we need to buy a Mac first. Linux users, we promise we're trying 😭",
  },
  {
    q: "Do you collect my data?",
    a: "No. We don't have telemetry, analytics, or tracking. The closest thing to data collection is our download counter, and that's just a number on a page. Your privacy isn't a feature — it's the default.",
  },
  {
    q: "Something is broken!",
    a: "That's not a question, but we appreciate the enthusiasm. Open an issue on GitHub. Include steps to reproduce. Screenshots help. Angry rants are optional but entertaining.",
  },
  {
    q: "Will you build [feature X]?",
    a: "Maybe. Open an issue or a discussion on GitHub. If enough people want it and it makes sense, we'll consider it. If it doesn't make sense, we'll respectfully explain why. Or we might just build it anyway because it sounds fun.",
  },
  {
    q: "Can I use your software commercially?",
    a: "Check the license of each project. Most are MIT or Apache 2.0, which means yes, you can use them commercially. Some are GPL, which means you need to share your changes. Read the license file — it's short, we promise.",
  },
  {
    q: "Do you offer paid support?",
    a: "We don't currently offer paid support, but you can open issues on GitHub and we'll help when we can. If you need guaranteed support, consider hiring us as consultants. (Email us, we're negotiable.)",
  },
  {
    q: "Why the name 'SOUL Labs'?",
    a: "Because 'Mindless Corporate Name Generator #47' was already taken. Also, we put genuine care into everything we build. 'Soul' felt right. 'Labs' sounds like we know what we're doing. Together? Chef's kiss.",
  },
];

export default function FAQPage() {
  return (
    <div className="min-h-screen pt-24 pb-16">
      <div className="fixed top-1/2 right-0 w-[400px] h-[400px] rounded-full bg-green-500/5 blur-[100px] pointer-events-none" />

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
            Frequently Asked Questions
          </h1>
          <p className="text-white/40 mb-10">
            Questions we actually get asked. Plus some we made up because the list was short.
          </p>

          <div className="space-y-3">
            {faqs.map((faq, i) => (
              <motion.details
                key={i}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.03, duration: 0.4 }}
                className="group glass rounded-2xl overflow-hidden transition-all duration-300"
              >
                <summary className="px-6 py-4 cursor-pointer text-sm font-medium text-white/80 hover:text-white transition-colors flex items-center justify-between list-none">
                  {faq.q}
                  <span className="text-white/20 group-open:rotate-45 transition-transform text-lg leading-none">
                    +
                  </span>
                </summary>
                <div className="px-6 pb-4">
                  <p className="text-sm text-white/50 leading-relaxed">{faq.a}</p>
                </div>
              </motion.details>
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  );
}
