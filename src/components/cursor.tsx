"use client";

import { useEffect, useRef, useCallback, useState } from "react";
import { useCursor, type CursorStyle } from "@/contexts/cursor-context";
import { cn } from "@/lib/utils";

const STYLE_CONFIG: Record<CursorStyle, { label: string; emoji: string }> = {
  default: { label: "Default Ring", emoji: "◯" },
  magnetic: { label: "Magnetic Trail", emoji: "🧲" },
  peanut: { label: "Peanut Snoopy", emoji: "🥜" },
  slime: { label: "Slime Blob", emoji: "🫧" },
  srgb: { label: "Real SRGB", emoji: "🌈" },
  aurora: { label: "Aurora Wave", emoji: "🌌" },
  pixel: { label: "Pixel Dust", emoji: "✨" },
  neon: { label: "Neon Glow", emoji: "💎" },
};

export { STYLE_CONFIG as CURSOR_STYLES };

export function Cursor() {
  const { config } = useCursor();
  const cursorRef = useRef<HTMLDivElement>(null);
  const trailRef = useRef<HTMLDivElement>(null);
  const dotContainerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const pos = useRef({ x: 0, y: 0 });
  const mouse = useRef({ x: 0, y: 0 });
  const prevMouse = useRef({ x: 0, y: 0 });
  const rafId = useRef<number>(0);
  const hueRef = useRef(0);
  const particlesRef = useRef<{ x: number; y: number; vx: number; vy: number; life: number; size: number }[]>([]);
  const trailDots = useRef<{ x: number; y: number; age: number }[]>([]);
  const [visible, setVisible] = useState(false);
  const [pressed, setPressed] = useState(false);

  // Hide system cursor globally when custom cursor is active
  useEffect(() => {
    document.documentElement.style.cursor = "none";
    return () => {
      document.documentElement.style.cursor = "";
    };
  }, []);

  const animate = useCallback(() => {
    const dx = mouse.current.x - pos.current.x;
    const dy = mouse.current.y - pos.current.y;
    const speed = Math.sqrt(
      (mouse.current.x - prevMouse.current.x) ** 2 +
        (mouse.current.y - prevMouse.current.y) ** 2
    );
    prevMouse.current = { x: mouse.current.x, y: mouse.current.y };

    // Smooth follow
    const lerp = config.style === "slime" ? 0.08 : config.style === "magnetic" ? 0.06 : 0.12;
    pos.current.x += dx * lerp;
    pos.current.y += dy * lerp;

    const s = config.size;

    // Default ring cursor
    if (cursorRef.current && config.style === "default") {
      cursorRef.current.style.transform = `translate(${pos.current.x - s / 2}px, ${pos.current.y - s / 2}px)`;
      cursorRef.current.style.width = `${s}px`;
      cursorRef.current.style.height = `${s}px`;
      cursorRef.current.style.opacity = String(config.opacity);
    }

    // Aurora glow trail
    if (trailRef.current && config.trail) {
      trailRef.current.style.transform = `translate(${pos.current.x - 200}px, ${pos.current.y - 200}px)`;
    }

    // Magnetic trail dots
    if (config.style === "magnetic" && dotContainerRef.current) {
      trailDots.current.push({ x: pos.current.x, y: pos.current.y, age: 0 });
      if (trailDots.current.length > 20) trailDots.current.shift();
      trailDots.current.forEach((d) => d.age++);

      let html = "";
      trailDots.current.forEach((dot, i) => {
        const a = Math.max(0, 1 - dot.age / 20);
        const dotSize = (s / 24) * (4 + (1 - a) * 8);
        html += `<div style="
          position:fixed; left:${dot.x - dotSize / 2}px; top:${dot.y - dotSize / 2}px;
          width:${dotSize}px; height:${dotSize}px; border-radius:50%;
          background:hsl(${hueRef.current + i * 18}, 80%, 70%);
          opacity:${a * config.opacity};
          pointer-events:none; z-index:9998;
          transition: none;
        "></div>`;
      });
      dotContainerRef.current.innerHTML = html;
    }

    // Slime effect via canvas
    if (config.style === "slime" && canvasRef.current) {
      const ctx = canvasRef.current.getContext("2d");
      if (ctx) {
        ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);
        const stretch = Math.min(speed * 0.3, 30);
        const blobX = pos.current.x;
        const blobY = pos.current.y;

        ctx.beginPath();
        ctx.ellipse(blobX, blobY, s / 2 + stretch, s / 2, 0, 0, Math.PI * 2);
        ctx.fillStyle = `hsla(${hueRef.current}, 80%, 60%, ${config.opacity * 0.7})`;
        ctx.fill();

        ctx.shadowBlur = 30;
        ctx.shadowColor = `hsla(${hueRef.current + 30}, 80%, 60%, ${config.opacity * 0.3})`;

        const stretchX = (mouse.current.x - pos.current.x) * 0.2;
        const stretchY = (mouse.current.y - pos.current.y) * 0.2;
        ctx.beginPath();
        ctx.ellipse(blobX + stretchX, blobY + stretchY, s / 3, s / 3, 0, 0, Math.PI * 2);
        ctx.fillStyle = `hsla(${hueRef.current + 60}, 80%, 65%, ${config.opacity * 0.5})`;
        ctx.fill();
      }
    }

    // SRGB canvas rendering
    if (config.style === "srgb" && canvasRef.current) {
      const ctx = canvasRef.current.getContext("2d");
      if (ctx) {
        ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);
        hueRef.current = (hueRef.current + 2) % 360;
        const r = s / 2;

        ctx.beginPath();
        ctx.arc(pos.current.x, pos.current.y, r + 8, 0, Math.PI * 2);
        ctx.fillStyle = `hsla(${hueRef.current}, 100%, 60%, ${config.opacity * 0.15})`;
        ctx.fill();

        ctx.beginPath();
        ctx.arc(pos.current.x, pos.current.y, r, 0, Math.PI * 2);
        ctx.strokeStyle = `hsl(${hueRef.current}, 100%, 65%)`;
        ctx.lineWidth = 2.5;
        ctx.stroke();

        ctx.beginPath();
        ctx.arc(pos.current.x, pos.current.y, 3, 0, Math.PI * 2);
        ctx.fillStyle = `hsl(${hueRef.current + 180}, 100%, 75%)`;
        ctx.fill();

        const angle = Date.now() * 0.003;
        ctx.beginPath();
        ctx.arc(
          pos.current.x + Math.cos(angle) * r * 0.6,
          pos.current.y + Math.sin(angle) * r * 0.6,
          4, 0, Math.PI * 2
        );
        ctx.fillStyle = `hsl(${hueRef.current + 120}, 100%, 70%)`;
        ctx.fill();
      }
    }

    // Aurora canvas
    if (config.style === "aurora" && canvasRef.current) {
      const ctx = canvasRef.current.getContext("2d");
      if (ctx) {
        ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);
        hueRef.current = (hueRef.current + 0.5) % 360;
        const time = Date.now() * 0.001;

        for (let i = 0; i < 5; i++) {
          const offset = i * 0.8;
          const x = pos.current.x + Math.sin(time + offset) * s * 0.8;
          const y = pos.current.y + Math.cos(time * 0.7 + offset) * s * 0.8;

          ctx.beginPath();
          ctx.arc(x, y, s * (0.2 + i * 0.05), 0, Math.PI * 2);
          const gradient = ctx.createRadialGradient(x, y, 0, x, y, s * 0.4);
          gradient.addColorStop(0, `hsla(${hueRef.current + i * 30}, 90%, 70%, ${config.opacity * 0.8})`);
          gradient.addColorStop(1, `hsla(${hueRef.current + i * 30 + 60}, 90%, 50%, 0)`);
          ctx.fillStyle = gradient;
          ctx.fill();
        }
      }
    }

    // Neon glow
    if (config.style === "neon" && canvasRef.current) {
      const ctx = canvasRef.current.getContext("2d");
      if (ctx) {
        ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);
        hueRef.current = (hueRef.current + 1) % 360;
        const pulse = 1 + Math.sin(Date.now() * 0.004) * 0.15;

        ctx.shadowBlur = 40 * pulse;
        ctx.shadowColor = `hsl(${hueRef.current}, 100%, 60%)`;
        ctx.beginPath();
        ctx.arc(pos.current.x, pos.current.y, s / 2 * pulse, 0, Math.PI * 2);
        ctx.fillStyle = `hsla(${hueRef.current}, 100%, 60%, ${config.opacity * 0.2})`;
        ctx.fill();

        ctx.shadowBlur = 20 * pulse;
        ctx.beginPath();
        ctx.arc(pos.current.x, pos.current.y, s / 2 * pulse * 0.7, 0, Math.PI * 2);
        ctx.strokeStyle = `hsl(${hueRef.current + 60}, 100%, 70%)`;
        ctx.lineWidth = 2 * pulse;
        ctx.stroke();

        ctx.shadowBlur = 10;
        ctx.beginPath();
        ctx.arc(pos.current.x, pos.current.y, 3, 0, Math.PI * 2);
        ctx.fillStyle = `hsl(${hueRef.current + 120}, 100%, 80%)`;
        ctx.fill();
      }
    }

    // Pixel dust
    if (config.style === "pixel" && canvasRef.current) {
      const ctx = canvasRef.current.getContext("2d");
      if (ctx) {
        ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);

        if (speed > 2) {
          for (let i = 0; i < 2; i++) {
            particlesRef.current.push({
              x: mouse.current.x + (Math.random() - 0.5) * 10,
              y: mouse.current.y + (Math.random() - 0.5) * 10,
              vx: (Math.random() - 0.5) * 2,
              vy: (Math.random() - 0.5) * 2 - 1,
              life: 1,
              size: Math.random() * 3 + 1,
            });
          }
        }

        particlesRef.current = particlesRef.current.filter((p) => {
          p.x += p.vx;
          p.y += p.vy;
          p.life -= 0.02;
          p.vy += 0.02;
          return p.life > 0;
        });

        if (particlesRef.current.length > 100) {
          particlesRef.current = particlesRef.current.slice(-100);
        }

        particlesRef.current.forEach((p) => {
          ctx.fillStyle = `hsla(${hueRef.current + p.life * 100}, 80%, 70%, ${p.life * config.opacity})`;
          const px = Math.round(p.x / 4) * 4;
          const py = Math.round(p.y / 4) * 4;
          ctx.fillRect(px, py, (s / 24) * p.size * 2, (s / 24) * p.size * 2);
        });

        hueRef.current = (hueRef.current + 0.5) % 360;
      }
    }

    // Peanut/Snoopy emoji cursor — size-aware positioning
    if (config.style === "peanut" && cursorRef.current) {
      const emojiSize = s * 1.2;
      cursorRef.current.style.transform = `translate(${pos.current.x - emojiSize / 2}px, ${pos.current.y - emojiSize / 2}px)`;
      cursorRef.current.style.opacity = String(config.opacity);
    }

    rafId.current = requestAnimationFrame(animate);
  }, [config]);

  // Canvas resize handler
  useEffect(() => {
    const onResize = () => {
      if (canvasRef.current) {
        canvasRef.current.width = window.innerWidth;
        canvasRef.current.height = window.innerHeight;
      }
    };
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);

  useEffect(() => {
    const onMouseMove = (e: MouseEvent) => {
      mouse.current.x = e.clientX;
      mouse.current.y = e.clientY;
      if (!visible) setVisible(true);
    };
    const onLeave = () => { setVisible(false); setPressed(false); };
    const onEnter = () => setVisible(true);
    const onDown = () => setPressed(true);
    const onUp = () => setPressed(false);

    window.addEventListener("mousemove", onMouseMove);
    document.addEventListener("mouseleave", onLeave);
    document.addEventListener("mouseenter", onEnter);
    window.addEventListener("mousedown", onDown);
    window.addEventListener("mouseup", onUp);
    animate();

    return () => {
      window.removeEventListener("mousemove", onMouseMove);
      document.removeEventListener("mouseleave", onLeave);
      document.removeEventListener("mouseenter", onEnter);
      window.removeEventListener("mousedown", onDown);
      window.removeEventListener("mouseup", onUp);
      cancelAnimationFrame(rafId.current);
    };
  }, [animate, visible]);

  // Update canvas dimensions on render
  useEffect(() => {
    if (canvasRef.current) {
      canvasRef.current.width = window.innerWidth;
      canvasRef.current.height = window.innerHeight;
    }
  }, [config.style]);

  const usesCanvas = ["slime", "srgb", "aurora", "neon", "pixel"].includes(config.style);
  const usesRing = config.style === "default";
  const usesEmoji = config.style === "peanut";
  const usesDots = config.style === "magnetic";

  if (!visible) return null;

  return (
    <>
      {/* Aurora trail (ambient glow) */}
      <div
        ref={trailRef}
        className="fixed top-0 left-0 w-[400px] h-[400px] rounded-full pointer-events-none z-[9999] opacity-[0.03] blur-[100px] bg-gradient-to-r from-purple-500 via-pink-500 to-cyan-500 transition-transform duration-75"
        style={{ transform: "translate(-200px, -200px)" }}
      />

      {/* Canvas for advanced cursors */}
      {usesCanvas && (
        <canvas
          ref={canvasRef}
          className="fixed inset-0 pointer-events-none z-[9999] select-none"
          style={{ width: "100vw", height: "100vh" }}
          width={typeof window !== "undefined" ? window.innerWidth : 1920}
          height={typeof window !== "undefined" ? window.innerHeight : 1080}
        />
      )}

      {/* Magnetic trail dots container */}
      {usesDots && <div ref={dotContainerRef} />}

      {/* Default ring cursor */}
      {usesRing && (
        <div
          ref={cursorRef}
          className={cn(
            "fixed top-0 left-0 rounded-full pointer-events-none z-[9999] border border-white/40 bg-white/5 backdrop-blur-sm transition-all duration-200 ease-out",
            pressed && "scale-[0.85]"
          )}
          style={{
            width: config.size,
            height: config.size,
            opacity: config.opacity,
          }}
        />
      )}

      {/* Peanut emoji cursor */}
      {usesEmoji && (
        <div
          ref={cursorRef}
          className={cn(
            "fixed top-0 left-0 pointer-events-none z-[9999] select-none transition-transform duration-150",
            pressed && "scale-[0.8]"
          )}
          style={{
            fontSize: `${config.size * 1.2}px`,
            lineHeight: 1,
            opacity: config.opacity,
            filter: "drop-shadow(0 2px 4px rgba(0,0,0,0.3))",
          }}
        >
          🥜
        </div>
      )}
    </>
  );
}
