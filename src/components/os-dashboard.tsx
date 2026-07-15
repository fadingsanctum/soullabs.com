"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import {
  Package,
  Globe,
  Newspaper,
  Beaker,
  Heart,
  ChevronRight,
  Terminal,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { randomItem } from "@/lib/utils";
import { funnyFooters } from "@/data/projects";

interface DashboardItem {
  id: string;
  label: string;
  icon: React.ReactNode;
  description: string;
  color: string;
  gradient: string;
  href: string;
}

const dashboardItems: DashboardItem[] = [
  {
    id: "software",
    label: "Software",
    icon: <Package className="w-6 h-6" />,
    description: "Download free, open-source software",
    color: "#a855f7",
    gradient: "from-purple-500/20 to-purple-600/10",
    href: "/software",
  },
  {
    id: "web-projects",
    label: "Web Projects",
    icon: <Globe className="w-6 h-6" />,
    description: "Explore our web creations",
    color: "#06b6d4",
    gradient: "from-cyan-500/20 to-cyan-600/10",
    href: "/web-projects",
  },
  {
    id: "updates",
    label: "Updates",
    icon: <Newspaper className="w-6 h-6" />,
    description: "Changelogs, releases, and ramblings",
    color: "#22c55e",
    gradient: "from-green-500/20 to-green-600/10",
    href: "/changelog",
  },
  {
    id: "labs",
    label: "Labs",
    icon: <Beaker className="w-6 h-6" />,
    description: "Experimental projects and prototypes",
    color: "#f59e0b",
    gradient: "from-amber-500/20 to-amber-600/10",
    href: "/labs",
  },
  {
    id: "support",
    label: "Support",
    icon: <Heart className="w-6 h-6" />,
    description: "Keep SOUL Labs hydrated and alive",
    color: "#ec4899",
    gradient: "from-pink-500/20 to-pink-600/10",
    href: "/support",
  },
];

