'use client';

import { motion } from 'framer-motion';
import { useEffect, useState } from 'react';

export function Preloader({ onComplete }: { onComplete: () => void }) {
  const [isExiting, setIsExiting] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsExiting(true);
      setTimeout(onComplete, 650);
    }, 1800);

    return () => clearTimeout(timer);
  }, [onComplete]);

  return (
    <motion.div
      initial={{ opacity: 1 }}
      animate={{ opacity: isExiting ? 0 : 1 }}
      transition={{ duration: 0.8, ease: 'easeInOut' }}
      className="fixed inset-0 z-[9999] bg-[var(--bg)] flex items-center justify-center overflow-hidden"
    >
      <div className="relative flex flex-col items-center gap-12">
        <motion.h1
          initial={{ opacity: 0, scale: 0.9, filter: "blur(10px)" }}
          animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
          transition={{ duration: 1.2, ease: 'easeOut' }}
          className="text-6xl md:text-8xl mb-6 font-semibold tracking-wide text-[var(--text)] capitalize"
        >
          &lt;Shivansh /&gt;
        </motion.h1>

        <div className="space-y-4 text-center">
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 1 }}
            className="mono text-[10px] tracking-[0.5em] text-[var(--secondary)] uppercase font-bold"
          >
            Booting Neural Noir Interface
          </motion.div>
          <div className="w-48 h-[1px] bg-white/5 relative overflow-hidden mx-auto">
            <motion.div
              initial={{ x: '-100%' }}
              animate={{ x: '100%' }}
              transition={{ duration: 3, ease: 'linear', repeat: Infinity }}
              className="absolute inset-0 bg-gradient-to-r from-transparent via-[var(--accent)] to-transparent"
            />
          </div>
        </div>
      </div>
    </motion.div>
  );
}

