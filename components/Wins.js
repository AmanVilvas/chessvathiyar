'use client';
import { useRef, useState } from 'react';
import { WINS } from '../lib/wins';
import { Tilt } from './fx';



export default function Wins() {
  const dlg = useRef(null);
  const [img, setImg] = useState({ src: '', alt: '' });
  const open = (name, alt) => { setImg({ src: `/images/wins/${name}.jpg`, alt }); dlg.current?.showModal(); };
  return (
    <>
      <div className="wins">
        {WINS.map(([name, alt, tag]) => (
          <Tilt as="button" key={name} className="win pin" type="button" aria-label={`Enlarge photo: ${alt}`} onClick={() => open(name, alt)} data-rv>
            <img src={`/images/wins/${name}.jpg`} alt={alt} loading="lazy" />
            {tag && <span className="tag">{tag}</span>}
          </Tilt>
        ))}
      </div>
      <dialog className="lightbox" ref={dlg} aria-label="Photo" onClick={(e) => { if (e.target === dlg.current) dlg.current.close(); }}>
        {img.src && <img src={img.src} alt={img.alt} />}
        <button type="button" className="lb-close" aria-label="Close photo" onClick={() => dlg.current.close()}><svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" /></svg></button>
      </dialog>
    </>
  );
}
