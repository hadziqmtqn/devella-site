import { playgroundUrl } from '@/lib/shared';
import { Button } from './ui';

export function Closing() {
  return (
    <section aria-labelledby="closing-title" className="px-6 pb-[clamp(56px,8vw,104px)]">
      <div className="relative mx-auto flex max-w-[1112px] flex-col items-center gap-4.5 overflow-hidden rounded-[28px] border bg-fd-card px-6 py-[clamp(40px,6vw,72px)] text-center shadow-ld">
        <div aria-hidden="true" className="ld-dots absolute inset-0 opacity-70" />
        <div
          aria-hidden="true"
          className="ld-sticky-mint absolute top-[16%] left-[4%] w-31 -rotate-8 p-3.5 font-caveat text-[26px] font-bold leading-tight shadow-[0_10px_20px_rgb(28_25_48/.2)] max-md:hidden"
        >
          ship the notes
        </div>
        <div
          aria-hidden="true"
          className="ld-sticky absolute right-[4%] bottom-[16%] w-31 rotate-6 p-3.5 font-caveat text-[26px] font-bold leading-tight shadow-[0_10px_20px_rgb(28_25_48/.2)] max-md:hidden"
        >
          write more!
        </div>
        <h2
          id="closing-title"
          className="relative max-w-[720px] text-balance text-[clamp(28px,4.4vw,48px)] font-semibold leading-tight"
        >
          Ready to write in your own hand?
        </h2>
        <p className="relative max-w-[520px] text-fd-muted-foreground">
          Add Devella to your app, try it in the playground, or follow along on GitHub.
        </p>
        <div className="relative mt-1.5 flex flex-wrap justify-center gap-3">
          <Button href="/docs" variant="primary">
            Get started
          </Button>
          <Button href={playgroundUrl}>Open the canvas</Button>
        </div>
      </div>
    </section>
  );
}
