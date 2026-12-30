import type { Document } from '@devella/core';
import Link from 'next/link';
import { devellaRepo, playgroundUrl } from '@/lib/shared';
import { worksWith } from './data';
import { EditorMock } from './editor-mock';
import sampleDocument from './sample-document.json';
import { Button, Icon } from './ui';

export function Hero() {
  return (
    <>
      <section className="relative overflow-hidden px-6 pt-[clamp(40px,6vw,72px)] pb-[clamp(48px,7vw,88px)]">
        <div
          aria-hidden="true"
          className="ld-dots absolute inset-0 [mask-image:linear-gradient(to_bottom,#000_35%,transparent_92%)]"
        />
        <Icon
          name="sparkle"
          size={44}
          className="absolute top-[15%] left-[11%] -rotate-8 text-ld-tint max-md:hidden"
        />
        <Icon
          name="pen"
          size={52}
          className="absolute top-[11%] right-[8%] rotate-18 text-fd-muted-foreground max-md:hidden"
        />
        <div className="relative mx-auto flex max-w-[1160px] flex-col items-center gap-5.5 text-center">
          <p className="font-caveat text-[28px] font-bold leading-none text-ld-tint">
            aesthetic notes canvas
          </p>
          <h1 className="max-w-[880px] text-balance text-[clamp(34px,5.6vw,64px)] font-semibold leading-[1.18] tracking-[-0.01em]">
            Neat, <mark className="ld-mark ld-sweep">handwritten notes</mark> on any page
          </h1>
          <p className="max-w-[640px] text-[clamp(16px,2vw,19px)] text-fd-muted-foreground">
            A lightweight notebook canvas. Just type and it looks handwritten; pick up the pen when
            you want to draw. Drop it into any web app.
          </p>
          <div className="mt-1.5 flex flex-wrap justify-center gap-3">
            <Button href="/docs" variant="primary" large>
              Get started
            </Button>
            <Button href={playgroundUrl} large>
              Open the canvas
            </Button>
            <Button href={devellaRepo} variant="quiet" large>
              <Icon name="github" />
              GitHub
            </Button>
          </div>
          <Link
            href="/#obsidian"
            className="ld-lift flex min-h-11 items-center gap-2 rounded-full bg-ld-soft py-1.5 pr-3.5 pl-2 sm:gap-2.5 sm:pr-4.5 text-[15px] sm:text-base"
          >
            <span className="rounded-full bg-ld-tint px-2.5 py-0.5 text-[13px] font-semibold text-ld-tint-ink">
              New
            </span>
            <span>
              <strong className="font-semibold">Devella for Obsidian</strong>
              <span className="max-sm:hidden">: use it in your vault</span>
            </span>
            <span aria-hidden="true">→</span>
          </Link>
          <EditorMock live={sampleDocument as unknown as Document} />
        </div>
      </section>

      <section aria-labelledby="works-with" className="border-y px-6 py-7">
        <div className="mx-auto flex max-w-[1160px] flex-col items-center gap-4 text-center">
          <h2 id="works-with" className="text-[15px] font-normal text-fd-muted-foreground">
            Works in any web app
          </h2>
          <ul className="flex flex-wrap justify-center gap-3.5">
            {worksWith.map((name) => (
              <li
                key={name}
                className="rounded-full border bg-fd-card px-4.5 py-2 text-[15px] font-semibold"
              >
                {name}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section
        aria-labelledby="intro"
        className="px-6 pt-[clamp(56px,8vw,96px)] pb-[clamp(40px,6vw,72px)]"
      >
        <div className="mx-auto flex max-w-[1160px] flex-col items-center gap-4.5 text-center">
          <span className="rounded-full bg-ld-soft px-4 py-1.5 text-sm font-semibold">
            Free &amp; open source · MIT
          </span>
          <h2
            id="intro"
            className="max-w-[760px] text-balance text-[clamp(28px,4.2vw,46px)] font-semibold leading-tight"
          >
            Handwritten look, no stylus needed
          </h2>
          <p className="max-w-[620px] text-fd-muted-foreground">
            Type into notes, shapes and tables, and the words come out in handwriting fonts. Draw
            with the pen when you want to, with a mouse, a finger or a stylus.
          </p>
        </div>
      </section>
    </>
  );
}
