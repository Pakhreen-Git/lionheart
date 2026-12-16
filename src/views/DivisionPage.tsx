import React from 'react';
import Link from 'next/link';
import { EnquirySection } from '../components/EnquirySection';
import { FaqAccordion } from '../components/FaqAccordion';
import { TextMarquee } from '../components/Marquee';
import { PageHero } from '../components/PageHero';
import { ProofBar } from '../components/ProofBar';
import { RadialDotField } from '../components/RadialDotField';
import { StepsSection } from '../components/StepsSection';
import { UrgentBand } from '../components/UrgentBand';
import type { DivisionData } from '../data/siteData';

interface DivisionPageProps {
  division: DivisionData;
}

export function DivisionPage({ division }: DivisionPageProps) {
  return (
    <>
      {/* 1. Page Hero (Dark) */}
      <PageHero
        breadcrumbs={[
          { label: 'Home', href: '/' },
          { label: division.name },
        ]}
        title={division.h1}
        lead={division.lead}
        primaryCtaLabel={division.heroBtn}
        primaryCtaHref="#enquire"
      />

      {/* Red Service Marquee */}
      <TextMarquee words={division.marqueeWords} variant="red" />

      {/* 2. Wide Editorial Photo Band (Light — even section) */}
      <RadialDotField
        tone="light"
        className="bg-[#F2F1EE] px-[var(--lh-edge)]"
      >
        <div className="lh-container py-[32px] md:py-[48px]">
          <div className="overflow-hidden bg-[#141416]">
            <img
              src={division.image}
              alt={division.name}
              decoding="async"
              className="lh-photo block w-full aspect-[21/9] max-h-[620px] object-cover"
            />
          </div>
        </div>
      </RadialDotField>

      {/* 3. What we do — Services Cards (Dark — odd section) */}
      <RadialDotField
        tone="dark"
        className="bg-[#0A0A0B] text-white px-[var(--lh-edge)] border-t border-[rgba(216,216,216,0.14)]"
      >
        <div className="lh-container py-[var(--lh-space)] flex flex-col gap-[var(--lh-block)]">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-[16px]">
            <h2 className="font-display font-extrabold lh-stretch text-[clamp(34px,4.6vw,64px)] leading-none tracking-[-0.01em] text-white m-0">
              What we do.
            </h2>
            <p className="text-[17px] leading-[1.5] text-[#A6A6AA] max-w-[44ch] m-0">
              Each service has its own page with the details.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 border-t border-l border-[rgba(216,216,216,0.14)]">
            {division.services.map((svc) => (
              <Link
                key={svc.href}
                href={svc.href}
                className="group lh-wipe lh-wipe-dark lh-wipe-edge p-[var(--lh-inset)] border-r border-b border-[rgba(216,216,216,0.14)] flex flex-col gap-[14px] text-white no-underline focus-visible:outline-2 focus-visible:outline-white focus-visible:outline-offset-[-2px]"
              >
                <h3 className="font-display font-bold text-[clamp(22px,2vw,26px)] leading-[1.15] text-white m-0">
                  {svc.title}
                </h3>
                <p className="text-[16px] leading-[1.55] text-[#A6A6AA] m-0">
                  {svc.desc}
                </p>
                <span className="mt-auto pt-3 font-display font-bold text-[13px] tracking-[0.12em] uppercase text-[#FF5A5F]">
                  Learn more →
                </span>
              </Link>
            ))}
          </div>
        </div>
      </RadialDotField>

      {/* 4. Who this is for — Tick List (Light — even section) */}
      <RadialDotField
        tone="light"
        className="bg-[#F2F1EE] text-[#161618] px-[var(--lh-edge)]"
      >
        <div className="lh-container py-[var(--lh-space)] flex flex-col gap-[var(--lh-block)]">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-[16px]">
            <h2 className="font-display font-extrabold lh-stretch text-[clamp(34px,4.6vw,64px)] leading-none tracking-[-0.01em] text-[#101012] m-0">
              Who this is for.
            </h2>
            <p className="text-[17px] leading-[1.5] text-[#39393e] max-w-[44ch] m-0">
              If any of these sound like you, we can help.
            </p>
          </div>

          <ul className="list-none m-0 p-0 border-t border-[rgba(10,10,11,0.16)]">
            {division.whoFor.map((item) => (
              <li
                key={item}
                className="flex items-center gap-[16px] py-[18px] border-b border-[rgba(10,10,11,0.16)] text-[19px] text-[#39393e]"
              >
                <svg
                  className="w-[18px] h-[18px] shrink-0 text-[#E10A14]"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M5 13l4 4L19 7" />
                </svg>
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </RadialDotField>

      {/* 5. How it works (Dark — odd section) */}
      <StepsSection tone="dark" />

      {/* 6. ProofBar (Light — even section) */}
      <ProofBar tone="light" />

      {/* Red Urgent Callout Band */}
      <UrgentBand />

      {/* 7. Common questions FAQ (Dark — odd section) */}
      <FaqAccordion
        heading="Common questions."
        subheading={division.faqSub}
        items={division.faqs}
        tone="dark"
      />

      {/* 8. Division Enquiry CTA (Light — even section) */}
      <EnquirySection
        tone="light"
        heading={division.ctaTitle}
        defaultService={division.selectedService}
      />

      {/* 9. Our other divisions (Dark — odd section) */}
      <RadialDotField
        tone="dark"
        className="bg-[#0A0A0B] text-white px-[var(--lh-edge)] border-t border-[rgba(216,216,216,0.14)]"
      >
        <div className="lh-container py-[var(--lh-space)] flex flex-col gap-[var(--lh-block)]">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-[16px]">
            <h2 className="font-display font-extrabold lh-stretch text-[clamp(34px,4.6vw,64px)] leading-none tracking-[-0.01em] text-white m-0">
              Our other divisions.
            </h2>
            <p className="text-[17px] leading-[1.5] text-[#A6A6AA] max-w-[44ch] m-0">
              One call covers all four.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 border-t border-l border-[rgba(216,216,216,0.14)]">
            {division.otherDivisions.map((other) => (
              <Link
                key={other.href}
                href={other.href}
                className="group lh-wipe lh-wipe-dark lh-wipe-edge p-[var(--lh-inset)] border-r border-b border-[rgba(216,216,216,0.14)] flex flex-col gap-[14px] text-white no-underline focus-visible:outline-2 focus-visible:outline-white focus-visible:outline-offset-[-2px]"
              >
                <h3 className="font-display font-bold text-[clamp(22px,2vw,26px)] leading-[1.15] text-white m-0">
                  {other.title}
                </h3>
                <p className="text-[16px] leading-[1.55] text-[#A6A6AA] m-0">
                  {other.desc}
                </p>
                <span className="mt-auto pt-3 font-display font-bold text-[13px] tracking-[0.12em] uppercase text-[#FF5A5F]">
                  See division →
                </span>
              </Link>
            ))}
          </div>
        </div>
      </RadialDotField>
    </>
  );
}
