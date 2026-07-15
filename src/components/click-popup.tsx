"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X } from "lucide-react";

interface ClickPopupProps {
  isOpen: boolean;
  onClose: () => void;
}

const taglines = [
  "This message will self-destruct in 5... 4... just kidding.",
  "We spent more time on this popup than on the cards.",
  "Click again. We dare you.",
  "Your click has been noted. And ignored.",
];

export function ClickPopup({ isOpen, onClose }: ClickPopupProps) {
  const [tagline] = useState(() =>
    taglines[Math.floor(Math.random() * taglines.length)]
  );

  useEffect(() => {
    if (!isOpen) return;
    const timer = setTimeout(onClose, 5000);
    return () => clearTimeout(timer);
  }, [isOpen, onClose]);

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3 }}
          className="fixed inset-0 z-[100] flex items-center justify-center p-4"
          onClick={onClose}
        >
          <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" />

          <motion.div
            initial={{ opacity: 0, scale: 0.8, y: 40 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.8, y: 20 }}
            transition={{ type: "spring", damping: 25, stiffness: 300 }}
            onClick={(e) => e.stopPropagation()}
            className="relative glass-strong rounded-2xl p-8 max-w-md w-full text-center shadow-2xl"
          >
            <button
              onClick={onClose}
              className="absolute top-3 right-3 w-8 h-8 rounded-full glass flex items-center justify-center text-white/40 hover:text-white transition-all"
            >
              <X className="w-4 h-4" />
            </button>

            <motion.span
              initial={{ scale: 1 }}
              animate={{ scale: [1, 1.2, 1] }}
              transition={{ delay: 0.3, duration: 0.5, ease: "easeOut" }}
              className="text-6xl block mb-4"
            >
              😂
            </motion.span>

            <p className="text-lg text-white/90 font-medium leading-relaxed mb-3">
              Wow bro! Need shortcuts for everything?? Do it manually 💀🔥
            </p>

            <motion.p
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5, duration: 0.4 }}
              className="text-sm text-white/40"
            >
              {tagline}
            </motion.p>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
