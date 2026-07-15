"use client";

import { useState, useEffect, useCallback, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Search, X, ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";
import { projects, funnySearchMessages, funnyCopyMessages } from "@/data/projects";
import { randomItem } from "@/lib/utils";

export function SearchModal() {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [copiedMessage, setCopiedMessage] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);

  const results = query
    ? projects.filter(
        (p) =>
          p.name.toLowerCase().includes(query.toLowerCase()) ||
          p.tagline.toLowerCase().includes(query.toLowerCase()) ||
          p.description.toLowerCase().includes(query.toLowerCase()) ||
          p.technologies.some((g) => g.items.some((t) => t.toLowerCase().includes(query.toLowerCase())))
      )
    : [];

  const toggle = useCallback(() => {
    setOpen((prev) => !prev);
    setQuery("");
    setSelectedIndex(0);
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === "k") {
        e.preventDefault();
        toggle();
      }
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [toggle]);

  useEffect(() => {
    if (open) {
      setTimeout(() => inputRef.current?.focus(), 50);
    }
  }, [open]);

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setSelectedIndex((prev) => Math.min(prev + 1, results.length - 1));
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setSelectedIndex((prev) => Math.max(prev - 1, 0));
    } else if (e.key === "Enter" && results[selectedIndex]) {
      setOpen(false);
      const msg = randomItem(funnyCopyMessages);
      setCopiedMessage(msg);
      setTimeout(() => setCopiedMessage(""), 2000);
      window.location.href = `/${results[selectedIndex].type === "web" ? "web-projects" : "software"}/${results[selectedIndex].id}`;
    }
  };

  const searchMsg = query && results.length === 0 ? randomItem(funnySearchMessages) : "";

  return (
    <>
      {/* Search trigger button */}
      <button
        onClick={toggle}
        className="fixed bottom-8 right-8 z-40 glass rounded-full p-3.5 text-white/60 hover:text-white hover:bg-glass-hover transition-all duration-300 group"
        aria-label="Search (Ctrl+K)"
      >
        <Search className="w-5 h-5 group-hover:scale-110 transition-transform" />
        <span className="absolute -top-8 right-0 text-xs text-white/30 opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">
          Ctrl+K
        </span>
      </button>

      {/* Overlay */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-start justify-center pt-[15vh] px-4"
            onClick={() => setOpen(false)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: -20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: -20 }}
              transition={{ type: "spring", damping: 30, stiffness: 300 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-lg glass-strong rounded-2xl overflow-hidden shadow-2xl"
            >
              {/* Search input */}
              <div className="flex items-center gap-3 px-5 py-4 border-b border-white/10">
                <Search className="w-5 h-5 text-white/40 shrink-0" />
                <input
                  ref={inputRef}
                  type="text"
                  value={query}
                  onChange={(e) => {
                    setQuery(e.target.value);
                    setSelectedIndex(0);
                  }}
                  onKeyDown={handleKeyDown}
                  placeholder="Search software, web projects, or technologies..."
                  className="flex-1 bg-transparent text-white placeholder-white/30 outline-none text-sm"
                />
                <button
                  onClick={() => setOpen(false)}
                  className="text-white/30 hover:text-white/60 transition-colors"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              {/* Results */}
              <div className="max-h-72 overflow-y-auto p-2">
                {query && results.length > 0 ? (
                  results.map((project, i) => (
                    <a
                      key={project.id}
                      href={`/${project.type === "web" ? "web-projects" : "software"}/${project.id}`}
                      onClick={() => setOpen(false)}
                      className={cn(
                        "flex items-center gap-4 px-3 py-3 rounded-xl transition-all duration-150 group",
                        i === selectedIndex ? "bg-white/10" : "hover:bg-white/5"
                      )}
                      onMouseEnter={() => setSelectedIndex(i)}
                    >
                      <span className="text-xl">{project.icon}</span>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2">
                          <span className="text-sm font-medium text-white truncate">
                            {project.name}
                          </span>
                          <span className={cn(
                            "text-[10px] px-1.5 py-0.5 rounded-full uppercase font-mono",
                            project.type === "software"
                              ? "bg-purple-500/20 text-purple-300"
                              : "bg-cyan-500/20 text-cyan-300"
                          )}>
                            {project.type}
                          </span>
                        </div>
                        <p className="text-xs text-white/40 truncate mt-0.5">
                          {project.tagline}
                        </p>
                      </div>
                      <ArrowRight className="w-4 h-4 text-white/20 group-hover:text-white/60 transition-all group-hover:translate-x-0.5" />
                    </a>
                  ))
                ) : query && results.length === 0 ? (
                  <div className="px-3 py-8 text-center">
                    <p className="text-sm text-white/40">{searchMsg}</p>
                    <p className="text-xs text-white/20 mt-2">
                      Try a different search term, or just browse around
                    </p>
                  </div>
                ) : (
                  <div className="px-3 py-6 text-center">
                    <p className="text-sm text-white/30">
                      Search for anything (yes, we have a search bar. We're fancy like that.)
                    </p>
                    <div className="flex items-center justify-center gap-2 mt-4 text-xs text-white/20">
                      <span className="px-2 py-1 rounded border border-white/10">↑↓</span>
                      <span className="text-white/30">Navigate</span>
                      <span className="px-2 py-1 rounded border border-white/10">↵</span>
                      <span className="text-white/30">Open</span>
                      <span className="px-2 py-1 rounded border border-white/10">Esc</span>
                      <span className="text-white/30">Close</span>
                    </div>
                  </div>
                )}
              </div>
            </motion.div>

            {/* Background blur */}
            <div className="absolute inset-0 bg-black/60 backdrop-blur-sm -z-10" />
          </motion.div>
        )}
      </AnimatePresence>

      {/* Copy message toast */}
      <AnimatePresence>
        {copiedMessage && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="fixed bottom-24 right-8 z-50 glass rounded-xl px-4 py-2 text-sm text-white/80"
          >
            {copiedMessage}
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
