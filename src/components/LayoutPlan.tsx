import type { SolutionPackage } from '@/content/types';

type Layout = SolutionPackage['layout'];
export type Kind = Layout['speakers'][number]['kind'];

export const LABEL: Record<Kind, string> = {
  ceiling: 'Ceiling speaker',
  wall: 'Wall / surface speaker',
  column: 'Column array',
  sub: 'Subwoofer',
  outdoor: 'Outdoor speaker',
  main: 'Main speaker',
};

const W = 560;
const PAD = 26;

type Point = { x: number; y: number };

/** n points spread along the walls (inside edge), starting from the top left, evenly by perimeter length. */
function alongWalls(n: number, w: number, h: number, inset: number): Point[] {
  const iw = w - 2 * inset;
  const ih = h - 2 * inset;
  const perimeter = 2 * (iw + ih);
  return Array.from({ length: n }, (_, k) => {
    let d = ((k + 0.5) / n) * perimeter;
    if (d < iw) return { x: inset + d, y: inset };
    d -= iw;
    if (d < ih) return { x: w - inset, y: inset + d };
    d -= ih;
    if (d < iw) return { x: w - inset - d, y: h - inset };
    d -= iw;
    return { x: inset, y: h - inset - d };
  });
}

/** n points in an even grid over the room, more columns along the longer side. */
function grid(n: number, w: number, h: number): Point[] {
  const cols = Math.max(1, Math.min(n, Math.round(Math.sqrt((n * w) / h))));
  const rows = Math.ceil(n / cols);
  const points: Point[] = [];
  for (let r = 0; r < rows; r++) {
    const inRow = Math.min(cols, n - r * cols);
    for (let c = 0; c < inRow; c++) points.push({ x: ((c + 0.5) / inRow) * w, y: ((r + 0.5) / rows) * h });
  }
  return points;
}

/** n points along one wall line (y fixed), spread between the given fractions of the width. */
const along = (n: number, w: number, y: number, from = 0.12, to = 0.88): Point[] =>
  Array.from({ length: n }, (_, k) => ({ x: w * (n === 1 ? 0.5 : from + ((to - from) * k) / (n - 1)), y }));

export const speakerCount = (layout: Layout, kind: Kind) =>
  layout.speakers.filter((s) => s.kind === kind).reduce((sum, s) => sum + s.count, 0);

/** Rooms with main speakers or column arrays face a stage or a presenter. */
export const hasFront = (layout: Layout) => speakerCount(layout, 'main') + speakerCount(layout, 'column') > 0;

/** Only outdoor speakers and subwoofers: an open area, drawn without walls or ceiling. */
export const isOpenArea = (layout: Layout) => layout.speakers.every((s) => s.kind === 'outdoor' || s.kind === 'sub');

/** Ceiling height drawn for the example room: not in the data, so set by floor area. */
export function roomHeight(layout: Layout): number {
  const area = layout.width * layout.depth;
  return area <= 120 ? 3 : area <= 450 ? 4.5 : 7;
}

/** Radius (m) a ceiling speaker covers on the floor: its share of the room, capped by the ceiling height. */
export function ceilingCover(layout: Layout): number {
  const n = speakerCount(layout, 'ceiling');
  return n ? Math.min(roomHeight(layout), 0.62 * Math.sqrt((layout.width * layout.depth) / n)) : 0;
}

/** Where each speaker goes, by simple rules, on a plan W px wide drawn to the room's proportions. */
export function placeSpeakers(layout: Layout) {
  const ratio = Math.min(1.1, Math.max(0.42, layout.depth / layout.width));
  const w = W;
  const h = Math.round(W * ratio);
  const count = (kind: Kind) => speakerCount(layout, kind);
  const front = hasFront(layout);

  const marks: { kind: Kind; at: Point }[] = [];
  const add = (kind: Kind, points: Point[]) => points.forEach((at) => marks.push({ kind, at }));
  add('ceiling', grid(count('ceiling'), w, h));
  add('wall', alongWalls(count('wall'), w, h, 0));
  add('outdoor', alongWalls(count('outdoor'), w, h, 0));
  // Main speakers stand left and right of the stage: more than two are drawn as two hangs / stacks side by side.
  const mains = count('main');
  add(
    'main',
    mains <= 2
      ? along(mains, w, 16)
      : Array.from({ length: mains }, (_, k) => {
          const side = k % 2;
          const inSide = Math.floor(k / 2);
          const perSide = side === 0 ? Math.ceil(mains / 2) : Math.floor(mains / 2);
          return { x: w * (side === 0 ? 0.15 : 0.85) + (inSide - (perSide - 1) / 2) * 24, y: 16 };
        }),
  );
  add('sub', along(count('sub'), w, front ? 40 : h - 18, front ? 0.3 : 0.08, front ? 0.7 : 0.92));
  // Column arrays: down the two side walls, left and right in turn.
  const columns = count('column');
  const perSide = Math.ceil(columns / 2);
  add(
    'column',
    Array.from({ length: columns }, (_, k) => ({
      x: k % 2 === 0 ? 6 : w - 6,
      y: perSide === 1 ? h * 0.3 : h * (0.18 + (0.64 * Math.floor(k / 2)) / (perSide - 1)),
    })),
  );
  return { w, h, marks };
}

