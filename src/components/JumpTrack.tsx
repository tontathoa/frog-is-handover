'use client';

import { useEffect, useRef, type ReactNode } from 'react';

/**
 * The links of a sticky "on this page" nav (.jump): the link of the section being read is marked aria-current,
 * and on narrow screens scrolled into view in the track.
 */
export default function JumpTrack({ children }: { children: ReactNode }) {
  const track = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = track.current;
    if (!el) return;
    const links = [...el.querySelectorAll<HTMLAnchorElement>('a[href^="#"]')];
    const targets = links.map((a) => document.getElementById(decodeURIComponent(a.hash.slice(1))));
    let current = -1;
    let frame = 0;

    const update = () => {
      frame = 0;
      // A section is being read once its top passes just under the header and this nav.
      const line = (el.closest('nav')?.getBoundingClientRect().bottom ?? 0) + 48;
      let active = -1;
      targets.forEach((target, i) => {
        if (target && target.getBoundingClientRect().top <= line) active = i;
      });
      // At the very bottom the last sections may never reach the line: take the last one in view.
      if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2) {
        targets.forEach((target, i) => {
          if (target && target.getBoundingClientRect().top < window.innerHeight) active = Math.max(active, i);
        });
      }
      // Past the end of the last section (a heading target has no end of its own): nothing is current.
      const last = targets[targets.length - 1];
      if (active === targets.length - 1 && last && last.tagName !== 'H2' && last.getBoundingClientRect().bottom < line) active = -1;
      if (active === current) return;
      current = active;
      links.forEach((a, i) => {
        if (i === active) a.setAttribute('aria-current', 'true');
        else a.removeAttribute('aria-current');
      });
      const link = links[active];
      if (link && el.scrollWidth > el.clientWidth) {
        el.scrollTo({ left: link.offsetLeft - (el.clientWidth - link.offsetWidth) / 2, behavior: 'smooth' });
      }
    };
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };

    update();
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', schedule);
    };
  }, []);

  return (
    <div ref={track} className="jump__track">
      {children}
    </div>
  );
}
