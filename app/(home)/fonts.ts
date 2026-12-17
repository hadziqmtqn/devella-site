import localFont from 'next/font/local';

// The landing page's fonts, bundled like the editor's (OFL, see app/fonts): nothing loads from
// the internet. Declared here rather than in the root layout so the docs don't preload them.

export const caveat = localFont({
  src: '../fonts/caveat.woff2',
  weight: '400 700',
  display: 'swap',
  variable: '--font-caveat-local',
});

export const playpen = localFont({
  src: [
    { path: '../fonts/playpen-sans-400.woff2', weight: '400' },
    { path: '../fonts/playpen-sans-600.woff2', weight: '600' },
  ],
  display: 'swap',
  variable: '--font-playpen-local',
});
