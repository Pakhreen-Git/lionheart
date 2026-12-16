'use client';

import React, { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { AntiMetalButton } from './AntiMetalButton';

const SERVICE_MENU_ITEMS = [
  { label: 'All services', to: '/services/' },
  { label: 'Protection', to: '/dunamis-protection/' },
  { label: 'Recovery', to: '/dunamis-recovery/' },
  { label: 'Investigations', to: '/dunamis-investigations/' },
  { label: 'Transport', to: '/executive-protection-transport/' },
] as const;

export function Header() {
  const pathname = usePathname() || '/';
  const router = useRouter();
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileServicesOpen, setMobileServicesOpen] = useState(false);

  const dropdownRef = useRef<HTMLLIElement | null>(null);
  const servicesTriggerRef = useRef<HTMLAnchorElement | null>(null);
  const mobileToggleRef = useRef<HTMLButtonElement | null>(null);
  const mobileCloseRef = useRef<HTMLButtonElement | null>(null);

  // Close menus on route change
  useEffect(() => {
    setDropdownOpen(false);
    setMobileOpen(false);
    setMobileServicesOpen(false);
  }, [pathname]);

  // Lock body scroll when mobile modal is open
  useEffect(() => {
    const root = document.documentElement;
    if (mobileOpen) {
      root.style.overflow = 'hidden';
      mobileCloseRef.current?.focus();
    } else {
      root.style.overflow = '';
    }
    return () => {
      root.style.overflow = '';
    };
  }, [mobileOpen]);

  // Close mobile menu on Escape or viewport resize above 1024px
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && mobileOpen) {
        setMobileOpen(false);
        mobileToggleRef.current?.focus({ preventScroll: true });
      }
    };
    const mq = window.matchMedia('(max-width: 1024px)');
    const onMediaChange = () => {
      if (!mq.matches && mobileOpen) {
        setMobileOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    mq.addEventListener('change', onMediaChange);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      mq.removeEventListener('change', onMediaChange);
    };
  }, [mobileOpen]);

  const handleQuoteClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    const formEl = document.getElementById('enquire');
    if (formEl) {
      e.preventDefault();
      setMobileOpen(false);
      formEl.scrollIntoView({ behavior: 'smooth', block: 'center' });
      const firstInput = formEl.querySelector<HTMLElement>('select, input');
      firstInput?.focus({ preventScroll: true });
    } else {
      setMobileOpen(false);
      router.push('/contact/');
    }
  };

  const handleDropdownKeyDown = (e: React.KeyboardEvent) => {
    const container = dropdownRef.current;
    if (!container) return;
    const items = Array.from(container.querySelectorAll<HTMLAnchorElement>('ul a'));

    if (e.key === 'Escape') {
      e.preventDefault();
      setDropdownOpen(false);
      servicesTriggerRef.current?.focus();
    } else if (e.key === 'ArrowDown' || (e.key === ' ' && e.target === servicesTriggerRef.current)) {
      e.preventDefault();
      setDropdownOpen(true);
      const currentIdx = items.indexOf(e.target as HTMLAnchorElement);
      const nextItem = items[(currentIdx + 1) % items.length];
      nextItem?.focus();
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      const currentIdx = items.indexOf(e.target as HTMLAnchorElement);
      if (currentIdx <= 0) {
        servicesTriggerRef.current?.focus();
      } else {
        items[currentIdx - 1]?.focus();
      }
    }
  };

  const isCurrent = (path: string) => {
    const normCurrent = pathname.replace(/\/+$/, '') || '/';
    const normTarget = path.replace(/\/+$/, '') || '/';
    return normCurrent === normTarget;
  };

  const isServicesActive =
    isCurrent('/services/') ||
    SERVICE_MENU_ITEMS.some((i) => isCurrent(i.to));

  return (
    <>
      <header className="fixed top-[10px] md:top-[14px] left-0 right-0 z-[200] pointer-events-none flex justify-center px-[20px] md:px-[24px]">
        <div
          className="pointer-events-auto w-full max-w-[1280px] rounded-[2px] border border-[rgba(216,216,216,0.18)] bg-[rgba(12,12,14,0.9)] backdrop-blur-[14px] backdrop-saturate-[1.2] shadow-[0_10px_40px_rgba(0,0,0,0.35)] py-[8px] pl-[12px] pr-[8px] transition-colors duration-300"
        >
          <div className="flex items-center justify-between gap-4 lg:gap-[28px]">
            {/* Logo */}
            <Link
              href="/"
              aria-label="Lionheart Group New Zealand home"
              className="shrink-0 block focus-visible:outline-2 focus-visible:outline-white focus-visible:outline-offset-4"
            >
              <img
                src="/assets/lionheart/lionheart-logo.png"
                alt="Lionheart Group New Zealand"
                width={300}
                height={113}
                className="block h-[48px] md:h-[56px] lg:h-[68px] w-auto object-contain"
              />
            </Link>

            {/* Desktop Primary Navigation */}
            <nav aria-label="Primary navigation" className="hidden lg:block mx-auto">
              <ul className="flex items-center gap-2 list-none m-0 p-0">
                <li
                  ref={dropdownRef}
                  className="relative"
                  onPointerEnter={() => setDropdownOpen(true)}
                  onPointerLeave={(e) => {
                    if (!dropdownRef.current?.contains(document.activeElement)) {
                      setDropdownOpen(false);
                    }
                    void e;
                  }}
                  onFocus={() => setDropdownOpen(true)}
                  onBlur={(e) => {
                    if (!dropdownRef.current?.contains(e.relatedTarget as Node)) {
                      setDropdownOpen(false);
                    }
                  }}
                  onKeyDown={handleDropdownKeyDown}
                >
                  <Link
                    ref={servicesTriggerRef}
                    href="/services/"
                    aria-haspopup="true"
                    aria-expanded={dropdownOpen}
                    aria-controls="lh-services-menu"
                    className={`inline-flex items-center gap-2 px-4 py-2.5 text-[15px] font-medium rounded-[2px] whitespace-nowrap transition-colors duration-200 hover:bg-white/[0.08] focus-visible:outline-2 focus-visible:outline-white focus-visible:outline-offset-4 ${
                      isServicesActive ? 'text-white' : 'text-white/95'
                    }`}
                  >
                    <span>Services</span>
                    <svg
                      width="12"
                      height="12"
                      viewBox="0 0 12 12"
                      aria-hidden="true"
                      className={`transition-transform duration-200 ${dropdownOpen ? 'rotate-180' : ''}`}
                    >
                      <path
                        d="M2.5 4.25L6 7.75L9.5 4.25"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.6"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </Link>

                  {/* Dropdown Menu */}
                  <ul
                    id="lh-services-menu"
                    role="menu"
                    className={`absolute left-0 top-full pt-2 min-w-[250px] list-none m-0 p-0 transition-all duration-200 ${
                      dropdownOpen
                        ? 'opacity-100 visible translate-y-0 pointer-events-auto'
                        : 'opacity-0 invisible -translate-y-1 pointer-events-none'
                    }`}
                  >
                    <div className="bg-[#121214] border border-[#39393e] border-t-[3px] border-t-[#df0712] shadow-2xl">
                      {SERVICE_MENU_ITEMS.map((item, idx) => (
                        <li
                          key={item.to}
                          role="none"
                          className={idx > 0 ? 'border-t border-[#333338]' : ''}
                        >
                          <Link
                            href={item.to}
                            role="menuitem"
                            aria-current={isCurrent(item.to) ? 'page' : undefined}
                            className={`block px-[20px] py-[15px] text-[16px] text-white transition-colors duration-150 hover:bg-[#b50913] focus:bg-[#b50913] focus:outline-none ${
                              isCurrent(item.to) ? 'bg-[#1e1e22] font-semibold' : 'bg-[#121214]'
                            }`}
                          >
                            {item.label}
                          </Link>
                        </li>
                      ))}
                    </div>
                  </ul>
                </li>

                <li>
                  <Link
                    href="/about/"
                    aria-current={isCurrent('/about/') ? 'page' : undefined}
                    className={`inline-block px-4 py-2.5 text-[15px] font-medium rounded-[2px] whitespace-nowrap transition-colors duration-200 hover:bg-white/[0.08] focus-visible:outline-2 focus-visible:outline-white focus-visible:outline-offset-4 ${
                      isCurrent('/about/') ? 'text-[#FF5A5F]' : 'text-white/95'
                    }`}
                  >
                    About
                  </Link>
                </li>

                <li>
                  <Link
                    href="/contact/"
                    aria-current={isCurrent('/contact/') ? 'page' : undefined}
                    className={`inline-block px-4 py-2.5 text-[15px] font-medium rounded-[2px] whitespace-nowrap transition-colors duration-200 hover:bg-white/[0.08] focus-visible:outline-2 focus-visible:outline-white focus-visible:outline-offset-4 ${
                      isCurrent('/contact/') ? 'text-[#FF5A5F]' : 'text-white/95'
                    }`}
                  >
                    Contact
                  </Link>
                </li>
              </ul>
            </nav>

            {/* Desktop Phone + CTA */}
            <div className="hidden lg:flex items-center gap-[24px] shrink-0">
              <a
                href="tel:0800386267"
                className="font-display font-bold text-[16px] tracking-[0.02em] text-white tabular-nums whitespace-nowrap transition-colors duration-200 hover:text-[#E10A14] focus-visible:outline-2 focus-visible:outline-white focus-visible:outline-offset-4"
              >
                0800 386 267
              </a>
              <AntiMetalButton
                href="/contact/"
                compact
                fullWidthMobile={false}
                onClick={handleQuoteClick}
              >
                Get a quote
              </AntiMetalButton>
            </div>

            {/* Mobile / Tablet Hamburger Toggler */}
            <button
              ref={mobileToggleRef}
              type="button"
              onClick={() => setMobileOpen(true)}
              aria-label="Open navigation"
              aria-controls="lh-mobile"
              aria-expanded={mobileOpen}
              className="lg:hidden grid place-items-center w-[44px] h-[44px] rounded-[2px] border border-[rgba(216,216,216,0.3)] bg-transparent text-white cursor-pointer hover:border-white/60 transition-colors"
            >
              <svg width="20" height="20" viewBox="0 0 24 24" aria-hidden="true">
                <path
                  d="M3 6h18M3 12h18M3 18h18"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="square"
                />
              </svg>
            </button>
          </div>
        </div>
      </header>

      {/* Full-Screen Mobile Navigation Overlay matching #lh-mobile */}
      {mobileOpen && (
        <div
          id="lh-mobile"
          role="dialog"
          aria-modal="true"
          aria-label="Main navigation"
          className="fixed inset-0 z-[300] bg-[#0b0b0d] text-white overflow-y-auto overscroll-contain font-display"
        >
          <div className="flex flex-col min-h-dvh box-border px-[max(6vw,20px)] pt-[calc(18px+env(safe-area-inset-top))] pb-[calc(24px+env(safe-area-inset-bottom))]">
            {/* Top row */}
            <div className="flex items-center justify-between">
              <Link
                href="/"
                aria-label="Lionheart home"
                onClick={() => setMobileOpen(false)}
              >
                <img
                  src="/assets/lionheart/lionheart-logo.png"
                  alt="Lionheart Group New Zealand"
                  className="block w-[155px] h-auto"
                />
              </Link>
              <button
                ref={mobileCloseRef}
                type="button"
                aria-label="Close navigation"
                onClick={() => {
                  setMobileOpen(false);
                  mobileToggleRef.current?.focus({ preventScroll: true });
                }}
                className="grid place-items-center w-[48px] h-[48px] bg-[#df0914] border border-[#df0914] text-white cursor-pointer"
              >
                <svg width="24" height="24" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M5 5L19 19M19 5L5 19" stroke="currentColor" strokeWidth="2" />
                </svg>
              </button>
            </div>

            {/* Mobile Nav Links */}
            <nav aria-label="Mobile navigation" className="my-auto py-[32px] sm:py-[44px]">
              {/* Services row with expandable submenu */}
              <div className="border-t border-[#343436]">
                <div className="flex items-center justify-between">
                  <Link
                    href="/services/"
                    aria-current={isCurrent('/services/') ? 'page' : undefined}
                    onClick={() => setMobileOpen(false)}
                    className={`flex-1 font-bold text-[clamp(32px,6vw,54px)] leading-[1.15] tracking-[-0.025em] py-[16px] ${
                      isCurrent('/services/') ? 'text-[#ff6368]' : 'text-white'
                    }`}
                  >
                    Services
                  </Link>
                  <button
                    type="button"
                    aria-expanded={mobileServicesOpen}
                    aria-controls="lm-services-sub"
                    aria-label="Toggle Services submenu"
                    onClick={() => setMobileServicesOpen((v) => !v)}
                    className="grid place-items-center w-[48px] h-[48px] border border-[#444449] bg-transparent text-white cursor-pointer"
                  >
                    <svg
                      width="22"
                      height="22"
                      viewBox="0 0 22 22"
                      aria-hidden="true"
                      className={`transition-transform duration-200 ${
                        mobileServicesOpen ? 'rotate-180' : ''
                      }`}
                    >
                      <path
                        d="M4 8L11 15L18 8"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                      />
                    </svg>
                  </button>
                </div>

                {mobileServicesOpen && (
                  <div id="lm-services-sub" className="pb-[14px] pl-[16px] flex flex-col">
                    {SERVICE_MENU_ITEMS.map((item) => (
                      <Link
                        key={item.to}
                        href={item.to}
                        aria-current={isCurrent(item.to) ? 'page' : undefined}
                        onClick={() => setMobileOpen(false)}
                        className={`flex items-center min-h-[44px] text-[19px] font-medium ${
                          isCurrent(item.to) ? 'text-[#ff6368]' : 'text-[#ddd]'
                        }`}
                      >
                        <span
                          aria-hidden="true"
                          className="inline-block w-[12px] h-[2px] bg-[#ef1921] mr-[14px] shrink-0"
                        />
                        {item.label}
                      </Link>
                    ))}
                  </div>
                )}
              </div>

              {/* About */}
              <div className="border-t border-[#343436] flex items-center justify-between">
                <Link
                  href="/about/"
                  aria-current={isCurrent('/about/') ? 'page' : undefined}
                  onClick={() => setMobileOpen(false)}
                  className={`flex-1 font-bold text-[clamp(32px,6vw,54px)] leading-[1.15] tracking-[-0.025em] py-[16px] ${
                    isCurrent('/about/') ? 'text-[#ff6368]' : 'text-white'
                  }`}
                >
                  About
                </Link>
              </div>

              {/* Contact */}
              <div className="border-t border-b border-[#343436] flex items-center justify-between">
                <Link
                  href="/contact/"
                  aria-current={isCurrent('/contact/') ? 'page' : undefined}
                  onClick={() => setMobileOpen(false)}
                  className={`flex-1 font-bold text-[clamp(32px,6vw,54px)] leading-[1.15] tracking-[-0.025em] py-[16px] ${
                    isCurrent('/contact/') ? 'text-[#ff6368]' : 'text-white'
                  }`}
                >
                  Contact
                </Link>
              </div>
            </nav>

            {/* Bottom actions */}
            <div className="flex flex-col sm:flex-row gap-[12px] sm:gap-[18px] items-stretch sm:items-center justify-between">
              <a
                href="tel:0800386267"
                className="text-[22px] font-bold py-[8px] text-white tabular-nums"
              >
                0800 386 267
              </a>
              <AntiMetalButton
                href="/contact/"
                onClick={handleQuoteClick}
                className="sm:min-w-[230px]"
              >
                Get a quote
              </AntiMetalButton>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
