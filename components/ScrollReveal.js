'use client';
import { useEffect } from 'react';
import { usePathname } from 'next/navigation';

/* Elements that fade/slide in as they scroll into view. Only things below the fold are hidden first,
   so nothing visible at load time ever flashes. */
const TARGETS = [
  '.h-learn-copy', '.h-learn-photo', '.h-students h2', '.h-ph', '.h-more', '.h-foot-ask', '.h-foot-row',
  '.p-hero-in', '.wins .win', '.wins-note', '.tn-card', '.tn-after', '.stat', '.ab-letter-photo', '.letter > *',
  '.ab-strip h2', '.ab-strip-grid figure', '.form', '.contact-grid .head', '.next .wrap', '.tl-item',
].join(',');

export default function ScrollReveal() {
  const path = usePathname();
  useEffect(() => {
    const els = [...document.querySelectorAll(TARGETS)];
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } });
    }, { threshold: 0.12, rootMargin: '0px 0px -6% 0px' });
    els.forEach((el, i) => {
      if (el.getBoundingClientRect().top < innerHeight * 0.92) return;   // already on screen
      el.classList.add('rv');
      el.style.setProperty('--rv-d', `${(i % 4) * 70}ms`);                 // light stagger among siblings
      io.observe(el);
    });
    return () => io.disconnect();
  }, [path]);
  return null;
}
