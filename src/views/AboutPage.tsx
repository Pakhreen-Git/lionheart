import React from 'react';
import Link from 'next/link';
import { EnquirySection } from '../components/EnquirySection';
import { PageHero } from '../components/PageHero';
import { ProofBar } from '../components/ProofBar';
import { RadialDotField } from '../components/RadialDotField';
import { DIVISIONS, TEAM_MEMBERS } from '../data/siteData';

export function AboutPage() {
  return (
    <>
      {/* 1. Page Hero (Dark) */}
      <PageHero
        breadcrumbs={[{ label: 'Home', href: '/' }, { label: 'About' }]}
        title="Built on service."
        lead="Dunamis began with a former police officer who wanted to protect his community. Today it is a licensed team covering protection, recovery, investigations and transport."
        primaryCtaLabel="Get a quote"
        primaryCtaHref="#enquire"
      />

      {/* 2. Founder & Director (Light — even section) */}
      <RadialDotField
        tone="light"
        className="bg-[#F2F1EE] text-[#161618] px-[var(--lh-edge)]"
      >
        <div className="lh-container py-[var(--lh-space)] grid grid-cols-1 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] gap-[36px] lg:gap-[56px] items-center">
          <div className="overflow-hidden bg-[#141416]">
            <img
              src="/assets/lionheart/team-director-portrait-868x1024.jpg"
              alt="Seumanu Isaiah Matāfai — Founder & Director"
              decoding="async"
              className="lh-photo block w-full aspect-[4/5] object-cover"
            />
          </div>

          <div className="flex flex-col gap-[18px]">
            <span className="font-display font-bold text-[13px] tracking-[0.14em] uppercase text-[#E10A14]">
              Founder &amp; Director
            </span>
            <h2 className="font-display font-extrabold lh-stretch text-[clamp(34px,4.6vw,64px)] leading-none tracking-[-0.01em] text-[#101012] m-0">
              Seumanu Isaiah Matāfai
            </h2>
            <p className="text-[18px] leading-[1.65] text-[#39393e] max-w-[58ch] m-0">
              Isaiah served with the New Zealand Police before founding Dunamis. He built the
              business on two Pacific values: <strong className="text-[#101012]">Kaitiakitanga</strong>,
              looking after people and place, and <strong className="text-[#101012]">Tautua</strong>,
              service to others.
            </p>
            <p className="text-[18px] leading-[1.65] text-[#39393e] max-w-[58ch] m-0">
              Lionheart Group NZ Limited is the newly formed parent company.
            </p>
          </div>
        </div>
      </RadialDotField>

      {/* 3. ProofBar (Dark — odd section) */}
      <ProofBar tone="dark" />

      {/* 4. The group (Light — even section) */}
      <RadialDotField
        tone="light"
        className="bg-[#F2F1EE] text-[#161618] px-[var(--lh-edge)]"
      >
        <div className="lh-container py-[var(--lh-space)] flex flex-col gap-[var(--lh-block)]">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-[16px]">
            <h2 className="font-display font-extrabold lh-stretch text-[clamp(34px,4.6vw,64px)] leading-none tracking-[-0.01em] text-[#101012] m-0">
              The group.
            </h2>
            <p className="text-[17px] leading-[1.5] text-[#39393e] max-w-[44ch] m-0">
              Lionheart Group NZ Limited is the parent company. Dunamis Group NZ runs four
              divisions.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 border-t border-l border-[rgba(10,10,11,0.16)]">
            {DIVISIONS.map((div) => (
              <Link
                key={div.slug}
                href={`/${div.slug}/`}
                className="group lh-wipe lh-wipe-light lh-wipe-edge p-[var(--lh-inset)] border-r border-b border-[rgba(10,10,11,0.16)] flex flex-col gap-[14px] text-inherit no-underline"
              >
                <h3 className="font-display font-bold text-[22px] leading-[1.15] text-[#101012] m-0">
                  {div.name}
                </h3>
                <p className="text-[15px] leading-[1.55] text-[#39393e] m-0">
                  {div.tagline}
                </p>
                <span className="mt-auto pt-3 font-display font-bold text-[13px] tracking-[0.12em] uppercase text-[#ac1019]">
                  See division →
                </span>
              </Link>
            ))}
          </div>
        </div>
      </RadialDotField>

      {/* 5. Our team (Dark — odd section) */}
      <RadialDotField
        tone="dark"
        className="bg-[#0A0A0B] text-white px-[var(--lh-edge)] border-t border-[rgba(216,216,216,0.14)]"
      >
        <div className="lh-container py-[var(--lh-space)] flex flex-col gap-[var(--lh-block)]">
          <h2 className="font-display font-extrabold lh-stretch text-[clamp(34px,4.6vw,64px)] leading-none tracking-[-0.01em] text-white m-0">
            Our team.
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 border-t border-l border-[rgba(216,216,216,0.14)]">
            {TEAM_MEMBERS.map((member) => (
              <div
                key={member.image}
                className="border-r border-b border-[rgba(216,216,216,0.14)] bg-[#0A0A0B] flex flex-col pb-[24px]"
              >
                <div className="overflow-hidden bg-[#141416]">
                  <img
                    src={member.image}
                    alt={member.alt}
                    loading="lazy"
                    decoding="async"
                    className="lh-photo block w-full aspect-square object-cover"
                  />
                </div>
                {(member.name || member.role) && (
                  <div className="px-[24px] pt-[20px] flex flex-col gap-1">
                    {member.name && (
                      <h3 className="font-display font-bold text-[22px] leading-[1.15] text-white m-0">
                        {member.name}
                      </h3>
                    )}
                    {member.role && (
                      <p className="text-[15px] text-[#A6A6AA] m-0">{member.role}</p>
                    )}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </RadialDotField>

      {/* 6. Looking ahead (Light — even section) */}
      <RadialDotField
        tone="light"
        className="bg-[#F2F1EE] text-[#161618] px-[var(--lh-edge)]"
      >
        <div className="lh-container py-[var(--lh-space)] flex flex-col gap-[20px]">
          <h2 className="font-display font-extrabold lh-stretch text-[clamp(34px,4.6vw,64px)] leading-none tracking-[-0.01em] text-[#101012] m-0">
            Looking ahead.
          </h2>
          <p className="text-[clamp(18px,1.5vw,21px)] leading-[1.6] text-[#39393e] max-w-[62ch] m-0">
            We plan to expand into Australia in future. For now, all our services are delivered in
            New Zealand.
          </p>
        </div>
      </RadialDotField>

      {/* 7. Enquiry Section (Dark — odd section) */}
      <EnquirySection tone="dark" />
    </>
  );
}
