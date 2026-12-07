import Link from 'next/link';
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { copy } from '@/components/CopyText';
import Crumbs from '@/components/Crumbs';
import DesignRequestForm from '@/components/DesignRequestForm';
import FaqList from '@/components/FaqList';
import LayoutPlan from '@/components/LayoutPlan';
import PageHero, { splitLead } from '@/components/PageHero';
import PostCard from '@/components/PostCard';
import PreviewBanner from '@/components/PreviewBanner';
import ProductCard from '@/components/ProductCard';
import VideoCard from '@/components/VideoCard';
import { SOLUTIONS, SOLUTION_HERO, SOLUTION_VIDEOS } from '@/content/solutions-index';
import { getCollections, getPosts, getProducts, getVideos } from '@/lib/content';
import { mediaUrl } from '@/lib/format';
import { productShot } from '@/lib/media';
import { pageMeta } from '@/lib/meta';
import { productName } from '@/lib/series';

type Props = { params: Promise<{ slug: string }> };

// Tasks 14–19, previews for the client: not linked from the site, not in the sitemap, noindex until approved.
export function generateStaticParams() {
  return SOLUTIONS.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const solution = SOLUTIONS.find((s) => s.slug === slug);
  if (!solution) return {};
  const hero = SOLUTION_HERO[slug];
  return pageMeta({ title: solution.title, description: solution.description, path: `/solutions/${solution.slug}/`, image: hero?.image, noindex: true });
}

const SECTIONS = [
  ['overview', 'Overview'],
  ['products', 'Products'],
  ['packages', 'Packages'],
  ['projects', 'Projects'],
  ['faq', 'FAQ'],
  ['design', 'Get a design'],
] as const;

