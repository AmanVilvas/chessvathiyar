'use client';
import { useRef } from 'react';
import Link from 'next/link';

const fine = () => typeof window !== 'undefined' && matchMedia('(pointer: fine) and (prefers-reduced-motion: no-preference)').matches;

/* Magnetic button: the red magnet piece leans toward the cursor and snaps back. */
export function Magnetic({ href, external, className = '', children, strength = 0.35, ...rest }) {
  const ref = useRef(null);
  const move = (e) => {
    if (!fine()) return;
    const el = ref.current, r = el.getBoundingClientRect();
    const dx = e.clientX - (r.left + r.width / 2), dy = e.clientY - (r.top + r.height / 2);
    el.style.setProperty('--mx', `${dx * strength}px`);
    el.style.setProperty('--my', `${dy * strength}px`);
  };
  const leave = () => { ref.current.style.setProperty('--mx', '0px'); ref.current.style.setProperty('--my', '0px'); };
  const cls = `mag ${className}`.trim();
  const inner = <span className="mag-in">{children}</span>;
  if (!href) return <button ref={ref} className={cls} onPointerMove={move} onPointerLeave={leave} {...rest}>{inner}</button>;
  if (external) return <a ref={ref} className={cls} href={href} target="_blank" rel="noopener" onPointerMove={move} onPointerLeave={leave} {...rest}>{inner}</a>;
  return <Link ref={ref} className={cls} href={href} onPointerMove={move} onPointerLeave={leave} {...rest}>{inner}</Link>;
}

/* 3D tilt: a pinned photo tips toward the pointer like a print lifting off the board. */
export function Tilt({ as: Tag = 'div', className = '', children, max = 9, ...rest }) {
  const ref = useRef(null);
  const move = (e) => {
    if (!fine()) return;
    const el = ref.current, r = el.getBoundingClientRect();
    const px = (e.clientX - r.left) / r.width - 0.5, py = (e.clientY - r.top) / r.height - 0.5;
    el.style.setProperty('--rx', `${(-py * max).toFixed(2)}deg`);
    el.style.setProperty('--ry', `${(px * max).toFixed(2)}deg`);
    el.classList.add('tilting');
  };
  const leave = () => { const s = ref.current.style; s.setProperty('--rx', '0deg'); s.setProperty('--ry', '0deg'); ref.current.classList.remove('tilting'); };
  return <Tag ref={ref} className={`tilt ${className}`.trim()} onPointerMove={move} onPointerLeave={leave} {...rest}>{children}</Tag>;
}
