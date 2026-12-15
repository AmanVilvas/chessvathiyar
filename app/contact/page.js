import Nav from '../../components/Nav';
import Footer from '../../components/Footer';
import NextBand from '../../components/NextBand';
import PageHero from '../../components/PageHero';
import { Arrow } from '../../components/ui';
import ContactForm from '../../components/ContactForm';

export const metadata = {
  title: 'Contact | ChessVathiyar',
  description: 'Ask Rathish Ravi a question about chess, a collaboration, or anything else.',
};

export default function Contact() {
  return (
    <div className="site">
      <Nav active="/contact" />
      <main id="main">
        <PageHero img="/images/isb.jpg" pos="50% 55%" label="Contact" title="Ask me anything"
          lede="A question about a topic, a collaboration, or anything else. Send it here and I'll get back to you." />
        <section className="sec alt" id="contact">
          <div className="wrap contact-grid">
            <div className="head" style={{ margin: 0 }}>
              <p className="alt-line">You can also message me on Instagram at <a className="tlink" href="https://www.instagram.com/chessvathiyar/" target="_blank" rel="noopener">@chessvathiyar <Arrow dir="out" /></a></p>
            </div>
            <ContactForm />
          </div>
        </section>
        <NextBand label="Back to" href="/">The home page</NextBand>
      </main>
      <Footer />
    </div>
  );
}
