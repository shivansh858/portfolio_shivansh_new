import type { Metadata } from 'next';
import { Fira_Code, Inter, Space_Grotesk } from 'next/font/google';
import './globals.css';
import { ThemeProvider } from '@/components/ThemeProvider';

const headingFont = Space_Grotesk({
  subsets: ['latin'],
  variable: '--font-heading',
  weight: ['400', '500', '600', '700'],
});

const bodyFont = Inter({
  subsets: ['latin'],
  variable: '--font-body',
  weight: ['400', '500', '600'],
});

const monoFont = Fira_Code({
  subsets: ['latin'],
  variable: '--font-mono',
  weight: ['400', '500', '600'],
});

export const metadata: Metadata = {
  title: 'Shivansh | AI, ML & Automation Engineer',
  description:
    'Premium portfolio of Shivansh, focused on AI engineering, machine learning, and intelligent automation systems.',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      className={`${headingFont.variable} ${bodyFont.variable} ${monoFont.variable} scroll-smooth`}
      suppressHydrationWarning
    >
      <body className="bg-[var(--bg)] text-[var(--text)] antialiased transition-colors duration-500 ease-out overflow-x-hidden">
        <ThemeProvider>{children}</ThemeProvider>
      </body>
    </html>
  );
}

