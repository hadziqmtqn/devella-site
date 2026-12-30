import type { Metadata } from 'next';
import { Closing } from '@/components/home/closing';
import { Developers } from '@/components/home/developers';
import { Faq } from '@/components/home/faq';
import { Features } from '@/components/home/features';
import { Hero } from '@/components/home/hero';
import { homeDescription, JsonLd } from '@/components/home/json-ld';
import { Obsidian } from '@/components/home/obsidian';
import { OpenSource } from '@/components/home/open-source';
import { Pages } from '@/components/home/pages';
import { shareMetadata } from '@/lib/metadata';

const title = 'Devella: handwritten notes canvas for the web';

export const metadata: Metadata = {
  title: { absolute: title },
  description: homeDescription,
  ...shareMetadata({ title, description: homeDescription, url: '/' }),
};

export default function HomePage() {
  return (
    // HomeLayout already renders the <main> element.
    <div className="flex-1">
      <JsonLd />
      <Hero />
      <Features />
      <Pages />
      <Obsidian />
      <Developers />
      <OpenSource />
      <Faq />
      <Closing />
    </div>
  );
}
