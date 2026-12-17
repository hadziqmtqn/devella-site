// Small pieces the landing page's sections share.

import Link from 'next/link';
import type { ReactNode } from 'react';
import { icons } from './data';

export function Icon({
  name,
  size = 20,
  className,
}: {
  name: keyof typeof icons;
  size?: number;
  className?: string;
}) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.8}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
    >
      <path d={icons[name]} />
    </svg>
  );
}

const buttonStyles = {
  primary:
    'bg-ld-tint text-ld-tint-ink font-semibold shadow-[0_8px_22px_color-mix(in_srgb,var(--ld-tint)_32%,transparent)]',
  secondary: 'border bg-fd-card font-semibold',
  quiet: 'border text-fd-muted-foreground font-medium',
} as const;

/** A call to action: a Next link inside the site, a plain link elsewhere. */
export function Button({
  href,
  variant = 'secondary',
  large = false,
  children,
}: {
  href: string;
  variant?: keyof typeof buttonStyles;
  large?: boolean;
  children: ReactNode;
}) {
  const className = `ld-lift inline-flex items-center justify-center gap-2.5 rounded-[14px] ${
    large ? 'min-h-14 px-8 text-lg' : 'min-h-12 px-5.5'
  } ${buttonStyles[variant]}`;
  if (href.startsWith('/')) {
    return (
      <Link href={href} className={className}>
        {children}
      </Link>
    );
  }
  return (
    <a href={href} className={className}>
      {children}
    </a>
  );
}

/** A section's handwritten kicker and its heading. */
export function SectionHeading({
  kicker,
  title,
  id,
  center = true,
  children,
}: {
  kicker: string;
  title: string;
  id: string;
  center?: boolean;
  children?: ReactNode;
}) {
  return (
    <div className={`flex flex-col gap-2.5 ${center ? 'items-center text-center' : ''}`}>
      <p className="font-caveat text-[26px] font-bold leading-none text-ld-tint">{kicker}</p>
      <h2
        id={id}
        className="text-balance text-[clamp(28px,4.2vw,46px)] font-semibold leading-tight"
      >
        {title}
      </h2>
      {children}
    </div>
  );
}
