import type { ReactNode } from 'react';
import type { SolutionPackage } from '@/content/types';
import { ceilingCover, describe, hasFront, isOpenArea, placeSpeakers, roomHeight, type Kind } from './LayoutPlan';

type Layout = SolutionPackage['layout'];
type V3 = [number, number, number];

const COS = Math.cos(Math.PI / 6);
const SIN = 0.5;
/** Width of the drawing in SVG units: sizes of the speakers are set in these units, not in metres, so they read the same in every room. */
const SPAN = 640;

const COLOR: Record<Kind, string> = {
  ceiling: '#ffffff',
  wall: '#4ead47',
  column: '#4ead47',
  sub: '#2b2b2b',
  outdoor: '#3b82c4',
  main: '#3a3a3a',
};

/** Lighter (f > 1) or darker (f < 1) shade of a #rrggbb colour, for the faces of a box. */
function shade(hex: string, f: number): string {
  const n = parseInt(hex.slice(1), 16);
  const ch = [(n >> 16) & 255, (n >> 8) & 255, n & 255].map((c) => Math.round(f >= 1 ? c + (255 - c) * (f - 1) : c * f));
  return `rgb(${ch.join(',')})`;
}

/**
 * The example room of a package in isometric 3D: floor, two back walls (the near ones cut away, drawn as dashed edges),
 * a stage where the room faces one, and every speaker of the plan at its mounting height.
 */
