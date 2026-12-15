export default function PageHero({ img, pos, label, title, lede }) {
  return (
    <section className="p-hero">
      <img src={img} alt="" style={pos ? { objectPosition: pos } : undefined} />
      <div className="p-hero-in">
        <p className="h-label">| {label}</p>
        <h1 className="p-title">{title}</h1>
        <p className="p-lede">{lede}</p>
      </div>
    </section>
  );
}
