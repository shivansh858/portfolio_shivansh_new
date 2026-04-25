'use client';

import { motion } from 'framer-motion';
import { ArrowDown, Download, Github, Linkedin, Mail } from 'lucide-react';
import { useEffect, useState } from 'react';
import { ParticleMesh } from '@/components/ParticleMesh';

const roles = ['AI Engineer', 'ML Engineer', 'Quick Learner', 'Builder of Intelligent Systems'];

function useTypewriter() {
  const [text, setText] = useState('');
  const [index, setIndex] = useState(0);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const word = roles[index];
    const timeout = setTimeout(
      () => {
        const next = deleting ? word.slice(0, text.length - 1) : word.slice(0, text.length + 1);
        setText(next);
        if (!deleting && next === word) {
          setTimeout(() => setDeleting(true), 700);
        } else if (deleting && next.length === 0) {
          setDeleting(false);
          setIndex((prev) => (prev + 1) % roles.length);
        }
      },
      deleting ? 40 : 75
    );
    return () => clearTimeout(timeout);
  }, [deleting, index, text]);

  return text;
}

export function Hero() {
  const typedText = useTypewriter();
  const heading = "Hi, I'm Shivansh";

  return (
    <section id="home" className="relative min-h-screen px-4 pt-32 pb-16">
      <ParticleMesh />
      <div className="section-grid items-center">
        <div className="col-span-12 lg:col-span-9 space-y-8">
          <div className="glass inline-flex px-3 py-1 rounded-full text-xs tracking-wider text-[var(--secondary)]">
            Enterprenuer | AI Engineer | Tech Explorer
          </div>
          <h1 className="text-5xl md:text-7xl lg:text-8xl leading-tight">
            {heading.split('').map((letter, i) => (
              <motion.span
                key={`${letter}-${i}`}
                initial={{ y: 26, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: i * 0.04, duration: 0.4 }}
              >
                {letter}
              </motion.span>
            ))}
          </h1>
          <p className="mono text-lg md:text-2xl text-[var(--muted)] min-h-10">
            {typedText}
            <span className="animate-pulse">_</span>
          </p>
          <div className="flex flex-wrap items-center gap-4">
            <a
              href="#projects"
              className="rounded-full px-6 py-3 bg-[var(--accent)] text-white shadow-[0_0_32px_color-mix(in_srgb,var(--accent)_45%,transparent)]"
            >
              View My Work
            </a>
            <a
              href="#"
              className="rounded-full px-6 py-3 border border-[var(--accent)] text-[var(--text)] inline-flex items-center gap-2"
            >
               <Download size={16} />
            </a>
          </div>
          <div className="flex items-center gap-4 pt-2">
            {[
              { icon: Github, href: 'https://github.com/shivansh858' },
              { icon: Linkedin, href: 'https://www.linkedin.com/in/shivansh-b2o0r0n5' },
              { icon: Mail, href: 'mailto:connectwithshivansh@zohomail.in' }
            ].map((item, idx) => (
              <motion.a
                key={idx}
                href={item.href}
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ y: -4, scale: 1.05 }}
                whileTap={{ scale: 0.96 }}
                transition={{ type: 'spring', stiffness: 260, damping: 18 }}
                className="glass rounded-full p-3 transition-transform"
              >
                <item.icon size={18} />
              </motion.a>
            ))}
          </div>
        </div>
      </div>
      <motion.a
        href="#about"
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 1.2, repeat: Number.POSITIVE_INFINITY }}
        className="absolute left-1/2 -translate-x-1/2 bottom-6"
      >
        <ArrowDown />
      </motion.a>
    </section>
  );
}

