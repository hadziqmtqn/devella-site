import { ObsidianPicture } from '@/components/obsidian-picture';
import { obsidianPluginUrl } from '@/lib/shared';
import { obsidianPoints } from './data';
import { Button, Icon, SectionHeading } from './ui';

export function Obsidian() {
  return (
    <section
      id="obsidian"
      aria-labelledby="obsidian-title"
      className="border-b px-6 py-[clamp(56px,8vw,104px)]"
    >
      <div className="mx-auto grid max-w-[1160px] items-center gap-10 min-[900px]:grid-cols-[5fr_7fr]">
        <div className="flex flex-col gap-4">
          <SectionHeading
            kicker="for Obsidian"
            title="The same notebook, inside your vault"
            id="obsidian-title"
            center={false}
          />
          <p className="text-fd-muted-foreground">
            Devella is also an Obsidian plugin. Install it, click the pen in the ribbon and start
            writing.
          </p>
          <ul className="flex flex-col gap-2.5">
            {obsidianPoints.map((point) => (
              <li key={point} className="flex gap-2.5">
                <Icon name="check" size={18} className="mt-[5px] flex-none text-ld-tint" />
                <span>{point}</span>
              </li>
            ))}
          </ul>
          <div className="mt-1.5 flex flex-wrap gap-3">
            <Button href={obsidianPluginUrl} variant="primary">
              Get the plugin
            </Button>
            <Button href="/docs/obsidian">How it works</Button>
          </div>
          <p className="text-sm text-fd-muted-foreground">
            Free and in beta. Tested on desktop, and its main parts on one Android phone.
          </p>
        </div>
        <div className="relative min-w-0">
          <span
            aria-hidden="true"
            className="ld-tape absolute -top-3.5 left-1/2 z-10 -ml-12 h-7 w-24 -rotate-3"
          />
          <ObsidianPicture className="h-auto w-full rounded-[14px] border shadow-ld" />
        </div>
      </div>
    </section>
  );
}
