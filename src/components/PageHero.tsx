import Image from 'next/image';
import Link from 'next/link';
import type { ReactNode } from 'react';
import { mediaUrl } from '@/lib/format';

type Action = { label: string; href: string; primary?: boolean };

type Props = {
  eyebrow?: string;
  title: string;
  lead?: ReactNode;
  actions?: Action[];
  /** Full-bleed photo behind the text (a real project where there is one). */
  image?: string;
  /** Small label on the photo, e.g. the project it shows, linked to its post. */
  caption?: { label: string; href?: string };
  /** No photo: product shots shown on a light panel at the right. */
  products?: { src: string; alt: string }[];
};

/** Big dark banner at the top of a landing page: photo behind the text, or product shots beside it. */
export default function PageHero({ eyebrow, title, lead, actions = [], image, caption, products = [] }: Props) {
  const photo = Boolean(image);
  return (
    <section className={`phero${photo ? ' phero--photo' : ' phero--kit'}`}>
      {image && <Image className="phero__img" src={mediaUrl(image)} alt="" fill priority sizes="100vw" />}
      <div className="phero__inner">
        <div className="phero__text">
          {eyebrow && <p className="phero__eyebrow">{eyebrow}</p>}
          <h1 className="phero__title">{title}</h1>
          {lead && <p className="phero__lead">{lead}</p>}
          {actions.length > 0 && (
            <div className="phero__actions">
              {actions.map((action) =>
                action.href.startsWith('#') ? (
                  <a key={action.href} className={`btn btn--wide ${action.primary ? 'btn--light' : 'btn--ghost'}`} href={action.href}>
                    {action.label}
                  </a>
                ) : (
                  <Link key={action.href} className={`btn btn--wide ${action.primary ? 'btn--light' : 'btn--ghost'}`} href={action.href}>
                    {action.label}
                  </Link>
                ),
              )}
            </div>
          )}
        </div>
        {!photo && products.length > 0 && (
          <div className={`phero__kit phero__kit--${Math.min(products.length, 3)}`}>
            {products.slice(0, 3).map((product, i) => (
              <Image key={product.src} src={product.src} alt={product.alt} width={420} height={420} priority={i === 0} sizes="(max-width: 760px) 40vw, 22vw" />
            ))}
          </div>
        )}
      </div>
      {caption &&
        (caption.href ? (
          <Link className="phero__caption" href={caption.href}>
            {caption.label} →
          </Link>
        ) : (
          <span className="phero__caption">{caption.label}</span>
        ))}
    </section>
  );
}

/** "First sentence. The rest…" split at the first full stop outside a [label](/link/). */
export function splitLead(text: string): [string, string] {
  let depth = 0;
  for (let i = 0; i < text.length - 1; i++) {
    const c = text[i];
    if (c === '[' || c === '(') depth++;
    else if (c === ']' || c === ')') depth = Math.max(0, depth - 1);
    else if (c === '.' && depth === 0 && text[i + 1] === ' ') return [text.slice(0, i + 1), text.slice(i + 2)];
  }
  return [text, ''];
}
