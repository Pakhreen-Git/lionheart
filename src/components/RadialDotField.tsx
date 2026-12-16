'use client';

import React, { useEffect, useRef } from 'react';

interface RadialDotFieldProps {
  tone: 'dark' | 'light' | 'red';
  variant?: 'section' | 'marquee';
  className?: string;
  contentClassName?: string;
  background?: React.ReactNode;
  id?: string;
  as?: 'section' | 'div' | 'footer';
  children: React.ReactNode;
}

const RADIUS = 230;
const RADIUS_SQ = RADIUS * RADIUS;

/**
 * Reproduces Lionheart's signature dotted background and cursor-reactive radial dot bloom:
 * - Regular 20px-spaced individual dots (no connecting grid lines)
 * - Lazy, viewport-aware SVG mask protecting text nodes from dot overlap (zero off-screen reflows)
 * - Pointer-reactive HiDPI canvas rendering larger red dots (#e01926, or #fff on red bands)
 *   around the cursor centre, fading radius and opacity smoothly towards a 230px edge.
 */
export function RadialDotField({
  tone,
  variant = 'section',
  className = '',
  contentClassName = 'relative z-10',
  background,
  id,
  as = 'section',
  children,
}: RadialDotFieldProps) {
  const hostRef = useRef<HTMLElement | null>(null);
  const layerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const host = hostRef.current;
    const layer = layerRef.current;
    if (!host || !layer) return;

    const media = window.matchMedia('(prefers-reduced-motion: reduce), (hover: none)');
    const isRed = tone === 'red';
    const isLight = tone === 'light';

    layer.style.setProperty(
      '--dot-tone',
      isLight ? 'rgba(30, 24, 27, 0.10)' : 'rgba(255, 255, 255, 0.12)'
    );

    let pendingMask = 0;
    let resizeDebounce: number | null = null;
    let disposed = false;
    let isNearViewport = false;
    let lastW = 0;
    let lastH = 0;

    const protectText = (force = false) => {
      pendingMask = 0;
      if (disposed || !host || !layer || !isNearViewport) return;
      const box = layer.getBoundingClientRect();
      const w = Math.ceil(box.width);
      const h = Math.ceil(box.height);
      if (!w || !h) return;
      if (!force && w === lastW && h === lastH) return;
      lastW = w;
      lastH = h;

      const holes: string[] = [];
      const walker = document.createTreeWalker(host, NodeFilter.SHOW_TEXT);
      const range = document.createRange();
      while (walker.nextNode()) {
        const node = walker.currentNode;
        const parent = node.parentElement;
        if (
          !node.nodeValue ||
          !node.nodeValue.trim() ||
          !parent ||
          parent.closest('script,style,svg,.lh-dots,.lh-mq-track')
        ) {
          continue;
        }
        range.selectNodeContents(node);
        const rects = range.getClientRects();
        for (let idx = 0; idx < rects.length; idx++) {
          const r = rects[idx];
          if (r.width && r.height) {
            holes.push(
              `<rect x="${Math.floor(r.left - box.left - 13)}" y="${Math.floor(
                r.top - box.top - 8
              )}" width="${Math.ceil(r.width + 26)}" height="${Math.ceil(r.height + 16)}" rx="7"/>`
            );
          }
        }
      }

      if (!holes.length) {
        layer.style.maskImage = '';
        layer.style.webkitMaskImage = '';
        return;
      }

      const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}"><mask id="m"><rect width="100%" height="100%" fill="white"/><g fill="black">${holes.join(
        ''
      )}</g></mask><rect width="100%" height="100%" fill="white" mask="url(#m)"/></svg>`;
      const url = `url("data:image/svg+xml,${encodeURIComponent(svg)}")`;
      layer.style.maskImage = url;
      layer.style.webkitMaskImage = url;
    };

    const refreshMask = (force = false) => {
      if (!isNearViewport || pendingMask) return;
      pendingMask = requestAnimationFrame(() => protectText(force));
    };

    let resizeObserver: ResizeObserver | null = null;
    let intersectionObserver: IntersectionObserver | null = null;

    if (variant === 'marquee') {
      const grad = 'linear-gradient(black, transparent 18%, transparent 82%, black)';
      layer.style.maskImage = grad;
      layer.style.webkitMaskImage = grad;
    } else {
      resizeObserver = new ResizeObserver(() => {
        if (!isNearViewport) return;
        if (resizeDebounce) window.clearTimeout(resizeDebounce);
        resizeDebounce = window.setTimeout(() => {
          resizeDebounce = null;
          refreshMask(false);
        }, 120);
      });
      resizeObserver.observe(host);

      if (document.fonts && document.fonts.ready) {
        document.fonts.ready.then(() => {
          if (isNearViewport) refreshMask(true);
        });
      }

      // Defer expensive text-mask TreeWalker until section is near viewport
      intersectionObserver = new IntersectionObserver(
        (entries) => {
          const entry = entries[0];
          if (!entry) return;
          isNearViewport = entry.isIntersecting;
          if (isNearViewport) {
            refreshMask(false);
          }
        },
        { rootMargin: '250px 0px' }
      );
      intersectionObserver.observe(host);
    }

    // Cursor-reactive radial dot bloom canvas
    let canvas: HTMLCanvasElement | null = null;
    let ctx: CanvasRenderingContext2D | null = null;
    let frame = 0;
    let x = 0;
    let y = 0;
    let tx = 0;
    let ty = 0;
    let a = 0;
    let goal = 0;

    const schedule = () => {
      if (!frame) {
        frame = requestAnimationFrame(draw);
      }
    };

    const draw = () => {
      frame = 0;
      if (disposed || !canvas || !ctx) return;

      x += (tx - x) * 0.17;
      y += (ty - y) * 0.17;
      a += (goal - a) * 0.15;

      if (Math.abs(goal - a) < 0.006) a = goal;
      if (!a) {
        canvas.remove();
        canvas = null;
        ctx = null;
        return;
      }

      const left = 20 * Math.round(x / 20) - 240;
      const top = 20 * Math.round(y / 20) - 240;
      canvas.style.transform = `translate3d(${left}px, ${top}px, 0)`;

      ctx.clearRect(0, 0, 480, 480);
      ctx.fillStyle = isRed ? '#ffffff' : '#e01926';

      for (let i = 10; i < 480; i += 20) {
        const dx = left + i - x;
        const dxSq = dx * dx;
        if (dxSq >= RADIUS_SQ) continue;

        for (let j = 10; j < 480; j += 20) {
          const dy = top + j - y;
          const distSq = dxSq + dy * dy;
          if (distSq >= RADIUS_SQ) continue;

          const dist = Math.sqrt(distSq);
          const falloff = 1 - dist / RADIUS;
          const k = a * falloff * falloff;
          if (k < 0.012) continue;

          ctx.globalAlpha = Math.min(0.62, k * 0.92);
          ctx.beginPath();
          ctx.arc(i + dx * k * 0.24, j + dy * k * 0.24, 1 + 1.45 * k, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      if (a !== goal || Math.abs(tx - x) + Math.abs(ty - y) > 0.35) {
        schedule();
      }
    };

    const onPointerMove = (e: PointerEvent) => {
      if (media.matches || e.pointerType === 'touch') return;
      const rect = layer.getBoundingClientRect();
      tx = e.clientX - rect.left;
      ty = e.clientY - rect.top;

      if (!canvas) {
        canvas = document.createElement('canvas');
        ctx = canvas.getContext('2d');
        if (!ctx) {
          canvas = null;
          return;
        }
        const scale = Math.min(window.devicePixelRatio || 1, 1.5);
        canvas.width = Math.round(480 * scale);
        canvas.height = Math.round(480 * scale);
        ctx.scale(scale, scale);
        layer.appendChild(canvas);
        x = tx;
        y = ty;
      }

      goal = 1;
      schedule();
    };

    const reset = () => {
      if (canvas) {
        goal = 0;
        if (media.matches) a = 0;
        schedule();
      }
    };

    host.addEventListener('pointermove', onPointerMove, { passive: true });
    host.addEventListener('pointerleave', reset);
    host.addEventListener('pointercancel', reset);
    media.addEventListener('change', reset);

    return () => {
      disposed = true;
      if (pendingMask) cancelAnimationFrame(pendingMask);
      if (frame) cancelAnimationFrame(frame);
      if (resizeDebounce) clearTimeout(resizeDebounce);
      resizeObserver?.disconnect();
      intersectionObserver?.disconnect();
      host.removeEventListener('pointermove', onPointerMove);
      host.removeEventListener('pointerleave', reset);
      host.removeEventListener('pointercancel', reset);
      media.removeEventListener('change', reset);
      if (canvas) {
        canvas.remove();
        canvas = null;
      }
    };
  }, [tone, variant]);

  const Tag = as;

  return (
    <Tag
      ref={hostRef as never}
      id={id}
      className={`lh-field ${className}`}
    >
      {background}
      <div ref={layerRef} className="lh-dots" aria-hidden="true" />
      <div className={contentClassName}>{children}</div>
    </Tag>
  );
}