export function OSDashboard() {
  const router = useRouter();
  const [hoveredId, setHoveredId] = useState<string | null>(null);
  const [currentTime, setCurrentTime] = useState("");
  const [footerMessage, setFooterMessage] = useState("");
  const [showTerminal, setShowTerminal] = useState(false);
  const [terminalText, setTerminalText] = useState("");
  const [showDashboard, setShowDashboard] = useState(true);

  useEffect(() => {
    const now = new Date();
    setCurrentTime(
      now.toLocaleTimeString("en-US", {
        hour: "2-digit",
        minute: "2-digit",
        hour12: false,
      })
    );
    setFooterMessage(randomItem(funnyFooters));

    const interval = setInterval(() => {
      setFooterMessage(randomItem(funnyFooters));
    }, 10000);

    return () => clearInterval(interval);
  }, []);

  const handleItemClick = (item: DashboardItem) => {      if (item.id === "labs") {
        setShowTerminal(true);
        setShowDashboard(false);
      const lines = [
        "> Initializing SOUL Labs terminal...",
        "> Loading experimental modules...",
        "> Warning: These projects may or may not work.",
        "> They might set your computer on fire.",
        "> (Just kidding. Probably.)",
        "> Press any key to return to safety.",
      ];
      let i = 0;
      const typer = setInterval(() => {
        if (i < lines.length) {
          setTerminalText((prev) => prev + "\n" + lines[i]);
          i++;
        } else {
          clearInterval(typer);
        }
      }, 400);
      return;
    }      router.push(item.href);
    };

    return (
    <AnimatePresence mode="wait">
      {showDashboard ? (
        <motion.div
          key="dashboard"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0, scale: 0.95 }}
          className="min-h-screen flex flex-col items-center justify-center p-6 relative"
        >
          {/* Background glow */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full bg-gradient-to-br from-purple-500/10 via-transparent to-cyan-500/10 blur-[100px] pointer-events-none" />

          {/* OS-like dock */}
          <div className="absolute top-6 left-6 flex items-center gap-3">
            <div className="flex items-center gap-2 text-white/30 text-xs font-mono">
              <Terminal className="w-3.5 h-3.5" />
              <span>SOUL OS v1.0</span>
            </div>
            <div className="w-1 h-1 rounded-full bg-white/10" />
            <span className="text-white/20 text-xs font-mono">{currentTime}</span>
          </div>

          {/* Main content */}
          <div className="relative z-10 w-full max-w-3xl">
            {/* Header */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
              className="text-center mb-16"
            >
              <motion.h1
                className="text-7xl md:text-8xl font-bold tracking-tight mb-4"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
              >
                <span className="bg-gradient-to-br from-white via-white/90 to-white/70 bg-clip-text text-transparent">
                  SOUL
                </span>
                <span className="text-gradient-accent"> Labs</span>
              </motion.h1>
              <motion.p
                className="text-lg text-white/40 font-light tracking-wide"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.3, duration: 0.6 }}
              >
                Create something memorable.
              </motion.p>
            </motion.div>

            {/* Dashboard grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {dashboardItems.map((item, index) => (
                <motion.button
                  key={item.id}
                  initial={{ opacity: 0, y: 40 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    delay: 0.2 + index * 0.08,
                    duration: 0.6,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                  onClick={() => handleItemClick(item)}
                  onMouseEnter={() => setHoveredId(item.id)}
                  onMouseLeave={() => setHoveredId(null)}
                  className={cn(
                    "group relative flex flex-col items-start gap-3 p-6 rounded-2xl text-left transition-all duration-500 overflow-hidden",
                    "border border-white/[0.06] bg-white/[0.03]",
                    "hover:border-white/[0.12] hover:bg-white/[0.06]",
                    hoveredId === item.id && !hoveredId?.includes("_")
                      ? "translate-y-[-2px]"
                      : ""
                  )}
                >
                  {/* Hover gradient */}
                  <div
                    className={cn(
                      "absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-2xl",
                      item.gradient
                    )}
                  />

                  {/* Icon */}
                  <div
                    className="relative z-10 w-10 h-10 rounded-xl flex items-center justify-center"
                    style={{
                      backgroundColor: `${item.color}15`,
                      color: item.color,
                    }}
                  >
                    {item.icon}
                  </div>

                  {/* Label */}
                  <div className="relative z-10">
                    <h3
                      className="text-lg font-semibold text-white/90 group-hover:text-white transition-colors flex items-center gap-1"
                    >
                      {item.label}
                      <ChevronRight className="w-3.5 h-3.5 text-white/0 group-hover:text-white/50 transition-all group-hover:translate-x-0.5" />
                    </h3>
                    <p className="text-sm text-white/40 group-hover:text-white/60 transition-colors mt-1">
                      {item.description}
                    </p>
                  </div>

                  {/* Bottom accent bar */}
                  <div
                    className="absolute bottom-0 left-0 right-0 h-[2px] scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left"
                    style={{ backgroundColor: item.color }}
                  />
                </motion.button>
              ))}
            </div>

            {/* Footer message */}
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1, duration: 0.6 }}
              className="text-center text-xs text-white/20 mt-16 max-w-md mx-auto leading-relaxed"
            >
              {footerMessage}
            </motion.p>
          </div>
        </motion.div>
      ) : (
        <motion.div
          key="terminal"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="min-h-screen flex items-center justify-center p-6"
          onClick={() => {
            setShowTerminal(false);
            setShowDashboard(true);
            setTerminalText("");
          }}
          onKeyDown={(e) => {
            if (e.key === "Escape") {
              setShowTerminal(false);
              setShowDashboard(true);
              setTerminalText("");
            }
          }}
          tabIndex={0}
        >
          <div className="w-full max-w-2xl glass-strong rounded-2xl p-6 font-mono text-sm">
            <div className="flex items-center gap-2 mb-4 pb-4 border-b border-white/10">
              <div className="w-3 h-3 rounded-full bg-red-500/50" />
              <div className="w-3 h-3 rounded-full bg-yellow-500/50" />
              <div className="w-3 h-3 rounded-full bg-green-500/50" />
              <span className="text-white/20 text-xs ml-2">soul-labs/labs -- /experiments</span>
            </div>
            <pre className="text-green-400/80 whitespace-pre-wrap">
              {terminalText}
              <span className="animate-pulse">_</span>
            </pre>
            <p className="text-white/20 text-xs mt-6 text-center">
              Click anywhere or press Esc to return to the dashboard
            </p>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
