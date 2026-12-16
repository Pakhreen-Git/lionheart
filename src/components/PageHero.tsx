import React from 'react';
import Link from 'next/link';
import { AntiMetalButton } from './AntiMetalButton';

export interface BreadcrumbItem {
  label: string;
  href?: string;
}

interface PageHeroProps {
  breadcrumbs: BreadcrumbItem[];
  title: string;
  lead: React.ReactNode;
  primaryCtaLabel?: string;
  primaryCtaHref?: string;
  showCtas?: boolean;
}

export function PageHero({
  breadcrumbs,
  title,
  lead,
  primaryCtaLabel = 'Get a quote',
  primaryCtaHref = '#enquire',
  showCtas = true,
}: PageHeroProps) {
  return (
    <section className="lh-pagehero-grid border-b border-[rgba(216,216,216,0.14)] px-[var(--lh-edge)] pt-[130px] md:pt-[170px] pb-[var(--lh-space)]">
      <div className="lh-container flex flex-col items-start gap-[22px] md:gap-[24px]">
        {/* Breadcrumbs */}
        <nav aria-label="Breadcrumb" className="text-[14px] text-[#A6A6AA]">
          <ol className="flex flex-wrap items-center gap-2 list-none m-0 p-0">
            {breadcrumbs.map((crumb, idx) => (
              <li key={crumb.label} className="inline-flex items-center gap-2">
                {idx > 0 && <span aria-hidden="true">/</span>}
                {crumb.href ? (
                  <Link
                    href={crumb.href}
                    className="text-[#D8D8D8] hover:text-white transition-colors"
                  >
                    {crumb.label}
                  </Link>
                ) : (
                  <span className="text-[#A6A6AA]">{crumb.label}</span>
                )}
              </li>
            ))}
          </ol>
        </nav>

        {/* Giant Saira Display H1 */}
        <h1 className="font-display font-extrabold lh-stretch text-[clamp(44px,7.4vw,112px)] leading-[0.92] tracking-[-0.015em] text-white m-0 [text-wrap:balance]">
          {title}
        </h1>

        {/* Lead paragraph */}
        <div className="text-[clamp(18px,1.5vw,21px)] leading-[1.55] text-[#D8D8D8] max-w-[62ch]">
          {lead}
        </div>

        {/* CTA Button Row */}
        {showCtas && (
          <div className="flex flex-wrap gap-[14px] pt-2 w-full sm:w-auto">
            <AntiMetalButton href={primaryCtaHref}>
              {primaryCtaLabel}
            </AntiMetalButton>
            <AntiMetalButton href="tel:0800386267" variant="ghost">
              Call 0800 386 267
            </AntiMetalButton>
          </div>
        )}
      </div>
    </section>
  );
}
