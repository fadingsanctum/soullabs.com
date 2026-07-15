"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { Mouse } from "lucide-react";

export function Hero() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"],
  });

  const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);
  const scale = useTransform(scrollYProgress, [0, 0.8], [1, 0.95]);
  const y = useTransform(scrollYProgress, [0, 0.8], [0, 100]);

  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const [mouseMoving, setMouseMoving] = useState(false);

  useEffect(() => {
    let timeout: NodeJS.Timeout;
    const onMouse = (e: MouseEvent) => {
      setMousePos({ x: e.clientX, y: e.clientY });
      setMouseMoving(true);
      clearTimeout(timeout);
      timeout = setTimeout(() => setMouseMoving(false), 100);
    };
    window.addEventListener("mousemove", onMouse);
    return () => window.removeEventListener("mousemove", onMouse);
  }, []);

  return (
    <section
      ref={containerRef}
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
    >
      {/* Aurora gradient background */}
      <div className="absolute inset-0">
        <div
          className="absolute top-[-20%] left-[-10%] w-[60%] h-[60%] rounded-full blur-[120px] opacity-30"
          style={{
            background:
              "radial-gradient(circle, rgba(99,102,241,0.3), transparent 70%)",
            transform: mouseMoving
              ? `translate(${(mousePos.x - window.innerWidth / 2) * 0.02}px, ${(mousePos.y - window.innerHeight / 2) * 0.02}px)`
              : "none",
            transition: "transform 0.3s ease-out",
          }}
        />
        <div
          className="absolute top-[20%] right-[-10%] w-[50%] h-[50%] rounded-full blur-[120px] opacity-20"
          style={{
            background:
              "radial-gradient(circle, rgba(168,85,247,0.3), transparent 70%)",
            transform: mouseMoving
              ? ("translate(" + ((mousePos.x - window.innerWidth / 2) * -0.015) + "px, " + ((mousePos.y - window.innerHeight / 2) * -0.015) + "px)")
              : undefined,
            transition: "transform 0.3s ease-out",
          }}
        />
        <div
          className="absolute bottom-[-10%] left-[30%] w-[40%] h-[40%] rounded-full blur-[120px] opacity-15"
          style={{
            background:
              "radial-gradient(circle, rgba(6,182,212,0.3), transparent 70%)",
          }}
        />
      </div>

      {/* Noise overlay */}
      <div className="absolute inset-0 opacity-[0.03] pointer-events-none">
        <div
          className="w-full h-full"
          style={{
            backgroundImage:
              'url("data:image/svg+xml,%3Csvg viewBox=\'0 0 256 256\' xmlns=\'http://www.w3.org/2000/svg\'%3E%3Cfilter id=\'noise\'%3E%3CfeTurbulence type=\'fractalNoise\' baseFrequency=\'0.9\' numOctaves=\'4\' stitchTiles=\'stitch\'/%3E%3C/filter%3E%3Crect width=\'100%25\' height=\'100%25\' filter=\'url(%23noise)\'/%3E%3C/svg%3E")',
            backgroundSize: "256px 256px",
          }}
        />
      </div>

      {/* Main content */}
      <motion.div
        style={{ opacity, scale, y }}
        className="relative z-10 text-center px-6 max-w-5xl mx-auto"
      >
        {/* Floating tag */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass text-xs text-white/60 mb-8"
        >
          <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
          Independent Software Studio
        </motion.div>

        {/* Main headline */}
        <motion.h1
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
          className="text-6xl sm:text-7xl md:text-9xl font-bold tracking-tight leading-[0.9] mb-6"
        >
          <span className="text-gradient">SOFTWARE.</span>
          <br />
          <span className="text-gradient-aurora">WITHOUT THE</span>
          <br />
          <span className="text-gradient">BORING PART.</span>
        </motion.h1>

        {/* Subtext */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="text-lg md:text-xl text-white/40 font-light max-w-2xl mx-auto mb-10"
        >
          Free software. Open source. Zero ads. Zero subscriptions.
          <br />
          Maximum sleep deprivation.
        </motion.p>

        {/* CTAs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.8 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          <a
            href="/software"
            className="group relative px-8 py-4 rounded-2xl bg-white text-black font-medium text-sm transition-all duration-300 hover:scale-[1.02] hover:shadow-[0_0_40px_rgba(255,255,255,0.1)]"
          >
            Explore Software
            <span className="ml-2 inline-block group-hover:translate-x-1 transition-transform">
              →
            </span>
          </a>
          <a
            href="/web-projects"
            className="group relative px-8 py-4 rounded-2xl glass text-white/80 font-medium text-sm transition-all duration-300 hover:bg-white/10 hover:text-white"
          >
            Visit Web Projects
            <span className="ml-2 inline-block group-hover:translate-x-1 transition-transform">
              →
            </span>
          </a>
        </motion.div>
      </motion.div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5, duration: 0.6 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-2"
      >
        <span className="text-xs text-white/20 font-mono">Scroll</span>
        <motion.div
          animate={{ y: [0, 6, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
        >
          <Mouse className="w-4 h-4 text-white/30" />
        </motion.div>
      </motion.div>
    </section>
  );
}