export default function Room3D({ layout, title }: { layout: Layout; title: string }) {
  const W = layout.width;
  const D = layout.depth;
  const H = roomHeight(layout);
  const s = SPAN / ((W + D) * COS);
  const m = (units: number) => units / s;
  const P = ([x, y, z]: V3) => [(x - y) * COS * s, (x + y) * SIN * s - z * s] as const;
  const pts = (vs: V3[]) => vs.map((v) => P(v).map((n) => n.toFixed(1)).join(',')).join(' ');
  const seg = (a: V3, b: V3) => {
    const [x1, y1] = P(a);
    const [x2, y2] = P(b);
    return { x1: x1.toFixed(1), y1: y1.toFixed(1), x2: x2.toFixed(1), y2: y2.toFixed(1) };
  };

  const { w, h, marks } = placeSpeakers(layout);
  const clip = `r3-floor-${title.toLowerCase().replace(/[^a-z0-9]+/g, '-')}`;
  const open = isOpenArea(layout);
  const front = hasFront(layout);
  const t = m(7); // wall thickness
  const ft = m(12); // floor slab thickness

  // Stage along the front wall (y = 0), between the main speakers.
  const stage = front ? { x0: W * 0.25, x1: W * 0.75, y1: Math.min(D * 0.22, 6), z1: Math.min(0.8, H * 0.2) } : null;
  const onStage = (x: number, y: number) => stage !== null && x >= stage.x0 && x <= stage.x1 && y <= stage.y1;

  /** A box with its three visible faces (top, +x side, +y side). */
  const box = (key: string, x0: number, x1: number, y0: number, y1: number, z0: number, z1: number, color: string): ReactNode => (
    <g key={key} className="r3__box">
      <polygon points={pts([[x1, y0, z0], [x1, y1, z0], [x1, y1, z1], [x1, y0, z1]])} fill={shade(color, 0.82)} />
      <polygon points={pts([[x0, y1, z0], [x1, y1, z0], [x1, y1, z1], [x0, y1, z1]])} fill={shade(color, 0.64)} />
      <polygon points={pts([[x0, y0, z1], [x1, y0, z1], [x1, y1, z1], [x0, y1, z1]])} fill={shade(color, 1.18)} />
    </g>
  );

  // Speakers in 3D, painted back to front.
  const objects: { depth: number; node: ReactNode }[] = [];
  const covers: ReactNode[] = [];
  const cover = ceilingCover(layout);
  marks.forEach((mark, i) => {
    const u = mark.at.x / w;
    const v = mark.at.y / h;
    const X = u * W;
    const Y = v * D;
    const key = `${mark.kind}-${i}`;
    const put = (node: ReactNode, x = X, y = Y) => objects.push({ depth: x + y, node });
    switch (mark.kind) {
      case 'ceiling': {
        const [cx, cy] = P([X, Y, H]);
        const [fx, fy] = P([X, Y, 0]);
        covers.push(<ellipse key={key} className="r3__cover" cx={fx} cy={fy} rx={cover * s * 1.2247} ry={cover * s * 0.7071} />);
        put(
          <g key={key} className="r3__ceiling">
            <line className="r3__drop" {...seg([X, Y, H], [X, Y, 0])} />
            <ellipse cx={cx} cy={cy} rx={11} ry={6.4} />
            <ellipse cx={cx} cy={cy} rx={5} ry={2.9} className="r3__cone" />
          </g>,
        );
        break;
      }
      case 'wall': {
        const a = m(14);
        const b = m(6);
        const c = m(18);
        const z = Math.min(H * 0.72, 2.6);
        const along = (p: number, size: number) => Math.min(Math.max(p, a / 2 + 0.05), size - a / 2 - 0.05);
        const edge = [u, 1 - u, v, 1 - v].indexOf(Math.min(u, 1 - u, v, 1 - v));
        const [x0, x1, y0, y1] =
          edge === 0
            ? [0, b, along(Y, D) - a / 2, along(Y, D) + a / 2]
            : edge === 1
              ? [W - b, W, along(Y, D) - a / 2, along(Y, D) + a / 2]
              : edge === 2
                ? [along(X, W) - a / 2, along(X, W) + a / 2, 0, b]
                : [along(X, W) - a / 2, along(X, W) + a / 2, D - b, D];
        put(box(key, x0, x1, y0, y1, z - c / 2, z + c / 2, COLOR.wall), (x0 + x1) / 2, (y0 + y1) / 2);
        break;
      }
      case 'column': {
        const a = m(8);
        const b = m(6);
        const c = Math.min(m(44), H * 0.6);
        const z0 = Math.min(1.2, H * 0.25);
        const x0 = u < 0.5 ? 0 : W - b;
        put(box(key, x0, x0 + b, Y - a / 2, Y + a / 2, z0, z0 + c, COLOR.column), x0, Y);
        break;
      }
      case 'sub': {
        const a = m(17);
        const x = Math.min(Math.max(X, a), W - a);
        const y = Math.min(Math.max(Y, a), D - a);
        const z0 = onStage(x, y) && stage ? stage.z1 : 0;
        put(box(key, x - a / 2, x + a / 2, y - a / 2, y + a / 2, z0, z0 + a * 0.9, COLOR.sub), x, y);
        break;
      }
      case 'main': {
        const a = m(15);
        const b = m(12);
        const c = m(14);
        const y = Math.max(Y, b);
        const top = H - m(14);
        put(
          <g key={key}>
            <line className="r3__rig" {...seg([X, y, top], [X, y, H])} />
            {box(`${key}-b`, X - a / 2, X + a / 2, y - b / 2, y + b / 2, top - c, top, COLOR.main)}
          </g>,
          X,
          y,
        );
        break;
      }
      case 'outdoor': {
        const inset = m(8);
        const x = Math.min(Math.max(X, inset), W - inset);
        const y = Math.min(Math.max(Y, inset), D - inset);
        const pole = m(34);
        const a = m(10);
        const c = m(13);
        put(
          <g key={key}>
            <line className="r3__pole" {...seg([x, y, 0], [x, y, pole])} />
            {box(`${key}-b`, x - a / 2, x + a / 2, y - a / 2, y + a / 2, pole, pole + c, COLOR.outdoor)}
          </g>,
          x,
          y,
        );
        break;
      }
    }
  });
  objects.sort((p, q) => p.depth - q.depth);

  // Floor tiles about every 1–10 m, so the scale reads.
  const step = [1, 2, 2.5, 5, 10].find((g) => Math.max(W, D) / g <= 12) ?? 10;
  const gridLines: ReactNode[] = [];
  for (let x = step; x < W - 0.01; x += step) gridLines.push(<line key={`gx${x}`} {...seg([x, 0, 0], [x, D, 0])} />);
  for (let y = step; y < D - 0.01; y += step) gridLines.push(<line key={`gy${y}`} {...seg([0, y, 0], [W, y, 0])} />);

  // View box around everything drawn.
  const corners: V3[] = [
    [-t, -t, H],
    [W, -t, H],
    [-t, D, H],
    [W, D, -ft],
    [W, -t, -ft],
    [-t, D, -ft],
  ];
  const xs = corners.map((c) => P(c)[0]);
  const ys = corners.map((c) => P(c)[1]);
  const pad = 18;
  const vb = [Math.min(...xs) - pad, Math.min(...ys) - pad, Math.max(...xs) - Math.min(...xs) + 2 * pad, Math.max(...ys) - Math.min(...ys) + 2 * pad];

  return (
    <figure className="r3">
      <svg viewBox={vb.map((n) => n.toFixed(1)).join(' ')} role="img" aria-label={`${title}, 3D view: ${describe(layout)}${open ? '' : `, ${H} m high`}`}>
        {/* Floor slab */}
        <polygon className="r3__slab r3__slab--a" points={pts([[W, 0, 0], [W, D, 0], [W, D, -ft], [W, 0, -ft]])} />
        <polygon className="r3__slab r3__slab--b" points={pts([[0, D, 0], [W, D, 0], [W, D, -ft], [0, D, -ft]])} />
        <polygon className={`r3__floor${open ? ' r3__floor--open' : ''}`} points={pts([[0, 0, 0], [W, 0, 0], [W, D, 0], [0, D, 0]])} />
        <g className="r3__grid">{gridLines}</g>

        {/* Back walls, cut at the top to show their thickness */}
        {!open && (
          <g className="r3__walls">
            <polygon className="r3__wall r3__wall--left" points={pts([[0, 0, 0], [0, D, 0], [0, D, H], [0, 0, H]])} />
            <polygon className="r3__wall r3__wall--end" points={pts([[-t, D, -ft], [0, D, -ft], [0, D, H], [-t, D, H]])} />
            <polygon className="r3__wall r3__wall--back" points={pts([[0, 0, 0], [W, 0, 0], [W, 0, H], [0, 0, H]])} />
            <polygon className="r3__wall r3__wall--end2" points={pts([[W, -t, -ft], [W, 0, -ft], [W, 0, H], [W, -t, H]])} />
            <polygon className="r3__wall r3__wall--cap" points={pts([[-t, -t, H], [W, -t, H], [W, 0, H], [0, 0, H], [0, D, H], [-t, D, H]])} />
          </g>
        )}

        <defs>
          <clipPath id={clip}>
            <polygon points={pts([[0, 0, 0], [W, 0, 0], [W, D, 0], [0, D, 0]])} />
          </clipPath>
        </defs>
        <g clipPath={`url(#${clip})`}>{covers}</g>

        {stage && box('stage', stage.x0, stage.x1, 0, stage.y1, 0, stage.z1, '#e9e9e9')}
        {stage && (
          <text className="r3__label" x={P([(stage.x0 + stage.x1) / 2, stage.y1 / 2, stage.z1])[0]} y={P([(stage.x0 + stage.x1) / 2, stage.y1 / 2, stage.z1])[1] + 4} textAnchor="middle">
            STAGE
          </text>
        )}

        {objects.map((o) => o.node)}

        {/* The near walls, cut away: their edges only */}
        {!open && (
          <g className="r3__ghost">
            <line {...seg([W, 0, H], [W, D, H])} />
            <line {...seg([W, D, H], [0, D, H])} />
            <line {...seg([W, D, 0], [W, D, H])} />
          </g>
        )}
      </svg>
    </figure>
  );
}
