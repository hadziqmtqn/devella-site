import { cn } from '@/lib/cn';

const alt =
  'A two-page Devella notebook open in Obsidian, next to the list of notes: a weekly plan with a sticky note, a to-do list, a timetable and the six handwriting fonts, and biology notes with a labelled diagram, a table and sticky notes';

/**
 * The plugin in Obsidian, in the site's light or dark theme. Both pictures are in the page, but a
 * lazy image that isn't displayed isn't loaded, so a visitor downloads one.
 */
export function ObsidianPicture({ className }: { className?: string }) {
  const picture = { width: 2400, height: 1350, loading: 'lazy', decoding: 'async' } as const;
  return (
    <>
      {/* biome-ignore lint/performance/noImgElement: a static export has no image optimizer */}
      <img
        {...picture}
        alt={alt}
        src="/images/obsidian-light.webp"
        className={cn('dark:hidden', className)}
      />
      {/* biome-ignore lint/performance/noImgElement: a static export has no image optimizer */}
      <img
        {...picture}
        alt={alt}
        src="/images/obsidian-dark.webp"
        className={cn('hidden dark:block', className)}
      />
    </>
  );
}
