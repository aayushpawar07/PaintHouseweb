import React from 'react';

interface LogoProps {
  variant?: 'dark' | 'light';
  showTagline?: boolean;
  size?: 'sm' | 'md';
}

export const Logo: React.FC<LogoProps> = ({
  variant = 'dark',
  showTagline = true,
  size = 'md',
}) => {
  const isLight = variant === 'light';
  const titleColor = isLight ? 'text-white' : 'text-forest';
  const subColor = isLight ? 'text-sand-light' : 'text-charcoal-muted';
  const boxSize = size === 'sm' ? 'h-9 w-9' : 'h-11 w-11';

  return (
    <div className="flex items-center gap-3 select-none">
      <div
        className={`${boxSize} flex shrink-0 items-center justify-center rounded-xl shadow-sm ${
          isLight ? 'bg-white/15 ring-1 ring-white/25' : 'bg-forest'
        }`}
      >
        <svg viewBox="0 0 64 64" className="h-7 w-7" fill="none" aria-hidden="true">
          <path
            d="M12 30L32 14L52 30"
            stroke="#FAF8FD"
            strokeWidth="3.6"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M18 26.5V48C18 49.1 18.9 50 20 50H44C45.1 50 46 49.1 46 48V26.5"
            stroke="#FAF8FD"
            strokeWidth="3.6"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <rect x="23" y="30" width="18" height="7.5" rx="2.2" fill="#FCAF17" />
          <path
            d="M41 33.75H43.5C44.33 33.75 45 34.42 45 35.25V39.5C45 40.33 44.33 41 43.5 41H32V45"
            stroke="#FAF8FD"
            strokeWidth="2.6"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <rect x="30" y="44" width="4" height="5" rx="1" fill="#FCAF17" />
        </svg>
      </div>
      <div className="leading-tight">
        <span className={`font-display text-lg sm:text-xl font-bold tracking-tight block ${titleColor}`}>
          Maa Paint House
        </span>
        {showTagline && (
          <span className={`text-[11px] sm:text-xs font-medium tracking-wide block ${subColor}`}>
            Colours That Make a Home.
          </span>
        )}
      </div>
    </div>
  );
};
