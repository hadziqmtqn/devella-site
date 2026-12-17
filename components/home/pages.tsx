import { papers } from './data';
import { PaperPreview } from './paper-preview';
import { SectionHeading } from './ui';

const tilts = ['-1.2deg', '.8deg', '-.6deg', '1.2deg', '-.9deg', '.7deg', '-.8deg', '1deg'];

export function Pages() {
  return (
    <section
      id="pages"
      aria-labelledby="pages-title"
      className="border-y bg-fd-muted px-6 py-[clamp(56px,8vw,104px)]"
    >
      <div className="mx-auto flex max-w-[1160px] flex-col gap-10">
        <SectionHeading
          kicker="notebook pages"
          title="Start on the right paper"
          id="pages-title"
          center={false}
        >
          <p className="max-w-[620px] text-fd-muted-foreground">
            Give each page its own paper: plain, ruled, or a ready-made layout for lectures and
            planning. A notebook can start with a cover.
          </p>
        </SectionHeading>
        <ul className="grid grid-cols-2 gap-x-3 gap-y-7 pt-3 sm:grid-cols-[repeat(auto-fit,minmax(220px,1fr))] sm:gap-x-5 sm:gap-y-9">
          {papers.map((paper, i) => (
            <li
              key={paper.kind}
              className="relative rounded-[18px] border bg-fd-card transition-[rotate] duration-200 hover:rotate-0 motion-reduce:transition-none"
              style={{ rotate: tilts[i] }}
            >
              <span
                aria-hidden="true"
                className="ld-tape absolute -top-3.5 left-1/2 z-10 -ml-10 h-7 w-20"
                style={{ rotate: i % 2 ? '5deg' : '-4deg' }}
              />
              <div className="aspect-[16/11] overflow-hidden rounded-t-[17px] border-b bg-fd-background">
                <PaperPreview kind={paper.kind} />
              </div>
              <div className="px-3.5 pt-3 pb-4 sm:px-5 sm:pt-4 sm:pb-5">
                <h3 className="mb-1 text-[17px] font-semibold sm:text-[19px]">{paper.name}</h3>
                <p className="text-sm text-fd-muted-foreground sm:text-[15px]">
                  {paper.description}
                </p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
