import React from 'react';

const INK = '#3B2E25';

const PenMushroomSvg: React.FC<{ className?: string }> = ({ className }) => (
  <svg viewBox="0 0 64 64" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
    <path
      d="M12,34 C12,18 22,10 32,10 C42,10 52,18 52,34 C46,37 18,37 12,34 Z"
      fill="#DF5D51"
      fillOpacity="0.65"
      stroke={INK}
      strokeWidth="2"
      strokeLinejoin="round"
    />
    <circle cx="24" cy="23" r="4.5" fill="#FCF9F1" stroke={INK} strokeWidth="1.5" />
    <circle cx="38" cy="20" r="3.5" fill="#FCF9F1" stroke={INK} strokeWidth="1.5" />
    <circle cx="43" cy="29" r="3" fill="#FCF9F1" stroke={INK} strokeWidth="1.5" />
    <path
      d="M24,36 L22,50 C22,53 42,53 42,50 L40,36"
      fill="#F4E8CE"
      fillOpacity="0.75"
      stroke={INK}
      strokeWidth="2"
      strokeLinejoin="round"
    />
    <line x1="29" y1="41" x2="29" y2="45" stroke={INK} strokeWidth="1.8" strokeLinecap="round" />
    <line x1="35" y1="41" x2="35" y2="45" stroke={INK} strokeWidth="1.8" strokeLinecap="round" />
  </svg>
);

const PenCoinSvg: React.FC<{ className?: string }> = ({ className }) => (
  <svg viewBox="0 0 64 64" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
    <ellipse
      cx="32"
      cy="32"
      rx="17"
      ry="22"
      fill="#EEC66A"
      fillOpacity="0.68"
      stroke={INK}
      strokeWidth="2"
    />
    <ellipse cx="32" cy="32" rx="11" ry="16" stroke={INK} strokeWidth="1.4" strokeDasharray="3 2" />
    <rect x="29.5" y="22" width="5" height="20" rx="2" fill="#FFFDF8" stroke={INK} strokeWidth="1.4" />
  </svg>
);

const PenGlassesSvg: React.FC<{ className?: string }> = ({ className }) => (
  <svg viewBox="0 0 64 64" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
    <circle cx="20" cy="34" r="11" fill="#DCEAF0" fillOpacity="0.5" stroke={INK} strokeWidth="2.2" />
    <circle cx="44" cy="34" r="11" fill="#DCEAF0" fillOpacity="0.5" stroke={INK} strokeWidth="2.2" />
    <path d="M31,33 Q32,29 33,33" stroke={INK} strokeWidth="2.2" strokeLinecap="round" />
    <path d="M9,32 L5,28" stroke={INK} strokeWidth="2" strokeLinecap="round" />
    <path d="M55,32 L59,28" stroke={INK} strokeWidth="2" strokeLinecap="round" />
  </svg>
);

const PenStarSvg: React.FC<{ className?: string }> = ({ className }) => (
  <svg viewBox="0 0 64 64" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
    <path
      d="M32,10 L38,24 L53,26 L42,36 L45,51 L32,44 L19,51 L22,36 L11,26 L26,24 Z"
      fill="#F2CE74"
      fillOpacity="0.65"
      stroke={INK}
      strokeWidth="2"
      strokeLinejoin="round"
    />
  </svg>
);

const DECOR_ITEMS = [
  { kind: 'mushroom', size: 'w-9 h-9', left: '6%', duration: '24s', delay: '0s' },
  { kind: 'apple-turtle', size: 'w-9 h-9', left: '19%', duration: '28s', delay: '3s' },
  { kind: 'coin', size: 'w-8 h-8', left: '36%', duration: '22s', delay: '6s' },
  { kind: 'glasses', size: 'w-10 h-10', left: '54%', duration: '26s', delay: '1s' },
  { kind: 'star', size: 'w-8 h-8', left: '72%', duration: '25s', delay: '4s' },
  { kind: 'mushroom', size: 'w-8 h-8', left: '86%', duration: '29s', delay: '7s' },
  { kind: 'coin', size: 'w-7 h-7', left: '93%', duration: '23s', delay: '2s' },
];

export const BackgroundDecor: React.FC = () => {
  return (
    <>
      <div className="paper-grain" aria-hidden="true" />
      <div className="bg-decor" aria-hidden="true">
        {DECOR_ITEMS.map((item, idx) => (
          <div
            key={idx}
            className="floating-item"
            style={{
              left: item.left,
              animationDuration: item.duration,
              animationDelay: item.delay,
            }}
          >
            {item.kind === 'mushroom' && <PenMushroomSvg className={item.size} />}
            {item.kind === 'coin' && <PenCoinSvg className={item.size} />}
            {item.kind === 'glasses' && <PenGlassesSvg className={item.size} />}
            {item.kind === 'star' && <PenStarSvg className={item.size} />}
            {item.kind === 'apple-turtle' && (
              <img
                src="/icon.svg"
                alt=""
                className={`${item.size} rounded-xl opacity-55`}
                referrerPolicy="no-referrer"
              />
            )}
          </div>
        ))}
      </div>
    </>
  );
};
