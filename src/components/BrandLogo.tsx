import { cn } from '../lib/utils';

type BrandLogoProps = {
  className?: string;
  markClassName?: string;
  textClassName?: string;
  compact?: boolean;
  inverted?: boolean;
};

export default function BrandLogo({
  className,
  markClassName,
  textClassName,
  compact = false,
  inverted = false,
}: BrandLogoProps) {
  return (
    <div className={cn('flex items-center gap-2.5', className)} aria-label="FitNaija">
      <svg
        viewBox="0 0 48 48"
        role="img"
        aria-hidden="true"
        className={cn('h-9 w-9 flex-shrink-0', markClassName)}
      >
        <rect width="48" height="48" rx="14" fill="#ff4a1c" />
        <path d="M11 34.5C16.5 39.5 31.6 39.5 37 34.5V15.5C31.7 10.6 16.3 10.6 11 15.5V34.5Z" fill="#1a1a1a" />
        <path
          d="M13.8 18.1C19 21.8 29 21.8 34.2 18.1M14.5 31.3C20.1 27.7 27.9 27.7 33.5 31.3"
          stroke="#e8e3d7"
          strokeWidth="2"
          strokeLinecap="round"
        />
        <path d="M19 16V32M19 16H29.5M19 23H27" stroke="#ff4a1c" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M30 16V32L20.5 16V32" stroke="#e8e3d7" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
        <circle cx="36" cy="12" r="3" fill="#e8e3d7" />
      </svg>
      {!compact && (
        <span
          className={cn(
            'font-serif text-xl font-bold tracking-normal',
            inverted ? 'text-[#e8e3d7]' : 'text-[#1a1a1a]',
            textClassName,
          )}
        >
          FitNaija
        </span>
      )}
    </div>
  );
}
