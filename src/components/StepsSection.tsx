'use client';

import React from 'react';
import { motion } from 'motion/react';
import { HOW_IT_WORKS_STEPS } from '../data/siteData';
import { RadialDotField } from './RadialDotField';

interface StepsSectionProps {
  tone?: 'light' | 'dark';
}

export function StepsSection({ tone = 'light' }: StepsSectionProps) {
  const isLight = tone === 'light';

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
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-[16px] md:gap-[24px]">
          <h2
            className={`font-display font-extrabold lh-stretch text-[clamp(34px,4.6vw,64px)] leading-none tracking-[-0.01em] m-0 ${
              isLight ? 'text-[#101012]' : 'text-white'
            }`}
          >
            How it works.
          </h2>
          <p
            className={`text-[17px] leading-[1.5] max-w-[44ch] m-0 ${
              isLight ? 'text-[#39393e]' : 'text-[#A6A6AA]'
            }`}
          >
            Three steps. No jargon, no surprises.
          </p>
        </div>

        {/* 3-Step Grid with Animated Red Top Rule */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-[32px] md:gap-[40px]">
          {HOW_IT_WORKS_STEPS.map((item, idx) => (
            <div key={item.step} className="relative pt-[24px] flex flex-col gap-[12px]">
              <motion.div
                initial={{ scaleX: 0 }}
                whileInView={{ scaleX: 1 }}
                viewport={{ once: true, amount: 0.4 }}
                transition={{
                  duration: 0.65,
                  delay: idx * 0.12,
                  ease: [0.2, 0.7, 0.2, 1],
                }}
                style={{ transformOrigin: 'left center' }}
                className="absolute top-0 left-0 right-0 h-[3px] bg-[#E10A14]"
              />
              <span className="font-display font-bold text-[13px] tracking-[0.14em] uppercase text-[#E10A14]">
                {item.step}
              </span>
              <h3
                className={`font-display font-bold text-[clamp(22px,2vw,28px)] leading-[1.15] m-0 ${
                  isLight ? 'text-[#101012]' : 'text-white'
                }`}
              >
                {item.title}
              </h3>
              <p
                className={`text-[16px] leading-[1.6] m-0 ${
                  isLight ? 'text-[#39393e]' : 'text-[#D8D8D8]'
                }`}
              >
                {item.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </RadialDotField>
  );
}
