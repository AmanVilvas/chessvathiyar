'use client';
import { useRef, useState } from 'react';

const WINS = [
  ['01-girls-nationals', 'A student with her trophy at the 20th Annual All-Girls National Chess Championships in Chicago, 2025', 'All-Girls Nationals · Chicago 2025'],
  ['07-big-trophy', 'A student holding two big trophies'],
  ['02-tata-steel', 'A student at the Tata Steel Chess tournament', 'Tata Steel Chess'],
  ['17-three-winners', 'Three young students holding their trophies'],
  ['03-xiangqi', 'Students at the Chess and Xiangqi Tournament, July 2026', 'Chess & Xiangqi Tournament · 2026'],
  ['06-coach-student', 'Rathish with a student holding a trophy at a tournament hall'],
  ['16-festival-winners', 'A big group of students holding their trophies and certificates at a festival chess tournament'],
  ['13-on-stage', 'A student receiving her medal on stage at a US Chess event'],
  ['04-state-open', 'A student receiving her trophy at a state level open chess tournament', 'State level open'],
  ['10-champion', 'A student holding a big gold trophy outdoors'],
  ['12-class', 'A large group of students holding their certificates'],
  ['11-two-trophies', 'A young student holding two trophies on the street'],
  ['18-thumbs-up', 'A student giving a thumbs up while holding his trophy'],
  ['15-trophy-wall', 'A young student with her trophy in front of a trophy wall'],
  ['05-lions-club', 'A student receiving an award at a Lions Club ceremony'],
];

export default function Wins() {
  const dlg = useRef(null);
  const [img, setImg] = useState({ src: '', alt: '' });
  const open = (name, alt) => { setImg({ src: `/images/wins/${name}.jpg`, alt }); dlg.current?.showModal(); };
  return (
    <>
      <div className="wins">
        {WINS.map(([name, alt, tag]) => (
          <button key={name} className="win" type="button" aria-label={`Enlarge photo: ${alt}`} onClick={() => open(name, alt)}>
            <img src={`/images/wins/${name}.jpg`} alt={alt} loading="lazy" />
            {tag && <span className="tag">{tag}</span>}
          </button>
        ))}
      </div>
      <dialog className="lightbox" ref={dlg} aria-label="Photo" onClick={(e) => { if (e.target === dlg.current) dlg.current.close(); }}>
        {img.src && <img src={img.src} alt={img.alt} />}
        <button type="button" className="lb-close" aria-label="Close photo" onClick={() => dlg.current.close()}>✕</button>
      </dialog>
    </>
  );
}
