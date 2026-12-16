import React from 'react';
import Link from 'next/link';
import { EnquirySection } from '../components/EnquirySection';
import { FaqAccordion } from '../components/FaqAccordion';
import { TextMarquee } from '../components/Marquee';
import { PageHero } from '../components/PageHero';
import { RadialDotField } from '../components/RadialDotField';
import { StepsSection } from '../components/StepsSection';
import { UrgentBand } from '../components/UrgentBand';
import type { ServiceDetailData } from '../data/siteData';

interface ServiceDetailPageProps {
  service: ServiceDetailData;
}

export function ServiceDetailPage({ service }: ServiceDetailPageProps) {
  return (
    <>
      {/* 1. Page Hero (Dark) */}
      <PageHero
        breadcrumbs={[
          { label: 'Home', href: '/' },
          { label: service.divisionName, href: `/${service.divisionSlug}/` },
          { label: service.shortTitle },
        ]}
        title={service.h1}
        lead={service.lead}
        primaryCtaLabel={service.heroBtn}
        primaryCtaHref="#enquire"
      />

      {/* Red Service Marquee */}
      <TextMarquee words={service.marqueeWords} variant="red" />

      {/* 2. What's included + Photo (Light — even section) */}
      <RadialDotField
        tone="light"
        className="bg-[#F2F1EE] text-[#161618] px-[var(--lh-edge)]"
      >
        <div className="lh-container py-[var(--lh-space)] grid grid-cols-1 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)] gap-[36px] lg:gap-[56px] items-center">
          <div className="flex flex-col gap-[24px]">
            <h2 className="font-display font-extrabold lh-stretch text-[clamp(34px,4.6vw,64px)] leading-none tracking-[-0.01em] text-[#101012] m-0">
              What’s included.
            </h2>

            <ul className="list-none m-0 p-0 border-t border-[rgba(10,10,11,0.16)]">
              {service.included.map((item) => (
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

          <div className="overflow-hidden bg-[#141416]">
            <img
              src={service.image}
              alt={service.h1}
              decoding="async"
              className="lh-photo block w-full aspect-[4/3] object-cover"
            />
          </div>
        </div>
      </RadialDotField>

      {/* 3. Who we work with (Dark — odd section) */}
      <RadialDotField
        tone="dark"
        className="bg-[#0A0A0B] text-white px-[var(--lh-edge)] border-t border-[rgba(216,216,216,0.14)]"
      >
        <div className="lh-container py-[var(--lh-space)] flex flex-col gap-[var(--lh-block)]">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-[16px]">
            <h2 className="font-display font-extrabold lh-stretch text-[clamp(34px,4.6vw,64px)] leading-none tracking-[-0.01em] text-white m-0">
              Who we work with.
            </h2>
            <p className="text-[17px] leading-[1.5] text-[#A6A6AA] max-w-[44ch] m-0">
              If any of these sound like you, we can help.
            </p>
          </div>

          <ul className="list-none m-0 p-0 border-t border-[rgba(216,216,216,0.14)]">
            {service.whoWeWorkWith.map((item) => (
              <li
                key={item}
                className="flex items-center gap-[16px] py-[18px] border-b border-[rgba(216,216,216,0.14)] text-[19px] text-[#D8D8D8]"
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

      {/* 4. How it works (Light — even section) */}
      <StepsSection tone="light" />

      {/* Red Urgent Callout Band */}
      <UrgentBand />

      {/* 5. Service-specific FAQs (Dark — odd section) */}
      <FaqAccordion
        heading={service.faqHeading}
        subheading={service.faqSub}
        items={service.faqs}
        tone="dark"
      />

      {/* 6. Enquiry Form pre-selected to division (Light — even section) */}
      <EnquirySection
        tone="light"
        heading={service.ctaTitle}
        defaultService={service.selectedService}
      />

      {/* 7. Related services (Dark — odd section) */}
      <RadialDotField
        tone="dark"
        className="bg-[#0A0A0B] text-white px-[var(--lh-edge)] border-t border-[rgba(216,216,216,0.14)]"
      >
        <div className="lh-container py-[var(--lh-space)] flex flex-col gap-[var(--lh-block)]">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-[16px]">
            <h2 className="font-display font-extrabold lh-stretch text-[clamp(34px,4.6vw,64px)] leading-none tracking-[-0.01em] text-white m-0">
              Related services.
            </h2>
            <Link
              href={`/${service.divisionSlug}/`}
              className="font-display font-bold text-[15px] tracking-[0.06em] uppercase text-[#FF5A5F] no-underline hover:underline underline-offset-4"
            >
              All {service.divisionName} →
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 border-t border-l border-[rgba(216,216,216,0.14)]">
            {service.relatedServices.map((rel) => (
              <Link
                key={rel.href}
                href={rel.href}
                className="group lh-wipe lh-wipe-dark lh-wipe-edge p-[var(--lh-inset)] border-r border-b border-[rgba(216,216,216,0.14)] flex flex-col gap-[14px] text-white no-underline focus-visible:outline-2 focus-visible:outline-white focus-visible:outline-offset-[-2px]"
              >
                <h3 className="font-display font-bold text-[clamp(22px,2vw,26px)] leading-[1.15] text-white m-0">
                  {rel.title}
                </h3>
                <p className="text-[16px] leading-[1.55] text-[#A6A6AA] m-0">
                  {rel.desc}
                </p>
                <span className="mt-auto pt-3 font-display font-bold text-[13px] tracking-[0.12em] uppercase text-[#FF5A5F]">
                  Learn more →
                </span>
              </Link>
            ))}
          </div>
        </div>
      </RadialDotField>
    </>
  );
}
