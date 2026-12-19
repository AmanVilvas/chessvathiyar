import Link from 'next/link';
import Nav from '../components/Nav';
import Footer from '../components/Footer';
import HeroBoard from '../components/HeroBoard';
import { Magnetic, Tilt } from '../components/fx';
import { Arrow, Mark, Ticker, Marquee } from '../components/ui';
import { WINS } from '../lib/wins';
import { LEVELS, CORE, OPTIONAL_COUNT } from '../lib/lessons';
import site from '../data/site.json';

const ROW = WINS.slice(0, 8), ROW2 = WINS.slice(8);

function WinCard({ w }) {
  const [name, alt, tag] = w;
  return (
    <Tilt as="figure" className="pin mq-pin">
      <img src={`/images/wins/${name}.jpg`} alt={alt} loading="lazy" />
      {tag && <figcaption>{tag}</figcaption>}
    </Tilt>
  );
}

export default function Home() {
  return (
    <div className="site home">
      <Nav active="/" />
      <main id="main">
        <section className="hx">
          <div className="hx-board">
            <HeroBoard />
            <h1 className="hx-title">
              <span className="ln"><span>Chess,</span></span>{' '}
              <span className="ln"><span>made</span></span>{' '}
              <span className="ln"><span>simple.<Mark kind="scribble" className="hx-mk" delay={1300} /></span></span>
            </h1>
          </div>

          <div className="hx-side">
            <p className="hx-hi"><span className="mkr">Vanakam!</span> I&apos;m Rathish Ravi</p>
            <figure className="pin hx-pin">
              <img src="/images/portrait.jpg" alt="Rathish Ravi, ChessVathiyar, smiling against a black background" />
            </figure>
            <p className="hx-lede">I&apos;m a <strong>chess teacher and creator.</strong> I built ChessVathiyar because I believe chess should be free for everyone.</p>
            <div className="acts hx-acts">
              <Magnetic href={site.home.primary.href} className="cta xl">{site.home.primary.label} <Arrow /></Magnetic>
              <Link className="cta-line" href={site.home.secondary.href}>{site.home.secondary.label}</Link>
            </div>
          </div>

          <ul className="rank" aria-label="Rathish in numbers">
            <li><Link href="/about"><b><Ticker to={1670} from={800} /></b><span>FIDE rating</span></Link></li>
            <li><Link href="/about"><b><Ticker to={8} suffix="th" /></b><span>2026 Nationals for Tamil Nadu</span></Link></li>
            <li><Link href="/topics"><b><Ticker to={CORE.length} /></b><span>core lessons across {LEVELS.length} levels, plus {OPTIONAL_COUNT} optional</span></Link></li>
            <li className="tamil"><a href="https://www.instagram.com/chessvathiyar/" target="_blank" rel="noopener"><b lang="ta">வாத்தியார்</b><span>means teacher · Instagram <Arrow dir="out" /></span></a></li>
          </ul>
        </section>

        <section className="wins-strip" aria-labelledby="students-title">
          <div className="w">
            <h2 id="students-title" className="big" data-rv>Meet my <span className="u">students.<Mark kind="underline" delay={200} /></span></h2>
            <p className="sub" data-rv>Real kids, real trophies: Chicago, Tata Steel, Kuala Lumpur, Tamil Nadu and more.</p>
          </div>
          <Marquee speed={70}>{ROW.map((w) => <WinCard key={w[0]} w={w} />)}</Marquee>
          <Marquee speed={60} reverse>{ROW2.map((w) => <WinCard key={w[0]} w={w} />)}</Marquee>
          <div className="w feat">
            <Tilt as="figure" className="pin feat-a" data-rv>
              <img src="/images/wins/01-girls-nationals.jpg" alt="A young student holding her trophy in front of the All-Girls National Chess Championships banner in Chicago" loading="lazy" />
            </Tilt>
            <div className="feat-copy" data-rv>
              <p className="mkr feat-cap">My student with her trophy at the 20th Annual All-Girls National Chess Championships, Chicago, 2025.</p>
              <Mark kind="arrow" className="feat-arrow" />
              <Link className="tlink" href="/students">See all my students&rsquo; wins <Arrow /></Link>
            </div>
          </div>
        </section>

        <section className="learn" aria-labelledby="learn-title">
          <div className="w learn-top">
            <div data-rv>
              <h2 id="learn-title" className="big">What should I <span className="u">learn next?<Mark kind="circle" className="mk-wide" /></span></h2>
              <p className="sub">{site.home.roadmapCopy}</p>
            </div>
            <Tilt as="figure" className="pin learn-pin" data-rv>
              <img src="/images/training.jpg" alt="Rathish thinking over his position at a national tournament" loading="lazy" />
            </Tilt>
          </div>

          <div className="chase" aria-hidden="true">
            <div className="chase-track">
              {LEVELS.map((L) => {
                const list = CORE.filter((t) => t.level === L.level);
                return (
                  <div className="chase-lv" key={L.level}>
                    <span className="chase-name"><img src={`/images/pieces/${L.piece}.svg`} alt="" />{L.title}<small>{L.range}</small></span>
                    <div className="chase-sqs">
                      {list.map((t) => {
                        const i = CORE.indexOf(t);
                        return <span key={t.id} className={`csq${i % 2 ? ' d' : ''}`} style={{ '--i': i }} data-t={t.topic}>{t.id}</span>;
                      })}
                    </div>
                  </div>
                );
              })}
            </div>
            <span className="chase-start mkr">start here<Mark kind="arrow" /></span>
          </div>
          <div className="w">
            <Magnetic href={site.home.roadmapLink.href} className="cta">{site.home.roadmapLink.label} <Arrow /></Magnetic>
          </div>
        </section>
      </main>
      <Footer ask />
    </div>
  );
}
