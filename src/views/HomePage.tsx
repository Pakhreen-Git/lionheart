'use client';

import React, { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { AntiMetalButton } from '../components/AntiMetalButton';
import { EnquirySection } from '../components/EnquirySection';
import { FaqAccordion } from '../components/FaqAccordion';
import { HeroInteractiveBackground } from '../components/HeroInteractiveBackground';
import { LogoMarquee, TextMarquee } from '../components/Marquee';
import { ProofBar } from '../components/ProofBar';
import { RadialDotField } from '../components/RadialDotField';
import { StepsSection } from '../components/StepsSection';
import { UrgentBand } from '../components/UrgentBand';
import {
  CLIENT_LOGOS,
  DIVISIONS,
  GALLERY_PHOTOS,
  HOME_FAQS,
  TESTIMONIALS,
} from '../data/siteData';

function PickerIcon({ icon }: { icon: 'shield' | 'document' | 'search' | 'vehicle' }) {
  if (icon === 'shield') {
    return (
      <svg className="w-[20px] h-[20px]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z" />
      </svg>
    );
  }
  if (icon === 'document') {
    return (
      <svg className="w-[20px] h-[20px]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M5 3h14v18l-3-2-2 2-2-2-2 2-2-2-3 2z" />
        <path d="M9 8h6M9 12h6" />
      </svg>
    );
  }
  if (icon === 'search') {
    return (
      <svg className="w-[20px] h-[20px]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <circle cx="11" cy="11" r="7" />
        <path d="M20 20l-4-4" />
      </svg>
    );
  }
  return (
    <svg className="w-[20px] h-[20px]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M5 17h14M3 17v-5l2-5h14l2 5v5" />
      <circle cx="7.5" cy="17" r="1.5" />
      <circle cx="16.5" cy="17" r="1.5" />
    </svg>
  );
}

function OnTheJobVideo() {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [isPaused, setIsPaused] = useState(true);
  const manualPauseRef = useRef(false);
  const stoppingRef = useRef(false);

  useEffect(() => {
    const v = videoRef.current;
    if (!v) return;

    const motionMq = window.matchMedia('(prefers-reduced-motion: reduce)');
    let visible = false;

    const update = () => {
      if (!visible || document.hidden) {
        if (!v.paused) {
          stoppingRef.current = true;
          v.pause();
        }
        return;
      }
      if (!manualPauseRef.current && !motionMq.matches && v.muted) {
        v.play().catch(() => {});
      }
    };

    const onPlay = () => {
      manualPauseRef.current = false;
      setIsPaused(false);
    };
    const onPause = () => {
      if (!stoppingRef.current) {
        manualPauseRef.current = true;
      }
      stoppingRef.current = false;
      setIsPaused(true);
    };

    v.addEventListener('play', onPlay);
    v.addEventListener('pause', onPause);
    document.addEventListener('visibilitychange', update);
    const onMotionChange = () => {
      if (motionMq.matches) v.pause();
    };
    motionMq.addEventListener('change', onMotionChange);

    const observer = new IntersectionObserver(
      ([entry]) => {
        visible = entry.intersectionRatio >= 0.35;
        update();
      },
      { threshold: [0, 0.35] }
    );
    observer.observe(v);

    return () => {
      observer.disconnect();
      v.removeEventListener('play', onPlay);
      v.removeEventListener('pause', onPause);
      document.removeEventListener('visibilitychange', update);
      motionMq.removeEventListener('change', onMotionChange);
    };
  }, []);

  const togglePlay = () => {
    const v = videoRef.current;
    if (!v) return;
    if (v.paused) {
      v.play().catch(() => {});
    } else {
      v.pause();
    }
  };

  return (
    <div className="relative w-full max-w-[640px] bg-[#0a0a0b] mx-auto overflow-hidden">
      <video
        ref={videoRef}
        src="/assets/lionheart/on-the-job.mov"
        poster="/assets/lionheart/photos-venue-door-team-kong-1020x1024.jpg"
        playsInline
        muted
        loop
        preload="metadata"
        controlsList="nodownload"
        tabIndex={0}
        role="button"
        aria-label={`${isPaused ? 'Play' : 'Pause'} Dunamis Security on the job`}
        onClick={togglePlay}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            if (!e.repeat) togglePlay();
          }
        }}
        className="block w-full h-auto aspect-[20/11] object-contain cursor-pointer focus-visible:outline-[3px] focus-visible:outline-[#e10a14] focus-visible:outline-offset-[3px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-black/25"
      />
    </div>
  );
}

