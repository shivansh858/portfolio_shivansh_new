'use client';

import { motion } from 'framer-motion';
import { ExternalLink, Github } from 'lucide-react';
import Image from 'next/image';

import Advocate from 'images/Advocate.png';
import Farmer from 'images/Friendly-farmer.png';
import Printable from 'images/Printable.png';
import Portfolio from 'images/portfolio.png';

const projects = [
  {
    title: 'AI Support Copilot',
    category: 'Featured AI Project',
    tech: ['Python', 'LLM', 'RAG', 'Next.js'],
    image: Advocate,
    desc: 'AI-powered assistant that resolves domain queries with context-aware retrieval and response orchestration.',
    extractLink: 'https://advocate-pink.vercel.app/',
  },
  {
    title: 'Automation Workflow Hub',
    category: 'Featured Full-Stack App',
    tech: ['React', 'Node.js', 'PostgreSQL', 'Automation'],
    image: Farmer,
    desc: 'Unified platform to manage smart automations, event triggers, and analytics for rapid operations.',
    extractLink: 'https://friendly-farmer.vercel.app/',
  },
  {
    title: 'Backend API Engine',
    category: 'Featured API Project',
    tech: ['Express', 'TypeScript', 'Firebase', 'REST API'],
    image: Printable,
    desc: 'High-performance backend service with clean API architecture and secure data workflows.',
    extractLink: 'https://wedding-album-store.vercel.app/',
  },
  // {
  //   title: 'Portfolio OS',
  //   category: 'Showcase',
  //   tech: ['Next.js', 'Framer Motion', 'Three.js'],
  //   image: Portfolio,
  //   desc: 'Interactive personal experience with immersive animation and adaptive theming.',
  //   extractLink: 'https://shivansh-portfolio-six.vercel.app/' ,
  // },
];

export function CaseFiles() {
  return (
    <section id="projects" className="py-24 px-4">
      <div className="section-grid gap-y-8">
        <div className="col-span-12">
          <h2 className="text-4xl md:text-6xl">What I&apos;ve Built</h2>
        </div>
        <div className="col-span-12">
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
          {projects.map((project, i) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08 }}
              whileHover={{ y: -8 }}
              className={`group relative overflow-hidden rounded-2xl glass ${
                i < 3 ? 'md:col-span-2 xl:col-span-1' : ''
              }`}
            >
              <div className="relative aspect-[16/10] overflow-hidden">
                <Image
                  src={project.image}
                  alt={project.title}
                  fill
                  className="object-cover group-hover:scale-105 transition duration-700"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" />
                <div className="absolute top-3 left-3">
                  <span className="glass rounded-full px-3 py-1 text-[11px]">
                    {project.category}
                  </span>
                </div>
              </div>
              <div className="p-5 space-y-4">
                <h3 className="text-2xl">{project.title}</h3>
                <p className="text-sm text-[var(--muted)]">{project.desc}</p>
                <div className="flex flex-wrap gap-2">
                  {project.tech.map((t) => (
                    <span key={t} className="px-2 py-1 rounded-full text-xs bg-[color-mix(in_srgb,var(--accent)_16%,transparent)]">
                      {t}
                    </span>
                  ))}
                </div>
                <div className="flex items-center gap-2">
                  <a href={project.extractLink} target="_blank" rel="noopener noreferrer" className="rounded-full px-3 py-2 text-sm bg-[var(--accent)] text-white inline-flex items-center gap-1">
                    Live <ExternalLink size={14} />
                  </a>
                  <a href="#" className="rounded-full px-3 py-2 text-sm border border-[var(--accent)] inline-flex items-center gap-1">
                    GitHub <Github size={14} />
                  </a>
                </div>
              </div>
            </motion.div>
          ))}
          </div>
        </div>
      </div>
    </section>
  );
}

