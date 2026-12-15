import Link from 'next/link';
import { Arrow } from './ui';

export default function NextBand({ label = 'Next', href, children }) {
  return (
    <section className="nextb">
      <Link href={href} className="nextb-in" data-rv>
        <span className="mkr">{label}</span>
        <span className="nextb-t">{children}</span>
        <span className="nextb-go"><Arrow /></span>
      </Link>
    </section>
  );
}
