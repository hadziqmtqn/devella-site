import { faq } from './data';
import { SectionHeading } from './ui';

export function Faq() {
  return (
    <section id="faq" aria-labelledby="faq-title" className="px-6 py-[clamp(56px,8vw,104px)]">
      <div className="mx-auto flex max-w-[820px] flex-col gap-8">
        <SectionHeading kicker="questions" title="Frequently asked questions" id="faq-title" />
        <div className="flex flex-col gap-3">
          {faq.map((item) => (
            <details key={item.question} className="group rounded-2xl border bg-fd-card px-5.5">
              <summary className="flex min-h-15 cursor-pointer list-none items-center justify-between gap-4 text-lg font-semibold [&::-webkit-details-marker]:hidden">
                <h3 className="font-[inherit]">{item.question}</h3>
                <svg
                  aria-hidden="true"
                  className="flex-none text-ld-tint transition-transform group-open:rotate-180 motion-reduce:transition-none"
                  width="22"
                  height="22"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth={2.2}
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M6 9l6 6 6-6" />
                </svg>
              </summary>
              <p className="mb-5 text-fd-muted-foreground">{item.answer}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
