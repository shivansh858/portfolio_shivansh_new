'use client';

import { Rocket, ArrowUp } from 'lucide-react';

export function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="py-12 px-4 border-t border-[var(--border)]">
      <div className="section-grid">
        <div className="col-span-12 text-center text-sm text-[var(--muted)]">
          Built with ❤️ by Shivansh | {new Date().getFullYear()}
        </div>
      </div>
      <button
        type="button"
        onClick={scrollToTop}
        className="fixed bottom-6 right-5 glass rounded-full p-3 z-50 hover:-translate-y-1 transition-transform"
      >
        <span className="sr-only">Scroll to top</span>
        <Rocket size={17} />
        <ArrowUp size={15} />
      </button>
    </footer>
  );
}

