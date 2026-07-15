"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Heart, Github, Youtube, Coffee } from "lucide-react";
import { randomItem } from "@/lib/utils";
import { funnyFooters } from "@/data/projects";

export function Footer() {
  const [message, setMessage] = useState("");
  const [year] = useState(new Date().getFullYear());

  useEffect(() => {
    setMessage(randomItem(funnyFooters));
    const interval = setInterval(() => {
      setMessage(randomItem(funnyFooters));
    }, 8000);
    return () => clearInterval(interval);
  }, []);

  return (
    <footer className="relative border-t border-white/[0.06] bg-black/50 backdrop-blur-xl">
      <div className="max-w-6xl mx-auto px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-12">
          {/* Brand */}
          <div className="md:col-span-1">
            <h3 className="text-lg font-bold text-gradient-accent mb-3">
              SOUL Labs
            </h3>
            <p className="text-sm text-white/40 leading-relaxed">
              Free software. Open source.
              <br />
              Created with caffeine and questionable decisions.
            </p>
          </div>

          {/* Links */}
          <div>
            <h4 className="text-xs font-semibold text-white/50 uppercase tracking-wider mb-4">
              Explore
            </h4>
            <ul className="space-y-2.5">
              {[
                { label: "Software", href: "/software" },
                { label: "Web Projects", href: "/web-projects" },
                { label: "About", href: "/about" },
                { label: "FAQ", href: "/faq" },
              ].map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="text-sm text-white/40 hover:text-white/80 transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Support */}
          <div>
            <h4 className="text-xs font-semibold text-white/50 uppercase tracking-wider mb-4">
              Support
            </h4>
            <ul className="space-y-2.5">
              {[
                { label: "Donate", href: "/support" },
                  { label: "GitHub", href: "https://github.com/fadingsanctum" },
              ].map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    target={link.href.startsWith("http") ? "_blank" : undefined}
                    rel={link.href.startsWith("http") ? "noopener noreferrer" : undefined}
                    className="text-sm text-white/40 hover:text-white/80 transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Social */}
          <div>
            <h4 className="text-xs font-semibold text-white/50 uppercase tracking-wider mb-4">
              Connect
            </h4>
            <div className="flex items-center gap-3">
              <a
                href="https://github.com/fadingsanctum"
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-xl glass flex items-center justify-center text-white/40 hover:text-white hover:bg-glass-hover transition-all"
                aria-label="GitHub"
              >
                <Github className="w-4 h-4" />
              </a>
              <a
                href="https://youtube.com/@soul_lifestyle0900?si=x5Lsj7aN-aqLNU12"
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-xl glass flex items-center justify-center text-white/40 hover:text-white hover:bg-glass-hover transition-all"
                aria-label="YouTube"
              >
                <Youtube className="w-4 h-4" />
              </a>
              <a
                href="/support"
                className="w-9 h-9 rounded-xl glass flex items-center justify-center text-white/40 hover:text-white hover:bg-glass-hover transition-all"
                aria-label="Support"
              >
                <Heart className="w-4 h-4" />
              </a>
            </div>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-white/[0.06] pt-8">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            {/* Rotating funny message */}
            <motion.p
              key={message}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-xs text-white/30 text-center md:text-left max-w-md"
            >
              {message}
            </motion.p>

            <p className="text-xs text-white/20">
              &copy; {year} SOUL Labs. No rights reserved.
              <span className="mx-1">·</span>
              Open source everything.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
