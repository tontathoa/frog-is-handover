import type { ReactNode } from 'react';

/** Line icons for the kinds of product a solution page recommends, picked from the group's name. */
const ICONS: [RegExp, ReactNode][] = [
  [
    /microphone|mixer/i,
    <>
      <rect x="9" y="2" width="6" height="11" rx="3" />
      <path d="M5.5 11a6.5 6.5 0 0 0 13 0M12 17.5V22M8.5 22h7" />
    </>,
  ],
  [
    /amplif|processing|paging|zoning|zone|sources/i,
    <>
      <rect x="2" y="7" width="20" height="10" rx="1.5" />
      <circle cx="6" cy="12" r="1.5" />
      <circle cx="10" cy="12" r="1.5" />
      <path d="M14 10.5h5M14 13.5h5" />
    </>,
  ],
  [
    /dante|network/i,
    <>
      <circle cx="12" cy="5" r="2.5" />
      <circle cx="5" cy="19" r="2.5" />
      <circle cx="19" cy="19" r="2.5" />
      <path d="M12 7.5v5M5 16.5v-4h14v4" />
    </>,
  ],
  [
    /active|full-range|point-source|surface|studio/i,
    <>
      <rect x="5" y="2" width="14" height="20" rx="2" />
      <circle cx="12" cy="15" r="3.5" />
      <circle cx="12" cy="7" r="1.5" />
    </>,
  ],
  [
    /sub/i,
    <>
      <rect x="3" y="3" width="18" height="18" rx="2" />
      <circle cx="12" cy="12" r="6" />
      <circle cx="12" cy="12" r="2" />
    </>,
  ],
  [
    /pendant/i,
    <>
      <path d="M12 2v6M7 8h10l2 7H5z" />
      <path d="M8 19q4 2.5 8 0" />
    </>,
  ],
  [
    /column|line array|portable/i,
    <>
      <rect x="8.5" y="2" width="7" height="20" rx="2" />
      <circle cx="12" cy="6" r="1" />
      <circle cx="12" cy="10" r="1" />
      <circle cx="12" cy="14" r="1" />
      <circle cx="12" cy="18" r="1" />
    </>,
  ],
  [
    /outdoor|landscape|weatherproof/i,
    <>
      <rect x="7" y="2" width="10" height="11" rx="2" />
      <circle cx="12" cy="7.5" r="2.5" />
      <path d="M12 13v8M7 21h10M12 18c-2.5 0-4-1.5-4.5-3.5M12 18c2.5 0 4-1.5 4.5-3.5" />
    </>,
  ],
  [
    /ceiling|guest rooms/i,
    <>
      <path d="M2 4h20M6 4a6 6 0 0 0 12 0" />
      <circle cx="12" cy="6.5" r="1.5" />
      <path d="M8 14.5q4 2.5 8 0M6 18.5q6 3.5 12 0" />
    </>,
  ],
];

const SPEAKER = ICONS[3][1];

export default function GroupIcon({ name }: { name: string }) {
  const icon = ICONS.find(([test]) => test.test(name))?.[1] ?? SPEAKER;
  return (
    <svg className="gicon" viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {icon}
    </svg>
  );
}
