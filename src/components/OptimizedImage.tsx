import { useState } from 'react';
import { Building2 } from 'lucide-react';

interface OptimizedImageProps {
  src: string;
  alt: string;
  className?: string;
  lazy?: boolean;
  fallbackTitle?: string;
}

export function OptimizedImage({
  src,
  alt,
  className = 'w-full h-full object-cover',
  lazy = true,
  fallbackTitle = 'CM GLOBAL REALTORS LTD',
}: OptimizedImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        role="img"
        aria-label={alt}
        className="w-full h-full bg-gradient-to-br from-[#0B1F3A] via-[#132F54] to-[#14532D] flex flex-col items-center justify-center p-6 text-center text-white"
      >
        <Building2 className="w-10 h-10 text-[#F59E0B] mb-3" aria-hidden="true" />
        <p className="font-display text-base font-semibold tracking-wide">{fallbackTitle}</p>
        <p className="text-xs text-slate-300 mt-1">Illustrative Architectural View</p>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading={lazy ? 'lazy' : 'eager'}
      decoding="async"
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={className}
    />
  );
}
