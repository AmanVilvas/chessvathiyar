/* Server-safe pieces of the demo-board kit. */

export function Arrow({ dir = 'right', className = '' }) {
  const d = {
    right: 'M4 12h15M13 6l6 6-6 6',
    out: 'M6 18 18 6M8 6h10v10',
    down: 'M12 4v15M6 13l6 6 6-6',
  }[dir];
  return (
    <svg className={`ico ${className}`.trim()} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d={d} stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

/* Hand-drawn marker strokes. Each path draws on when it scrolls in (see Motion). */
const MARKS = {
  underline: { vb: '0 0 300 24', d: 'M4 16C60 8 130 6 190 9s80 6 104 3' },
  circle: { vb: '0 0 300 120', d: 'M150 8C70 6 10 28 8 62c-2 36 64 52 150 50 80-2 136-22 134-56C290 26 220 6 140 12 110 14 90 18 74 24' },
  arrow: { vb: '0 0 120 90', d: 'M6 10c30 2 64 18 82 54M70 62l20 8 6-22' },
  scribble: { vb: '0 0 300 30', d: 'M4 20c40-14 60 10 98-4s60 12 98-2 58 8 96-6' },
};

export function Mark({ kind = 'underline', className = '', delay = 0 }) {
  const m = MARKS[kind];
  return (
    <svg className={`mk mk-${kind} ${className}`.trim()} viewBox={m.vb} fill="none" preserveAspectRatio="none" aria-hidden="true" style={{ '--d': `${delay}ms` }}>
      <path d={m.d} pathLength="1" />
    </svg>
  );
}

/* Number ticker: counts up when it scrolls in. Server-rendered with the final value. */
export function Ticker({ to, from = 0, suffix = '' }) {
  return <span className="tk" data-tick={to} data-from={from}><span className="tk-n">{to}</span>{suffix}</span>;
}

/* Infinite marquee. Content is rendered twice so the loop is seamless; the copy is hidden from assistive tech. */
export function Marquee({ children, reverse = false, speed = 60, className = '' }) {
  return (
    <div className={`mq ${reverse ? 'rev' : ''} ${className}`.trim()} style={{ '--dur': `${speed}s` }}>
      <div className="mq-track">
        <div className="mq-set">{children}</div>
        <div className="mq-set" aria-hidden="true" inert>{children}</div>
      </div>
    </div>
  );
}
