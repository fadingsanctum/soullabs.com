"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Settings, X, RotateCcw, Monitor, Sparkles } from "lucide-react";
import { cn } from "@/lib/utils";
import { useCursor, type CursorStyle } from "@/contexts/cursor-context";
import { CURSOR_STYLES } from "./cursor";
import { useLenis } from "@/contexts/lenis-context";

const cursorOptions: { id: CursorStyle; emoji: string; label: string; desc: string }[] = [
  { id: "default", emoji: "◯", label: "Default Ring", desc: "Minimalist glass ring" },
  { id: "magnetic", emoji: "🧲", label: "Magnetic Trail", desc: "Trailing dots follow your every move" },
  { id: "peanut", emoji: "🥜", label: "Peanut Snoopy", desc: "A noble peanut guides your journey" },
  { id: "slime", emoji: "🫧", label: "Slime Blob", desc: "Gooey, stretchy, questionable physics" },
  { id: "srgb", emoji: "🌈", label: "Real SRGB", desc: "Cycles through the entire color spectrum" },
  { id: "aurora", emoji: "🌌", label: "Aurora Wave", desc: "Flowing northern lights at your fingertip" },
  { id: "pixel", emoji: "✨", label: "Pixel Dust", desc: "Leaves a trail of pixelated sparkles" },
  { id: "neon", emoji: "💎", label: "Neon Glow", desc: "Pulsing neon ring with glow effect" },
];

const sizeOptions = [
  { value: 16, label: "S" },
  { value: 24, label: "M" },
  { value: 32, label: "L" },
  { value: 48, label: "XL" },
];

const opacityOptions = [
  { value: 0.4, label: "Ghost" },
  { value: 0.7, label: "Normal" },
  { value: 1, label: "Solid" },
];

