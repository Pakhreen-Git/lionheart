import React from 'react';
import { EnquirySection } from '../components/EnquirySection';
import { PageHero } from '../components/PageHero';

export function ArrangementsPage() {
  return (
    <>
      <PageHero
        breadcrumbs={[
          { label: 'Home', href: '/' },
          { label: 'Payments & arrangements' },
        ]}
        title="Let’s sort this out."
        lead={
          <>
            If you’ve been contacted about a payment or an asset, call{' '}
            <a
              href="tel:0800386267"
              className="text-white font-semibold underline underline-offset-4 decoration-[#E10A14] hover:decoration-white tabular-nums"
            >
              0800 386 267
            </a>
            . We’ll explain your options calmly and work out an arrangement where we can.
          </>
        }
        primaryCtaLabel="Get a quote"
        primaryCtaHref="#enquire"
      />

      <EnquirySection tone="light" defaultService="Recovery" />
    </>
  );
}
