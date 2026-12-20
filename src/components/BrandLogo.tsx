import { STUDIO_CONFIG } from '../data/studioData';

interface BrandLogoProps {
  /** Desired rendered height of the SH monogram mark in pixels. */
  height?: number;
  variant?: 'light' | 'dark';
  className?: string;
}

/**
 * Renders the exact supplied SH monogram PNG without altering, redrawing,
 * or distorting its proportions. Crops only the empty vertical canvas padding
 * above/below the monogram band (y: 360..720 of 1080px, x: 0..880 of 1054px).
 */
export function BrandLogo({ height = 28, variant = 'light', className = '' }: BrandLogoProps) {
  const width = Math.round(height * (880 / 360));

  return (
    <span
      className={`relative inline-block overflow-hidden select-none shrink-0 ${className}`}
      style={{ width: `${width}px`, height: `${height}px` }}
    >
      <img
        src={STUDIO_CONFIG.logoPath}
        alt="Site Happens SH monogram logo"
        draggable={false}
        className={`absolute left-0 top-1/2 -translate-y-1/2 max-w-none h-auto pointer-events-none ${
          variant === 'light' ? 'invert mix-blend-screen' : 'mix-blend-multiply'
        }`}
        style={{ width: `${(1054 / 880) * 100}%` }}
      />
    </span>
  );
}
