import Link from 'next/link';
import { Magnetic } from './fx';
import { Arrow, Mark } from './ui';
import site from '../data/site.json';

const CREDIT = '© 2026 ChessVathiyar · Chess pieces: cburnett set by Colin M.L. Burnett (GPLv2+), as used on Lichess.';

const Logo = () => (
  <Link className="logo" href="/" aria-label="ChessVathiyar home">
    <span className="logo-mag"><img src="/images/pieces/wN.svg" alt="" /></span>
    <span className="logo-t">Chess<b>Vathiyar</b></span>
  </Link>
);

/* variant "slim": logo and credit (tournaments). "back": credit and Back to home (contact). */
export default function Footer({ ask = false, variant }) {
  if (variant) {
    return (
      <footer className="foot">
        <div className={`foot-row foot-${variant}`}>
          {variant === 'slim' && <Logo />}
          <p className="foot-credit">{CREDIT}</p>
          {variant === 'back' && <Link className="foot-home" href={site.contact.back.href}>{site.contact.back.label}</Link>}
        </div>
      </footer>
    );
  }
  return (
    <footer className="foot">
      {ask && (
        <div className="foot-ask">
          <div className="foot-board" aria-hidden="true">{Array.from({ length: 32 }, (_, i) => <span key={i} className={(i + Math.floor(i / 8)) % 2 ? 'd' : ''} />)}</div>
          <div className="foot-ask-in" data-rv>
            <h2 className="big">Have a chess <span className="u">question?<Mark kind="underline" delay={150} /></span></h2>
            <Magnetic href="https://ig.me/m/chessvathiyar" external className="cta xl">Message me on Instagram <Arrow dir="out" /></Magnetic>
          </div>
        </div>
      )}
      <div className="foot-row">
        <Logo />
        <nav aria-label="Footer">
          <Link href="/topics">Topics</Link><Link href="/students">Students</Link><Link href="/tournaments">Tournaments</Link><Link href="/about">About me</Link><Link href="/contact">Contact</Link>
        </nav>
      </div>
      <p className="legal">{CREDIT}</p>
    </footer>
  );
}
