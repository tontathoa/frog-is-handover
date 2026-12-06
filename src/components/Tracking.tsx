'use client';

import { useEffect } from 'react';
import { linkEvent, track } from '@/lib/track';

/** Counts email / phone clicks and file downloads anywhere on the public site (see src/lib/track.ts). */
export default function Tracking() {
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      if (e.type === 'auxclick' && e.button !== 1) return;
      const anchor = (e.target as Element | null)?.closest?.('a[href]');
      if (!(anchor instanceof HTMLAnchorElement)) return;
      const hit = linkEvent(anchor);
      if (hit) track(hit.event, hit.params, hit.pixel);
    };
    // Capture phase, so links that stop propagation are still counted; middle-click opens count too.
    document.addEventListener('click', onClick, true);
    document.addEventListener('auxclick', onClick, true);
    return () => {
      document.removeEventListener('click', onClick, true);
      document.removeEventListener('auxclick', onClick, true);
    };
  }, []);
  return null;
}
