import Link from 'next/link';
import { Fragment } from 'react';

const LINK = /\[([^\]]+)\]\((\/[^)\s]*)\)/g;

/** Plain copy from src/content with [label](/path/) internal links turned into <Link>s. */
export function copy(text: string) {
  const parts: React.ReactNode[] = [];
  let last = 0;
  for (const match of text.matchAll(LINK)) {
    parts.push(text.slice(last, match.index));
    parts.push(
      <Link key={match.index} href={match[2]}>
        {match[1]}
      </Link>,
    );
    last = match.index + match[0].length;
  }
  parts.push(text.slice(last));
  return parts.map((part, i) => <Fragment key={i}>{part}</Fragment>);
}

/** The same text without link markup, for meta tags and structured data. */
export const copyPlain = (text: string) => text.replace(LINK, '$1');

export default function CopyText({ paragraphs, className }: { paragraphs: string[]; className?: string }) {
  return (
    <div className={className}>
      {paragraphs.map((text, i) => (
        <p key={i}>{copy(text)}</p>
      ))}
    </div>
  );
}
