'use client';

import { useState, type ReactNode } from 'react';
import { inLine, lineHref, PRODUCT_LINES } from '@/lib/lines';
import type { ProductLine } from '@/lib/types';

/** `series` is the display label ("Pipa Slim"); null for accessories, which only show under "All". */
export type FilterEntry = { key: string; text: string; line: ProductLine | null; series: string | null; node: ReactNode };

type Props = {
  entries: FilterEntry[];
  /** Line switched on when the page opens (/products/<line>/). */
  initialLine?: ProductLine;
  /** When set, switching line also rewrites the address bar to /products/ or /products/<line>/. */
  syncUrl?: boolean;
};

/** Product grid with an instant client-side text filter; the cards themselves are server-rendered. */
export default function ProductFilter({ entries, initialLine, syncUrl = false }: Props) {
  const [query, setQuery] = useState('');
  const [line, setLine] = useState<ProductLine | 'all'>(initialLine ?? 'all');
  const [series, setSeries] = useState<string | null>(null);
  const terms = query.toLowerCase().split(/\s+/).filter(Boolean);
  const inSeries = (entry: FilterEntry) => series === null || entry.series === series;
  const matches = (entry: FilterEntry) =>
    inLine(entry.line, line) && inSeries(entry) && terms.every((term) => entry.text.includes(term));
  // the line switch only offers the lines this list really has, and only when there is more than one
  const lines = PRODUCT_LINES.filter((item) => entries.some((entry) => entry.line === item.value));
  // series sub menu: the series of the chosen line, in list order (products are already sorted by family and size)
  const seriesCounts = new Map<string, number>();
  for (const entry of entries) {
    if (entry.series && inLine(entry.line, line)) seriesCounts.set(entry.series, (seriesCounts.get(entry.series) ?? 0) + 1);
  }
  const visible = entries.filter(matches).length;

  const chooseLine = (value: ProductLine | 'all') => {
    setLine(value);
    // a series of another line would leave the grid empty
    if (series && !entries.some((entry) => entry.series === series && inLine(entry.line, value))) setSeries(null);
    // keep the address in step with what is shown, without a navigation (reloading gives the same list)
    if (syncUrl) window.history.replaceState(null, '', lineHref(value));
  };

  return (
    <>
      {seriesCounts.size > 1 && (
        <div className="seriesnav" role="group" aria-label="Product series">
          {[{ label: 'All', value: null }, ...[...seriesCounts.keys()].map((label) => ({ label, value: label }))].map((item) => (
            <button
              key={item.label}
              type="button"
              className={`seriesnav__btn${series === item.value ? ' is-active' : ''}`}
              aria-pressed={series === item.value}
              onClick={() => setSeries(item.value)}
            >
              {item.label}
              {item.value && <span>{seriesCounts.get(item.value)}</span>}
            </button>
          ))}
        </div>
      )}

      <div className="toolbar">
        <p className="toolbar__count">
          {visible} {visible === 1 ? 'product' : 'products'}
        </p>
        {lines.length > 1 && (
          <div className="linefilter" role="group" aria-label="Product line">
            {[{ value: 'all' as const, label: 'All' }, ...lines].map((item) => (
              <button
                key={item.value}
                type="button"
                className={`linefilter__btn${line === item.value ? ' is-active' : ''}`}
                aria-pressed={line === item.value}
                onClick={() => chooseLine(item.value)}
              >
                {item.label}
                <span>{entries.filter((entry) => inLine(entry.line, item.value)).length}</span>
              </button>
            ))}
          </div>
        )}
        <div className="toolbar__filter">
          <label className="sr-only" htmlFor="product-filter">
            Filter products
          </label>
          <input
            id="product-filter"
            type="search"
            placeholder="Filter by model or keyword"
            autoComplete="off"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
          />
        </div>
      </div>

      <div className="pgrid">
        {entries.map((entry) => (
          <div key={entry.key} className="pgrid__cell" hidden={!matches(entry)}>
            {entry.node}
          </div>
        ))}
      </div>
      {visible === 0 && <p className="empty">No product matches your filter.</p>}
    </>
  );
}
