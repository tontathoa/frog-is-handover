import Link from 'next/link';
import { copyPlain } from '@/components/CopyText';
import PreviewBanner from '@/components/PreviewBanner';
import { SOLUTIONS } from '@/content/solutions';
import { pageMeta } from '@/lib/meta';

// Index of the solution pages (tasks 14–19). Preview until approved: noindex, not in the sitemap or the menu.
export const metadata = pageMeta({
  title: 'Sound System Solutions by Venue',
  description: 'Frog-is sound systems for restaurants, bars, shops, hotels, gyms, offices, outdoor areas, events, auditoriums and schools: products, packages and layouts.',
  path: '/solutions/',
  noindex: true,
});

const firstSentence = (text: string) => {
  const plain = copyPlain(text);
  const end = plain.search(/\.\s/);
  return end > 0 ? plain.slice(0, end + 1) : plain;
};

export default function SolutionsPage() {
  return (
    <>
      <PreviewBanner />
      <div className="page-head">
        <h1 className="display">Solutions by venue</h1>
        <p className="page-head__lead">Which speakers, amplifiers and microphones each kind of space needs, with three starting packages and a layout plan.</p>
      </div>
      <section className="section section--narrow">
        <div className="soltiles">
          {SOLUTIONS.map((s) => (
            <Link key={s.slug} className="soltile" href={`/solutions/${s.slug}/`}>
              <h2>{s.name}</h2>
              <p>{firstSentence(s.intro[0] ?? s.description)}</p>
              <span className="soltile__more">Packages and layout →</span>
            </Link>
          ))}
        </div>
      </section>
    </>
  );
}
