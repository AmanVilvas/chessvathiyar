import Link from 'next/link';
import Nav from '../components/Nav';
import Footer from '../components/Footer';
import HeroBoard from '../components/HeroBoard';
import { Magnetic, Tilt } from '../components/fx';
import { Arrow, Mark, Ticker, Marquee } from '../components/ui';
import { WINS } from '../lib/wins';
import { LEVELS, TOPICS, LVNAME, LVRANGE } from '../lib/topics';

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
            <p className="hx-lede">I&apos;m a <strong>chess teacher, creator and entrepreneur</strong> on a mission to make chess simple, enjoyable and accessible to everyone, whether you&apos;ve never touched a board or you&apos;re chasing your next rating jump.</p>
            <div className="acts">
              <Magnetic href="/contact" className="cta">Message Rathish <Arrow /></Magnetic>
              <Link className="tlink" href="/topics">See the 74 topics <Arrow /></Link>
            </div>
          </div>

          <ul className="rank" aria-label="Rathish in numbers">
            <li><Link href="/about"><b><Ticker to={1670} from={800} /></b><span>FIDE rating</span></Link></li>
            <li><Link href="/about"><b><Ticker to={8} suffix="th" /></b><span>2026 Nationals for Tamil Nadu</span></Link></li>
            <li><Link href="/topics"><b><Ticker to={74} /></b><span>topics in 5 levels, from zero to 1500</span></Link></li>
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
              <p className="sub">I&rsquo;ve put 74 chess topics in the order I&rsquo;d teach them, from your first move to playing toward 1500 on Chess.com.</p>
            </div>
            <Tilt as="figure" className="pin learn-pin" data-rv>
              <img src="/images/training.jpg" alt="Rathish thinking over his position at a national tournament" loading="lazy" />
            </Tilt>
          </div>

          <div className="chase" aria-hidden="true">
            <div className="chase-track">
              {LEVELS.map((L) => {
                const list = TOPICS.filter((t) => t.level === L.id);
                return (
                  <div className="chase-lv" key={L.id}>
                    <span className="chase-name"><img src={`/images/pieces/${L.piece}.svg`} alt="" />{LVNAME[L.id]}<small>{LVRANGE[L.id]}</small></span>
                    <div className="chase-sqs">
                      {list.map((t) => {
                        const i = TOPICS.indexOf(t);
                        return <span key={t.n} className={`csq${i % 2 ? ' d' : ''}`} style={{ '--i': i }} data-t={t.title}>{t.n}</span>;
                      })}
                    </div>
                  </div>
                );
              })}
            </div>
            <span className="chase-start mkr">start here<Mark kind="arrow" /></span>
          </div>
          <div className="w">
            <Magnetic href="/topics" className="cta">Explore the roadmap <Arrow /></Magnetic>
          </div>
        </section>
      </main>
      <Footer ask />
    </div>
  );
}
