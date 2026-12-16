import React from 'react';
import Link from 'next/link';
import { EnquirySection } from '../components/EnquirySection';
import { PageHero } from '../components/PageHero';
import { RadialDotField } from '../components/RadialDotField';
import { DIVISIONS } from '../data/siteData';

export function ServicesPage() {
  return (
    <>
      <PageHero
        breadcrumbs={[{ label: 'Home', href: '/' }, { label: 'Services' }]}
        title="Services."
        lead="Four licensed divisions covering Auckland and surrounding regions. Pick a division or go straight to the service you need."
        primaryCtaLabel="Get a quote"
        primaryCtaHref="#enquire"
      />

      {DIVISIONS.map((division, idx) => {
        // Alternates Light / Dark starting with Light after the Dark PageHero
        const isLight = idx % 2 === 0;
        const borderClass = isLight
          ? 'border-[rgba(10,10,11,0.16)]'
          : 'border-[rgba(216,216,216,0.14)]';

        return (
          <RadialDotField
            key={division.slug}
            tone={isLight ? 'light' : 'dark'}
            className={`${
              isLight
                ? 'bg-[#F2F1EE] text-[#161618]'
                : 'bg-[#0A0A0B] text-white border-t border-[rgba(216,216,216,0.14)]'
            } px-[var(--lh-edge)]`}
          >
            <div className="lh-container py-[var(--lh-space)] flex flex-col gap-[var(--lh-block)]">
              <div className="flex flex-col md:flex-row md:items-end justify-between gap-[16px]">
                <h2
                  className={`font-display font-extrabold lh-stretch text-[clamp(34px,4.6vw,64px)] leading-none tracking-[-0.01em] m-0 ${
                    isLight ? 'text-[#101012]' : 'text-white'
                  }`}
                >
                  {division.name}
                </h2>
                <Link
                  href={`/${division.slug}/`}
                  className={`font-display font-bold text-[15px] tracking-[0.06em] uppercase no-underline hover:underline underline-offset-4 shrink-0 ${
                    isLight ? 'text-[#ac1019]' : 'text-[#FF5A5F]'
                  }`}
                >
                  View {division.shortName} →
                </Link>
              </div>

              <div
                className={`grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 border-t border-l ${borderClass}`}
              >
                {division.services.map((svc) => (
                  <Link
                    key={svc.href}
                    href={svc.href}
                    className={`group lh-wipe ${
                      isLight ? 'lh-wipe-light' : 'lh-wipe-dark'
                    } lh-wipe-edge p-[var(--lh-inset)] border-r border-b ${borderClass} flex flex-col gap-[14px] text-inherit no-underline focus-visible:outline-2 focus-visible:outline-[#E10A14] focus-visible:outline-offset-[-2px]`}
                  >
                    <h3
                      className={`font-display font-bold text-[clamp(22px,2vw,26px)] leading-[1.15] m-0 ${
                        isLight ? 'text-[#101012]' : 'text-white'
                      }`}
                    >
                      {svc.title}
                    </h3>
                    <p
                      className={`text-[16px] leading-[1.55] m-0 ${
                        isLight ? 'text-[#39393e]' : 'text-[#A6A6AA]'
                      }`}
                    >
                      {svc.desc}
                    </p>
                    <span
                      className={`mt-auto pt-3 font-display font-bold text-[13px] tracking-[0.12em] uppercase ${
                        isLight ? 'text-[#ac1019]' : 'text-[#FF5A5F]'
                      }`}
                    >
                      Learn more →
                    </span>
                  </Link>
                ))}
              </div>
            </div>
          </RadialDotField>
        );
      })}

      {/* Enquiry Section (Light after 4th division which is Dark) */}
      <EnquirySection tone="light" />
    </>
  );
}
