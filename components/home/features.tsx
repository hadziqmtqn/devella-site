import { features } from './data';
import { Icon, SectionHeading } from './ui';

export function Features() {
  return (
    <section
      id="features"
      aria-labelledby="features-title"
      className="px-6 pb-[clamp(56px,8vw,104px)]"
    >
      <div className="mx-auto flex max-w-[1160px] flex-col gap-10">
        <SectionHeading kicker="features" title="Write, arrange, connect" id="features-title">
          <svg
            aria-hidden="true"
            className="ld-draw -mt-1 text-ld-tint"
            style={{ ['--len' as string]: 220 }}
            width="190"
            height="16"
            viewBox="0 0 190 16"
            fill="none"
            stroke="currentColor"
            strokeWidth={3.2}
            strokeLinecap="round"
          >
            <path d="M4 9C30 1 40 15 70 8s40 6 66-1 38 5 50 1" />
          </svg>
        </SectionHeading>
        <div className="grid grid-cols-[repeat(auto-fit,minmax(min(320px,100%),1fr))] gap-5">
          {features.map((feature) => (
            <article
              key={feature.title}
              className="flex flex-col gap-3 rounded-[18px] border bg-fd-card p-6"
            >
              <span className="grid size-[46px] place-items-center rounded-[14px] bg-ld-soft text-ld-tint">
                <Icon name={feature.icon} size={24} />
              </span>
              <h3 className="text-[22px] font-semibold leading-snug">{feature.title}</h3>
              <p className="text-base text-fd-muted-foreground">{feature.tagline}</p>
              <ul className="mt-1 flex flex-col gap-2.5 text-base">
                {feature.bullets.map((bullet) => (
                  <li key={bullet} className="flex gap-2.5">
                    <Icon name="check" size={18} className="mt-[5px] flex-none text-ld-tint" />
                    <span>{bullet}</span>
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
