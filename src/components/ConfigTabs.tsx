'use client';

import { useEffect, useRef, useState, type ReactNode } from 'react';

type Tab = { label: string; note: string };

/**
 * Package picker: one button per package, each showing its own panel. Every panel stays in the HTML for search engines.
 * The buttons stick under the header while the panels scroll; picking another package from there goes back to the top of its panel.
 */
export default function ConfigTabs({ tabs, panels, label }: { tabs: Tab[]; panels: ReactNode[]; label: string }) {
  const [active, setActive] = useState(0);
  const [stuck, setStuck] = useState(false);
  const mark = useRef<HTMLDivElement>(null);
  const list = useRef<HTMLDivElement>(null);

  const stickyTop = () => (list.current ? parseFloat(getComputedStyle(list.current).top) || 0 : 0);

  useEffect(() => {
    const check = () => {
      const el = mark.current;
      const box = list.current?.parentElement?.getBoundingClientRect();
      // Stuck: scrolled past the buttons' place, and the panels have not yet scrolled away.
      setStuck(Boolean(el && box && el.getBoundingClientRect().top < stickyTop() && box.bottom > stickyTop() + 120));
    };
    check();
    window.addEventListener('scroll', check, { passive: true });
    window.addEventListener('resize', check);
    return () => {
      window.removeEventListener('scroll', check);
      window.removeEventListener('resize', check);
    };
  }, []);

  const pick = (i: number) => {
    setActive(i);
    const el = mark.current;
    if (el && el.getBoundingClientRect().top < stickyTop()) {
      window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY - stickyTop(), behavior: 'instant' });
    }
  };

  return (
    <>
      <div ref={mark} aria-hidden="true" />
      <div ref={list} className={`cfg__tabs${stuck ? ' is-stuck' : ''}`} role="tablist" aria-label={label}>
        {tabs.map((tab, i) => (
          <button
            key={tab.label}
            type="button"
            role="tab"
            id={`cfg-tab-${i}`}
            aria-selected={i === active}
            aria-controls={`cfg-panel-${i}`}
            className={`cfg__tab${i === active ? ' is-active' : ''}`}
            onClick={() => pick(i)}
          >
            <strong>{tab.label}</strong>
            <span>{tab.note}</span>
          </button>
        ))}
      </div>
      {panels.map((panel, i) => (
        <div key={i} role="tabpanel" id={`cfg-panel-${i}`} aria-labelledby={`cfg-tab-${i}`} hidden={i !== active}>
          {panel}
        </div>
      ))}
    </>
  );
}
