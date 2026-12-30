// The landing page's copy that comes in lists. Every claim here is checked against the editor's
// code (hadziqmtqn/devella); keep it that way when the editor changes.

import { devellaRepo, playgroundUrl } from '@/lib/shared';

/** Icon paths, drawn as 24 × 24 strokes. */
export const icons = {
  select: 'M5 3l14 7-6 2-2 6z',
  lasso: 'M12 4c-4.4 0-8 2-8 4.5S7.6 13 12 13s8-2 8-4.5S16.4 4 12 4zM9 13c0 3 1 4.5 3 6',
  hand: 'M8 13V5.5a1.5 1.5 0 013 0V12M11 11V4.5a1.5 1.5 0 013 0V12M14 11.5V6a1.5 1.5 0 013 0v8a6 6 0 01-6 6h-1a6 6 0 01-5-2.7L3.6 14a1.5 1.5 0 012.5-1.6L8 15',
  text: 'M5 6V4h14v2M12 4v16M9 20h6',
  note: 'M5 4h14v10l-5 6H5zM14 20v-6h5',
  pen: 'M4 20l1-4L16 5l3 3L8 19zM14 7l3 3',
  highlighter: 'M4 20h5l9-9-5-5-9 9zM13 6l5 5',
  shape: 'M4 4h9v9H4zM17.5 21a4 4 0 100-8 4 4 0 000 8z',
  insert: 'M12 5v14M5 12h14',
  check: 'M5 12.5l4.5 4.5L19 7.5',
  book: 'M4 5a2 2 0 012-2h13v16H6a2 2 0 00-2 2zM4 21V5M8 7h7',
  list: 'M9 6h11M9 12h11M9 18h11M4 5.5l1 1 2-2M4 11.5l1 1 2-2M4 17.5l1 1 2-2',
  link: 'M4 6h6v5H4zM14 13h6v5h-6zM7 11v2a3 3 0 003 3h4',
  sparkle: 'M12 2l2 7 7 3-7 3-2 7-2-7-7-3 7-3z',
  github:
    'M9 19c-4.3 1.4-4.3-2.5-6-3m12 5v-3.5c0-1 .1-1.4-.5-2 2.8-.3 5.5-1.4 5.5-6a4.6 4.6 0 00-1.3-3.2 4.2 4.2 0 00-.1-3.2s-1.1-.3-3.5 1.3a12.3 12.3 0 00-6.2 0C6.5 2.8 5.4 3.1 5.4 3.1a4.2 4.2 0 00-.1 3.2A4.6 4.6 0 004 9.5c0 4.6 2.7 5.7 5.5 6-.6.6-.6 1.2-.5 2V21',
} as const;

/** The toolbar in the hero's editor picture, in the editor's order and groups. */
export const toolbar: (keyof typeof icons | '|')[] = [
  'select',
  'lasso',
  'hand',
  '|',
  'text',
  'note',
  'pen',
  'highlighter',
  '|',
  'shape',
  'insert',
];

/** The landing page header's links (components/home/island-nav.tsx). */
export const navLinks: { label: string; href: string }[] = [
  { label: 'Features', href: '/#features' },
  { label: 'Pages', href: '/#pages' },
  { label: 'Obsidian', href: '/#obsidian' },
  { label: 'FAQ', href: '/#faq' },
  { label: 'Docs', href: '/docs' },
  { label: 'Playground', href: playgroundUrl },
];

export const worksWith = ['Plain HTML', 'React', 'Next.js', 'Vue', 'Svelte', 'Astro'];

export interface Feature {
  title: string;
  tagline: string;
  icon: keyof typeof icons;
  bullets: string[];
}

export const features: Feature[] = [
  {
    title: 'Write',
    tagline: 'Type as usual, get handwriting on the page.',
    icon: 'text',
    bullets: [
      'Six handwriting fonts: Patrick Hand, Caveat, Kalam, Gochi Hand, Playpen Sans and Pacifico',
      'The fonts ship inside the package, so nothing loads from the internet',
      'Sticky notes, text boxes and shapes you type straight into',
    ],
  },
  {
    title: 'Draw',
    tagline: 'The pen is there when you want it.',
    icon: 'pen',
    bullets: [
      'A pen, an eraser and a highlighter',
      'On touch screens one finger draws, two fingers pan and zoom',
      'Lasso what you drew to move it',
    ],
  },
  {
    title: 'Notebook pages',
    tagline: 'Pages like a real notebook.',
    icon: 'book',
    bullets: [
      'Lined, grid, dotted, Cornell, daily and weekly pages',
      'A cloth cover with your notebook’s title on the label',
      'Reorder pages by dragging them in the pages panel',
    ],
  },
  {
    title: 'Organize',
    tagline: 'To-dos, tables and shapes.',
    icon: 'list',
    bullets: [
      'To-do lists you can tick off',
      'Tables for plans, comparisons and ERDs',
      'Shapes for boxes, circles and flowcharts',
    ],
  },
  {
    title: 'Connect',
    tagline: 'Lines that stay attached.',
    icon: 'link',
    bullets: [
      'Lines and arrows follow the blocks they are attached to',
      'A label halfway along any line',
      'Attach a line to a table row, ERD-style',
    ],
  },
  {
    title: 'Decorate and share',
    tagline: 'Make it yours, then send it.',
    icon: 'sparkle',
    bullets: [
      'Washi tape, stickers and images',
      'Export pages to PNG, JPG or PDF',
      'Save a portable .devella file, or autosave in the browser',
    ],
  },
];

