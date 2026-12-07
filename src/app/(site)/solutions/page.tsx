import Image from 'next/image';
import Link from 'next/link';
import { copyPlain } from '@/components/CopyText';
import PageHero, { splitLead } from '@/components/PageHero';
import PreviewBanner from '@/components/PreviewBanner';
import { SOLUTIONS, SOLUTION_HERO } from '@/content/solutions-index';
import { getProducts } from '@/lib/content';
import { mediaUrl } from '@/lib/format';
import { productShot } from '@/lib/media';
import { pageMeta } from '@/lib/meta';
import { productName } from '@/lib/series';

// Index of the solution pages (tasks 14–19). Preview until approved: noindex, not in the sitemap or the menu.
export const metadata = pageMeta({
  title: 'Sound System Solutions by Venue',
  description: 'Frog-is sound systems for restaurants, bars, shops, hotels, gyms, offices, outdoor areas, events, auditoriums and schools: products, packages and layouts.',
  path: '/solutions/',
  noindex: true,
});

export default async function SolutionsPage() {
  const products = await getProducts();
  const bySlug = new Map(products.map((p) => [p.slug, p]));
  return (
    <>
      <PreviewBanner />
      <PageHero
        eyebrow="Solutions"
        title="Sound systems by venue"
        lead="Which speakers, amplifiers and microphones each kind of space needs, with three starting packages, a layout plan and real projects."
        image="/img/lines/installation.jpg"
        actions={[{ label: 'Choose your venue', href: '#venues', primary: true }]}
      />
      <section className="section section--narrow" id="venues">
        <div className="soltiles">
          {SOLUTIONS.map((s) => {
            const hero = SOLUTION_HERO[s.slug] ?? {};
            const kit = (hero.products ?? []).map((slug) => bySlug.get(slug)).filter((p) => p !== undefined && p.images[0]);
            return (
              <Link key={s.slug} className="soltile" href={`/solutions/${s.slug}/`}>
                <div className={`soltile__media${hero.image ? '' : ' soltile__media--kit'}`}>
                  {hero.image ? (
                    <Image src={mediaUrl(hero.image)} alt="" fill sizes="(max-width: 760px) 100vw, 50vw" />
                  ) : (
                    kit.slice(0, 3).map((p) => <Image key={p!.slug} src={productShot(p!.images[0])} alt={productName(p!)} width={200} height={200} />)
                  )}
                </div>
                <div className="soltile__body">
                  <h2>{s.name}</h2>
                  <p>{copyPlain(splitLead(s.intro[0] ?? s.description)[0])}</p>
                  <span className="soltile__more">Products, packages and layout →</span>
                </div>
              </Link>
            );
          })}
        </div>
      </section>
    </>
  );
}
