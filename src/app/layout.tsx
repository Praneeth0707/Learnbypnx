import type { Metadata } from 'next';
import './globals.css';
import { AppProvider } from '@/components/providers/AppProvider';
import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import { SearchDialog } from '@/components/layout/SearchDialog';
import { BottomAiCourseBar } from '@/components/layout/BottomAiCourseBar';

export const metadata: Metadata = {
  title: {
    default: 'LEARN BY PNX — From Absolute Zero to Complete Mastery.',
    template: '%s | LEARN BY PNX',
  },
  description:
    'LEARN BY PNX is a global educational, skill-building, practice, examination, tool-learning, and verified career ecosystem.',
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
          <BottomAiCourseBar />
        </AppProvider>
      </body>
    </html>
  );
}
