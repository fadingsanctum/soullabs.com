"use client";

import { createContext, useContext, useRef, type ReactNode } from "react";

type LenisInstance = InstanceType<typeof import("lenis")["default"]>;

interface LenisContextValue {
  stop: () => void;
  start: () => void;
  isReady: boolean;
}

const LenisContext = createContext<LenisContextValue | null>(null);

export function LenisProvider({
  children,
  lenis,
}: {
  children: ReactNode;
  lenis: LenisInstance | null;
}) {
  const lenisRef = useRef(lenis);
  lenisRef.current = lenis;

  const value: LenisContextValue = {
    stop: () => lenisRef.current?.stop(),
    start: () => lenisRef.current?.start(),
    isReady: lenis !== null,
  };

  return (
    <LenisContext.Provider value={value}>{children}</LenisContext.Provider>
  );
}

export function useLenis() {
  const ctx = useContext(LenisContext);
  if (!ctx) {
    throw new Error("useLenis must be used within a LenisProvider");
  }
  return ctx;
}
