import Nav from '../../components/Nav';
import Footer from '../../components/Footer';
import NextBand from '../../components/NextBand';

export const metadata = {
  title: 'About Rathish Ravi | ChessVathiyar',
  description: 'The story of Rathish Ravi, a chess teacher from Ooty: FIDE 1670, 8th at the 2026 National Amateur Championships for Tamil Nadu.',
};

export default function About() {
  return (
    <div className="page">
      <Nav active="/about" />
      <main id="main">
        <section className="ab-hero">
          <div className="ab-wrap ab-hero-grid">
            <div>
              <p className="h-label">| About me</p>
              <h1 className="ab-title">Hi, I&apos;m<br />Rathish.</h1>
              <p className="ab-lede">Chess teacher, creator and founder. I teach the way I wish someone had taught me.</p>
            </div>
            <figure className="ab-portrait"><img src="/images/me.jpg" alt="Rathish Ravi laughing in front of a screen showing a chessboard" /></figure>
          </div>
        </section>

        <section className="ab-stats" aria-label="Rathish in numbers">
          <div className="ab-wrap facts">
            <div className="stat"><span className="v">1670</span><span className="k">FIDE rating</span></div>
            <div className="stat"><span className="v">8th</span><span className="k">2026 National Amateur Championships, playing for Tamil Nadu</span></div>
            <div className="stat"><span className="v">2018</span><span className="k">University chess champion at PSG CAS</span></div>
            <div className="stat"><span className="v">2024</span><span className="k">The year I chose chess full time</span></div>
          </div>
        </section>

        <section className="ab-letter" aria-labelledby="letter-hi">
          <div className="ab-wrap ab-letter-grid">
            <figure className="ab-letter-photo"><img src="/images/writing.jpg" alt="Rathish smiling at his desk, writing in a notebook" loading="lazy" /></figure>
            <div className="letter">
              <p className="hi" id="letter-hi">Vanakam,</p>
              <p>I grew up in Ooty, a small hill town where nobody really talked about chess. My uncle taught me when I was seven, and I lost every game to my cousins. I took it personally.</p>
              <p>We didn&apos;t have much money. <b>Coaches trained me without fees, strangers paid my entry fees</b>, and once an organiser in Wayanad simply smiled and let me play.</p>
              <p>After a detour through jobs in Mumbai, Bangalore and Pondicherry, I chose chess full time in 2024. Now the wins I&apos;m proudest of belong to my students.</p>
              <p>This site is how I pass that kindness on: <b>the teacher I wanted for my younger self</b>, for anyone starting from zero.</p>
              <p className="sig">Rathish Ravi<span>Chess teacher · Founder, The Thinking Academy</span></p>
              <a className="link" href="https://www.instagram.com/p/DfcggFmE8OP/" target="_blank" rel="noopener">See the full story with photos on Instagram <span className="arr">↗</span></a>
            </div>
          </div>
        </section>

        <section className="ab-strip" aria-labelledby="moments">
          <div className="ab-wrap">
            <h2 id="moments">A few moments</h2>
            <div className="ab-strip-grid">
              <figure><img src="/images/ooty.jpg" alt="Rathish standing in a tea field in Ooty" loading="lazy" /><figcaption>Ooty, where it started</figcaption></figure>
              <figure><img src="/images/champion.jpg" alt="Rathish as a student, concentrating during a game" loading="lazy" /><figcaption>University champion, 2018</figcaption></figure>
              <figure><img src="/images/wayanad.jpg" alt="Rathish walking through a tournament hall" loading="lazy" style={{ objectPosition: '30% 40%' }} /><figcaption>Tournament days</figcaption></figure>
              <figure><img src="/images/nationals.jpg" alt="The 2026 National Amateur Chess Championships banner and Rathish receiving his prize" loading="lazy" /><figcaption>8th at the 2026 Nationals</figcaption></figure>
              <figure><img src="/images/isb-campus.jpg" alt="Rathish smiling outside the ISB building, holding his iVenture notebook" loading="lazy" /><figcaption>ISB iVenture, today</figcaption></figure>
            </div>
          </div>
        </section>
        <NextBand href="/contact">Ask me anything</NextBand>
      </main>
      <Footer />
    </div>
  );
}
