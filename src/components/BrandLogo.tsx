import React from 'react';

interface BrandLogoProps {
  className?: string;
  compact?: boolean;
}

export const BrandLogoMark: React.FC<{ className?: string }> = ({ className = 'w-10 h-10' }) => (
  <svg
    viewBox="0 0 64 64"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    aria-hidden="true"
  >
    <circle cx="32" cy="32" r="30" fill="#F3C4DC" stroke="#E5A0C4" strokeWidth="2.5" />
    {/* Flowing hair strand forming an elegant letter A */}
    <path
      d="M32 11C24.5 21.5 19.5 36.5 17.5 49.5C20.5 45.5 24 41.5 27.5 39.5C28.8 33.8 30.2 28.2 32 23.2C33.8 28.2 35.2 33.8 36.5 39.5C40 41.5 43.5 45.5 46.5 49.5C44.5 36.5 39.5 21.5 32 11Z"
      fill="#9D174D"
    />
    {/* Soft silky crossbar wave */}
    <path
      d="M21 39.5C25.5 34.8 38.5 34.8 43 39.5"
      stroke="#BE185D"
      strokeWidth="2.4"
      strokeLinecap="round"
    />
    {/* Subtle secondary flowing curl */}
    <path
      d="M32 11C36.5 17 41.5 28 45.5 41.5"
      stroke="#E5A0C4"
      strokeWidth="1.4"
      strokeLinecap="round"
      opacity="0.7"
    />
  </svg>
);

export const BrandLogo: React.FC<BrandLogoProps> = ({ className = '', compact = false }) => {
  return (
    <a
      href="#top"
      className={`inline-flex items-center gap-1.5 sm:gap-2.5 min-w-0 shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#9D174D] focus-visible:ring-offset-2 rounded-full pr-1 ${className}`}
      aria-label="Adejorke Hair Beauty Lounge home"
    >
      <BrandLogoMark
        className={
          compact
            ? 'w-7 h-7 sm:w-9 sm:h-9 shrink-0'
            : 'w-10 h-10 shrink-0'
        }
      />
      <span
        className={`font-display font-semibold tracking-tight text-[#2B1B24] whitespace-nowrap shrink-0 ${
          compact ? 'text-[13.5px] min-[400px]:text-[15px] sm:text-xl' : 'text-lg sm:text-xl'
        }`}
      >
        Adejorke Hair <span className="text-[#9D174D]">Beauty Lounge</span>
      </span>
    </a>
  );
};
