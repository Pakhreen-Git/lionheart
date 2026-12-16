import React from 'react';
import { RadialDotField } from './RadialDotField';

export function UrgentBand() {
  return (
    <RadialDotField
      tone="red"
      className="bg-[#E10A14] text-white px-[var(--lh-edge)]"
    >
      <div className="lh-container py-[var(--lh-block)] md:py-[56px] flex flex-col lg:flex-row lg:items-center justify-between gap-[24px] lg:gap-[48px]">
        <div className="flex flex-col gap-[10px]">
          <h2 className="font-display font-extrabold lh-stretch text-[clamp(32px,4.4vw,56px)] leading-none tracking-[-0.01em] text-white m-0">
            Something happening now?
          </h2>
          <p className="text-[18px] leading-[1.5] text-white/95 m-0">
            Our 24/7 line is answered by a licensed team member.
          </p>
        </div>

        <a
          href="tel:0800386267"
          className="font-display font-extrabold lh-stretch text-[clamp(40px,6vw,84px)] leading-none text-white hover:opacity-90 tabular-nums whitespace-nowrap transition-opacity shrink-0"
        >
          0800 386 267
        </a>
      </div>
    </RadialDotField>
  );
}
