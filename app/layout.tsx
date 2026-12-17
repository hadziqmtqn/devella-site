import type { Metadata } from 'next';
import localFont from 'next/font/local';
import type { ReactNode } from 'react';
import { Provider } from '@/components/provider';
import { appDescription, appName, siteUrl } from '@/lib/shared';
import './global.css';

// Self-hosted, like the editor's bundled fonts: nothing is loaded from the internet.
const hand = localFont({
  src: './fonts/patrick-hand.woff2',
  weight: '400',
  display: 'swap',
  variable: '--font-patrick-hand',
});

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: { default: appName, template: `%s · ${appName}` },
  description: appDescription,
  openGraph: { siteName: appName, type: 'website' },
};

export default function Layout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" className={hand.variable} suppressHydrationWarning>
      <body className="flex flex-col min-h-screen">
        <Provider>{children}</Provider>
      </body>
    </html>
  );
}