export function Marker({ kind, at }: { kind: Kind; at: Point }) {
  const { x, y } = at;
  switch (kind) {
    case 'ceiling':
      return (
        <g className="plan__m plan__m--ceiling">
          <circle cx={x} cy={y} r={9} />
          <path d={`M${x - 6} ${y}h12M${x} ${y - 6}v12`} />
        </g>
      );
    case 'wall':
      return <rect className="plan__m plan__m--wall" x={x - 7} y={y - 7} width={14} height={14} rx={2} />;
    case 'outdoor':
      return <path className="plan__m plan__m--outdoor" d={`M${x} ${y - 9}L${x + 9} ${y + 7}H${x - 9}Z`} />;
    case 'column':
      return <rect className="plan__m plan__m--column" x={x - 4} y={y - 13} width={8} height={26} rx={2} />;
    case 'sub':
      return <rect className="plan__m plan__m--sub" x={x - 10} y={y - 10} width={20} height={20} rx={3} />;
    case 'main':
      return <path className="plan__m plan__m--main" d={`M${x - 11} ${y - 8}h22l-5 16h-12z`} />;
  }
}

const kindsOf = (layout: Layout) => (Object.keys(LABEL) as Kind[]).filter((kind) => speakerCount(layout, kind) > 0);

export const describe = (layout: Layout) =>
  `${kindsOf(layout)
    .map((k) => `${speakerCount(layout, k)} × ${LABEL[k].toLowerCase()}`)
    .join(', ')} in a ${layout.width} × ${layout.depth} m space`;

/** Key to the speaker symbols, with how many of each the package uses. */
export function PlanLegend({ layout }: { layout: Layout }) {
  return (
    <p className="plan__legend">
      {kindsOf(layout).map((kind) => (
        <span key={kind}>
          <svg width="24" height="24" viewBox="-12 -12 24 24" aria-hidden="true">
            <Marker kind={kind} at={{ x: 0, y: 0 }} />
          </svg>
          {speakerCount(layout, kind)} × {LABEL[kind].toLowerCase()}
        </span>
      ))}
    </p>
  );
}

/** The indicative speaker plan of a package, seen from above: a room to scale, speakers placed by simple rules. */
export default function LayoutPlan({ layout, title, legend = true }: { layout: Layout; title: string; legend?: boolean }) {
  const { w, h, marks } = placeSpeakers(layout);
  const front = hasFront(layout);
  const cover = (ceilingCover(layout) * w) / layout.width;
  const clip = `plan-clip-${title.toLowerCase().replace(/[^a-z0-9]+/g, '-')}`;

  return (
    <figure className="plan">
      <svg viewBox={`${-PAD} ${-PAD} ${w + 2 * PAD} ${h + 2 * PAD}`} role="img" aria-label={`${title}, plan: ${describe(layout)}`}>
        <defs>
          <clipPath id={clip}>
            <rect x={0} y={0} width={w} height={h} />
          </clipPath>
        </defs>
        <rect className="plan__room" x={0} y={0} width={w} height={h} />
        <g clipPath={`url(#${clip})`}>
          {marks
            .filter((mark) => mark.kind === 'ceiling')
            .map((mark, i) => (
              <circle key={i} className="plan__cover" cx={mark.at.x} cy={mark.at.y} r={cover} />
            ))}
        </g>
        {front && (
          <text className="plan__front" x={w / 2} y={-9} textAnchor="middle">
            FRONT / STAGE
          </text>
        )}
        <text className="plan__dim" x={w / 2} y={h + 19} textAnchor="middle">
          {layout.width} m
        </text>
        <text className="plan__dim" x={w + 17} y={h / 2} textAnchor="middle" transform={`rotate(90 ${w + 17} ${h / 2})`}>
          {layout.depth} m
        </text>
        {marks.map((mark, i) => (
          <Marker key={i} kind={mark.kind} at={mark.at} />
        ))}
      </svg>
      {legend && <PlanLegend layout={layout} />}
    </figure>
  );
}
