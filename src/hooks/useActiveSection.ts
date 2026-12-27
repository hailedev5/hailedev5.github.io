import { useEffect, useState } from 'react';

export const PORTFOLIO_SECTIONS = [
  { id: 'top', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'stack', label: 'Stack' },
  { id: 'projects', label: 'Projects' },
  { id: 'certificates', label: 'Certificates' },
  { id: 'services', label: 'Pricing' },
  { id: 'contact', label: 'Contact' },
] as const;

export function useActiveSection(): string {
  const [activeId, setActiveId] = useState<string>('top');

  useEffect(() => {
    const computeActive = () => {
      const scrollY = window.scrollY;
      const docHeight = document.documentElement.scrollHeight;
      const winHeight = window.innerHeight;

      // Near bottom -> contact
      if (scrollY + winHeight >= docHeight - 80) {
        setActiveId('contact');
        return;
      }

      const probe = scrollY + Math.min(260, winHeight * 0.32);
      let current = 'top';

      for (const section of PORTFOLIO_SECTIONS) {
        const el = document.getElementById(section.id);
        if (!el) continue;
        if (el.offsetTop <= probe) {
          current = section.id;
        }
      }

      setActiveId(current);
    };

    computeActive();
    window.addEventListener('scroll', computeActive, { passive: true });
    window.addEventListener('resize', computeActive, { passive: true });
    return () => {
      window.removeEventListener('scroll', computeActive);
      window.removeEventListener('resize', computeActive);
    };
  }, []);

  return activeId;
}
