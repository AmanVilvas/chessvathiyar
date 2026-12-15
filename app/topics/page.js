import Nav from '../../components/Nav';
import Footer from '../../components/Footer';
import NextBand from '../../components/NextBand';
import Topics from '../../components/Topics';

export const metadata = {
  title: 'Chess topics from zero to 1500 | ChessVathiyar',
  description: 'Five levels and 74 chess topics from zero to 1500 in learning order, each with what you learn, the goal, what to learn first, puzzles and Tamil videos.',
};

export default function TopicsPage() {
  return (
    <div className="site">
      <Nav active="/topics" />
      <main id="main">
        <div className="tl-top" />
        <Topics />
        <NextBand href="/students">See my students&apos; wins</NextBand>
      </main>
      <Footer ask />
    </div>
  );
}
