import { COMPANY_IMAGES, COMPANY_INFO } from '../data/companyData';

interface BrandLogoProps {
  variant?: 'light' | 'dark';
  compact?: boolean;
  size?: 'sm' | 'md' | 'lg';
}

export function BrandLogo({
  variant = 'light',
  compact = false,
  size = 'md',
}: BrandLogoProps) {
  const titleColor = variant === 'dark' ? 'text-white' : 'text-[#0B1F3A]';
  const sloganColor = variant === 'dark' ? 'text-amber-300' : 'text-[#14532D]';

  const imgHeightClass =
    size === 'lg'
      ? 'h-16 sm:h-20 w-auto'
      : size === 'sm'
      ? 'h-9 sm:h-10 w-auto'
      : 'h-10 sm:h-12 w-auto';

  return (
    <span className="inline-flex items-center gap-3 shrink-0">
      <span
        className={`inline-flex items-center justify-center rounded-lg bg-white overflow-hidden shrink-0 ${
          variant === 'dark'
            ? 'p-1 border border-white/20 shadow-sm'
            : 'p-0.5 border border-slate-200'
        }`}
      >
        <img
          src={COMPANY_IMAGES.officialLogo}
          alt={`${COMPANY_INFO.name} Official Logo`}
          decoding="async"
          referrerPolicy="no-referrer"
          className={`${imgHeightClass} object-contain block`}
        />
      </span>

      {compact ? (
        <span
          className={`font-display text-sm sm:text-base lg:text-lg font-bold tracking-tight whitespace-nowrap ${titleColor}`}
        >
          {COMPANY_INFO.name}
        </span>
      ) : (
        <span className="flex flex-col leading-tight">
          <span
            className={`font-display text-base sm:text-lg font-bold tracking-tight whitespace-nowrap ${titleColor}`}
          >
            {COMPANY_INFO.name}
          </span>
          <span
            className={`text-[11px] font-semibold tracking-[0.18em] whitespace-nowrap ${sloganColor}`}
          >
            {COMPANY_INFO.slogan}
          </span>
        </span>
      )}
    </span>
  );
}
