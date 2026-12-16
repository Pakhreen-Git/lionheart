import React from 'react';
import { RadialDotField } from './RadialDotField';

interface TextMarqueeProps {
  words: readonly string[];
  variant?: 'red' | 'dark';
}

export function TextMarquee({ words, variant = 'red' }: TextMarqueeProps) {
  // Repeat enough times so -50% loop is seamless across ultra-wide monitors
  const halfSet = [...words, ...words, ...words];
  const fullSet = [...halfSet, ...halfSet];
  const isRed = variant === 'red';

  return (
    <RadialDotField
      as="div"
      tone={isRed ? 'red' : 'dark'}
      variant="marquee"
      className={`lh-marquee overflow-hidden ${
        isRed
          ? 'bg-[#E10A14] py-[22px]'
          : 'bg-[#0A0A0B] border-y border-[rgba(216,216,216,0.14)] py-[22px]'
      }`}
    >
      <div className="lh-mq-track" aria-hidden="true">
        {fullSet.map((word, idx) => (
          <React.Fragment key={`${word}-${idx}`}>
            <span
              className={`font-display font-extrabold lh-stretch text-[clamp(36px,5vw,72px)] leading-none uppercase whitespace-nowrap ${
                idx % 2 === 1 ? 'lh-marquee-outline' : 'text-white'
              }`}
            >
              {word}
            </span>
            <i
              className={`inline-block w-[14px] h-[14px] rotate-45 shrink-0 ${
                isRed ? 'bg-white' : 'bg-[#E10A14]'
              }`}
            />
          </React.Fragment>
        ))}
      </div>
    </RadialDotField>
  );
}

interface LogoItem {
  readonly name: string;
  readonly src: string;
}

interface LogoMarqueeProps {
  logos: readonly LogoItem[];
  onLight?: boolean;
}

export function LogoMarquee({ logos, onLight = true }: LogoMarqueeProps) {
  const repeated = [...logos, ...logos];

  return (
    <div
      className={`lh-marquee lh-mq-logos overflow-hidden border-y py-[28px] w-full ${
        onLight ? 'border-[rgba(10,10,11,0.16)]' : 'border-[rgba(216,216,216,0.14)]'
      }`}
    >
      <div className="lh-mq-track">
        {repeated.map((logo, idx) => (
          <img
            key={`${logo.name}-${idx}`}
            src={logo.src}
            alt={`${logo.name} logo`}
            loading="lazy"
            decoding="async"
            className={`h-[52px] md:h-[84px] w-auto object-contain transition-all duration-300 ${
              onLight
                ? 'grayscale brightness-[0.36] opacity-90 hover:grayscale-0 hover:brightness-100 hover:opacity-100'
                : 'grayscale brightness-[1.7] opacity-80 hover:grayscale-0 hover:brightness-100 hover:opacity-100'
            }`}
          />
        ))}
      </div>
    </div>
  );
}
