'use client';
import { useEffect, useState } from 'react';
import { Arrow, Mark } from './ui';
import { readEvent, formatIST } from '../lib/event';
import site from '../data/site.json';

const t = site.tournaments;

const ICONS = {
  clock: <><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3.5 2" /></>,
  knight: <path d="M7 21h11M8 18h9c0-4 .5-12-6-14L10 2 8.5 5 4 11.5 6 14l5-2.5c0 2.5-3 3.5-3 6.5Z" />,
  ticket: <path d="m3 14 11-11 3 3a2.2 2.2 0 0 0 3 3l1 1-11 11-3-3a2.2 2.2 0 0 0-3-3Zm6.5 1.5h.01M14.5 10.5h.01" />,
  calendar: <path d="M4 6h16v15H4ZM4 10h16M8 3v5M16 3v5M8 14h.01M12 14h.01M16 14h.01M8 17h.01M12 17h.01" />,
};
const Icon = ({ name }) => (
  <svg className="tm-ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{ICONS[name]}</svg>
);

export default function Tournament() {
  const [event, setEvent] = useState(null);

  /* Checked in the browser, so a static build never freezes the time. An open tab
     clears the event at its end, and re-checks when it comes back into view. */
  useEffect(() => {
    let timer;
    const check = () => {
      clearTimeout(timer);
      const next = readEvent(t.event);
      setEvent(next);
      if (next) timer = setTimeout(check, Math.min(next.end - Date.now() + 250, 2 ** 31 - 1));
    };
    check();
    document.addEventListener('visibilitychange', check);
    return () => { clearTimeout(timer); document.removeEventListener('visibilitychange', check); };
  }, []);

  const when = event && formatIST(event.start);
  const signup = (prompt, className) => (
    <p className={className}>
      <span>{prompt}</span>{' '}
      <a className="tlink" href={t.signup.href} target="_blank" rel="noopener">{t.signup.label} <Arrow dir="out" /></a>
    </p>
  );

  return (
    <>
      <section className="tm">
        <div className="tm-in">
          <div className="tm-copy">
            <p className="mkr tm-kicker">{t.kicker}</p>
            <h1 className="tm-title">{t.heading}</h1>
            <Mark kind="scribble" className="tm-mk" delay={400} />
            <div aria-live="polite">
              {when && <p className="tm-date">{when.date}</p>}
            </div>
            <ul className="tm-meta">
              <li><Icon name="clock" />{when ? when.time : t.timeLabel}</li>
              <li><Icon name="knight" />{t.platform}</li>
              <li><Icon name="ticket" />{t.price}</li>
            </ul>
            <p className="tm-welcome">{t.welcome}</p>
            {event ? (
              <a className="cta xl tm-join" href={event.url} target="_blank" rel="noopener">{t.join} <Arrow dir="out" /></a>
            ) : (
              <p className="tm-wait"><Icon name="calendar" />{t.waiting}</p>
            )}
            {signup(t.signup.mobilePrompt, 'tm-signup-inline')}
            <p className="tm-host">{t.host}</p>
          </div>
          <img className="tm-knight" src="/images/knight-engraving.png" alt="" />
        </div>
      </section>
      <div className="cv-rank" aria-hidden="true">{Array.from({ length: 16 }, (_, i) => <span key={i} />)}</div>
      <div className="tm-band">{signup(t.signup.prompt, 'tm-signup')}</div>
    </>
  );
}