export function SettingsPanel() {
  const [isOpen, setIsOpen] = useState(false);
  const { config, setStyle, setSize, setOpacity, setTrail, reset } = useCursor();
  const [activeTab, setActiveTab] = useState<"cursors" | "options">("cursors");

  const { stop: stopLenis, start: startLenis } = useLenis();

  // Lock body scroll and stop Lenis when panel is open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
      stopLenis();
    } else {
      document.body.style.overflow = "";
      startLenis();
    }
    return () => {
      document.body.style.overflow = "";
      startLenis();
    };
  }, [isOpen, stopLenis, startLenis]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setIsOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  return (
    <>
      {/* Gear trigger button */}
      <button
        onClick={() => setIsOpen(true)}
        className="fixed bottom-8 left-8 z-40 glass rounded-full p-3.5 text-white/60 hover:text-white hover:bg-glass-hover transition-all duration-300 group"
        aria-label="Customize experience"
      >
        <Settings className="w-5 h-5 group-hover:rotate-90 transition-transform duration-500" />
        <span className="absolute -top-8 left-0 text-xs text-white/30 opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">
          Customize
        </span>
      </button>

      {/* Panel overlay */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-end md:items-center justify-center p-4"
            onClick={() => setIsOpen(false)}
          >
            <motion.div
              initial={{ opacity: 0, y: 30, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 20, scale: 0.97 }}
              transition={{ type: "spring", damping: 30, stiffness: 300 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-lg glass-strong rounded-2xl overflow-hidden shadow-2xl max-h-[80vh] flex flex-col"
            >
              {/* Header */}
              <div className="flex items-center justify-between px-5 py-4 border-b border-white/10">
                <div className="flex items-center gap-2">
                  <Settings className="w-4 h-4 text-white/40" />
                  <h2 className="text-sm font-medium text-white">Customize Experience</h2>
                </div>
                <button
                  onClick={() => setIsOpen(false)}
                  className="text-white/30 hover:text-white/60 transition-colors"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              {/* Platform notice */}
              <div className="px-5 py-3 bg-amber-500/10 border-b border-white/5">
                <p className="text-[11px] text-amber-400/80 flex items-center gap-1.5">
                  <Monitor className="w-3 h-3" />
                  Only for Windows (sad) sorry.... 🍎🐧 users, we see you 😭
                </p>
              </div>

              {/* Tabs */}
              <div className="flex border-b border-white/5 px-5">
                {[
                  { id: "cursors" as const, label: "Cursors", emoji: "🖱️" },
                  { id: "options" as const, label: "Options", emoji: "⚙️" },
                ].map((tab) => (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id)}
                    className={cn(
                      "px-4 py-2.5 text-xs font-medium transition-all relative",
                      activeTab === tab.id
                        ? "text-white"
                        : "text-white/40 hover:text-white/70"
                    )}
                  >
                    <span className="mr-1.5">{tab.emoji}</span>
                    {tab.label}
                    {activeTab === tab.id && (
                      <motion.div
                        layoutId="settings-tab"
                        className="absolute bottom-0 left-0 right-0 h-[2px] bg-purple-500"
                      />
                    )}
                  </button>
                ))}
              </div>

              {/* Scrollable content area */}
              <div
                data-lenis-prevent
                className="flex-1 overflow-y-auto min-h-0 p-5"
                style={{ overscrollBehavior: "contain", scrollbarWidth: "thin" }}
              >
                {activeTab === "cursors" ? (
                  <div className="space-y-2">
                    <p className="text-[10px] text-white/30 uppercase tracking-wider font-semibold mb-3">
                      Choose your cursor
                    </p>
                    {cursorOptions.map((cursor) => (
                      <button
                        key={cursor.id}
                        onClick={() => setStyle(cursor.id)}
                        className={cn(
                          "w-full flex items-center gap-3 px-4 py-3 rounded-xl text-left transition-all duration-200",
                          config.style === cursor.id
                            ? "bg-purple-500/15 border border-purple-500/30"
                            : "bg-white/[0.03] border border-transparent hover:bg-white/[0.06]"
                        )}
                      >
                        <span className="text-xl w-8 h-8 flex items-center justify-center">
                          {cursor.emoji}
                        </span>
                        <div className="flex-1 min-w-0">
                          <span className="text-sm font-medium text-white/90 block">
                            {cursor.label}
                          </span>
                          <span className="text-[11px] text-white/40 block mt-0.5">
                            {cursor.desc}
                          </span>
                        </div>
                        {config.style === cursor.id && (
                          <div className="w-2 h-2 rounded-full bg-purple-500 shrink-0" />
                        )}
                      </button>
                    ))}
                  </div>
                ) : (
                  <div className="space-y-6">
                    <div>
                      <p className="text-[10px] text-white/30 uppercase tracking-wider font-semibold mb-3">
                        Size
                      </p>
                      <div className="flex gap-2">
                        {sizeOptions.map((opt) => (
                          <button
                            key={opt.value}
                            onClick={() => setSize(opt.value)}
                            className={cn(
                              "flex-1 px-3 py-2 rounded-lg text-xs font-medium transition-all text-center",
                              config.size === opt.value
                                ? "bg-purple-500/15 text-purple-300 border border-purple-500/30"
                                : "bg-white/5 text-white/40 hover:text-white/70 border border-transparent"
                            )}
                          >
                            {opt.label}
                          </button>
                        ))}
                      </div>
                    </div>

                    <div>
                      <p className="text-[10px] text-white/30 uppercase tracking-wider font-semibold mb-3">
                        Opacity
                      </p>
                      <div className="flex gap-2">
                        {opacityOptions.map((opt) => (
                          <button
                            key={opt.value}
                            onClick={() => setOpacity(opt.value)}
                            className={cn(
                              "flex-1 px-3 py-2 rounded-lg text-xs font-medium transition-all text-center",
                              config.opacity === opt.value
                                ? "bg-purple-500/15 text-purple-300 border border-purple-500/30"
                                : "bg-white/5 text-white/40 hover:text-white/70 border border-transparent"
                            )}
                          >
                            {opt.label}
                          </button>
                        ))}
                      </div>
                    </div>

                    <div className="flex items-center justify-between py-2">
                      <div>
                        <p className="text-sm text-white/80">Trail Effect</p>
                        <p className="text-[11px] text-white/40">Show ambient glow trail</p>
                      </div>
                      <button
                        onClick={() => setTrail(!config.trail)}
                        className={cn(
                          "w-10 h-6 rounded-full transition-all relative shrink-0",
                          config.trail ? "bg-purple-500" : "bg-white/10"
                        )}
                      >
                        <div
                          className={cn(
                            "absolute top-0.5 w-5 h-5 rounded-full bg-white transition-all shadow-sm",
                            config.trail ? "left-[18px]" : "left-0.5"
                          )}
                        />
                      </button>
                    </div>
                  </div>
                )}
              </div>

              {/* Footer */}
              <div className="px-5 py-3 border-t border-white/10 flex items-center justify-between">
                <button
                  onClick={reset}
                  className="inline-flex items-center gap-1.5 text-xs text-white/30 hover:text-white/60 transition-colors"
                >
                  <RotateCcw className="w-3 h-3" />
                  Reset to defaults
                </button>
                <div className="flex items-center gap-1 text-[10px] text-white/20">
                  <Sparkles className="w-3 h-3" />
                  <span>Cursor: {CURSOR_STYLES[config.style]?.label || config.style}</span>
                </div>
              </div>
            </motion.div>

            {/* Background blur */}
            <div className="absolute inset-0 bg-black/60 backdrop-blur-sm -z-10" />
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
