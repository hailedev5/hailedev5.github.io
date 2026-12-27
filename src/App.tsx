/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useCallback, useEffect, useState } from 'react';
import { AboutProcessSection } from './components/AboutProcessSection';
import { BinaryMatrixBackground } from './components/BinaryMatrixBackground';
import { CertificatesSection } from './components/CertificatesSection';
import { CommandPalette } from './components/CommandPalette';
import { ContactSection } from './components/ContactSection';
import { CyanFireCursor } from './components/CyanFireCursor';
import { Footer } from './components/Footer';
import { HeroSection } from './components/HeroSection';
import { LoadingScreen } from './components/LoadingScreen';
import { BackToTopButton, SectionRail } from './components/ModernWidgets';
import { Navbar } from './components/Navbar';
import { ProjectsSection } from './components/ProjectsSection';
import { ScrollProgressBar } from './components/ScrollProgressBar';
import { ServicesSection } from './components/ServicesSection';
import { TechStackSection } from './components/TechStackSection';
import { useActiveSection } from './hooks/useActiveSection';

export default function App() {
  const [isLoading, setIsLoading] = useState(true);
  const [liveRepoCount, setLiveRepoCount] = useState<number | null>(null);
  const [selectedServiceId, setSelectedServiceId] = useState<string>('website');
  const [paletteOpen, setPaletteOpen] = useState(false);
  const [matrixPaused, setMatrixPaused] = useState(false);
  const [fireCursorEnabled, setFireCursorEnabled] = useState(true);
  const [toast, setToast] = useState<string | null>(null);
  const activeSection = useActiveSection();

  const handleLoadComplete = useCallback(() => {
    setIsLoading(false);
  }, []);

  const handleNotify = useCallback((message: string) => {
    setToast(message);
    window.setTimeout(() => setToast(null), 2200);
  }, []);

  const handleToggleMatrix = useCallback(() => {
    setMatrixPaused((prev) => {
      const next = !prev;
      handleNotify(next ? '00100 binary background paused' : '00100 binary background resumed');
      return next;
    });
  }, [handleNotify]);

  const handleToggleFireCursor = useCallback(() => {
    setFireCursorEnabled((prev) => {
      const next = !prev;
      handleNotify(next ? 'Cyan fireball cursor enabled' : 'Standard cyan cursor enabled');
      return next;
    });
  }, [handleNotify]);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault();
        setPaletteOpen((prev) => !prev);
        return;
      }

      const target = event.target as HTMLElement | null;
      const isTyping =
        target &&
        (target.tagName === 'INPUT' ||
          target.tagName === 'TEXTAREA' ||
          target.tagName === 'SELECT' ||
          target.isContentEditable);

      if (!isTyping && !event.metaKey && !event.ctrlKey && !event.altKey) {
        if (event.key.toLowerCase() === 't') {
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  return (
    <div className="relative min-h-screen bg-[#030914] text-[#e6f6fc]">
      <CyanFireCursor enabled={fireCursorEnabled} />
      <ScrollProgressBar />
      <BinaryMatrixBackground paused={matrixPaused} />
      <SectionRail activeId={activeSection} />
      <BackToTopButton />

      {isLoading && <LoadingScreen onComplete={handleLoadComplete} />}

      <CommandPalette
        open={paletteOpen}
        onClose={() => setPaletteOpen(false)}
        onNotify={handleNotify}
      />

      {toast && (
        <div
          role="status"
          className="fixed bottom-5 left-1/2 z-50 -translate-x-1/2 rounded-xl border border-cyan-400/50 bg-[#06172c]/95 px-4 py-2.5 text-xs font-medium text-cyan-100 shadow-xl backdrop-blur-md"
        >
          {toast}
        </div>
      )}

      <div className="relative z-10 flex min-h-screen flex-col">
        <Navbar
          activeSection={activeSection}
          onOpenPalette={() => setPaletteOpen(true)}
          matrixPaused={matrixPaused}
          onToggleMatrix={handleToggleMatrix}
          fireCursorEnabled={fireCursorEnabled}
          onToggleFireCursor={handleToggleFireCursor}
        />
        <main className="flex-1">
          <HeroSection liveRepoCount={liveRepoCount} />
          <AboutProcessSection />
          <TechStackSection />
          <ProjectsSection onRepoCountChange={setLiveRepoCount} />
          <CertificatesSection />
          <ServicesSection
            selectedServiceId={selectedServiceId}
            onSelectService={setSelectedServiceId}
          />
          <ContactSection
            selectedServiceId={selectedServiceId}
            onSelectService={setSelectedServiceId}
          />
        </main>
        <Footer onOpenPalette={() => setPaletteOpen(true)} />
      </div>
    </div>
  );
}
