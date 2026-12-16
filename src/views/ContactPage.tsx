import React from 'react';
import { EnquirySection } from '../components/EnquirySection';
import { PageHero } from '../components/PageHero';

export function ContactPage() {
  return (
    <>
      <PageHero
        breadcrumbs={[{ label: 'Home', href: '/' }, { label: 'Get a quote' }]}
        title="Tell us what’s happening."
        lead={
          <>
            About 60 seconds. Confidential and no obligation. Urgent? Call{' '}
            <a
              href="tel:0800386267"
              className="text-white font-semibold underline underline-offset-4 decoration-[#E10A14] hover:decoration-white tabular-nums"
            >
              0800 386 267
            </a>
            .
          </>
        }
        primaryCtaLabel="Get a quote"
        primaryCtaHref="#enquire"
      />

      <EnquirySection tone="light" />
    </>
  );
}
