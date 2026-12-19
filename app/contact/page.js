import Nav from '../../components/Nav';
import Footer from '../../components/Footer';
import { Mark } from '../../components/ui';
import site from '../../data/site.json';

const c = site.contact;

export const metadata = {
  title: 'Contact | ChessVathiyar',
  description: 'Message Rathish Ravi on WhatsApp or Instagram about chess, coaching or a collaboration, in Tamil or English.',
};

export default function Contact() {
  return (
    <div className="site">
      <Nav active="/contact" action={c.navAction} />
      <main id="main">
        <section className="ct">
          <div className="ct-copy">
            <p className="mkr ct-hi">{c.greeting}</p>
            <h1 className="ct-title">{c.heading}</h1>
            <Mark kind="scribble" className="ct-mk" delay={400} />
            <p className="ct-body">{c.body}</p>
            <a className="cta xl ct-wa" href={c.primary.href} target="_blank" rel="noopener">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M12 3a9 9 0 0 0-7.8 13.5L3 21l4.6-1.2A9 9 0 1 0 12 3Z" /><path d="M8.6 8.2c.3-.7 1.3-.8 1.6-.1l.7 1.7-.8 1c.8 1.5 1.9 2.5 3.4 3.2l.9-.9 1.7.8c.6.4.2 1.6-.7 1.9-3 .9-7.8-4-6.8-7.6Z" /></svg>
              {c.primary.label}
            </a>
            <a className="ct-ig" href={c.secondary.href} target="_blank" rel="noopener">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="5" /><circle cx="12" cy="12" r="4.2" /><path d="M17.3 6.7h.01" strokeWidth="2.6" strokeLinecap="round" /></svg>
              <span>{c.secondary.label}</span>
            </a>
          </div>
          <figure className="pin ct-pin">
            <div className="ct-photo">
              <img src="/images/me.jpg" alt={c.portraitAlt} />
              <img className="ct-sign" src="/images/signature.png" alt="" />
            </div>
          </figure>
        </section>
        <div className="cv-rank" aria-hidden="true">{Array.from({ length: 16 }, (_, i) => <span key={i} />)}</div>
      </main>
      <Footer variant="back" />
    </div>
  );
}
