'use client';

import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Navbar } from '@/components/Navbar';
import { Hero } from '@/components/Hero';
import { Expertise } from '@/components/Expertise';
import { CaseFiles } from '@/components/CaseFiles';
import { Skills } from '@/components/Skills';
import { Contact } from '@/components/Contact';
import { Footer } from '@/components/Footer';
import { Preloader } from '@/components/Preloader';
import { ThemeToggle } from '@/components/ThemeToggle';

export default function Home() {
  const [loading, setLoading] = useState(true);

  return (
    <main className="relative min-h-screen">
      <ThemeToggle />
      <AnimatePresence mode="wait">
        {loading ? (
          <Preloader key="preloader" onComplete={() => setLoading(false)} />
        ) : (
          <motion.div
            key="content"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8 }}
          >
            <Navbar />
            <Hero />
            <Expertise />
            <CaseFiles />
            <Skills />
            <Contact />
            <Footer />
            <div className="fixed inset-0 pointer-events-none z-[-1]">
              <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(108,99,255,0.08)_1px,transparent_1px),linear-gradient(to_bottom,rgba(108,99,255,0.08)_1px,transparent_1px)] bg-[size:65px_65px]" />
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </main>
  );
}

