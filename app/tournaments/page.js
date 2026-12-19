import Nav from '../../components/Nav';
import Footer from '../../components/Footer';
import Tournament from '../../components/Tournament';

export const metadata = {
  title: 'Sunday Chess Tournament | ChessVathiyar',
  description: 'A free Sunday chess tournament on Lichess, usually at 7:30 PM IST. All levels welcome. Hosted by Rathish Ravi.',
};

export default function Tournaments() {
  return (
    <div className="site">
      <Nav active="/tournaments" />
      <main id="main">
        <Tournament />
      </main>
      <Footer variant="slim" />
    </div>
  );
}
