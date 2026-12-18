// The editor in the hero: a window frame around a live <DevellaCanvas> with a sample notebook
// page. Until the editor has loaded (and without JavaScript) the frame shows a picture of the
// editor instead. The picture shows only things the editor does: a notebook title, a lined note,
// two tables joined row to row, sticky notes with washi tape, a sticker, and the watermark.

import type { Document } from '@devella/core';
import { LiveCanvas } from '@/components/live-canvas';
import { toolbar } from './data';
import { Icon } from './ui';

const tableStyle = {
  border: '.22cqw solid currentColor',
  borderRadius: '.9cqw',
  fontSize: '1.35cqw',
  lineHeight: 1.7,
} as const;

function Table({ name, columns, style }: { name: string; columns: string; style: object }) {
  return (
    <div className="mock-extra overflow-hidden bg-fd-card" style={{ ...tableStyle, ...style }}>
      <div
        className="bg-ld-soft font-semibold"
        style={{ padding: '.4cqw 1cqw', fontSize: '1.55cqw' }}
      >
        {name}
      </div>
      <div style={{ padding: '.3cqw 1cqw' }}>{columns}</div>
    </div>
  );
}

export function EditorMock({ live }: { live?: Document }) {
  const picture = (
    <div
      role="img"
      aria-label="The Devella editor: a lecture-notes page with a lined note, two linked tables, sticky notes and washi tape"
      className="mock-picture"
    >
      <div
        className="mock-extra flex items-center border bg-fd-card/85 shadow-ld backdrop-blur"
        style={{
          top: '3.5%',
          left: '50%',
          transform: 'translateX(-50%)',
          gap: '.5cqw',
          padding: '.6cqw',
          borderRadius: '1.6cqw',
        }}
      >
        {toolbar.map((tool, i) =>
          tool === '|' ? (
            // biome-ignore lint/suspicious/noArrayIndexKey: the separators never move
            <span key={i} className="bg-fd-border" style={{ width: 1, height: '2.4cqw' }} />
          ) : (
            <span
              key={tool}
              className={`grid place-items-center ${tool === 'pen' ? 'bg-ld-soft text-ld-tint' : ''}`}
              style={{ width: '3.4cqw', height: '3.4cqw', borderRadius: '1cqw' }}
            >
              <Icon name={tool} className="size-[62%]" />
            </span>
          ),
        )}
      </div>

      <div className="mock-title font-caveat font-bold">
        <span className="ld-mark ld-sweep">Lecture Notes</span>
      </div>

      <div className="mock-notes rounded-[1cqw] border bg-fd-card shadow-ld">
        <div className="mock-notes-title font-semibold">Ch. 3 · Databases</div>
        <div>• Entities &amp; attributes</div>
        <div>• One-to-many relations</div>
        <div>• Normalization (1NF–3NF)</div>
        <div className="font-semibold text-ld-tint">
          • ERD practice on Thursday
          <span className="mock-caret ld-blink inline-block bg-ld-tint" />
        </div>
      </div>

      <Table
        name="users"
        columns="id · name · email"
        style={{ left: '49%', top: '32%', width: '17%', rotate: '-1.2deg' }}
      />
      <Table
        name="notes"
        columns="id · title · user_id"
        style={{ left: '74%', top: '49%', width: '19%', rotate: '1deg' }}
      />
      <svg
        className="mock-extra"
        viewBox="0 0 100 60"
        style={{ left: '62%', top: '40%', width: '13%', height: '13%' }}
        fill="none"
        stroke="currentColor"
        strokeWidth={2.6}
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <path
          className="ld-draw"
          style={{ ['--len' as string]: 130, animationDelay: '1s' }}
          d="M2 6C54 6 34 50 90 50"
        />
        <path
          className="ld-draw"
          style={{ ['--len' as string]: 34, animationDelay: '2.1s' }}
          d="M80 42l11 8-11 8"
        />
      </svg>

      <div
        className="mock-extra ld-sticky ld-float font-medium"
        style={{
          ['--r' as string]: '4deg',
          right: '6%',
          top: '15%',
          width: '17%',
          aspectRatio: 1,
          rotate: '4deg',
          borderRadius: '.4cqw',
          boxShadow: '0 1.2cqw 2.4cqw rgb(28 25 48 / .22)',
          padding: '2.2cqw 1.4cqw 1cqw',
          fontSize: '1.7cqw',
          lineHeight: 1.35,
        }}
      >
        <span
          className="ld-tape absolute"
          style={{
            top: '-1.1cqw',
            left: '30%',
            width: '40%',
            height: '2.2cqw',
            rotate: '-5deg',
          }}
        />
        Ask the professor about ch. 3
      </div>
      <div
        className="mock-extra ld-sticky-mint font-medium"
        style={{
          left: '49%',
          top: '70%',
          width: '21%',
          rotate: '-2.2deg',
          borderRadius: '.4cqw',
          boxShadow: '0 1cqw 2cqw rgb(28 25 48 / .18)',
          padding: '1.2cqw 1.4cqw',
          fontSize: '1.6cqw',
          lineHeight: 1.35,
        }}
      >
        Arrows stay attached when you move a table
      </div>
      <div
        className="mock-extra grid place-items-center rounded-full bg-ld-brand text-white"
        style={{
          left: '41.5%',
          top: '15%',
          width: '5cqw',
          height: '5cqw',
          rotate: '-10deg',
          boxShadow: '0 .8cqw 1.6cqw rgb(28 25 48 / .25)',
        }}
      >
        <svg
          viewBox="0 0 24 24"
          className="size-[58%]"
          fill="none"
          stroke="currentColor"
          strokeWidth={2.6}
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <path d="M5 12.5l4.5 4.5L19 7.5" />
        </svg>
      </div>
      <div
        className="mock-extra border bg-fd-card/85 text-fd-muted-foreground"
        style={{
          left: '2%',
          bottom: '4%',
          padding: '.5cqw 1.3cqw',
          borderRadius: '1.2cqw',
          fontSize: '1.4cqw',
        }}
      >
        100%
      </div>
      <div
        className="font-caveat font-semibold opacity-60"
        style={{ right: '2.5%', bottom: '3%', fontSize: 'max(3.2cqw, 16px)', lineHeight: 1 }}
      >
        Devella
      </div>
    </div>
  );

  return (
    <div className="mock mt-[clamp(24px,4vw,48px)] w-full max-w-[1040px] text-left">
      <div className="overflow-hidden rounded-[18px] border bg-fd-card shadow-ld">
        <div className="flex items-center gap-[7px] border-b px-3.5 py-2.5">
          <span className="size-[11px] rounded-full bg-[#ff6b6b]" />
          <span className="size-[11px] rounded-full bg-[#ffc94d]" />
          <span className="size-[11px] rounded-full bg-[#4cd48a]" />
          <span className="ml-2.5 text-[13px] text-fd-muted-foreground">
            {live?.title ?? 'Lecture notes'}
          </span>
        </div>
        <div className="mock-stage ld-dots bg-fd-muted">
          {live ? (
            <LiveCanvas
              label="A live Devella canvas: type, draw and move things on this page"
              document={live}
              fallback={picture}
              activate="Try the canvas"
              className="mock-live"
            />
          ) : (
            picture
          )}
        </div>
      </div>
    </div>
  );
}
