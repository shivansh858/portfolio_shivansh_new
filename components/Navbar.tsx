'use client';

import { motion } from 'framer-motion';
import { Menu, X } from 'lucide-react';
import { useState, useEffect } from 'react';

const navItems = [
  { name: 'Home', href: '#home' },
  { name: 'About', href: '#about' },
  { name: 'Skills', href: '#skills' },
  { name: 'Projects', href: '#projects' },
  { name: 'Experience', href: '#experience' },
  { name: 'Contact', href: '#contact' },
];

export function Navbar() {
  const [active, setActive] = useState('Home');
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <motion.nav
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      className="fixed top-4 left-1/2 -translate-x-1/2 z-50 w-[min(1200px,92vw)]"
    >
      <div
        className={`glass rounded-2xl transition-all duration-500 ${
          scrolled ? 'py-2 shadow-[0_10px_45px_rgba(0,0,0,0.28)]' : 'py-3'
        } px-4`}
      >
        <div className="flex items-center justify-between">
          <a href="#home" className="mono blink-cursor text-lg font-semibold">
            &lt;Shivansh /&gt;
          </a>

          <button
            type="button"
            className="md:hidden text-[var(--text)]"
            onClick={() => setOpen((prev) => !prev)}
            aria-label="Toggle menu"
          >
            {open ? <X size={20} /> : <Menu size={20} />}
          </button>

          <div className="hidden md:flex items-center gap-2">
            {navItems.map((item) => (
              <a
                key={item.name}
                href={item.href}
                onClick={() => setActive(item.name)}
                className={`relative px-4 py-2 text-xs font-medium tracking-wide rounded-full ${
                  active === item.name ? 'text-[var(--secondary)]' : 'text-[var(--muted)]'
                }`}
              >
                {active === item.name && (
                  <motion.span
                    layoutId="active-link"
                    className="absolute inset-0 rounded-full bg-[color-mix(in_srgb,var(--accent)_16%,transparent)]"
                  />
                )}
                <span className="relative">{item.name}</span>
              </a>
            ))}
          </div>
        </div>
        {open && (
          <div className="pt-3 md:hidden grid gap-2">
            {navItems.map((item) => (
              <a
                key={item.name}
                href={item.href}
                onClick={() => {
                  setActive(item.name);
                  setOpen(false);
                }}
                className="rounded-xl px-3 py-2 text-sm text-[var(--text)] hover:bg-[color-mix(in_srgb,var(--accent)_14%,transparent)]"
              >
                {item.name}
              </a>
            ))}
          </div>
        )}
      </div>
    </motion.nav>
  );
}

