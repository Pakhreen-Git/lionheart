import React from 'react';
import { EnquirySection } from '../components/EnquirySection';
import { PageHero } from '../components/PageHero';

export function CareersPage() {
  return (
    <>
      <PageHero
        breadcrumbs={[{ label: 'Home', href: '/' }, { label: 'Careers' }]}
        title="Join the team."
        lead={
          <>
            We’re always looking for licensed security officers and investigators. Send your CV to{' '}
            <a
              href="mailto:info@lionheartgroup.nz"
              className="text-white font-semibold underline underline-offset-4 decoration-[#E10A14] hover:decoration-white"
            >
              info@lionheartgroup.nz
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
