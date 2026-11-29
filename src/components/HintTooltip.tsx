import type { ReactNode } from 'react';

interface HintTooltipProps {
  hint: string;
  side?: 'top' | 'bottom';
  align?: 'left' | 'center' | 'right';
  children: ReactNode;
}

export function HintTooltip({
  hint,
  side = 'bottom',
  align = 'center',
  children,
}: HintTooltipProps) {
  const verticalPos = side === 'top' ? 'bottom-full mb-2' : 'top-full mt-2';
  const horizontalPos =
    align === 'left'
      ? 'left-0'
      : align === 'right'
        ? 'right-0'
        : 'left-1/2 -translate-x-1/2';

  return (
    <span className="relative inline-flex group/hint">
      {children}
      <span
        role="tooltip"
        className={`pointer-events-none hidden sm:block absolute ${verticalPos} ${horizontalPos} z-50 w-max max-w-[230px] rounded-xl border border-[#3A312C] bg-[#1F1A17] px-3 py-2 text-[11.5px] font-normal leading-snug text-[#FFFEFA] shadow-lg opacity-0 group-hover/hint:opacity-100 group-has-[:focus-visible]/hint:opacity-100 transition-opacity duration-150 delay-75`}
      >
        {hint}
      </span>
    </span>
  );
}
