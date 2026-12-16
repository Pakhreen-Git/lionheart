import React from 'react';
import { EnquirySection } from '../components/EnquirySection';
import { PageHero } from '../components/PageHero';
import { RadialDotField } from '../components/RadialDotField';

export function PrivacyPage() {
  return (
    <>
      <PageHero
        breadcrumbs={[{ label: 'Home', href: '/' }, { label: 'Privacy' }]}
        title="Privacy policy."
        lead="How Lionheart Group NZ Limited handles your information when you visit this website, contact our team or apply for work."
        primaryCtaLabel="Get a quote"
        primaryCtaHref="#enquire"
      />

      <RadialDotField
        tone="light"
        className="bg-[#F2F1EE] text-[#161618] px-[var(--lh-edge)]"
      >
        <article className="lh-container py-[var(--lh-space)]">
          <div className="max-w-[72ch] flex flex-col gap-[28px] text-[17px] leading-[1.7] text-[#39393e]">
            <p className="text-[14px] font-display font-bold tracking-[0.12em] uppercase text-[#5c5c63] m-0">
              Last updated 14 December 2026
            </p>

            <p className="m-0">
              Lionheart Group NZ Limited, Auckland, New Zealand, is the contact for personal
              information collected through this site. This policy covers our website and initial
              enquiries about Dunamis services. The New Zealand Privacy Act 2020 applies to how we
              handle personal information.
            </p>

            <section className="flex flex-col gap-[12px] pt-2 border-t border-[rgba(10,10,11,0.14)]">
              <h2 className="font-display font-extrabold text-[clamp(24px,2.8vw,34px)] leading-[1.15] text-[#101012] m-0">
                When you contact us
              </h2>
              <p className="m-0">
                If you use our enquiry form, call or email us, we may collect your name, phone
                number, email address, location and the details you provide about the work you
                need. We use these details to respond, assess your request, prepare a quote and
                arrange the next steps with the relevant team.
              </p>
              <p className="m-0">
                We store form submissions privately on our server. Site administrators can review
                them, and we can send a notification to the team when a new enquiry arrives. We use
                a temporary code derived from your IP address to limit spam and repeated
                submissions.
              </p>
              <p className="m-0">
                You choose what to share. Without a way to contact you or enough information about
                the job, we may be unable to reply or provide a quote. Please leave identity
                documents, financial records and sensitive details about other people out of your
                first message. Ask us how to send them if needed.
              </p>
            </section>

            <section className="flex flex-col gap-[12px] pt-2 border-t border-[rgba(10,10,11,0.14)]">
              <h2 className="font-display font-extrabold text-[clamp(24px,2.8vw,34px)] leading-[1.15] text-[#101012] m-0">
                Job applications
              </h2>
              <p className="m-0">
                If you send a CV, we may use your contact details, employment history,
                qualifications and any licensing information you include to assess your application
                and contact you about the role. Please ask referees before sharing their details.
              </p>
            </section>

            <section className="flex flex-col gap-[12px] pt-2 border-t border-[rgba(10,10,11,0.14)]">
              <h2 className="font-display font-extrabold text-[clamp(24px,2.8vw,34px)] leading-[1.15] text-[#101012] m-0">
                Website visits and cookies
              </h2>
              <p className="m-0">
                When you visit, our hosting and security providers may process your IP address,
                browser and device information, pages requested and access times to deliver the
                site, diagnose errors and prevent misuse.
              </p>
              <p className="m-0">
                The site loads fonts from providers including Google Fonts. Your browser sends
                technical information, including your IP address, when requesting those files. Some
                providers may process this information outside New Zealand.
              </p>
              <p className="m-0">
                Cookies may be used for site functions and security. You can block or delete
                cookies in your browser settings. Some features may work differently if you do.
              </p>
            </section>

            <section className="flex flex-col gap-[12px] pt-2 border-t border-[rgba(10,10,11,0.14)]">
              <h2 className="font-display font-extrabold text-[clamp(24px,2.8vw,34px)] leading-[1.15] text-[#101012] m-0">
                Who may receive your information
              </h2>
              <p className="m-0">
                Depending on your request, recipients may include staff handling enquiries, the
                relevant Dunamis division, recruitment staff and providers that support our
                website, email and IT systems. We may also disclose information where the law
                requires or permits it.
              </p>
              <p className="m-0">
                If we take on an assignment, the information needed will depend on the service.
                This website policy does not cover every aspect of an investigation, recovery or
                protection assignment. Ask the team handling your matter about information
                collected from other sources and how it will be used.
              </p>
            </section>

            <section className="flex flex-col gap-[12px] pt-2 border-t border-[rgba(10,10,11,0.14)]">
              <h2 className="font-display font-extrabold text-[clamp(24px,2.8vw,34px)] leading-[1.15] text-[#101012] m-0">
                Security and retention
              </h2>
              <p className="m-0">
                The Privacy Act requires reasonable safeguards against loss, misuse and
                unauthorised access or disclosure. We keep personal information only as long as
                needed for its lawful purpose, including any applicable record-keeping obligations.
                The period depends on the type of record and the reason we hold it.
              </p>
            </section>

            <section className="flex flex-col gap-[12px] pt-2 border-t border-[rgba(10,10,11,0.14)]">
              <h2 className="font-display font-extrabold text-[clamp(24px,2.8vw,34px)] leading-[1.15] text-[#101012] m-0">
                Access, corrections and complaints
              </h2>
              <p className="m-0">
                You can ask for access to personal information we hold about you or request a
                correction. Tell us which records you mean and how we can reach you. We may need to
                verify your identity. If we decline a correction, you can ask us to attach a
                statement of the correction you requested.
              </p>
              <p className="m-0">
                For a request or concern, email{' '}
                <a
                  href="mailto:info@lionheartgroup.nz"
                  className="text-[#ac1019] font-semibold underline underline-offset-4"
                >
                  info@lionheartgroup.nz
                </a>{' '}
                or call{' '}
                <a
                  href="tel:0800386267"
                  className="text-[#ac1019] font-semibold underline underline-offset-4 tabular-nums"
                >
                  0800 386 267
                </a>{' '}
                and ask for the person responsible for privacy. If you are unhappy with our
                response, you can contact the{' '}
                <a
                  href="https://www.privacy.org.nz/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#ac1019] font-semibold underline underline-offset-4"
                >
                  Office of the Privacy Commissioner
                </a>
                .
              </p>
            </section>
          </div>
        </article>
      </RadialDotField>

      <EnquirySection tone="dark" />
    </>
  );
}
