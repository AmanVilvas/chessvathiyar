import Link from 'next/link';
import { Magnetic } from './fx';
import { Arrow } from './ui';

const ITEMS = [
  ['/topics', 'Topics', 'a'],
  ['/students', 'Students', 'b'],
  ['/tournaments', 'Tournaments', 'c'],
  ['/about', 'About', 'd'],
  ['/contact', 'Contact', 'e'],
];

export default function Nav({ active, action }) {
  return (
    <header className="bar">
      <Link className="logo" href="/" aria-label="ChessVathiyar home" aria-current={active === '/' ? 'page' : undefined}>
        <span className="logo-mag"><img src="/images/pieces/wN.svg" alt="" /></span>
        <span className="logo-t">Chess<b>Vathiyar</b></span>
      </Link>
      <nav aria-label="Main">
        {ITEMS.map(([href, label, co]) => {
          const on = href === active;
          return (
            <Link key={href} href={href} className={on ? 'on' : undefined} aria-current={on ? 'page' : undefined}>
              <i aria-hidden="true">{co}</i>{label}
            </Link>
          );
        })}
      </nav>
      {action
        ? <Link className="cta-line sm nav-cta" href={action.href}>{action.label}</Link>
        : <Magnetic href="/contact" className="cta sm nav-cta" strength={0.25}>Message Rathish <Arrow /></Magnetic>}
    </header>
  );
}
