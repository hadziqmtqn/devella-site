import { devellaRepo } from '@/lib/shared';
import { roadmap, roadmapUrl } from './data';
import { Button, Icon, SectionHeading } from './ui';

export function OpenSource() {
  return (
    <section
      id="open-source"
      aria-labelledby="open-source-title"
      className="border-y px-6 py-[clamp(56px,8vw,104px)]"
    >
      <div className="mx-auto flex max-w-[1160px] flex-col gap-9">
        <SectionHeading
          kicker="built in the open"
          title="Open source, MIT licensed"
          id="open-source-title"
        >
          <p className="max-w-[580px] text-fd-muted-foreground">
            The code, the issues and the roadmap are public. Use Devella in open-source,
            closed-source and commercial apps alike.
          </p>
        </SectionHeading>
        <div className="grid grid-cols-[repeat(auto-fit,minmax(min(280px,100%),1fr))] gap-5">
          {roadmap.map((column) => (
            <div
              key={column.title}
              className="relative flex flex-col gap-3.5 rounded-[18px] border bg-fd-card p-5.5"
            >
              <span
                aria-hidden="true"
                className="ld-tape absolute -top-3.5 left-7 h-7 w-20 -rotate-3"
                style={{
                  ['--tape' as string]: `color-mix(in srgb, ${column.color} 70%, transparent)`,
                }}
              />
              <h3 className="flex items-center gap-2.5 text-lg font-semibold">
                <span
                  aria-hidden="true"
                  className="size-3 rounded-full"
                  style={{ background: column.color }}
                />
                {column.title}
              </h3>
              <ul className="flex flex-col gap-3.5">
                {column.items.map((item) => (
                  <li
                    key={item}
                    className="rounded-xl border bg-fd-background px-3.5 py-3 text-base"
                  >
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div className="flex flex-wrap justify-center gap-3">
          <Button href={roadmapUrl}>See the full roadmap</Button>
          <Button href={devellaRepo} variant="quiet">
            <Icon name="github" />
            Read the code
          </Button>
        </div>
      </div>
    </section>
  );
}
