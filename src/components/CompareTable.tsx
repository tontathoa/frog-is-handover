import Link from 'next/link';
import { productName } from '@/lib/series';
import type { CompareTable as Table } from '@/lib/specs';

/** "Compare models": one row per product, the columns the collection's data can fill. */
export default function CompareTable({ table, title }: { table: Table; title: string }) {
  return (
    <section className="section section--narrow compare" aria-labelledby="compare-title">
      <h2 className="section__title" id="compare-title">
        {title}
      </h2>
      <div className="compare__scroll" tabIndex={0} role="region" aria-labelledby="compare-title">
        <table className="compare__table">
          <thead>
            <tr>
              <th scope="col">Model</th>
              {table.columns.map((column) => (
                <th key={column.key} scope="col">
                  {column.label}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {table.rows.map(({ product, cells }) => (
              <tr key={product.slug}>
                <th scope="row">
                  <Link href={`/product/${encodeURIComponent(product.slug)}/`}>{productName(product)}</Link>
                  {product.subtitle && <span>{product.subtitle}</span>}
                </th>
                {table.columns.map((column) => (
                  <td key={column.key}>{cells[column.key] ?? '–'}</td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="compare__note">Values as published in each model&apos;s data sheet; open a model for the full specifications.</p>
    </section>
  );
}
