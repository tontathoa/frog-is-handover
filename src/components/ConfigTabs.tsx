'use client';

import { useState, type ReactNode } from 'react';

type Tab = { label: string; note: string };

/** Package picker: one button per package, each showing its own panel. Every panel stays in the HTML for search engines. */
export default function ConfigTabs({ tabs, panels, label }: { tabs: Tab[]; panels: ReactNode[]; label: string }) {
  const [active, setActive] = useState(0);
  return (
    <>
      <div className="cfg__tabs" role="tablist" aria-label={label}>
        {tabs.map((tab, i) => (
          <button
            key={tab.label}
            type="button"
            role="tab"
            id={`cfg-tab-${i}`}
            aria-selected={i === active}
            aria-controls={`cfg-panel-${i}`}
            className={`cfg__tab${i === active ? ' is-active' : ''}`}
            onClick={() => setActive(i)}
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
