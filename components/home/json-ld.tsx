import { appName, devellaRepo, siteUrl } from '@/lib/shared';
import { faq } from './data';

export const homeDescription =
  'Devella is a free, open-source notebook canvas that turns typed text into neat handwriting. Use it in Obsidian as a plugin, or add it to any web app as a web component or a React component.';

const data = [
  {
    '@context': 'https://schema.org',
    '@type': 'SoftwareApplication',
    name: appName,
    url: siteUrl,
    description: homeDescription,
    applicationCategory: 'DeveloperApplication',
    operatingSystem: 'Web',
    license: 'https://opensource.org/license/mit',
    codeRepository: devellaRepo,
    offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
  },
  {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    // The same questions the page shows, so the two can't drift apart.
    mainEntity: faq.map((item) => ({
      '@type': 'Question',
      name: item.question,
      acceptedAnswer: { '@type': 'Answer', text: item.answer },
    })),
  },
];

export function JsonLd() {
  // `<` is escaped so no string can close the script element.
  const json = JSON.stringify(data).replace(/</g, '\\u003c');
  // biome-ignore lint/security/noDangerouslySetInnerHtml: our own JSON, with `<` escaped
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: json }} />;
}
