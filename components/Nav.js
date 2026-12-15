import Link from 'next/link';

const ITEMS = [
  ['/', 'Home', false],
  ['/topics', 'Topics', false],
  ['/students', 'Students', true],
  ['/tournaments', 'Tournaments', true],
  ['/about', 'About', true],
  ['/contact', 'Contact', false],
];

export default function Nav({ active }) {
  return (
    <>
      <nav className="h-nav" aria-label="Main">
        {ITEMS.map(([href, label, x]) => {
          const on = href === active;
          return (
            <Link key={href} href={href} className={`${x ? 'x ' : ''}${on ? 'on' : ''}`.trim()} aria-current={on ? 'page' : undefined}>
              {label}
            </Link>
          );
        })}
      </nav>
      <Link className="h-cta" href="/topics">Start learning <span className="arr">↗</span></Link>
    </>
  );
}
