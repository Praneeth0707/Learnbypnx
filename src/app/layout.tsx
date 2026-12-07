import type { Metadata } from 'next';
import './globals.css';
import { AppProvider } from '@/components/providers/AppProvider';
import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import { SearchDialog } from '@/components/layout/SearchDialog';

export const metadata: Metadata = {
  title: {
    default: 'Learnbypnx — Discover Skills. Master Knowledge. Build Your Future.',
    template: '%s | Learnbypnx',
  },
  description:
    'Learnbypnx is a global learning, practice, examination, and career ecosystem spanning 22 domains from Level 0 to Level 9.',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className="min-h-screen flex flex-col bg-[var(--bg-page)] text-[var(--text-primary)]">
        <AppProvider>
          <Header />
          <SearchDialog />
          <main id="main-content" className="flex-1">
            {children}
          </main>
          <Footer />
        </AppProvider>
      </body>
    </html>
  );
}
