import { Tilt } from './fx';
import { Mark } from './ui';

export default function PageHero({ img, pos, label, title, lede, alt = '' }) {
  return (
    <section className="ph">
      <div className="ph-in">
        <div className="ph-copy">
          <p className="mkr ph-label">{label}</p>
          <h1 className="ph-title">{title}</h1>
          <Mark kind="scribble" className="ph-mk" delay={500} />
          <p className="ph-lede">{lede}</p>
        </div>
        <Tilt as="figure" className="pin ph-pin">
          <img src={img} alt={alt} style={pos ? { objectPosition: pos } : undefined} />
        </Tilt>
      </div>
      <div className="ph-rank" aria-hidden="true">{Array.from({ length: 16 }, (_, i) => <span key={i} className={i % 2 ? 'd' : ''} />)}</div>
    </section>
  );
}
