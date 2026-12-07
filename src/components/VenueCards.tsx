import Image from 'next/image';
import Link from 'next/link';
import { SOLUTION_HERO } from '@/content/solutions-index';
import { mediaUrl } from '@/lib/format';

type Venue = { slug: string; name: string };

/** Links to solution pages as photo cards: the venue's hero photo with its name over it. A row that scrolls sideways on phones. */
export default function VenueCards({ venues, columns = 3 }: { venues: Venue[]; columns?: 3 | 4 }) {
  return (
    <ul className={`venues venues--${columns}`}>
      {venues.map((venue) => {
        const image = SOLUTION_HERO[venue.slug]?.image;
        return (
          <li key={venue.slug}>
            <Link className="venue" href={`/solutions/${venue.slug}/`}>
              {image && <Image className="venue__img" src={mediaUrl(image)} alt="" fill sizes="(max-width: 760px) 75vw, 30vw" />}
              <span className="venue__name">
                {venue.name}
                <span className="venue__arrow" aria-hidden="true">
                  →
                </span>
              </span>
            </Link>
          </li>
        );
      })}
    </ul>
  );
}
