'use client';

// The landing page's header, in place of Fumadocs' (the docs keep theirs). At the top of the page
// it sits flat over the hero; once the page scrolls it shrinks into a floating glass pill. It
// reuses Fumadocs' search trigger and theme switch, so search and light/dark work as in the docs.

import { useHomeLayout } from 'fumadocs-ui/layouts/home';
import Link from 'next/link';
import { type ComponentProps, useEffect, useId, useRef, useState } from 'react';
import { Logo } from '@/components/logo';
import { devellaRepo } from '@/lib/shared';
import { navLinks } from './data';
import { Icon } from './ui';

/** How far the page scrolls before the header turns into the pill. */
const SCROLL_THRESHOLD = 24;

function NavLink({
  href,
  className,
  onClick,
  children,
}: {
  href: string;
  className: string;
  onClick?: () => void;
  children: string;
}) {
  if (href.startsWith('/')) {
    return (
      <Link href={href} className={className} onClick={onClick}>
        {children}
      </Link>
    );
  }
  return (
    <a href={href} className={className} onClick={onClick}>
      {children}
    </a>
  );
}

export function IslandNav(props: ComponentProps<'header'>) {
  const { slots } = useHomeLayout();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const pillRef = useRef<HTMLDivElement>(null);
  const menuId = useId();

  useEffect(() => {
    const update = () => setScrolled(window.scrollY > SCROLL_THRESHOLD);
    update();
    window.addEventListener('scroll', update, { passive: true });
    return () => window.removeEventListener('scroll', update);
  }, []);

  // The phone menu closes on Escape and on a click outside the pill.
  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setOpen(false);
    };
    const onClick = (event: MouseEvent) => {
      if (!pillRef.current?.contains(event.target as Node)) setOpen(false);
    };
    window.addEventListener('keydown', onKey);
    window.addEventListener('click', onClick);
    return () => {
      window.removeEventListener('keydown', onKey);
      window.removeEventListener('click', onClick);
    };
  }, [open]);

  const close = () => setOpen(false);
  const SearchTrigger = slots.searchTrigger ? slots.searchTrigger.sm : null;
  const ThemeSwitch = slots.themeSwitch || null;

  return (
    <header
      {...props}
      id="nd-nav"
      data-scrolled={scrolled || open}
      className="island-bar pointer-events-none sticky top-0 z-40 h-[76px] px-3 pt-2"
    >
      <div
        ref={pillRef}
        className="island pointer-events-auto relative mx-auto flex h-[60px] items-center justify-between gap-3"
      >
        <Link href="/" aria-label="Devella home" className="flex flex-none items-center gap-2.5">
          <Logo size={34} />
          <span className="font-caveat text-[32px] font-semibold leading-none text-ld-brand max-[400px]:hidden">
            Devella
          </span>
        </Link>

        <nav aria-label="Main" className="max-[1000px]:hidden">
          <ul className="flex items-center gap-0.5">
            {navLinks.map((link) => (
              <li key={link.href}>
                <NavLink href={link.href} className="island-link block">
                  {link.label}
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex flex-none items-center gap-1.5">
          {SearchTrigger && (
            <SearchTrigger hideIfDisabled className="island-icon grid place-items-center" />
          )}
          {ThemeSwitch && <ThemeSwitch className="max-[1000px]:hidden" />}
          <a
            href={devellaRepo}
            aria-label="Devella on GitHub"
            className="island-icon grid place-items-center max-[1000px]:hidden"
          >
            <Icon name="github" />
          </a>
          <Link
            href="/docs"
            className="flex min-h-11 items-center rounded-full bg-ld-tint px-3.5 text-sm font-semibold sm:px-4.5 sm:text-[15px] whitespace-nowrap text-ld-tint-ink"
          >
            Get started
          </Link>
          <button
            type="button"
            aria-label={open ? 'Close menu' : 'Open menu'}
            aria-expanded={open}
            aria-controls={menuId}
            onClick={() => setOpen((value) => !value)}
            className="island-icon grid place-items-center min-[1000px]:hidden"
          >
            <svg
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth={2}
              strokeLinecap="round"
              aria-hidden="true"
            >
              <path d={open ? 'M6 6l12 12M18 6L6 18' : 'M4 7h16M4 12h16M4 17h16'} />
            </svg>
          </button>
        </div>

        {open && (
          <div id={menuId} className="island-menu grid min-[1000px]:hidden">
            <nav aria-label="Menu">
              <ul className="grid gap-0.5">
                {navLinks.map((link) => (
                  <li key={link.href}>
                    <NavLink href={link.href} className="island-menu-link block" onClick={close}>
                      {link.label}
                    </NavLink>
                  </li>
                ))}
                <li>
                  <NavLink href={devellaRepo} className="island-menu-link block" onClick={close}>
                    GitHub
                  </NavLink>
                </li>
              </ul>
            </nav>
            {ThemeSwitch && (
              <div className="flex items-center justify-between border-t px-4 pt-3 text-[15px] text-fd-muted-foreground">
                Theme
                <ThemeSwitch />
              </div>
            )}
          </div>
        )}
      </div>
    </header>
  );
}
