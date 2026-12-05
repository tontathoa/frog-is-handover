import type { Product } from './types';

/** "TORO" -> "Toro", "PIPA Slim" -> "Pipa Slim", "ANURA DSP" -> "Anura DSP": only the line name itself is recased. */
export function seriesLabel(series: string): string {
  const [head, ...rest] = series.trim().split(/\s+/);
  return [head.charAt(0).toUpperCase() + head.slice(1).toLowerCase(), ...rest].join(' ');
}

/** Name shown to visitors: the line name before the model code, e.g. "Toro FI-CT8"; accessories keep the bare code. */
export function productName(product: Pick<Product, 'title' | 'series'>): string {
  return product.series ? `${seriesLabel(product.series)} ${product.title}` : product.title;
}
