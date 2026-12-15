import Nav from '../../components/Nav';
import Footer from '../../components/Footer';
import NextBand from '../../components/NextBand';
import PageHero from '../../components/PageHero';
import { Arrow } from '../../components/ui';

export const metadata = {
  title: 'Community tournaments | ChessVathiyar',
  description: 'Online tournaments on Lichess and Chess.com for everyone who follows ChessVathiyar.',
};

export default function Tournaments() {
  return (
    <div className="site">
      <Nav active="/tournaments" />
      <main id="main">
        <PageHero img="/images/cover.jpg" pos="50% 30%" label="Tournaments" title="Community tournaments online"
          lede="Online tournaments for everyone who follows ChessVathiyar, on Lichess and Chess.com. Every level is welcome, and every game is a chance to practise a topic." />
        <section className="sec dark" id="tournaments">
          <div className="wrap">
            <div className="tn">
              <div className="tn-card" data-rv>
                <span className="label">Lichess</span>
                <h3>Arena tournaments</h3>
                <p>Play as many games as you can before the clock runs out. Each win earns points, and you&apos;re paired again the moment a game ends.</p>
              </div>
              <div className="tn-card" data-rv>
                <span className="label">Chess.com</span>
                <h3>Club events</h3>
                <p>Join the ChessVathiyar club and play in its events with other followers, at a time control that suits beginners.</p>
              </div>
              <div className="tn-card" data-rv>
                <span className="label">How to join</span>
                <h3>Three steps to play</h3>
                <ol className="tn-steps"><li>Make an account on Lichess or Chess.com.</li><li>Get the team or club link from my Instagram.</li><li>Join the event when it opens.</li></ol>
              </div>
            </div>
            <div className="tn-after">
              <p>Dates, links and results go up on Instagram first.</p>
              <a className="btn" href="https://www.instagram.com/chessvathiyar/" target="_blank" rel="noopener">Get the next tournament link <Arrow dir="out" /></a>
            </div>
          </div>
        </section>
        <NextBand href="/about">Why I do this</NextBand>
      </main>
      <Footer ask />
    </div>
  );
}
