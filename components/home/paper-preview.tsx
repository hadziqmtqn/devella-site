// Small drawings of the editor's page layouts (packages/core/src/notebook in hadziqmtqn/devella),
// on a 160 × 110 page.

import type { ReactNode } from 'react';
import type { PaperKind } from './data';

const W = 160;
const H = 110;

/** The Dotted page's dots, every 10 px. */
const dots = Array.from({ length: 150 }, (_, i) => [
  10 + (i % 15) * 10,
  10 + Math.floor(i / 15) * 10,
]);

function lines(y1: number, y2: number, step: number, x1 = 10, x2 = W - 10) {
  let d = '';
  for (let y = y1; y <= y2; y += step) d += `M${x1} ${y}H${x2}`;
  return d;
}

function Light({ d }: { d: string }) {
  return <path d={d} stroke="currentColor" strokeOpacity={0.28} strokeWidth={1} />;
}

function Strong({ d }: { d: string }) {
  return <path d={d} stroke="currentColor" strokeOpacity={0.55} strokeWidth={1.4} />;
}

function Label({ x, y, children }: { x: number; y: number; children: string }) {
  return (
    <text
      x={x}
      y={y}
      fontSize={6.5}
      fontWeight={600}
      letterSpacing={0.6}
      fill="currentColor"
      fillOpacity={0.6}
    >
      {children}
    </text>
  );
}

function drawing(kind: PaperKind): ReactNode {
  switch (kind) {
    case 'blank':
      return (
        <text
          x={W / 2}
          y={H / 2 + 6}
          textAnchor="middle"
          fontSize={20}
          className="font-caveat"
          fill="currentColor"
          fillOpacity={0.7}
        >
          sketch here
        </text>
      );
    case 'lined':
      return <Light d={lines(24, H - 8, 11)} />;
    case 'grid':
      return (
        <Light
          d={`${lines(6, H, 10, 0, W)}${Array.from({ length: 16 }, (_, i) => `M${i * 10 + 5} 0V${H}`).join('')}`}
        />
      );
    case 'dot':
      return (
        <g fill="currentColor" fillOpacity={0.35}>
          {dots.map(([cx, cy]) => (
            <circle key={`${cx},${cy}`} cx={cx} cy={cy} r={1.1} />
          ))}
        </g>
      );
    case 'cornell':
      return (
        <>
          <Light d={lines(30, 82, 9)} />
          <Light d={lines(94, H - 4, 9)} />
          <Strong d={`M0 22H${W}M48 22V86M0 86H${W}`} />
          <Label x={8} y={32}>
            CUES
          </Label>
          <Label x={56} y={32}>
            NOTES
          </Label>
          <Label x={8} y={96}>
            SUMMARY
          </Label>
        </>
      );
    case 'daily':
      return (
        <>
          <Strong d={`M8 24H${W - 8}M8 82H${W - 8}`} />
          <Light d={`${lines(36, 76, 6, 26, 84)}M8 16H70M92 16H${W - 8}`} />
          <g stroke="currentColor" strokeOpacity={0.5} fill="none">
            {[36, 48, 60, 72].map((y) => (
              <rect key={y} x={94} y={y - 5} width={5} height={5} rx={1} />
            ))}
          </g>
          <Light d={lines(40, 76, 12, 104, W - 8)} />
          <Label x={8} y={12}>
            DATE
          </Label>
          <Label x={92} y={12}>
            TOP PRIORITY
          </Label>
          <Label x={8} y={92}>
            NOTES
          </Label>
        </>
      );
    case 'weekly':
      return (
        <g stroke="currentColor" fill="none">
          {Array.from({ length: 8 }, (_, i) => {
            const x = 8 + (i % 4) * 37;
            const y = 20 + Math.floor(i / 4) * 44;
            return (
              <g key={x * 100 + y}>
                <rect x={x} y={y} width={33} height={40} rx={3} strokeOpacity={0.55} />
                <path d={lines(y + 14, y + 36, 7, x + 3, x + 30)} strokeOpacity={0.25} />
              </g>
            );
          })}
          <text
            x={8}
            y={13}
            fontSize={6.5}
            fontWeight={600}
            letterSpacing={0.6}
            fill="currentColor"
            fillOpacity={0.6}
            stroke="none"
          >
            WEEK OF
          </text>
        </g>
      );
    case 'cover':
      return null;
  }
}

export function PaperPreview({ kind }: { kind: PaperKind }) {
  if (kind === 'cover') {
    return (
      <div className="relative flex h-full items-center justify-center bg-[#5b7a99] [background-image:repeating-linear-gradient(45deg,rgb(255_255_255/.06)_0_2px,transparent_2px_6px)]">
        <span className="absolute inset-y-0 right-[14%] w-[5%] bg-black/30" />
        <span className="rounded-md bg-[#fbf7ee] px-5 py-2 font-caveat text-2xl font-bold text-[#2b2840]">
          My notebook
        </span>
      </div>
    );
  }
  return (
    <svg
      viewBox={`0 0 ${W} ${H}`}
      className="h-full w-full text-fd-foreground"
      fill="none"
      aria-hidden="true"
    >
      {drawing(kind)}
    </svg>
  );
}
