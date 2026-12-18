import type { Metadata } from 'next';
import { appName } from './shared';

/** The share image for every page, rendered by scripts/og-image (`pnpm og-image`). */
const ogImage = {
  url: '/og-image.png',
  width: 1200,
  height: 630,
  alt: 'Devella: neat, handwritten notes on any page. A notebook page with a to-do list and a sticky note.',
};

/**
 * Canonical link, Open Graph and Twitter card tags for one page. A page's `openGraph` and
 * `twitter` replace the layout's instead of merging with them, so every page sets all fields here.
 */
export function shareMetadata(page: {
  title: string;
  description?: string;
  url: string;
  type?: 'website' | 'article';
}): Metadata {
  const { title, description, url, type = 'website' } = page;
  return {
    alternates: { canonical: url },
    openGraph: {
      title,
      description,
      url,
      type,
      siteName: appName,
      locale: 'en_US',
      images: [ogImage],
    },
    twitter: { card: 'summary_large_image', title, description, images: [ogImage] },
  };
}