export type PaperKind =
  'blank' | 'lined' | 'grid' | 'dot' | 'cornell' | 'daily' | 'weekly' | 'cover';

export const papers: { kind: PaperKind; name: string; description: string }[] = [
  { kind: 'blank', name: 'Blank', description: 'Nothing on it: sketch anywhere.' },
  { kind: 'lined', name: 'Lined', description: 'Writing lines, like a school notebook.' },
  { kind: 'grid', name: 'Grid', description: 'Squares for sketches, tables and diagrams.' },
  { kind: 'dot', name: 'Dotted', description: 'Light dots for journals and bullet journals.' },
  {
    kind: 'cornell',
    name: 'Cornell',
    description: 'Cues on the left, notes on the right, a summary at the bottom.',
  },
  {
    kind: 'daily',
    name: 'Daily',
    description: 'Top priority, an hourly schedule, a to-do list and notes.',
  },
  {
    kind: 'weekly',
    name: 'Weekly',
    description: 'A box for each day of the week, and one for notes.',
  },
  {
    kind: 'cover',
    name: 'Cover',
    description: 'A cloth cover with an elastic band and your title on the label.',
  },
];

/** What the Obsidian plugin does, from its docs page (content/docs/obsidian.mdx). */
export const obsidianPoints: string[] = [
  'Each notebook is one Markdown file in your vault',
  'Obsidian’s search, backlinks and graph see its words',
  'Embed a notebook page in any other note',
];

export const roadmapUrl = 'https://github.com/users/hadziqmtqn/projects/9';

export const roadmap: { title: string; color: string; items: string[] }[] = [
  {
    title: 'Done',
    color: '#2f9e6f',
    items: [
      'The notebook editor: text, notes, to-dos, tables, shapes, lines and the pen',
      'Notebook pages, covers, and export to PNG, JPG and PDF',
      'A web component, a React component and these docs',
      'Version 0.1.0 on npm, and a live canvas on this page and in the docs',
      'An Obsidian plugin, in the Community directory',
    ],
  },
  {
    title: 'Next',
    color: '#e0a526',
    items: ['Fixes from trying 0.1: two-finger pinch on phones and tablets, smoother panning'],
  },
  {
    title: 'Later',
    color: '#8a86a0',
    items: ['A template gallery'],
  },
];

export const faq: { question: string; answer: string }[] = [
  {
    question: 'What is Devella?',
    answer:
      'A notebook canvas for the web. You type into notes, text boxes, shapes and tables, and the words appear in handwriting fonts. A pen, an eraser and a highlighter are there for drawing. It ships as a web component, <devella-canvas>, and as a React component.',
  },
  {
    question: 'Is Devella free?',
    answer:
      'Yes. Devella is open source under the MIT License, which also allows closed-source and commercial apps.',
  },
  {
    question: 'Do I need a stylus?',
    answer:
      'No. Devella is keyboard-first: you type and it looks handwritten. The pen works with a mouse, a finger or a stylus.',
  },
  {
    question: 'Where are my notes and images stored?',
    answer:
      'With the autosave attribute, the canvas keeps the document in the browser’s IndexedDB. Images are resized, re-encoded to WebP and stored apart from the document. An app can also save documents to its own storage instead.',
  },
  {
    question: 'Which browsers does it support?',
    answer:
      'The last two versions of Chrome, Edge and Firefox, and Safari 16.4 or later on the Mac, iPhone and iPad.',
  },
  {
    question: 'Does it work with Obsidian?',
    answer:
      'Yes. Devella for Obsidian is in the Community directory. Each notebook is a .devella.md file in your vault, and Obsidian’s search and backlinks see its words. It is in beta: tested on desktop, and its main parts on one Android phone. iPhone and iPad have not been tested yet.',
  },
  {
    question: 'Is it ready for production?',
    answer:
      'Use it with care. Devella is young: 0.1.0 is its first release, and the API can still change before 1.0, so pin the version you tested. The roadmap shows what is done and what comes next.',
  },
];

export const footerColumns: { title: string; links: { label: string; href: string }[] }[] = [
  {
    title: 'Product',
    links: [
      { label: 'Features', href: '/#features' },
      { label: 'Notebook pages', href: '/#pages' },
      { label: 'Devella for Obsidian', href: '/docs/obsidian' },
      { label: 'Playground', href: playgroundUrl },
    ],
  },
  {
    title: 'Developers',
    links: [
      { label: 'Docs', href: '/docs' },
      { label: 'Getting started', href: '/docs/getting-started' },
      { label: 'React', href: '/docs/react' },
      { label: 'npm', href: 'https://www.npmjs.com/package/@devella/web' },
    ],
  },
  {
    title: 'Project',
    links: [
      { label: 'GitHub', href: devellaRepo },
      { label: 'Roadmap', href: roadmapUrl },
      { label: 'Report an issue', href: `${devellaRepo}/issues` },
      { label: 'License', href: `${devellaRepo}/blob/main/LICENSE` },
    ],
  },
];