export function HomePage() {
  const heroRef = useRef<HTMLElement | null>(null);

  return (
    <>
      {/* 1. HERO SECTION (Dark, slow-motion video + WebGL kinetic bump/wave & cursor brighten + architectural square grid) */}
      <section
        ref={heroRef}
        className="relative min-h-svh md:min-h-dvh bg-[#0A0A0B] text-white overflow-hidden flex flex-col justify-between pt-[106px] md:pt-[clamp(140px,16vh,170px)]"
      >
        <HeroInteractiveBackground sectionRef={heroRef} />

        {/* Center Hero Copy & CTAs */}
        <div className="relative z-10 flex-1 flex flex-col items-center justify-center text-center px-[var(--lh-edge)] py-[24px] md:py-[32px] gap-[14px] md:gap-[clamp(14px,calc(5vh-20px),28px)]">
          {/* PSPLA Licensed badge */}
          <span className="inline-block border border-[rgba(216,216,216,0.35)] bg-[rgba(10,10,11,0.45)] px-[16px] py-[10px] font-medium text-[15px] leading-none text-white">
            PSPLA licensed
          </span>

          {/* Giant Display H1 */}
          <h1 className="font-display font-extrabold lh-stretch text-[clamp(52px,min(10vw,15vh),168px)] leading-[0.88] tracking-[-0.015em] text-white m-0">
            Trouble,
            <br />
            handled.
          </h1>

          {/* Lead Copy */}
          <p className="text-[16px] md:text-[clamp(18px,1.5vw,21px)] leading-[1.45] md:leading-[1.55] text-[#D8D8D8] max-w-[52ch] mx-auto m-0">
            Protection, asset recovery, investigations and executive transport. One licensed
            Auckland team, led by a former NZ Police officer.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-wrap items-center justify-center gap-[10px] md:gap-[14px] w-full sm:w-auto pt-1">
            <AntiMetalButton href="#enquire">Get a free quote</AntiMetalButton>
            <AntiMetalButton href="tel:0800386267" variant="ghost">
              Call 0800 386 267
            </AntiMetalButton>
          </div>
        </div>

        {/* Bottom 4-Tile Service Picker Bar */}
        <div className="relative z-10 w-full border-y border-[rgba(216,216,216,0.14)] bg-[rgba(10,10,11,0.6)] backdrop-blur-[10px]">
          <div className="lh-container grid grid-cols-2 lg:grid-cols-4">
            {DIVISIONS.map((div, idx) => (
              <Link
                key={div.slug}
                href={`/${div.slug}/`}
                className={`group lh-wipe lh-wipe-dark lh-pk-wipe relative flex items-start lg:items-center gap-[12px] xl:gap-[16px] px-[12px] py-[12px] sm:px-[20px] sm:py-[20px] lg:py-[clamp(14px,calc(4vh-14px),24px)] text-left text-white no-underline border-[rgba(216,216,216,0.14)] ${
                  idx < 2 ? 'border-b lg:border-b-0' : ''
                } ${idx % 2 === 0 ? 'border-r' : 'lg:border-r'} ${
                  idx === 3 ? 'lg:border-r-0' : ''
                } focus-visible:outline-2 focus-visible:outline-white focus-visible:outline-offset-[-2px]`}
              >
                <span className="hidden md:grid place-items-center w-[44px] h-[44px] shrink-0 border border-white/35 text-white transition-colors duration-150 group-hover:bg-[#E10A14] group-hover:border-[#E10A14]">
                  <PickerIcon icon={div.icon} />
                </span>
                <span className="flex-1 min-w-0 flex flex-col gap-[4px]">
                  <span className="font-display font-bold text-[16px] md:text-[19px] leading-[1.2] text-white">
                    {div.shortName}
                  </span>
                  <span className="text-[13px] md:text-[13.5px] leading-[1.4] text-[#a8a8ad]">
                    {div.tagline}
                  </span>
                </span>
                <svg
                  className="hidden md:block w-[20px] h-[20px] shrink-0 text-white transition-transform duration-150 group-hover:translate-x-[4px]"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M5 12h14M13 6l6 6-6 6" />
                </svg>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* RED MARQUEE 1 */}
      <TextMarquee
        words={['Protection', 'Recovery', 'Investigations', 'Transport']}
        variant="red"
      />

      {/* 2. ENQUIRY / CTA SECTION (Light — alternating even section) */}
      <EnquirySection tone="light" compactHomeSpacing />

      {/* 3. PROOF STATS BAR (Dark — alternating odd section) */}
      <ProofBar tone="dark" />

      {/* 4. FOUR DIVISIONS (Light — alternating even section) */}
      <RadialDotField
        tone="light"
        className="bg-[#F2F1EE] text-[#161618] px-[var(--lh-edge)]"
      >
        <div className="lh-container py-[var(--lh-space)] flex flex-col gap-[calc(var(--lh-block)+16px)]">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-[16px] md:gap-[24px]">
            <h2 className="font-display font-extrabold lh-stretch text-[clamp(34px,4.6vw,64px)] leading-none tracking-[-0.01em] text-[#101012] m-0">
              Four divisions. One team.
            </h2>
            <p className="text-[17px] leading-[1.5] text-[#39393e] max-w-[44ch] m-0">
              Pick the help you need. Every division is licensed, local and answers 24/7.
            </p>
          </div>

          <div className="border-t border-[rgba(10,10,11,0.16)]">
            {DIVISIONS.map((div) => (
              <Link
                key={div.slug}
                href={`/${div.slug}/`}
                className="group lh-wipe lh-wipe-light lh-wipe-edge flex items-start sm:items-center gap-[18px] sm:gap-[28px] py-[28px] sm:py-[36px] px-[16px] sm:px-[28px] border-b border-[rgba(10,10,11,0.16)] text-inherit no-underline focus-visible:outline-2 focus-visible:outline-[#ac1019] focus-visible:outline-offset-[-2px]"
              >
                <span className="inline-grid place-items-center min-w-[40px] h-[36px] px-2 bg-[#E10A14] text-white font-display font-bold text-[15px] tabular-nums transition-transform duration-300 group-hover:translate-x-[6px] shrink-0">
                  {div.number}
                </span>

                <div className="flex-1 min-w-0 transition-transform duration-300 group-hover:translate-x-[10px]">
                  <h3 className="font-display font-extrabold text-[clamp(24px,3vw,40px)] leading-[1.1] text-[#101012] m-0">
                    {div.name}
                  </h3>
                  <p className="text-[17px] leading-[1.5] text-[#39393e] mt-2 mb-0">
                    {div.tagline}
                  </p>
                  <p className="text-[15px] leading-[1.5] text-[#5c5c63] mt-[6px] mb-0">
                    {div.summaryLine}
                  </p>
                </div>

                <span
                  aria-hidden="true"
                  className="hidden sm:grid place-items-center w-[48px] h-[48px] shrink-0 border border-[#aaa] text-[#121214] transition-colors duration-200 group-hover:bg-[#E10A14] group-hover:border-[#E10A14] group-hover:text-white"
                >
                  <svg
                    width="20"
                    height="20"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="transition-transform duration-200 group-hover:translate-x-[3px]"
                  >
                    <path d="M5 12h14M13 6l6 6-6 6" />
                  </svg>
                </span>
              </Link>
            ))}
          </div>
        </div>
      </RadialDotField>

      {/* 5. ON THE JOB — Video + 6-Photo Gallery (Dark — alternating odd section) */}
      <RadialDotField
        tone="dark"
        className="bg-[#0A0A0B] text-white px-[var(--lh-edge)] border-t border-[rgba(216,216,216,0.14)]"
      >
        <div className="lh-container py-[var(--lh-space)] grid grid-cols-1 md:grid-cols-[minmax(0,1fr)_minmax(0,1.12fr)] items-center gap-y-[var(--lh-block)] md:gap-x-[5%]">
          {/* Left Header */}
          <div className="flex flex-col items-start gap-[18px]">
            <h2 className="font-display font-extrabold lh-stretch text-[clamp(34px,4.6vw,64px)] leading-none tracking-[-0.01em] text-white m-0">
              On the job.
            </h2>
            <p className="text-[18px] leading-[1.5] text-[#A6A6AA] max-w-[44ch] m-0">
              Real Dunamis people, real Auckland sites.
            </p>
          </div>

          {/* Right Video */}
          <OnTheJobVideo />

          {/* Full-width 6-photo gallery */}
          <div className="md:col-span-2 grid grid-cols-2 md:grid-cols-3 gap-[12px]">
            {GALLERY_PHOTOS.map((photo) => (
              <div key={photo.src} className="overflow-hidden bg-[#141416]">
                <img
                  src={photo.src}
                  alt={photo.alt}
                  loading="lazy"
                  decoding="async"
                  className="lh-photo block w-full aspect-[4/5] object-cover"
                />
              </div>
            ))}
          </div>
        </div>
      </RadialDotField>

      {/* 6. TRUSTED BY AUCKLAND VENUES — Client Logo Marquee (Light — alternating even section) */}
      <RadialDotField
        tone="light"
        className="bg-[#F2F1EE] text-[#161618]"
      >
        <div className="py-[var(--lh-space)] flex flex-col gap-[var(--lh-block)]">
          <div className="px-[var(--lh-edge)]">
            <div className="lh-container flex flex-col md:flex-row md:items-end justify-between gap-[16px] md:gap-[24px]">
              <h2 className="font-display font-extrabold lh-stretch text-[clamp(34px,4.6vw,64px)] leading-none tracking-[-0.01em] text-[#101012] m-0 xl:whitespace-nowrap">
                Trusted by Auckland venues.
              </h2>
              <p className="text-[17px] leading-[1.5] text-[#39393e] max-w-[44ch] m-0">
                Bars, restaurants and venues we protect.
              </p>
            </div>
          </div>

          <LogoMarquee logos={CLIENT_LOGOS} onLight />
        </div>
      </RadialDotField>

      {/* 7. WHY DUNAMIS (Dark — alternating odd section) */}
      <RadialDotField
        tone="dark"
        className="bg-[#0A0A0B] text-white px-[var(--lh-edge)] border-t border-[rgba(216,216,216,0.14)]"
      >
        <div className="lh-container py-[var(--lh-space)] flex flex-col gap-[var(--lh-block)]">
          {/* Top row with About us CTA */}
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-[24px]">
            <div className="flex flex-col gap-[12px]">
              <h2 className="font-display font-extrabold lh-stretch text-[clamp(34px,4.6vw,64px)] leading-none tracking-[-0.01em] text-white m-0">
                Why Dunamis.
              </h2>
              <p className="text-[18px] leading-[1.5] text-[#D8D8D8] max-w-[44ch] m-0">
                Proof, not promises. Here’s what sets our team apart.
              </p>
            </div>
            <div className="shrink-0">
              <AntiMetalButton href="/about/">About us</AntiMetalButton>
            </div>
          </div>

          {/* 2-Column Split: Portrait Left + 3 Reasons Right */}
          <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] gap-[32px] lg:gap-[56px] items-start">
            <div className="lg:sticky lg:top-[110px] overflow-hidden bg-[#141416]">
              <img
                src="/assets/lionheart/team-director-portrait-868x1024.jpg"
                alt="Seumanu Isaiah Matāfai — Founder and Director of Dunamis"
                loading="lazy"
                decoding="async"
                className="lh-photo block w-full aspect-[4/5] object-cover"
              />
            </div>

            <div className="flex flex-col">
              <div className="border-t border-[#444] pt-[32px] pb-[40px] flex flex-col gap-[12px]">
                <h3 className="font-display font-bold text-[clamp(22px,2vw,28px)] leading-[1.15] text-white m-0">
                  Led by former NZ Police
                </h3>
                <p className="text-[17px] leading-[1.6] text-[#D8D8D8] m-0">
                  Founder and Director Seumanu Isaiah Matāfai served with NZ Police before starting
                  Dunamis. That experience shapes how we plan, act and report.
                </p>
              </div>

              <div className="border-t border-[#444] pt-[32px] pb-[40px] flex flex-col gap-[12px]">
                <h3 className="font-display font-bold text-[clamp(22px,2vw,28px)] leading-[1.15] text-white m-0">
                  One call covers everything
                </h3>
                <p className="text-[17px] leading-[1.6] text-[#D8D8D8] m-0">
                  Guarding, recoveries, investigations and transport under one roof. One team, one
                  point of contact.
                </p>
              </div>

              <div className="border-t border-[#444] pt-[32px] pb-[40px] flex flex-col gap-[12px]">
                <h3 className="font-display font-bold text-[clamp(22px,2vw,28px)] leading-[1.15] text-white m-0">
                  Pacific values, local team
                </h3>
                <p className="text-[17px] leading-[1.6] text-[#D8D8D8] m-0">
                  Kaitiakitanga and Tautua: we look after people and serve our community. Our team
                  lives and works in Auckland.
                </p>
              </div>
            </div>
          </div>
        </div>
      </RadialDotField>

      {/* 8. HOW IT WORKS (Light — alternating even section) */}
      <StepsSection tone="light" />

      {/* DARK MARQUEE 2 */}
      <TextMarquee
        words={['Licensed', 'Discreet', '24/7', 'Auckland', 'Ex-Police led']}
        variant="dark"
      />

      {/* 9. TESTIMONIALS (Dark — alternating odd section) */}
      <RadialDotField
        tone="dark"
        className="bg-[#0A0A0B] text-white px-[var(--lh-edge)]"
      >
        <div className="lh-container py-[var(--lh-space)] flex flex-col gap-[var(--lh-block)]">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-[16px] md:gap-[24px]">
            <h2 className="font-display font-extrabold lh-stretch text-[clamp(34px,4.6vw,64px)] leading-none tracking-[-0.01em] text-white m-0">
              Testimonials.
            </h2>
            <p className="text-[17px] leading-[1.5] text-[#A6A6AA] m-0">
              From the team and clients of{' '}
              <a
                href="https://www.dunamissecurity.co.nz/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#FF5A5F] hover:underline"
              >
                Dunamis Security
              </a>
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 border-t border-l border-[rgba(216,216,216,0.14)]">
            {TESTIMONIALS.map((t) => (
              <div
                key={t.author}
                className="lh-wipe lh-wipe-dark lh-wipe-edge bg-[rgba(10,10,11,0.7)] p-[var(--lh-inset)] border-r border-b border-[rgba(216,216,216,0.14)] flex flex-col gap-[16px] min-h-[210px]"
              >
                <p className="text-[19px] leading-[1.55] text-white m-0">{t.quote}</p>
                <div className="mt-auto pt-4 flex flex-col gap-1">
                  <span className="font-display font-bold text-[13px] tracking-[0.14em] uppercase text-white">
                    {t.author}
                  </span>
                  <span className="text-[15px] text-[#A6A6AA]">{t.role}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </RadialDotField>

      {/* RED CALLOUT BAND */}
      <UrgentBand />

      {/* 10. QUESTIONS, ANSWERED (Light — alternating even section) */}
      <FaqAccordion
        heading="Questions, answered."
        subheading="Still unsure? Call 0800 386 267."
        items={HOME_FAQS}
        tone="light"
      />
    </>
  );
}
