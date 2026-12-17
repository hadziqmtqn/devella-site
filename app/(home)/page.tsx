import Link from 'next/link';
import { appDescription, playgroundUrl } from '@/lib/shared';

// A placeholder until the landing page (#2) replaces it.
export default function HomePage() {
  return (
    <main className="flex flex-1 flex-col items-center justify-center gap-6 px-6 py-24 text-center">
      <h1 className="font-hand text-6xl">Devella</h1>
      <p className="max-w-xl text-lg text-fd-muted-foreground">{appDescription}</p>
      <div className="flex flex-wrap justify-center gap-3">
        <Link
          href="/docs"
          className="rounded-full bg-fd-primary px-5 py-2.5 font-medium text-fd-primary-foreground"
        >
          Read the docs
        </Link>
        <a href={playgroundUrl} className="rounded-full border px-5 py-2.5 font-medium">
          Open the canvas
        </a>
      </div>
    </main>
  );
}
