'use client';
import { useEffect, useRef, useState } from 'react';

/* The classroom demo board. Squares light up under the pointer and fade like marker on vinyl,
   pieces slide onto their squares, then the knight jumps g1-f3 while a marker arrow draws its path. */

const FILES = 'abcdefgh';
// [piece, file 0-7, rank 1-8]
const PIECES = [
  ['bK', 6, 8], ['bR', 7, 8], ['bP', 6, 7], ['bP', 7, 7],
  ['wP', 0, 2], ['wP', 1, 2], ['wB', 2, 1], ['wK', 4, 1], ['wR', 7, 1],
];

export default function HeroBoard() {
  const [knightOnF3, setKnight] = useState(false);
  const litTimers = useRef({});

  useEffect(() => {
    const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
    const t = setTimeout(() => setKnight(true), reduce ? 0 : 1900);
    return () => clearTimeout(t);
  }, []);

  const light = (i) => (e) => {
    if (e.pointerType !== 'mouse') return;
    const el = e.currentTarget;
    el.classList.add('lit');
    clearTimeout(litTimers.current[i]);
    litTimers.current[i] = setTimeout(() => el.classList.remove('lit'), 520);
  };

  const squares = [];
  for (let r = 8; r >= 1; r--) {
    for (let f = 0; f < 8; f++) {
      const i = (8 - r) * 8 + f;
      squares.push(<span key={i} className={`hb-sq${(f + r) % 2 === 1 ? ' d' : ''}`} onPointerEnter={light(i)} />);
    }
  }
  const pos = (f, r) => ({ '--x': f, '--y': 8 - r });

  return (
    <div className="hb" aria-hidden="true">
      <div className="hb-frame">
        <span className="hb-files">{[...FILES].map((c) => <i key={c}>{c}</i>)}</span>
        <span className="hb-ranks">{[8, 7, 6, 5, 4, 3, 2, 1].map((n) => <i key={n}>{n}</i>)}</span>
        <div className="hb-grid">
          {squares}
          {PIECES.map(([p, f, r], k) => (
            <img key={k} className="hb-pc" src={`/images/pieces/${p}.svg`} alt="" style={{ ...pos(f, r), '--k': k }} />
          ))}
          <img className={`hb-pc hb-n${knightOnF3 ? ' moved' : ''}`} src="/images/pieces/wN.svg" alt="" style={{ ...(knightOnF3 ? pos(5, 3) : pos(6, 1)), '--k': 9 }} />
          <svg className={`hb-arrow${knightOnF3 ? ' on' : ''}`} viewBox="0 0 8 8" fill="none">
            <path d="M6.5 7.5 V5.55 H5.62" pathLength="1" />
            <path d="M5.98 5.28 5.5 5.55 5.98 5.82" pathLength="1" className="head" />
          </svg>
        </div>
      </div>
      <span className="hb-clip l" /><span className="hb-clip r" />
    </div>
  );
}
