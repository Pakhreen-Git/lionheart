'use client';

import React, { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import type { FaqItem } from '../data/siteData';
import { RadialDotField } from './RadialDotField';

interface FaqAccordionProps {
  heading: string;
  subheading?: string;
  items: readonly FaqItem[];
  tone?: 'light' | 'dark';
}

export function FaqAccordion({
  heading,
  subheading = 'Still unsure? Call 0800 386 267.',
  items,
  tone = 'light',
}: FaqAccordionProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const isLight = tone === 'light';
  const borderClass = isLight
    ? 'border-[rgba(10,10,11,0.16)]'
    : 'border-[rgba(216,216,216,0.14)]';

  return (
    <RadialDotField
      tone={tone}
      className={`${
        isLight
          ? 'bg-[#F2F1EE] text-[#161618]'
          : 'bg-[#0A0A0B] text-white border-t border-[rgba(216,216,216,0.14)]'
      } px-[var(--lh-edge)]`}
    >
      <div className="lh-container py-[var(--lh-space)] flex flex-col gap-[var(--lh-block)]">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-[16px] md:gap-[24px]">
          <h2
            className={`font-display font-extrabold lh-stretch text-[clamp(34px,4.6vw,64px)] leading-none tracking-[-0.01em] m-0 ${
              isLight ? 'text-[#101012]' : 'text-white'
            }`}
          >
            {heading}
          </h2>
          <p
            className={`text-[17px] leading-[1.5] max-w-[44ch] m-0 ${
              isLight ? 'text-[#39393e]' : 'text-[#A6A6AA]'
            }`}
          >
            {subheading}
          </p>
        </div>

        <div className={`border-t ${borderClass}`}>
          {items.map((item, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div key={item.q} className={`border-b ${borderClass}`}>
                <button
                  type="button"
                  aria-expanded={isOpen}
                  onClick={() => setOpenIndex(isOpen ? null : idx)}
                  className="w-full py-[24px] flex items-center justify-between gap-[24px] text-left cursor-pointer group focus-visible:outline-2 focus-visible:outline-[#E10A14] focus-visible:outline-offset-2"
                >
                  <span
                    className={`font-display font-bold text-[20px] leading-[1.3] transition-colors ${
                      isLight
                        ? 'text-[#101012] group-hover:text-[#E10A14]'
                        : 'text-white group-hover:text-[#FF5A5F]'
                    }`}
                  >
                    {item.q}
                  </span>
                  <span
                    aria-hidden="true"
                    className="shrink-0 w-[28px] h-[28px] grid place-items-center text-[#E10A14] font-display text-[24px] leading-none"
                  >
                    {isOpen ? '−' : '+'}
                  </span>
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.22, ease: [0.2, 0.7, 0.2, 1] }}
                      className="overflow-hidden"
                    >
                      <p
                        className={`pb-[24px] text-[16px] md:text-[17px] leading-[1.65] max-w-[760px] m-0 ${
                          isLight ? 'text-[#39393e]' : 'text-[#D8D8D8]'
                        }`}
                      >
                        {item.a}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </RadialDotField>
  );
}
