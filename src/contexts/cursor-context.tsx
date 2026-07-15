"use client";

import { createContext, useContext, useState, useEffect, useCallback, type ReactNode } from "react";

export type CursorStyle =
  | "default"
  | "magnetic"
  | "peanut"
  | "slime"
  | "srgb"
  | "aurora"
  | "pixel"
  | "neon";

interface CursorConfig {
  style: CursorStyle;
  size: number;
  opacity: number;
  trail: boolean;
}

interface CursorContextType {
  config: CursorConfig;
  setStyle: (style: CursorStyle) => void;
  setSize: (size: number) => void;
  setOpacity: (opacity: number) => void;
  setTrail: (trail: boolean) => void;
  reset: () => void;
}

const defaultConfig: CursorConfig = {
  style: "default",
  size: 24,
  opacity: 1,
  trail: true,
};

const CursorContext = createContext<CursorContextType | null>(null);

const STORAGE_KEY = "soul-labs-cursor";

export function CursorProvider({ children }: { children: ReactNode }) {
  const [config, setConfig] = useState<CursorConfig>(defaultConfig);
  const [loaded, setLoaded] = useState(false);

  // Load from localStorage on mount
  useEffect(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      if (stored) {
        const parsed = JSON.parse(stored);
        setConfig({ ...defaultConfig, ...parsed });
      }
    } catch {}
    setLoaded(true);
  }, []);

  // Persist to localStorage
  useEffect(() => {
    if (loaded) {
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(config));
      } catch {}
    }
  }, [config, loaded]);

  const setStyle = useCallback((style: CursorStyle) => {
    setConfig((prev) => ({ ...prev, style }));
  }, []);

  const setSize = useCallback((size: number) => {
    setConfig((prev) => ({ ...prev, size }));
  }, []);

  const setOpacity = useCallback((opacity: number) => {
    setConfig((prev) => ({ ...prev, opacity }));
  }, []);

  const setTrail = useCallback((trail: boolean) => {
    setConfig((prev) => ({ ...prev, trail }));
  }, []);

  const reset = useCallback(() => {
    setConfig(defaultConfig);
  }, []);

  return (
    <CursorContext.Provider
      value={{ config, setStyle, setSize, setOpacity, setTrail, reset }}
    >
      {children}
    </CursorContext.Provider>
  );
}

export function useCursor() {
  const ctx = useContext(CursorContext);
  if (!ctx) throw new Error("useCursor must be used within CursorProvider");
  return ctx;
}
