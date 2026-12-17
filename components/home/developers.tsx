import { ServerCodeBlock } from 'fumadocs-ui/components/codeblock.rsc';
import { Tab, Tabs } from 'fumadocs-ui/components/tabs';
import { Button, SectionHeading } from './ui';

// The same snippets as the Getting started and React pages, shortened.
const html = `<!-- npm install @devella/web -->
<devella-canvas
  autosave="my-notes"
  style="display: block; height: 100vh"
></devella-canvas>

<script type="module">
  import '@devella/web';
</script>`;

const react = `// npm install @devella/react
import { DevellaCanvas } from '@devella/react';

export function Notes() {
  return <DevellaCanvas autosave="my-notes" style={{ height: '100vh' }} />;
}`;

export function Developers() {
  return (
    <section
      id="developers"
      aria-labelledby="developers-title"
      className="px-6 py-[clamp(56px,8vw,104px)]"
    >
      <div className="mx-auto grid max-w-[1160px] grid-cols-[repeat(auto-fit,minmax(min(380px,100%),1fr))] items-center gap-10">
        <div className="flex flex-col gap-4">
          <SectionHeading
            kicker="for developers"
            title="A web component and a React component"
            id="developers-title"
            center={false}
          />
          <p className="text-fd-muted-foreground">
            One framework-free core. Import <code>@devella/web</code> and put{' '}
            <code>&lt;devella-canvas&gt;</code> on any page, or use <code>@devella/react</code> in a
            React app. Saving to the browser is one attribute.
          </p>
          <div className="mt-1.5 flex flex-wrap gap-3">
            <Button href="/docs/getting-started" variant="primary">
              Read the docs
            </Button>
            <Button href="/docs/react">React guide</Button>
          </div>
        </div>
        <div className="relative min-w-0">
          <div
            aria-hidden="true"
            className="ld-sticky absolute -top-6 right-4 z-10 rotate-5 rounded px-4 py-2 font-caveat text-2xl font-bold leading-none shadow-[0_10px_20px_rgb(28_25_48/.25)]"
          >
            MIT licensed
          </div>
          <Tabs items={['HTML', 'React']} className="shadow-ld">
            <Tab value="HTML">
              <ServerCodeBlock code={html} lang="html" />
            </Tab>
            <Tab value="React">
              <ServerCodeBlock code={react} lang="tsx" />
            </Tab>
          </Tabs>
        </div>
      </div>
    </section>
  );
}
