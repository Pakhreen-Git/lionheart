'use client';

import React from 'react';
import Link from 'next/link';
import { AntiMetalButton } from './AntiMetalButton';
import { RadialDotField } from './RadialDotField';

export function Footer() {
  const handleQuoteClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    const formEl = document.getElementById('enquire');
    if (formEl) {
      e.preventDefault();
      formEl.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
  };

  return (
    <RadialDotField
      as="footer"
      tone="dark"
      className="bg-[#0A0A0B] text-white border-t border-[rgba(216,216,216,0.14)]"
    >
      {/* Main Footer Grid */}
      <div className="px-[var(--lh-edge)]">
        <div className="lh-container py-[clamp(48px,5vw,72px)] grid grid-cols-2 lg:grid-cols-[1.6fr_1fr_1fr_1.2fr] gap-y-[40px] gap-x-[24px] lg:gap-[48px]">
          {/* Column 1: Brand + Description */}
          <div className="col-span-2 lg:col-span-1 flex flex-col gap-5">
            <Link
              href="/"
              aria-label="Lionheart Group New Zealand"
              className="inline-block w-fit focus-visible:outline-2 focus-visible:outline-white focus-visible:outline-offset-4"
            >
              <img
                src="/assets/lionheart/lionheart-logo.png"
                alt="Lionheart Group New Zealand"
                width={300}
                height={113}
                className="max-h-[52px] w-auto object-contain"
              />
            </Link>
            <p className="text-[15px] leading-[1.6] text-[#A6A6AA] max-w-[34ch] m-0">
              Licensed protection, recovery, investigations and executive transport across Auckland.
              Part of Lionheart Group NZ Limited.
            </p>
          </div>

          {/* Column 2: Divisions */}
          <div className="flex flex-col gap-4">
            <h4 className="font-display font-bold text-[13px] tracking-[0.14em] uppercase text-white m-0">
              Divisions
            </h4>
            <ul className="list-none m-0 p-0 flex flex-col">
              <li>
                <Link
                  href="/dunamis-protection/"
                  className="text-[#D8D8D8] hover:text-white leading-[2] text-[15px] transition-colors"
                >
                  Protection
                </Link>
              </li>
              <li>
                <Link
                  href="/dunamis-recovery/"
                  className="text-[#D8D8D8] hover:text-white leading-[2] text-[15px] transition-colors"
                >
                  Recovery
                </Link>
              </li>
              <li>
                <Link
                  href="/dunamis-investigations/"
                  className="text-[#D8D8D8] hover:text-white leading-[2] text-[15px] transition-colors"
                >
                  Investigations
                </Link>
              </li>
              <li>
                <Link
                  href="/executive-protection-transport/"
                  className="text-[#D8D8D8] hover:text-white leading-[2] text-[15px] transition-colors"
                >
                  Transport
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 3: Company */}
          <div className="flex flex-col gap-4">
            <h4 className="font-display font-bold text-[13px] tracking-[0.14em] uppercase text-white m-0">
              Company
            </h4>
            <ul className="list-none m-0 p-0 flex flex-col">
              <li>
                <Link
                  href="/about/"
                  className="text-[#D8D8D8] hover:text-white leading-[2] text-[15px] transition-colors"
                >
                  About
                </Link>
              </li>
              <li>
                <Link
                  href="/careers/"
                  className="text-[#D8D8D8] hover:text-white leading-[2] text-[15px] transition-colors"
                >
                  Careers
                </Link>
              </li>
              <li>
                <Link
                  href="/arrangements/"
                  className="text-[#D8D8D8] hover:text-white leading-[2] text-[15px] transition-colors"
                >
                  Arrangements
                </Link>
              </li>
              <li>
                <Link
                  href="/privacy/"
                  className="text-[#D8D8D8] hover:text-white leading-[2] text-[15px] transition-colors"
                >
                  Privacy Policy
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 4: 24/7 Line */}
          <div className="col-span-2 lg:col-span-1 flex flex-col items-start gap-4">
            <h4 className="font-display font-bold text-[13px] tracking-[0.14em] uppercase text-white m-0">
              24/7 line
            </h4>
            <a
              href="tel:0800386267"
              className="font-display font-extrabold lh-stretch text-[clamp(28px,2.6vw,36px)] leading-[1] text-white hover:text-[#E10A14] tabular-nums transition-colors"
            >
              0800 386 267
            </a>
            <div className="pt-1 w-full sm:w-auto">
              <AntiMetalButton href="/contact/" onClick={handleQuoteClick}>
                Get a quote
              </AntiMetalButton>
            </div>
          </div>
        </div>
      </div>

      {/* Legal Bottom Strip */}
      <div className="border-t border-[rgba(216,216,216,0.10)] px-[var(--lh-edge)]">
        <div className="lh-container py-[24px] flex flex-col lg:flex-row items-start lg:items-center justify-between gap-[6px] lg:gap-[24px] text-[14px] leading-[1.6] text-[#bebec1]">
          <p className="m-0">© 2026 Lionheart Group NZ Limited. All rights reserved.</p>
          <p className="m-0 flex flex-col lg:flex-row lg:items-center">
            <span>PSPLA licensed · Auckland, New Zealand</span>
            <span className="mt-[10px] lg:mt-0 lg:ml-[20px] lg:pl-[20px] lg:border-l lg:border-[#404044] whitespace-nowrap">
              Made by{' '}
              <a
                href="https://digitaldna.co.nz/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-white font-semibold underline underline-offset-4 decoration-[#E10A14] hover:decoration-white transition-colors"
              >
                Digitaldna
              </a>
            </span>
          </p>
        </div>
      </div>
    </RadialDotField>
  );
}
