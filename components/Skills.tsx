'use client';

import { motion } from 'framer-motion';
import { useMemo, useState } from 'react';
import { Bot, Braces, Database, Wrench } from 'lucide-react';

const skillsByTab = {
  languages: ['Python', 'SQL', 'HTML', 'CSS', 'JavaScript'],
  frameworks: ['NumPy', 'Pandas', 'Matplotlib', 'Seaborn', 'Scikit-learn'],
  databases: ['SQL', 'Google Firebase', 'PostgreSQL'],
  tools: ['Git', 'GitHub', 'MySQL Workbench', 'Google Cloud Platform', 'MS Excel', 'MS PowerPoint', 'MS Word'],
  interests: ['LLM', 'Machine Learning', 'Autonomous AI', 'Agentic AI'],
};

const tabItems = [
  { key: 'languages', label: 'Languages', icon: Braces },
  { key: 'frameworks', label: 'Libraries', icon: Bot },
  { key: 'databases', label: 'Databases', icon: Database },
  { key: 'tools', label: 'Tools', icon: Wrench },
  { key: 'interests', label: 'Interests', icon: Bot },
] as const;

export function Skills() {
  const [active, setActive] = useState<(typeof tabItems)[number]['key']>('languages');
  const activeSkills = useMemo(() => skillsByTab[active], [active]);

  return (
    <section id="skills" className="py-24 px-4">
      <div className="section-grid">
        <div className="col-span-12 space-y-6">
          <h2 className="text-4xl md:text-6xl glitch-hover w-fit" data-text="Tech Arsenal">
            Tech Arsenal
          </h2>
          <div className="flex flex-wrap gap-2">
            {tabItems.map((tab) => (
              <button
                key={tab.key}
                type="button"
                onClick={() => setActive(tab.key)}
                className={`rounded-full px-4 py-2 text-sm inline-flex items-center gap-2 transition ${
                  active === tab.key
                    ? 'bg-[var(--accent)] text-white'
                    : 'glass text-[var(--text)] hover:bg-[color-mix(in_srgb,var(--accent)_16%,transparent)]'
                }`}
              >
                <tab.icon size={14} />
                {tab.label}
              </button>
            ))}
          </div>
          <motion.div
            key={active}
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4"
          >
            {activeSkills.map((skill, idx) => (
              <motion.div
                key={skill}
                whileHover={{ y: -8, rotateX: 4, rotateY: -4 }}
                className="glass rounded-xl p-4 min-h-24 flex flex-col justify-between border border-transparent hover:border-[var(--accent)] transition"
              >
                <span className="text-xs text-[var(--muted)]">Skill</span>
                <h3 className="text-lg">{skill}</h3>
                <div className="mt-2 h-2 rounded-full bg-[color-mix(in_srgb,var(--accent)_15%,transparent)] overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    whileInView={{ width: `${68 + (idx % 5) * 6}%` }}
                    className="h-full bg-gradient-to-r from-[var(--accent)] to-[var(--secondary)]"
                  />
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}

