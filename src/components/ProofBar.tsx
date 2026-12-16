import React from 'react';
import { PROOF_STATS } from '../data/siteData';
import { RadialDotField } from './RadialDotField';

interface ProofBarProps {
  tone?: 'dark' | 'light';
}

export function ProofBar({ tone = 'dark' }: ProofBarProps) {
  const isLight = tone === 'light';
  const borderClass = isLight
    ? 'border-[rgba(10,10,11,0.16)]'
    : 'border-[rgba(216,216,216,0.14)]';

  return (
    <RadialDotField
      tone={tone}
      className={`${
        isLight
          ? 'bg-[#F2F1EE] text-[#101012]'
          : 'bg-[#0A0A0B] text-white border-t border-[rgba(216,216,216,0.14)]'
      } px-[var(--lh-edge)]`}
    >
      <div className="lh-container py-[32px] md:py-[48px]">
        <div
          className={`grid grid-cols-2 lg:grid-cols-4 border ${borderClass}`}
        >
          {PROOF_STATS.map((stat, idx) => (
            <div
              key={stat.value}
              className={`px-[12px] sm:px-[20px] xl:px-[32px] py-[24px] md:py-[36px] flex flex-col gap-[8px] md:gap-[10px] min-w-0 ${
                idx < 2 ? `border-b lg:border-b-0 ${borderClass}` : ''
              } ${
                idx % 2 === 0 ? `border-r ${borderClass}` : 'lg:border-r'
              } ${idx === 3 ? 'lg:border-r-0' : ''} ${borderClass}`}
            >
              <span
                className={`font-display font-extrabold lh-stretch text-[clamp(26px,4vw,54px)] leading-none whitespace-nowrap tabular-nums ${
                  isLight ? 'text-[#101012]' : 'text-white'
                }`}
              >
                {stat.value}
              </span>
              <p
                className={`text-[14px] sm:text-[15px] leading-[1.45] m-0 ${
                  isLight ? 'text-[#39393e]' : 'text-[#A6A6AA]'
                }`}
              >
                {stat.label}
              </p>
            </div>
          ))}
        </div>
      </div>
    </RadialDotField>
  );
}
