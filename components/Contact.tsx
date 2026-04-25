'use client';

import { motion } from 'framer-motion';
import confetti from 'canvas-confetti';
import { useState } from 'react';
import { Github, Linkedin, Mail } from 'lucide-react';

export function Contact() {
  const [loading, setLoading] = useState(false);
  const [sent, setSent] = useState(false);

  async function onSubmit(formData: FormData) {
    setLoading(true);
    const endpoint = process.env.NEXT_PUBLIC_FORMSPREE_ENDPOINT;
    try {
      if (endpoint) {
        await fetch(endpoint, { method: 'POST', body: formData, headers: { Accept: 'application/json' } });
      } else {
        await new Promise((resolve) => setTimeout(resolve, 800));
      }
      setSent(true);
      confetti({ particleCount: 120, spread: 70, origin: { y: 0.6 } });
    } finally {
      setLoading(false);
    }
  }

  return (
    <section id="contact" className="py-24 px-4">
      <div className="section-grid gap-y-8">
        <div className="col-span-12">
          <h2 className="text-4xl md:text-6xl">Let&apos;s Build Something Together</h2>
        </div>
        <div className="col-span-12 lg:col-span-5 space-y-5">
          <p className="text-[var(--muted)]">
            I am open to internships, freelance collaboration, and ambitious product builds in AI and automation.
          </p>
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, ease: 'easeOut' }}
            className="flex items-center gap-3"
          >
            {[
              { icon: Github, href: 'https://github.com/shivansh858' },
              { icon: Linkedin, href: 'https://www.linkedin.com/in/shivansh-b2o0r0n5' },
              { icon: Mail, href: 'mailto:connectwithshivansh@zohomail.in' },
            ].map((item, idx) => (
              <motion.a
                key={idx}
                href={item.href}
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ y: -4, scale: 1.05 }}
                whileTap={{ scale: 0.96 }}
                transition={{ type: 'spring', stiffness: 260, damping: 18, delay: idx * 0.08 }}
                className="glass rounded-full p-3 hover:shadow-[0_0_25px_color-mix(in_srgb,var(--accent)_35%,transparent)] transition"
              >
                <item.icon size={18} />
              </motion.a>
            ))}
          </motion.div>
        </div>
        <motion.form
          action={onSubmit}
          className="col-span-12 lg:col-span-7 glass rounded-2xl p-6 space-y-5"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          {[
            { name: 'name', label: 'Name' },
            { name: 'email', label: 'Email', type: 'email' },
          ].map((field) => (
            <label key={field.name} className="relative block">
              <input
                required
                type={field.type ?? 'text'}
                name={field.name}
                className="peer w-full bg-transparent border border-[var(--border)] rounded-lg px-4 pt-6 pb-2 outline-none focus:border-[var(--accent)]"
              />
              <span className="absolute left-4 top-4 text-sm text-[var(--muted)] transition-all peer-focus:top-1 peer-focus:text-xs peer-valid:top-1 peer-valid:text-xs">
                {field.label}
              </span>
            </label>
          ))}
          <label className="relative block">
            <textarea
              required
              name="message"
              rows={5}
              className="peer w-full bg-transparent border border-[var(--border)] rounded-lg px-4 pt-6 pb-2 outline-none focus:border-[var(--accent)]"
            />
            <span className="absolute left-4 top-4 text-sm text-[var(--muted)] transition-all peer-focus:top-1 peer-focus:text-xs peer-valid:top-1 peer-valid:text-xs">
              Message
            </span>
          </label>
          <button
            type="submit"
            disabled={loading}
            className="rounded-full px-6 py-3 bg-[var(--accent)] text-white inline-flex items-center gap-2 disabled:opacity-80"
          >
            {loading ? 'Sending...' : 'Send Message'}
            {loading && <span className="h-4 w-4 rounded-full border-2 border-white border-t-transparent animate-spin" />}
          </button>
          {sent && <p className="text-sm text-[var(--secondary)]">Message sent successfully.</p>}
        </motion.form>
      </div>
    </section>
  );
}

