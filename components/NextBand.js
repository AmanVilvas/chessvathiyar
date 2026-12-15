import Link from 'next/link';

export default function NextBand({ label = 'Next', href, children }) {
  return (
    <section className="next"><div className="wrap"><div><span>{label}</span><Link href={href}>{children} →</Link></div></div></section>
  );
}
