import Link from 'next/link';
import Nav from '../components/Nav';

export default function Home() {
  return (
    <div className="home">
      <Nav active="/" />
      <main id="main">
        <section className="h-hero">
          <img className="photo" src="/images/portrait.jpg" alt="Rathish Ravi, ChessVathiyar, smiling against a black background" />
          <div className="inner">
            <div className="h-main">
              <div>
                <p className="h-label">| <b>Vanakam!</b> I&apos;m Rathish Ravi</p>
                <h1 className="h-title">Chess,<br />made simple.
                  <Link href="/topics" aria-label="See the topics">
                    <svg viewBox="0 0 24 24" fill="none"><circle cx="12" cy="12" r="11" stroke="currentColor" strokeOpacity=".55" /><path d="M7.5 16.5 16.5 7.5M9 7.5h7.5V15" stroke="currentColor" strokeWidth="1.1" /></svg>
                  </Link>
                </h1>
                <p className="h-lede">I&apos;m a <strong>chess teacher, creator and entrepreneur</strong> on a mission to make chess simple, enjoyable and accessible to everyone, whether you&apos;ve never touched a board or you&apos;re chasing your next rating jump.</p>
              </div>
              <div className="h-side">
                <ul><li><Link href="/topics">Topics</Link></li><li><Link href="/students">Students&apos; wins</Link></li><li><Link href="/tournaments">Tournaments</Link></li></ul>
                <p>From zero to 1500,<br />one topic at a time</p>
              </div>
            </div>
            <div className="h-bottom">
              <div className="h-cards">
                <Link className="h-card" href="/topics"><span className="top">Learn in the<br />right order.</span><img src="/images/pieces/wN.svg" alt="" /><span className="bot">5 levels<br />74 topics</span></Link>
                <Link className="h-card" href="/about"><span className="big">1670<span>↗</span></span><span className="bot">FIDE rating</span></Link>
                <Link className="h-card" href="/about"><span className="big">8th<span>↗</span></span><span className="bot">2026 Nationals<br />for Tamil Nadu</span></Link>
              </div>
              <div className="h-social"><a href="https://www.instagram.com/chessvathiyar/" target="_blank" rel="noopener">Instagram ↗</a><span aria-hidden="true">·</span><span lang="ta">வாத்தியார்</span> means teacher</div>
            </div>
          </div>
        </section>

        <section className="h-learn" aria-labelledby="learn-title">
          <div className="hw h-learn-grid">
            <div className="h-learn-copy">
              <h2 id="learn-title">What should I learn next?</h2>
              <p>I&rsquo;ve put 74 chess topics in the order I&rsquo;d teach them, from your first move to playing toward 1500 on Chess.com.</p>
              <Link className="h-btn" href="/topics">Explore the roadmap <span className="arr">→</span></Link>
            </div>
            <figure className="h-learn-photo"><img src="/images/training.jpg" alt="Rathish thinking over his position at a national tournament" loading="lazy" /></figure>
          </div>
        </section>

        <section className="h-students" aria-labelledby="students-title">
          <div className="hw">
            <h2 id="students-title">Meet my students.</h2>
            <div className="h-students-grid">
              <figure className="h-ph main">
                <img src="/images/wins/01-girls-nationals.jpg" alt="A young student holding her trophy in front of the All-Girls National Chess Championships banner in Chicago" loading="lazy" />
                <figcaption>My student with her trophy at the 20th Annual All-Girls National Chess Championships, Chicago, 2025.</figcaption>
              </figure>
              <figure className="h-ph side">
                <img src="/images/wins/16-festival-winners.jpg" alt="A group of young players holding trophies and certificates at a festival chess tournament" loading="lazy" />
                <figcaption>Trophies and certificates at a Mid-Autumn Festival chess tournament.</figcaption>
              </figure>
            </div>
            <Link className="h-more" href="/students">See my students&rsquo; wins <span className="arr">→</span></Link>
          </div>
        </section>
      </main>

      <footer className="h-foot">
        <div className="hw">
          <div className="h-foot-ask">
            <h2>Have a chess question?</h2>
            <a className="h-btn" href="https://ig.me/m/chessvathiyar" target="_blank" rel="noopener">Message me on Instagram <span className="arr">↗</span></a>
          </div>
          <div className="h-foot-row">
            <Link className="h-mark" href="/" aria-label="ChessVathiyar home"><img src="/images/pieces/wN.svg" alt="" />ChessVathiyar</Link>
            <nav aria-label="Footer"><Link href="/topics">Topics</Link><span aria-hidden="true">·</span><Link href="/tournaments">Tournaments</Link><span aria-hidden="true">·</span><Link href="/about">About</Link><span aria-hidden="true">·</span><Link href="/contact">Contact</Link></nav>
          </div>
          <p className="h-legal">© 2026 ChessVathiyar · Chess pieces: cburnett set by Colin M.L. Burnett (GPLv2+), as used on Lichess.</p>
        </div>
      </footer>
    </div>
  );
}
