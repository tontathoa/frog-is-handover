import { copy, copyPlain } from './CopyText';
import JsonLd from './JsonLd';
import type { Faq } from '@/content/types';

/** Questions as <details>, with FAQPage structured data from the same text. */
export default function FaqList({ items, title = 'Frequently asked questions' }: { items: Faq[]; title?: string }) {
  if (items.length === 0) return null;
  return (
    <section className="section section--narrow faq" aria-labelledby="faq-title">
      <h2 className="section__title" id="faq-title">
        {title}
      </h2>
      <div className="faq__list">
        {items.map((item, i) => (
          <details key={i} className="faq__item" open={i === 0}>
            <summary>{item.q}</summary>
            <p>{copy(item.a)}</p>
          </details>
        ))}
      </div>
      <JsonLd
        data={{
          '@context': 'https://schema.org',
          '@type': 'FAQPage',
          mainEntity: items.map((item) => ({
            '@type': 'Question',
            name: item.q,
            acceptedAnswer: { '@type': 'Answer', text: copyPlain(item.a) },
          })),
        }}
      />
    </section>
  );
}
