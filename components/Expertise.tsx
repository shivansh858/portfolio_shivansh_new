'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';
import { useEffect, useState } from 'react';
import profileImage from '@/images/sx.png';

const stats = [
  { value: 10, suffix: '+', label: 'Projects Built' },
  { value: 5, suffix: '+', label: 'Technologies Mastered' },
  { value: 100, suffix: '%', label: 'Passion for AI' },
];

export function Expertise() {
  const [counts, setCounts] = useState([0, 0, 0]);

  useEffect(() => {
    const timer = setInterval(() => {
      setCounts((prev) =>
        prev.map((current, idx) => {
          const target = stats[idx].value;
          if (current >= target) return target;
          return Math.min(current + Math.ceil(target / 40), target);
        })
      );
    }, 40);
    return () => clearInterval(timer);
  }, []);

  return (
    <>
      <section id="about" className="py-24 px-4">
        <div className="section-grid items-center gap-y-10">
          <div className="col-span-12 md:col-span-5 relative">
            <div className="relative w-[280px] h-[280px] md:w-[340px] md:h-[340px] mx-auto">
              <div className="absolute inset-[-8px] rounded-full bg-gradient-to-r from-[var(--accent)] to-[var(--secondary)] ring-rotate" />
              <Image
                src={profileImage}
                alt="Shivansh"
                fill
                className="rounded-full object-cover border-4 border-[var(--bg)]"
              />
              <div className="absolute -top-3 -right-4 glass rounded-full px-3 py-1 text-xs">LLMs</div>
              <div className="absolute -bottom-3 -left-4 glass rounded-full px-3 py-1 text-xs">Automation</div>
            </div>
            <div className="glass rounded-xl p-4 mt-6 mono text-sm">
              {'>'} model.fit(curiosity, discipline)
              <br />
              {'>'} deploying intelligent systems...
            </div>
          </div>
          <div className="col-span-12 md:col-span-7 space-y-5">
            <h2 className="text-4xl md:text-6xl">About Me</h2>
            {[
              'I design AI and ML solutions that feel practical, reliable, and production-ready.',
              'My work spans data pipelines, model development, API integration, and workflow automation.',
              'I care deeply about user experience, clean systems, and building products that solve real problems.',
            ].map((line) => (
              <motion.p
                key={line}
                initial={{ y: 14, opacity: 0 }}
                whileInView={{ y: 0, opacity: 1 }}
                viewport={{ once: true }}
                className="text-[var(--muted)] leading-relaxed"
              >
                {line}
              </motion.p>
            ))}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2">
              {stats.map((stat, i) => (
                <div key={stat.label} className="glass rounded-xl p-4">
                  <div className="text-2xl font-semibold text-[var(--secondary)]">
                    {counts[i]}
                    {stat.suffix}
                  </div>
                  <div className="text-sm text-[var(--muted)]">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section id="experience" className="pb-24 px-4">
        <div className="section-grid">
          <div className="col-span-12 glass rounded-2xl p-6">
            <h3 className="text-2xl mb-4">Experience Snapshot</h3>
            <div className="space-y-4">
              {[
                'Built AI-powered projects with Python, Scikit-learn, and data visualization tooling.',
                'Developed web products and automation flows for real-world workflows.',
                'Continuously experimenting with agentic AI and autonomous system patterns.',
              ].map((item) => (
                <motion.div
                  key={item}
                  initial={{ x: -20, opacity: 0 }}
                  whileInView={{ x: 0, opacity: 1 }}
                  viewport={{ once: true }}
                  className="flex items-start gap-3"
                >
                  <motion.span
                    animate={{ scale: [1, 1.2, 1] }}
                    transition={{ duration: 1.2, repeat: Number.POSITIVE_INFINITY }}
                    className="mt-2 h-2 w-2 rounded-full bg-[var(--accent)]"
                  />
                  <p className="text-[var(--muted)]">{item}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

