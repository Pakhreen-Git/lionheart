'use client';

import React, { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { ENQUIRY_SERVICE_OPTIONS } from '../data/siteData';
import { AntiMetalButton } from './AntiMetalButton';
import { RadialDotField } from './RadialDotField';

interface EnquirySectionProps {
  tone?: 'light' | 'dark';
  heading?: string;
  defaultService?: string;
  compactHomeSpacing?: boolean;
}

export function EnquirySection({
  tone = 'light',
  heading = "Tell us what's happening.",
  defaultService = 'General enquiry',
  compactHomeSpacing = false,
}: EnquirySectionProps) {
  const isLight = tone === 'light';
  const [service, setService] = useState(defaultService);
  const [person, setPerson] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [area, setArea] = useState('');
  const [details, setDetails] = useState('');
  const [website, setWebsite] = useState(''); // Honeypot

  const [submitting, setSubmitting] = useState(false);
  const [done, setDone] = useState(false);
  const [statusMessage, setStatusMessage] = useState('');
  const [phoneError, setPhoneError] = useState('');

  const statusRef = useRef<HTMLDivElement | null>(null);
  const phoneInputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    setService(defaultService);
    setDone(false);
    setStatusMessage('');
    setPhoneError('');
  }, [defaultService]);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (submitting) return;

    const digits = phone.replace(/\D/g, '');
    if (!/^[+0-9() .-]+$/.test(phone) || !/^\d{7,15}$/.test(digits)) {
      const msg = 'Enter a valid phone number with 7 to 15 digits.';
      setPhoneError(msg);
      phoneInputRef.current?.setCustomValidity(msg);
      phoneInputRef.current?.reportValidity();
      return;
    }

    setPhoneError('');
    setSubmitting(true);
    setStatusMessage('Sending…');

    try {
      const controller = new AbortController();
      const timeoutId = window.setTimeout(() => controller.abort(), 25000);

      const res = await fetch('/api/enquiries', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          service,
          name: person,
          phone,
          email,
          area,
          details,
          website,
        }),
        signal: controller.signal,
      });

      window.clearTimeout(timeoutId);
      const data = await res.json().catch(() => ({}));

      if (res.ok && data.ok) {
        setPerson('');
        setPhone('');
        setEmail('');
        setArea('');
        setDetails('');
        setWebsite('');
        setDone(true);
        setStatusMessage(
          data.reference
            ? `Thank you. We received your enquiry. Your reference is ${data.reference}. For urgent help, call 0800 386 267.`
            : 'Thank you. We received your enquiry. For urgent help, call 0800 386 267.'
        );
      } else {
        setStatusMessage(
          data.code === 'enquiry' && typeof data.message === 'string'
            ? data.message
            : 'Please try again or call 0800 386 267.'
        );
      }
    } catch {
      setStatusMessage(
        'We couldn’t confirm receipt. Please try again or call 0800 386 267.'
      );
    } finally {
      setSubmitting(false);
      requestAnimationFrame(() => {
        statusRef.current?.focus();
        statusRef.current?.scrollIntoView({ block: 'center', behavior: 'smooth' });
      });
    }
  };

  return (
    <RadialDotField
      tone={tone}
      className={`${
        isLight
          ? 'bg-[#F2F1EE] text-[#161618]'
          : 'bg-[#0A0A0B] text-white border-t border-[rgba(216,216,216,0.14)]'
      } px-[var(--lh-edge)]`}
    >
      <div
        className={`lh-container ${
          compactHomeSpacing
            ? 'py-[clamp(36px,5vh,60px)]'
            : 'py-[var(--lh-space)]'
        } grid grid-cols-1 lg:grid-cols-[minmax(0,1.45fr)_minmax(0,0.85fr)] items-start gap-y-[32px] lg:gap-x-[var(--lh-block)]`}
      >
        {/* Left Main Column: Heading + Form + Alt Actions */}
        <div className="min-w-0 flex flex-col gap-[18px]">
          <h2
            className={`font-display font-extrabold lh-stretch text-[clamp(34px,4.6vw,64px)] leading-none tracking-[-0.01em] m-0 ${
              isLight ? 'text-[#101012]' : 'text-white'
            }`}
          >
            {heading}
          </h2>
          <p
            className={`text-[clamp(18px,1.5vw,21px)] leading-[1.55] max-w-[62ch] m-0 ${
              isLight ? 'text-[#39393e]' : 'text-[#D8D8D8]'
            }`}
          >
            Send the details and a licensed team member calls you back within one business hour.
            Confidential and no obligation.
          </p>

          <form
            id="enquire"
            onSubmit={handleSubmit}
            aria-label="Send an enquiry"
            className={`mt-2 flex flex-col gap-[16px] ${done ? 'done' : ''}`}
          >
            {!done && (
              <>
                <label className="flex flex-col gap-1.5 font-display font-semibold text-[15px]">
                  <span>How can we help?</span>
                  <select
                    name="service"
                    value={service}
                    onChange={(e) => setService(e.target.value)}
                    className="w-full min-h-[50px] px-[14px] py-[12px] border border-[#999] rounded-none bg-white text-[#18181b] font-display font-normal text-[16px] leading-[1.45] focus-visible:outline-[3px] focus-visible:outline-[#e10a14] focus-visible:outline-offset-2"
                  >
                    {ENQUIRY_SERVICE_OPTIONS.map((opt) => (
                      <option key={opt} value={opt}>
                        {opt}
                      </option>
                    ))}
                  </select>
                </label>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-[16px]">
                  <label className="flex flex-col gap-1.5 font-display font-semibold text-[15px]">
                    <span>Name</span>
                    <input
                      name="person"
                      type="text"
                      required
                      autoComplete="name"
                      maxLength={100}
                      value={person}
                      onChange={(e) => setPerson(e.target.value)}
                      className="w-full min-h-[50px] px-[14px] py-[12px] border border-[#999] rounded-none bg-white text-[#18181b] font-display font-normal text-[16px] leading-[1.45] focus-visible:outline-[3px] focus-visible:outline-[#e10a14] focus-visible:outline-offset-2"
                    />
                  </label>

                  <label className="flex flex-col gap-1.5 font-display font-semibold text-[15px]">
                    <span>Phone</span>
                    <input
                      ref={phoneInputRef}
                      name="phone"
                      type="tel"
                      required
                      autoComplete="tel"
                      maxLength={30}
                      value={phone}
                      onChange={(e) => {
                        setPhone(e.target.value);
                        setPhoneError('');
                        e.currentTarget.setCustomValidity('');
                      }}
                      className="w-full min-h-[50px] px-[14px] py-[12px] border border-[#999] rounded-none bg-white text-[#18181b] font-display font-normal text-[16px] leading-[1.45] focus-visible:outline-[3px] focus-visible:outline-[#e10a14] focus-visible:outline-offset-2"
                    />
                    {phoneError && (
                      <span className="text-[13px] font-normal text-[#E10A14]">
                        {phoneError}
                      </span>
                    )}
                  </label>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-[16px]">
                  <label className="flex flex-col gap-1.5 font-display font-semibold text-[15px]">
                    <span>Email (optional)</span>
                    <input
                      name="email"
                      type="email"
                      autoComplete="email"
                      maxLength={160}
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="w-full min-h-[50px] px-[14px] py-[12px] border border-[#999] rounded-none bg-white text-[#18181b] font-display font-normal text-[16px] leading-[1.45] focus-visible:outline-[3px] focus-visible:outline-[#e10a14] focus-visible:outline-offset-2"
                    />
                  </label>

                  <label className="flex flex-col gap-1.5 font-display font-semibold text-[15px]">
                    <span>Suburb or city (optional)</span>
                    <input
                      name="area"
                      type="text"
                      autoComplete="address-level2"
                      maxLength={120}
                      value={area}
                      onChange={(e) => setArea(e.target.value)}
                      className="w-full min-h-[50px] px-[14px] py-[12px] border border-[#999] rounded-none bg-white text-[#18181b] font-display font-normal text-[16px] leading-[1.45] focus-visible:outline-[3px] focus-visible:outline-[#e10a14] focus-visible:outline-offset-2"
                    />
                  </label>
                </div>

                <label className="flex flex-col gap-1.5 font-display font-semibold text-[15px]">
                  <span>Briefly describe what you need</span>
                  <textarea
                    name="details"
                    rows={3}
                    required
                    maxLength={2000}
                    placeholder="Please leave out sensitive personal details."
                    value={details}
                    onChange={(e) => setDetails(e.target.value)}
                    className={`w-full px-[14px] py-[12px] border border-[#999] rounded-none bg-white text-[#18181b] font-display font-normal text-[16px] leading-[1.45] resize-y focus-visible:outline-[3px] focus-visible:outline-[#e10a14] focus-visible:outline-offset-2 ${
                      compactHomeSpacing ? 'min-h-[80px]' : 'min-h-[96px]'
                    }`}
                  />
                </label>

                {/* Honeypot anti-spam field matching original form */}
                <input
                  type="text"
                  name="website"
                  tabIndex={-1}
                  autoComplete="off"
                  value={website}
                  onChange={(e) => setWebsite(e.target.value)}
                  hidden
                />

                <small
                  className={`text-[14px] ${isLight ? 'text-[#39393e]' : 'text-[#D8D8D8]'}`}
                >
                  We use these details to respond to your enquiry.{' '}
                  <Link
                    href="/privacy/"
                    className="underline underline-offset-2 text-inherit hover:opacity-80"
                  >
                    Privacy Policy
                  </Link>
                </small>

                <div>
                  <button
                    type="submit"
                    disabled={submitting}
                    className="inline-flex items-center gap-[22px] bg-[#141416] text-white py-[5px] pr-[26px] pl-[5px] border border-[#555] rounded-[2px] uppercase font-display font-bold text-[15px] tracking-[0.1em] cursor-pointer disabled:opacity-65 hover:border-white/50 transition-colors focus-visible:outline-[3px] focus-visible:outline-[#e10a14] focus-visible:outline-offset-2"
                  >
                    <span
                      aria-hidden="true"
                      className="bg-[#d50916] grid place-items-center w-[52px] h-[52px] text-[24px] leading-none"
                    >
                      →
                    </span>
                    <span>{submitting ? 'Sending…' : 'Send enquiry'}</span>
                  </button>
                </div>
              </>
            )}

            <div
              ref={statusRef}
              role="status"
              aria-live="polite"
              tabIndex={-1}
              className={
                statusMessage
                  ? `border-l-[3px] border-l-[#e10a14] py-[10px] px-[16px] text-[16px] leading-[1.5] ${
                      isLight ? 'bg-white/70 text-[#101012]' : 'bg-white/5 text-white'
                    }`
                  : 'hidden'
              }
            >
              {statusMessage}
              {done && (
                <div className="mt-3">
                  <button
                    type="button"
                    onClick={() => {
                      setDone(false);
                      setStatusMessage('');
                    }}
                    className="text-[14px] font-display font-semibold uppercase tracking-[0.08em] underline underline-offset-4 cursor-pointer"
                  >
                    Send another enquiry
                  </button>
                </div>
              )}
            </div>
          </form>

          {/* Secondary Email & Call CTA row matching original */}
          <div className="flex flex-wrap gap-[14px] pt-2">
            <AntiMetalButton
              href="mailto:info@lionheartgroup.nz?subject=Quote%20request"
              variant={isLight ? 'on-light' : 'default'}
            >
              Email us
            </AntiMetalButton>
            <AntiMetalButton
              href="tel:0800386267"
              variant={isLight ? 'ghost-light' : 'ghost'}
            >
              Call 0800 386 267
            </AntiMetalButton>
          </div>
        </div>

        {/* Right Red 24/7 Line Sidebar Card */}
        <aside
          className={`bg-[#E10A14] text-white p-[var(--lh-inset)] lg:p-[40px] flex flex-col justify-between gap-[18px] self-stretch lg:self-start ${
            compactHomeSpacing ? 'lg:sticky lg:top-[148px]' : ''
          }`}
        >
          <span className="font-display font-bold text-[13px] tracking-[0.14em] uppercase text-white">
            24/7 line
          </span>

          <a
            href="tel:0800386267"
            className="font-display font-extrabold lh-stretch text-[clamp(34px,3.6vw,52px)] leading-none text-white hover:opacity-90 tabular-nums transition-opacity"
          >
            0800 386 267
          </a>

          <div className="text-[16px] leading-[1.7] text-white/95 flex flex-col gap-1 pt-2 border-t border-white/25">
            <p className="m-0">
              Director:{' '}
              <a
                href="tel:021530001"
                className="text-white font-semibold underline underline-offset-4 decoration-white/60 hover:decoration-white tabular-nums"
              >
                021 530 001
              </a>
            </p>
            <p className="m-0">
              <a
                href="mailto:info@lionheartgroup.nz"
                className="text-white font-semibold underline underline-offset-4 decoration-white/60 hover:decoration-white break-all"
              >
                info@lionheartgroup.nz
              </a>
            </p>
          </div>
        </aside>
      </div>
    </RadialDotField>
  );
}