export default async function SolutionPage({ params }: Props) {
  const { slug } = await params;
  const solution = SOLUTIONS.find((s) => s.slug === slug);
  if (!solution) notFound();

  const [products, collections, posts, videos] = await Promise.all([getProducts(), getCollections(), getPosts(), getVideos()]);
  const bySlug = new Map(products.map((p) => [p.slug, p]));
  const short = new Map(collections.map((c) => [c.slug, c.short]));
  const projects = solution.projects.map((s) => posts.find((p) => p.slug === s)).filter((p) => p !== undefined);
  const films = (SOLUTION_VIDEOS[solution.slug] ?? []).map((s) => videos.find((v) => v.slug === s)).filter((v) => v !== undefined);
  const others = SOLUTIONS.filter((s) => s.slug !== solution.slug);
  const hero = SOLUTION_HERO[solution.slug] ?? {};
  const [lead, leadRest] = splitLead(solution.intro[0] ?? '');
  const overview = [leadRest, ...solution.intro.slice(1)].filter(Boolean);
  const kit = (hero.products ?? [])
    .map((s) => bySlug.get(s))
    .filter((p) => p !== undefined && p.images[0])
    .map((p) => ({ src: productShot(p!.images[0]), alt: productName(p!) }));
  const hasProjects = projects.length + films.length > 0;
  const captionHref = hero.post ? `/${encodeURIComponent(hero.post)}/` : hero.video ? `/video/${hero.video}/` : undefined;

  return (
    <>
      <PreviewBanner />
      <Crumbs trail={[{ label: 'Solutions', href: '/solutions/' }, { label: solution.name }]} />

      <PageHero
        eyebrow={`Solutions · ${solution.name}`}
        title={solution.h1}
        lead={copy(lead)}
        image={hero.image}
        caption={hero.caption ? { label: hero.caption, href: captionHref } : undefined}
        products={kit}
        actions={[
          { label: 'Request a system design', href: '#design', primary: true },
          { label: 'See the packages', href: '#packages' },
        ]}
      />

      <nav className="jump" aria-label="On this page">
        <div className="jump__track">
          {SECTIONS.filter(([id]) => id !== 'projects' || hasProjects).map(([id, label]) => (
            <a key={id} href={`#${id}`}>
              {label}
            </a>
          ))}
        </div>
      </nav>

      <section className="section section--narrow sol-overview" id="overview">
        <div className="sol-overview__text">
          <h2 className="section__title">What a {solution.name.toLowerCase()} needs</h2>
          {overview.map((text, i) => (
            <p key={i} className="copy">
              {copy(text)}
            </p>
          ))}
        </div>
        <ol className="needs">
          {solution.needs.map((need, i) => (
            <li key={need} className="needs__item">
              <span className="needs__num">{String(i + 1).padStart(2, '0')}</span>
              <span>{copy(need)}</span>
            </li>
          ))}
        </ol>
      </section>

      <section className="section section--narrow sol" id="products" aria-labelledby="products-title">
        <h2 className="section__title" id="products-title">
          Recommended products
        </h2>
        {solution.products.map((group) => {
          const items = group.slugs.map((s) => bySlug.get(s)).filter((p) => p !== undefined);
          if (items.length === 0) return null;
          return (
            <div key={group.role} className="sol__group">
              <div className="sol__grouphead">
                <h3 className="sol__h">{group.role}</h3>
                <p className="copy">{copy(group.why)}</p>
              </div>
              <div className="pgrid pgrid--4">
                {items.map((product) => (
                  <div key={product.slug} className="pgrid__cell">
                    <ProductCard product={product} label={short.get(product.collection ?? '')} compact />
                  </div>
                ))}
              </div>
            </div>
          );
        })}
      </section>

      <section className="band-paper" id="packages" aria-labelledby="packages-title">
        <div className="section section--narrow sol">
          <div className="sol__head">
            <h2 className="section__title" id="packages-title">
              Three starting packages
            </h2>
            <p className="sol__draft">
              Draft configurations for typical spaces, to be confirmed by Frog-is engineers for each project. Quantities depend on ceiling height,
              layout and how loud the space needs to be.
            </p>
          </div>
          <div className="pkgs">
            {solution.packages.map((pkg) => (
              <article key={pkg.name} className="pkg">
                <header className="pkg__head">
                  <h3>{pkg.name}</h3>
                  <span>{pkg.area}</span>
                </header>
                <p className="pkg__summary">{copy(pkg.summary)}</p>
                <LayoutPlan layout={pkg.layout} title={`${pkg.name} package layout`} />
                <table className="pkg__items">
                  <tbody>
                    {pkg.items.map((item) => {
                      const product = bySlug.get(item.product);
                      return (
                        <tr key={item.product + item.role}>
                          <td className="pkg__qty">{item.qty}×</td>
                          <td>
                            {product ? <Link href={`/product/${encodeURIComponent(product.slug)}/`}>{productName(product)}</Link> : item.product}
                            <span>{item.role}</span>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </article>
            ))}
          </div>
          {solution.layoutNotes.length > 0 && (
            <div className="sol__notes">
              <h3 className="sol__h">Placement rules</h3>
              <ul className="bullets">
                {solution.layoutNotes.map((note) => (
                  <li key={note}>{copy(note)}</li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </section>

      {hasProjects && (
        <section className="section section--narrow sol" id="projects" aria-labelledby="projects-title">
          <h2 className="section__title" id="projects-title">
            Projects
          </h2>
          <div className="ngrid">
            {films.map((v) => (
              <VideoCard key={v.slug} video={{ slug: v.slug, title: v.title, thumb: mediaUrl(v.thumb), duration: v.duration, src: mediaUrl(v.video) }} />
            ))}
            {projects.map((post) => (
              <PostCard key={post.slug} post={post} />
            ))}
          </div>
        </section>
      )}

      <div id="faq">
        <FaqList items={solution.faq} />
      </div>

      <section className="section section--narrow" id="design" aria-labelledby="design-title">
        <div className="sol__form">
          <div>
            <p className="phero__eyebrow">Your project</p>
            <h2 className="section__title" id="design-title">
              Request a system design
            </h2>
            <p className="sol__formtext">
              Tell us about the space and we will propose speakers, amplification and a layout for your {solution.name.toLowerCase()}. A floor plan
              or a few photos help; you can send them by email after this form.
            </p>
          </div>
          <DesignRequestForm venue={solution.name} packages={solution.packages.map((p) => p.name)} />
        </div>
      </section>

      <section className="section section--narrow related" aria-labelledby="others-title">
        <h2 className="section__title" id="others-title">
          Other venues
        </h2>
        <ul className="related__list">
          {others.map((s) => (
            <li key={s.slug}>
              <Link href={`/solutions/${s.slug}/`}>{s.name}</Link>
            </li>
          ))}
        </ul>
      </section>
    </>
  );
}
