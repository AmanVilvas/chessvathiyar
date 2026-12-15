'use client';
import { useEffect } from 'react';
import { usePathname } from 'next/navigation';

/* Scroll motion for the whole site.
   [data-rv]      slides up into place (only when it starts below the fold, so nothing visible ever blinks)
   .mk            marker annotations: their SVG paths draw on when they enter
   [data-tick]    number tickers count up when they enter */
export default function Motion() {
  const path = usePathname();
  useEffect(() => {
    const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
    const els = [...document.querySelectorAll('[data-rv], .mk, [data-tick]')];
    const fire = (el) => {
      el.classList.add('in');
      if (el.hasAttribute('data-tick')) tick(el, reduce);
    };
    if (reduce || !('IntersectionObserver' in window)) { els.forEach(fire); return; }
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => { if (e.isIntersecting) { fire(e.target); io.unobserve(e.target); } });
    }, { threshold: 0.2, rootMargin: '0px 0px -8% 0px' });
    els.forEach((el) => {
      if (el.hasAttribute('data-rv') && el.getBoundingClientRect().top > innerHeight * 0.9) el.classList.add('rv');
      io.observe(el);
    });
    return () => io.disconnect();
  }, [path]);
  return null;
}

function tick(el, reduce) {
  const to = Number(el.dataset.tick);
  const from = Number(el.dataset.from || 0);
  const out = el.querySelector('.tk-n') || el;
  if (reduce) { out.textContent = to; return; }
  const dur = 1600, t0 = performance.now();
  const step = (t) => {
    const p = Math.min(1, (t - t0) / dur);
    const e = 1 - Math.pow(2, -10 * p);              // exponential ease-out
    out.textContent = Math.round(from + (to - from) * (p === 1 ? 1 : e));
    if (p < 1) requestAnimationFrame(step);
  };
  requestAnimationFrame(step);
}
