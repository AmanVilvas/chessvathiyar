import Nav from '../../components/Nav';
import Footer from '../../components/Footer';
import Topics from '../../components/Topics';

export const metadata = {
  title: 'Chess lessons from zero to 1500 | ChessVathiyar',
  description: '86 core chess lessons across five levels, from your first move to 1500 on Chess.com rapid, each with one video and one Lichess activity.',
};

export default function TopicsPage() {
  return (
    <div className="site">
      <Nav active="/topics" />
      <main id="main">
        <Topics />
      </main>
      <Footer />
    </div>
  );
}
