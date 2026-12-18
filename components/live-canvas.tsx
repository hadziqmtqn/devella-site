'use client';

// A working <DevellaCanvas> from the installed @devella/react. The editor needs the browser
// (custom elements, canvas measuring, IndexedDB), so it loads on the client only. Until it is
// mounted the box shows `fallback` (for example a picture of the editor), so the page does not
// jump and still shows something without JavaScript. It follows the site's light or dark theme.
// With `activate`, the canvas sits behind a button until it is clicked or tapped, so scrolling
// the page over it (wheel or finger) scrolls the page instead of panning the canvas. Until then the
// canvas is inert, so Tab reaches that button instead of walking through the editor's toolbar.
import type { Document, Editor } from '@devella/core';
import dynamic from 'next/dynamic';
import { type ReactNode, useCallback, useEffect, useState } from 'react';
import { flushSync } from 'react-dom';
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

export function LiveCanvas({
  className,
  label,
  document: initial,
  fallback,
  activate,
}: {
  className?: string;
  label: string;
  /** A document to start with; nothing is saved, so a reload starts from it again. */
  document?: Document;
  fallback?: ReactNode;
  /** Label of the button that hands the pointer to the canvas, for example "Try the canvas". */
  activate?: string;
}) {
  const theme = useSiteTheme();
  const [ready, setReady] = useState(false);
  const [active, setActive] = useState(!activate);
  const [editor, setEditor] = useState<Editor | null>(null);
  const onEditor = useCallback((value: Editor | null) => {
    setEditor(value);
    setReady(value !== null);
  }, []);
  return (
    <section
      aria-label={label}
      data-testid="live-canvas"
      data-ready={ready}
      className={cn('not-prose overflow-hidden bg-fd-card', className)}
    >
      {!ready && fallback}
      <div
        inert={!active}
        className={cn('size-full', !ready && fallback ? 'invisible absolute inset-0' : '')}
      >
        <DevellaCanvas
          ref={onEditor}
          document={initial}
          theme={theme}
          style={{ width: '100%', height: '100%' }}
        />
      </div>
      {ready && !active && (
        <button
          type="button"
          className="absolute inset-0 z-10 flex cursor-pointer items-center justify-center bg-transparent focus-visible:outline-2 focus-visible:-outline-offset-4 focus-visible:outline-ld-brand"
          onClick={() => {
            // Lift `inert` before focusing: an inert element can't take focus.
            flushSync(() => setActive(true));
            editor?.focus();
          }}
        >
          <span className="rounded-full bg-ld-brand px-5 py-2.5 text-[15px] font-semibold text-white shadow-ld">
            {activate}
          </span>
        </button>
      )}
    </section>
  );
}
