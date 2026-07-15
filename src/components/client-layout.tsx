"use client";

import { useEffect, useState, useRef } from "react";
import { CursorProvider } from "@/contexts/cursor-context";
import { LenisProvider } from "@/contexts/lenis-context";
import { Cursor } from "./cursor";
import { ParticleField } from "./particle-field";
import { SearchModal } from "./search-modal";
import { SettingsPanel } from "./settings-panel";
import { EasterEggs } from "./easter-eggs";
import { Footer } from "./footer";
import { motion, AnimatePresence } from "framer-motion";
import { loadingMessages } from "@/data/projects";
import { randomItem } from "@/lib/utils";

function LoadingScreen({ onDone }: { onDone: () => void }) {
  const [message, setMessage] = useState("");

  useEffect(() => {
    setMessage(randomItem(loadingMessages));
    const interval = setInterval(() => {
      setMessage(randomItem(loadingMessages));
    }, 800);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    const timer = setTimeout(() => onDone(), 2000);
    return () => clearTimeout(timer);
  }, [onDone]);

  return (
    <motion.div
      initial={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
      className="fixed inset-0 z-[10000] flex flex-col items-center justify-center bg-surface"
    >
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5 }}
        className="text-center"
      >
        <h1 className="text-5xl font-bold mb-4">
          <span className="text-gradient">SOUL</span>{" "}
          <span className="text-gradient-accent">Labs</span>
        </h1>
        <div className="flex items-center justify-center gap-2 mb-8">
          <div
            className="w-2 h-2 rounded-full bg-purple-500 animate-bounce"
            style={{ animationDelay: "0ms" }}
          />
          <div
            className="w-2 h-2 rounded-full bg-purple-500 animate-bounce"
            style={{ animationDelay: "150ms" }}
          />
          <div
            className="w-2 h-2 rounded-full bg-purple-500 animate-bounce"
            style={{ animationDelay: "300ms" }}
          />
        </div>
        <motion.p
          key={message}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-sm text-white/30 font-light"
        >
          {message}
        </motion.p>
      </motion.div>
    </motion.div>
  );
}

function AppContent({ children }: { children: React.ReactNode }) {
  return (
    <>
      <Cursor />
      <ParticleField />
      <SearchModal />
      <SettingsPanel />
      <EasterEggs />
      <main className="relative z-10">{children}</main>
      <Footer />
    </>
  );
}

export function ClientLayout({ children }: { children: React.ReactNode }) {
  const [loading, setLoading] = useState(true);
  const [lenisReady, setLenisReady] = useState(false);
  const lenisRef = useRef<InstanceType<typeof import("lenis")["default"]> | null>(null);

  useEffect(() => {
    const initLenis = async () => {
      try {
        const Lenis = (await import("lenis")).default;
        const lenis = new Lenis({
          duration: 1.2,
          easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
          orientation: "vertical",
          smoothWheel: true,
          wheelMultiplier: 1,
          touchMultiplier: 1.5,
        });

        lenisRef.current = lenis;

        function raf(time: number) {
          lenis.raf(time);
          requestAnimationFrame(raf);
        }
        requestAnimationFrame(raf);
        setLenisReady(true);
      } catch (e) {
        console.error("Lenis failed to load:", e);
        setLenisReady(true);
      }
    };

    initLenis();
  }, []);

  if (!lenisReady) return null;

  return (
    <CursorProvider>
      <LenisProvider lenis={lenisRef.current}>
        <AnimatePresence mode="wait">
          {loading && (
            <LoadingScreen onDone={() => setLoading(false)} />
          )}
        </AnimatePresence>

        {!loading && <AppContent>{children}</AppContent>}
      </LenisProvider>
    </CursorProvider>
  );
}
