'use client';

// A working <DevellaCanvas> from the installed @devella/react. The editor needs the browser
// (custom elements, canvas measuring, IndexedDB), so it loads on the client only; the box keeps
// its size meanwhile so the page does not jump. It follows the site's light or dark theme.
import dynamic from 'next/dynamic';
import { useEffect, useState } from 'react';
import { cn } from '@/lib/cn';

const DevellaCanvas = dynamic(
  () => import('@devella/react').then((module) => module.DevellaCanvas),
  { ssr: false, loading: () => null },
);

function useSiteTheme(): 'light' | 'dark' {
  const [theme, setTheme] = useState<'light' | 'dark'>('light');
  useEffect(() => {
    const root = document.documentElement;
    const read = () => setTheme(root.classList.contains('dark') ? 'dark' : 'light');
    read();
    const observer = new MutationObserver(read);
    observer.observe(root, { attributes: true, attributeFilter: ['class'] });
    return () => observer.disconnect();
  }, []);
  return theme;
}

export function LiveCanvas({ className, label }: { className?: string; label: string }) {
  const theme = useSiteTheme();
  return (
    <section
      aria-label={label}
      data-testid="live-canvas"
      className={cn('not-prose overflow-hidden rounded-xl border bg-fd-card', className)}
    >
      <DevellaCanvas theme={theme} style={{ width: '100%', height: '100%' }} />
    </section>
  );
}
