import Image from 'next/image';
import Link from 'next/link';
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { copy } from '@/components/CopyText';
import Crumbs from '@/components/Crumbs';
import DesignRequestForm from '@/components/DesignRequestForm';
import FaqList from '@/components/FaqList';
import GroupIcon from '@/components/GroupIcon';
import ConfigTabs from '@/components/ConfigTabs';
import JumpTrack from '@/components/JumpTrack';
import LayoutPlan, { isOpenArea, PlanLegend, roomHeight } from '@/components/LayoutPlan';
import PageHero, { splitLead } from '@/components/PageHero';
import PostCard from '@/components/PostCard';
import PreviewBanner from '@/components/PreviewBanner';
import ProductCard from '@/components/ProductCard';
import Room3D from '@/components/Room3D';
import VenueCards from '@/components/VenueCards';
import VideoCard from '@/components/VideoCard';
import { SOLUTIONS, SOLUTION_FAQ_IMAGE, SOLUTION_HERO, SOLUTION_OVERVIEW_TITLE, SOLUTION_VIDEOS } from '@/content/solutions-index';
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
  ['packages', 'Configurations'],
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
          { label: 'See configurations', href: '#packages' },
        ]}
      />

      <nav className="jump" aria-label="On this page">
        <JumpTrack>
          {SECTIONS.filter(([id]) => id !== 'projects' || hasProjects).map(([id, label]) => (
            <a key={id} href={`#${id}`}>
              {label}
            </a>
          ))}
        </JumpTrack>
      </nav>

      <section className="section section--narrow sol-overview" id="overview">
        <div className="sol-overview__text">
          <h2 className="section__title">{SOLUTION_OVERVIEW_TITLE[solution.slug] ?? `What your ${solution.name.toLowerCase()} space needs`}</h2>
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
              <div className="sol__grouphead sol__grouphead--icon">
                <span className="sol__gicon">
                  <GroupIcon name={group.role} />
                </span>
                <div className="sol__gtitle">
                  <h3 className="sol__h">{group.role}</h3>
                  <span className="sol__gcount">
                    {items.length} {items.length === 1 ? 'product' : 'products'}
                  </span>
                </div>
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

      <section className="cfgs" id="packages" aria-labelledby="packages-title">
        <div className="cfgs__inner">
          <div className="cfgs__head">
            <h2 className="cfgs__title" id="packages-title">
              Configurations
            </h2>
            <p className="cfgs__sub">Three starting packages. Choose the size of your space.</p>
          </div>
          <ConfigTabs
            label="Package size"
            tabs={solution.packages.map((pkg) => ({ label: pkg.name, note: pkg.area }))}
            panels={solution.packages.map((pkg) => (
              <div key={pkg.name} className="cfg">
                <div className="cfg__meta">
                  <p className="cfg__summary">{copy(pkg.summary)}</p>
                  <p className="cfg__dims">
                    {isOpenArea(pkg.layout)
                      ? `Example area: ${pkg.layout.width} × ${pkg.layout.depth} m`
                      : `Example room: ${pkg.layout.width} × ${pkg.layout.depth} m, ${roomHeight(pkg.layout)} m high`}
                  </p>
                </div>
                <div className="cfg__views">
                  <div className="cfg__view cfg__view--plan">
                    <p className="cfg__label">Plan</p>
                    <LayoutPlan layout={pkg.layout} title={`${pkg.name} package`} legend={false} />
                  </div>
                  <div className="cfg__view cfg__view--iso">
                    <p className="cfg__label">3D view</p>
                    <Room3D layout={pkg.layout} title={`${pkg.name} package`} />
                  </div>
                </div>
                <PlanLegend layout={pkg.layout} />
                <h3 className="cfg__h">Products in use</h3>
                <table className="cfg__products">
                  <thead>
                    <tr>
                      <th aria-label="Picture" />
                      <th scope="col">Name</th>
                      <th scope="col">Role</th>
                      <th scope="col">Type</th>
                    </tr>
                  </thead>
                  <tbody>
                    {pkg.items.map((item) => {
                      const product = bySlug.get(item.product);
                      const shot = product?.images[0] ? productShot(product.images[0]) : null;
                      return (
                        <tr key={item.product + item.role}>
                          <td className="cfg__pic">{shot && <Image src={shot} alt="" width={72} height={72} sizes="72px" />}</td>
                          <td className="cfg__name">
                            <span className="cfg__qty">{item.qty} ×</span>{' '}
                            {product ? <Link href={`/product/${encodeURIComponent(product.slug)}/`}>{productName(product)}</Link> : item.product}
                          </td>
                          <td className="cfg__role">{item.role}</td>
                          <td className="cfg__type">{product ? (short.get(product.collection ?? '') ?? '') : ''}</td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            ))}
          />
          <p className="cfgs__foot">
            * Draft configurations for typical spaces, confirmed by Frog-is engineers for each project. Quantities depend on ceiling height,
            layout and how loud the space needs to be; the drawings are illustrations, not acoustic predictions.
          </p>
        </div>
      </section>

      {solution.layoutNotes.length > 0 && (
        <section className="section section--narrow sol sol-rules" aria-labelledby="rules-title">
          <h2 className="sol__h sol__h--lg" id="rules-title">
            Placement rules
          </h2>
          <ol className="needs needs--rules">
            {solution.layoutNotes.map((note, i) => (
              <li key={note} className="needs__item">
                <span className="needs__num">{String(i + 1).padStart(2, '0')}</span>
                {copy(note)}
              </li>
            ))}
          </ol>
        </section>
      )}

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
        <FaqList items={solution.faq} image={SOLUTION_FAQ_IMAGE[solution.slug]} />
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
        <VenueCards venues={others} />
      </section>
    </>
  );
}
