import type { BaseLayoutProps } from 'fumadocs-ui/layouts/shared';
import { appName, devellaRepo, playgroundUrl } from './shared';

export function baseOptions(): BaseLayoutProps {
  return {
    nav: {
      title: <span className="font-hand text-xl">{appName}</span>,
    },
    links: [
      { text: 'Docs', url: '/docs', active: 'nested-url' },
      { text: 'Playground', url: playgroundUrl, external: true },
    ],
    githubUrl: devellaRepo,
  };
}
