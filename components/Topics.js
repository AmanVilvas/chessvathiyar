'use client';
import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { Arrow } from './ui';
import { LEVELS, lessonsFor } from '../lib/lessons';
import { youtube } from '../lib/youtube';
import site from '../data/site.json';

const copy = site.topics;

/* One lesson open at a time. The YouTube player exists only after Watch Lesson,
   and goes away on collapse, lesson change or level change. */
export default function Topics() {
  const [level, setLevel] = useState(1);
  const [open, setOpen] = useState(null);
  const [playing, setPlaying] = useState(false);
  const [jumps, setJumps] = useState(0);
  const anchor = useRef(null);   // { id, top? }: keep that row still, or scroll to it
  const player = useRef(null);

  const show = (n, id = null) => { setLevel(n); setOpen(id); setPlaying(false); };
  const remember = (n) => history.replaceState(null, '', '#' + LEVELS.find((l) => l.level === n).slug);

  useEffect(() => {
    const fromHash = () => {
      const l = LEVELS.find((x) => x.slug === location.hash.slice(1));
      if (l) show(l.level);
    };
    fromHash();
    window.addEventListener('hashchange', fromHash);
    return () => window.removeEventListener('hashchange', fromHash);
  }, []);

  useLayoutEffect(() => {
    const a = anchor.current;
    anchor.current = null;
    const row = a && document.getElementById(`lesson-${a.id}`);
    if (!row) return;
    if (a.top === undefined) {
      const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
      row.scrollIntoView({ behavior: calm ? 'auto' : 'smooth', block: 'start' });
      row.querySelector('button').focus({ preventScroll: true });
    } else {
      window.scrollBy({ top: row.getBoundingClientRect().top - a.top, behavior: 'instant' });
    }
  }, [open, level, jumps]);

  useEffect(() => { if (playing) player.current?.focus({ preventScroll: true }); }, [playing]);

  const choose = (n) => { show(n); remember(n); };
  const toggle = (id, e) => {
    anchor.current = { id, top: e.currentTarget.closest('li').getBoundingClientRect().top };
    setOpen(open === id ? null : id);
    setPlaying(false);
  };
  const startHere = () => {
    const { level: n, lessonId } = copy.beginner;
    anchor.current = { id: lessonId };
    show(n, lessonId);
    setJumps((j) => j + 1);
    remember(n);
  };

  const current = LEVELS.find((l) => l.level === level);

  return (
    <section className="cv-topics" id="topics">
      <div className="cv-wrap">
        <h1 className="cv-title">{copy.title}</h1>
        <p className="cv-intro">{copy.intro}</p>

        <div className="cv-levels" role="group" aria-label="Choose your Chess.com rapid rating">
          {LEVELS.map((l) => (
            <button key={l.level} type="button" className="cv-level" aria-pressed={l.level === level} onClick={() => choose(l.level)}>
              {l.title} · {l.range}
            </button>
          ))}
        </div>

        <div className="cv-new">
          <p><strong>{copy.beginner.title}</strong> {copy.beginner.text}</p>
          <button type="button" className="tlink" onClick={startHere}>{copy.beginner.label} <Arrow /></button>
        </div>

        <p className="cv-who">{current.who}</p>

        <ol className="cv-list">
          {lessonsFor(level).map((l) => {
            const isOpen = open === l.id;
            const video = youtube(l.video.url);
            const practise = (
              <a className={`cv-btn${isOpen && playing ? ' fill' : ''}`} href={l.practice.url} target="_blank" rel="noopener">
                <img src="/images/pieces/wN.svg" alt="" /> {copy.practice} <Arrow dir="out" />
              </a>
            );
            return (
              <li key={l.id} id={`lesson-${l.id}`} className={`cv-item${isOpen ? ' open' : ''}`}>
                <h2 className="cv-h">
                  <button type="button" className="cv-row" aria-expanded={isOpen} aria-controls={`panel-${l.id}`} onClick={(e) => toggle(l.id, e)}>
                    <span className="cv-n">{l.id}</span>
                    <span className="cv-t">{l.topic}{l.optional && <small>{copy.optionalLabel}</small>}</span>
                    <span className="cv-ic" aria-hidden="true" />
                  </button>
                </h2>
                <div className="cv-panel" id={`panel-${l.id}`} hidden={!isOpen}>
                  {isOpen && (
                    <>
                      <p className="cv-goal">{l.goal}</p>
                      {playing ? (
                        <>
                          <div className="cv-video">
                            <iframe
                              ref={player}
                              src={`https://www.youtube-nocookie.com/embed/${video.id}?autoplay=1&rel=0&playsinline=1${video.start ? `&start=${video.start}` : ''}`}
                              title={`Video lesson: ${l.video.title}`}
                              allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
                              allowFullScreen
                              referrerPolicy="strict-origin-when-cross-origin"
                            />
                          </div>
                          <div className="cv-acts apart">
                            {practise}
                            <a className="cv-fallback" href={l.video.url} target="_blank" rel="noopener">{copy.fallback} <Arrow dir="out" /></a>
                          </div>
                        </>
                      ) : (
                        <div className="cv-acts">
                          <button type="button" className="cv-btn fill" onClick={() => setPlaying(true)}>
                            <svg className="ico" viewBox="0 0 24 24" aria-hidden="true"><path d="M7 4.5 20 12 7 19.5Z" fill="currentColor" /></svg> {copy.watch}
                          </button>
                          {practise}
                        </div>
                      )}
                      <dl className="cv-notes">
                        {l.video.focus && <div><dt>In the video</dt><dd>{l.video.focus}</dd></div>}
                        <div><dt>Your task</dt><dd>{l.practice.task}</dd></div>
                      </dl>
                    </>
                  )}
                </div>
              </li>
            );
          })}
        </ol>

        <aside className="cv-invite">
          <h2>{copy.invite.title}</h2>
          <p>{copy.invite.text}</p>
          <Link className="tlink" href={copy.invite.href}>{copy.invite.label} <Arrow /></Link>
        </aside>
      </div>
    </section>
  );
}
