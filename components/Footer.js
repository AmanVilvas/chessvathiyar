import Link from 'next/link';

export default function Footer() {
  return (
    <footer>
      <div className="wrap">
        <Link className="brand" href="/"><span className="tile"><img src="/images/pieces/wN.svg" alt="" /></span>ChessVathiyar</Link>
        <nav aria-label="Footer">
          <Link href="/topics">Topics</Link><Link href="/students">Students</Link><Link href="/tournaments">Tournaments</Link><Link href="/about">About me</Link><Link href="/contact">Contact</Link>
        </nav>
        <p className="legal">© 2026 ChessVathiyar · Chess pieces: cburnett set by Colin M.L. Burnett (GPLv2+), as used on Lichess.</p>
      </div>
    </footer>
  );
}
