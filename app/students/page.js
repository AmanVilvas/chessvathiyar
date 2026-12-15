import Nav from '../../components/Nav';
import Footer from '../../components/Footer';
import NextBand from '../../components/NextBand';
import PageHero from '../../components/PageHero';
import Wins from '../../components/Wins';

export const metadata = {
  title: "My students' wins | ChessVathiyar",
  description: 'Medals, trophies and big tournament days from the students Rathish Ravi has coached.',
};

export default function Students() {
  return (
    <div className="site">
      <Nav active="/students" />
      <main id="main">
        <PageHero img="/images/wins/16-festival-winners.jpg" pos="50% 40%" label="Students' wins" title="My students' wins"
          lede="From local opens to national championships, here are some of the proudest days of the kids I've coached between 2022 and 2026." />
        <section className="sec alt" id="students">
          <div className="wrap">
            <Wins />
            <p className="wins-note">Shared with the permission of my students&apos; parents.</p>
          </div>
        </section>
        <NextBand href="/tournaments">Play in a community tournament</NextBand>
      </main>
      <Footer ask />
    </div>
  );
}
