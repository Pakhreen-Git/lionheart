'use client';

import React from 'react';
import Link from 'next/link';

const CHEVRON_DOTS: ReadonlyArray<[number, number, number]> = [
  [2, 2, 0],
  [5, 5, 0.05],
  [8, 8, 0.1],
  [5, 11, 0.15],
  [2, 14, 0.2],
  [6, 2, 0.05],
  [9, 5, 0.1],
  [12, 8, 0.15],
  [9, 11, 0.2],
  [6, 14, 0.25],
];

const CHEVRON_COUNT = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11];

function DotChevronPanel() {
  return (
    <span className="am-panel" aria-hidden="true">
      {CHEVRON_COUNT.map((k) => (
        <svg key={k} width="14" height="16" viewBox="0 0 14 16" aria-hidden="true">
          {CHEVRON_DOTS.map(([cx, cy, delay], idx) => (
            <circle
              key={idx}
              cx={cx}
              cy={cy}
              r="1"
              style={{ animationDelay: `${(k * 0.12 + delay).toFixed(2)}s` }}
            />
          ))}
        </svg>
      ))}
    </span>
  );
}

interface AntiMetalButtonProps {
  href: string;
  children: React.ReactNode;
  variant?: 'default' | 'ghost' | 'on-light' | 'ghost-light';
  compact?: boolean;
  fullWidthMobile?: boolean;
  className?: string;
  onClick?: (e: React.MouseEvent<HTMLAnchorElement>) => void;
}

export function AntiMetalButton({
  href,
  children,
  variant = 'default',
  compact = false,
  fullWidthMobile = true,
  className = '',
  onClick,
}: AntiMetalButtonProps) {
  const variantClass =
    variant === 'ghost'
      ? 'am-ghost'
      : variant === 'on-light'
      ? 'am-on-light'
      : variant === 'ghost-light'
      ? 'am-ghost-light'
      : '';

  const classes = [
    'lh-am-btn',
    variantClass,
    compact ? 'am-compact' : '',
    fullWidthMobile ? 'max-md:w-full' : '',
    className,
  ]
    .filter(Boolean)
    .join(' ');

  const isExternalOrProtocol =
    href.startsWith('tel:') ||
    href.startsWith('mailto:') ||
    href.startsWith('http://') ||
    href.startsWith('https://') ||
    href.startsWith('#');

  const handleHashClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (onClick) onClick(e);
    if (!e.defaultPrevented && href.startsWith('#')) {
      const target = document.getElementById(href.slice(1));
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }
  };

  if (isExternalOrProtocol) {
    return (
      <a
        href={href}
        className={classes}
        onClick={handleHashClick}
        target={href.startsWith('http') ? '_blank' : undefined}
        rel={href.startsWith('http') ? 'noopener noreferrer' : undefined}
      >
        <DotChevronPanel />
        <span className="am-label">{children}</span>
      </a>
    );
  }

  return (
    <Link href={href} className={classes} onClick={onClick}>
      <DotChevronPanel />
      <span className="am-label">{children}</span>
    </Link>
  );
}
