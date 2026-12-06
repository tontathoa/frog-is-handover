import Link from 'next/link';

/** Top of a page waiting for approval: hidden from search engines and not linked from the site. */
export default function PreviewBanner({ live }: { live?: string }) {
  return (
    <div className="preview-bar" role="note">
      <strong>Preview</strong>
      <span>
        Draft for review: not linked from the site and hidden from search engines.
        {live && (
          <>
            {' '}
            Published version: <Link href={live}>{live}</Link>
          </>
        )}{' '}
        <Link href="/preview/">All previews</Link>
      </span>
    </div>
  );
}
