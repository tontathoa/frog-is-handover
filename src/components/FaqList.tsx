import Image from 'next/image';
import { copy, copyPlain } from './CopyText';
import JsonLd from './JsonLd';
import type { Faq } from '@/content/types';
import { mediaUrl } from '@/lib/format';

/** Questions as <details>, with FAQPage structured data from the same text; optionally a photo beside them. */
export default function FaqList({ items, title = 'Frequently asked questions', image }: { items: Faq[]; title?: string; image?: string }) {
  if (items.length === 0) return null;
  return (
    <section className={`section section--narrow faq${image ? ' faq--media' : ''}`} aria-labelledby="faq-title">
      <div className="faq__main">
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
      </div>
      {image && (
        <div className="faq__media">
          <Image src={mediaUrl(image)} alt="" fill sizes="(max-width: 900px) 0px, 34vw" />
        </div>
      )}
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
