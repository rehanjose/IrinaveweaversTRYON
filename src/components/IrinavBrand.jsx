import React from 'react';

/**
 * Official IRINAV WEAVERS Logo & Brand Elements
 * Faithfully follows the 2026 Irinav Weavers Brand Guidelines:
 * - Symbol: continuous loom-thread 'iw' mark (lowercase i + flowing w)
 * - Wordmark: IRiNAV WEAVERS (with signature dotted 'i')
 * - Colours: Irinav Maroon (#75191A) on Loom Cream, or Loom Cream (#F6EFDA) on Maroon/Dark
 * - Kara Border: full-width woven mundu border along the foot of pages
 */

export function IrinavSymbol({ variant = 'maroon', className = 'h-8 w-auto' }) {
  const fill = variant === 'cream' ? '#F6EFDA' : variant === 'white' ? '#FFFFFF' : '#75191A';

  return (
    <svg
      viewBox="0 0 220 96"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-label="Irinav Weavers symbol"
    >
      {/* Tilted oval dot of the 'i' */}
      <ellipse
        cx="27"
        cy="23"
        rx="16.5"
        ry="19.5"
        transform="rotate(-16 27 23)"
        fill={fill}
      />
      {/* Stem of the 'i' sweeping right into a loom-thread curve */}
      <path
        d="M17.5 47.5C27.5 47.5 36.5 43.5 43.2 37.8L57.5 67.5C61.5 75.8 68.5 79.2 76.2 78.2C82.4 77.4 86.2 74.2 88.8 70.5C84.2 81.8 73.8 89.2 59.5 89.2C43.5 89.2 33.8 80.2 26.8 65.5L17.5 47.5Z"
        fill={fill}
      />
      {/* Continuous flowing 'w' ribbon (two broad loom loops + fine upward tail) */}
      <path
        d="M59.2 26.5H77.2C85.5 26.5 92.2 31.8 96.5 41.2L108.8 68.2C112.5 76.2 118.2 79.5 124.8 78.5C130.2 77.6 134.5 74.5 137.2 70.2L118.5 26.5H136.5C144.8 26.5 151.5 31.8 155.8 41.2L168.5 68.5C172.2 76.2 178.0 79.5 184.2 78.0C190.2 76.5 194.2 71.2 197.5 63.5L210.2 32.0L216.2 26.5H208.2L193.5 63.2C187.8 77.5 177.2 89.2 160.2 89.2C146.5 89.2 137.5 82.8 131.8 72.2C126.2 82.8 116.5 89.2 102.2 89.2C87.2 89.2 77.5 81.0 71.2 66.8L59.2 26.5Z"
        fill={fill}
      />
    </svg>
  );
}

export function IrinavLogo({ variant = 'maroon', size = 'md', showSubtitle = false }) {
  const textColor =
    variant === 'cream'
      ? 'text-[#F6EFDA]'
      : variant === 'white'
      ? 'text-white'
      : 'text-[#75191A]';
  const dotBg =
    variant === 'cream'
      ? 'bg-[#F6EFDA]'
      : variant === 'white'
      ? 'bg-white'
      : 'bg-[#75191A]';

  const symbolH = size === 'sm' ? 'h-6' : size === 'lg' ? 'h-10' : 'h-7';
  const wordSize = size === 'sm' ? 'text-[10px]' : size === 'lg' ? 'text-xs' : 'text-[11px]';

  return (
    <div className="inline-flex flex-col items-center select-none">
      <IrinavSymbol variant={variant} className={`${symbolH} w-auto`} />
      <div
        className={`mt-1 flex items-center font-brand-sans ${wordSize} font-medium tracking-[0.24em] leading-none ${textColor}`}
      >
        <span>IR</span>
        <span className="relative inline-flex flex-col items-center mx-[1px]">
          <span className={`h-[3px] w-[3px] rounded-full mb-[1.5px] ${dotBg}`} />
          <span className="leading-none">I</span>
        </span>
        <span>NAV WEAVERS</span>
      </div>
      {showSubtitle && (
        <span className="mt-1 text-[10px] tracking-wide text-[#262624]/60">
          Handwoven in Irinave, Kannur
        </span>
      )}
    </div>
  );
}

/**
 * Official Kara Border (Page 29 of Brand Guidelines)
 * Full-width maroon band edged with fine kasavu gold lines along the foot of pages.
 */
export function KaraBorder({ variant = 'light' }) {
  if (variant === 'maroon') {
    return (
      <div className="w-full shrink-0" aria-hidden="true">
        <div className="h-[1.5px] w-full bg-[#BE9641]" />
        <div className="h-[2px] w-full bg-[#75191A]" />
        <div className="h-[7px] w-full bg-[#F6EFDA]" />
        <div className="h-[2.5px] w-full bg-[#75191A]" />
        <div className="h-[1.5px] w-full bg-[#BE9641]" />
        <div className="h-[4px] w-full bg-[#75191A]" />
      </div>
    );
  }

  return (
    <div className="w-full shrink-0" aria-hidden="true">
      <div className="h-[1.5px] w-full bg-[#BE9641]" />
      <div className="h-[2px] w-full bg-[#F6EFDA]" />
      <div className="h-[8px] w-full bg-[#75191A]" />
      <div className="h-[2.5px] w-full bg-[#F6EFDA]" />
      <div className="h-[1.5px] w-full bg-[#BE9641]" />
      <div className="h-[3.5px] w-full bg-[#75191A]" />
    </div>
  );
}
