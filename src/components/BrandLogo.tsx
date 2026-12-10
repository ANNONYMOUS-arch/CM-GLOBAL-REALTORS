interface BrandLogoProps {
  variant?: 'light' | 'dark';
  compact?: boolean;
}

export function BrandLogo({ variant = 'light', compact = false }: BrandLogoProps) {
  const titleColor = variant === 'dark' ? 'text-white' : 'text-[#0B1F3A]';
  const sloganColor = variant === 'dark' ? 'text-amber-300' : 'text-[#14532D]';

  return (
    <span className="inline-flex items-center gap-3 shrink-0">
      <svg
        width="38"
        height="38"
        viewBox="0 0 64 64"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="shrink-0"
      >
        <rect
          width="64"
          height="64"
          rx="12"
          fill={variant === 'dark' ? '#132F54' : '#0B1F3A'}
        />
        <path
          d="M12 31L32 14L52 31"
          stroke="#D97706"
          strokeWidth="4"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M18 29V48H46V29"
          stroke="#FFFFFF"
          strokeWidth="3.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <rect
          x="26"
          y="34"
          width="12"
          height="14"
          rx="1.5"
          fill="#14532D"
          stroke="#F59E0B"
          strokeWidth="2"
        />
      </svg>

      {compact ? (
        <span
          className={`font-display text-base sm:text-lg font-bold tracking-tight whitespace-nowrap ${titleColor}`}
        >
          CM GLOBAL REALTORS LTD
        </span>
      ) : (
        <span className="flex flex-col leading-tight">
          <span
            className={`font-display text-base sm:text-lg font-bold tracking-tight whitespace-nowrap ${titleColor}`}
          >
            CM GLOBAL REALTORS LTD
          </span>
          <span
            className={`text-[11px] font-semibold tracking-[0.18em] whitespace-nowrap ${sloganColor}`}
          >
            FROM VISION TO VALUE
          </span>
        </span>
      )}
    </span>
  );
}
