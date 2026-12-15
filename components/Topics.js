'use client';
import { useEffect, useRef, useState } from 'react';
import { Board, fen2pos, staticBoard } from '../lib/board';
import { LEVELS, TOPICS, PRI, byN, START_FEN, LESSON, DESC, EXLABEL, LVNAME, LVRANGE } from '../lib/topics';

/* The example board: a static position, a one-move puzzle, or the animated four-move-mate lesson */
function Example({ topic, onPrint }) {
  const boardEl = useRef(null);
  const api = useRef(null);
  const selRef = useRef(null);
  const solvedRef = useRef(false);
  const triesRef = useRef(0);
  const liRef = useRef(0);
  const timerRef = useRef(null);
  const [task, setTask] = useState('');
  const [note, setNote] = useState('');
  const [win, setWin] = useState(false);
  const [playing, setPlaying] = useState(false);
  const [count, setCount] = useState('0/7');
  const t = topic;
  const has = !!(t.fen || t.lesson);

  const stop = () => { clearInterval(timerRef.current); timerRef.current = null; setPlaying(false); };

  const lessonGo = (i) => {
    const b = api.current;
    i = Math.max(0, Math.min(LESSON.length - 1, i));
    const li = liRef.current;
    if (i < li || i === 0) { b.set(fen2pos(START_FEN)); for (let k = 1; k <= i; k++) b.move(...LESSON[k].m); }
    else for (let k = li + 1; k <= i; k++) b.move(...LESSON[k].m);
    liRef.current = i; b.clear();
    const s = LESSON[i]; if (s.m) b.mark(s.m, 'hl'); if (s.chk) b.mark([s.chk], 'chk');
    setNote(s.n); setCount(i + '/' + (LESSON.length - 1));
  };

  const resetPuzzle = () => {
    const b = api.current;
    selRef.current = null; solvedRef.current = false; triesRef.current = 0;
    b.set(fen2pos(t.fen)); setTask(t.task); setWin(false);
    setNote('Tap a white piece, then tap the square to move it to.');
  };

  const onClick = (sq) => {
    const b = api.current;
    if (b.color(sq) === 'w') { selRef.current = sq; b.clear(); b.mark([sq], 'sel'); return; }
    if (!selRef.current) { setNote('Tap one of the <b>white</b> pieces first.'); return; }
    const mv = selRef.current + sq; selRef.current = null;
    if (t.sol.includes(mv)) {
      b.move(mv.slice(0, 2), mv.slice(2)); b.clear(); b.mark([mv.slice(0, 2), mv.slice(2)], 'ok');
      solvedRef.current = true; setWin(true); setNote(t.win);
    } else {
      b.clear(); b.mark([mv.slice(0, 2), sq], 'bad');
      const el = boardEl.current; el.classList.remove('shake'); void el.offsetWidth; el.classList.add('shake');
      setNote((t.special && t.special[mv]) || t.tries[Math.min(triesRef.current++, t.tries.length - 1)]);
    }
  };

  useEffect(() => {
    api.current = Board(boardEl.current, { clickable: () => !!t.fen && !solvedRef.current, onClick });
    if (t.lesson) { setTask('Press play, or step through one move at a time.'); liRef.current = 0; api.current.set(fen2pos(START_FEN)); lessonGo(0); }
    else if (t.fen) resetPuzzle();
    else { solvedRef.current = true; api.current.set(fen2pos(t.show)); api.current.mark(t.hl || [], 'ill'); setTask(t.look); }
    return () => { clearInterval(timerRef.current); };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [t.n]);

  const play = () => {
    if (timerRef.current) return stop();
    if (liRef.current === LESSON.length - 1) lessonGo(0);
    setPlaying(true);
    timerRef.current = setInterval(() => { if (liRef.current >= LESSON.length - 1) return stop(); lessonGo(liRef.current + 1); }, 2800);
  };
  const hint = () => {
    if (solvedRef.current || !t.fen) return;
    const b = api.current; b.clear(); b.mark([t.hintSq], 'sel'); selRef.current = t.hintSq;
    setNote('<b>Hint:</b> ' + t.hint);
  };

  return (
    <div className="tl-ex-wrap" id="tpBoardWrap">
      <div className="board" id="tpBoard" ref={boardEl}></div>
      <div className="tp-side">
        <p className="tp-task" id="tpTask">{task}</p>
        {has && <p className={`note${win ? ' win' : ''}`} id="tpNote" dangerouslySetInnerHTML={{ __html: note }} />}
        {t.lesson && (
          <div className="controls" id="tpLessonCtl">
            <button className="ctrl" id="lPrev" type="button" aria-label="Previous move" onClick={() => { stop(); lessonGo(liRef.current - 1); }}>◀&#xFE0E;</button>
            <button className="ctrl main" id="lPlay" type="button" aria-label={playing ? 'Pause' : 'Play'} onClick={play}>{playing ? '❚❚' : '▶︎'}</button>
            <button className="ctrl" id="lNext" type="button" aria-label="Next move" onClick={() => { stop(); lessonGo(liRef.current + 1); }}>▶&#xFE0E;▏</button>
            <span className="movecount" id="lCount">{count}</span>
          </div>
        )}
        {t.fen && (
          <div className="row" id="tpPuzzleCtl">
            <button className="ghost" id="pHint" type="button" onClick={hint}>Show a hint</button>
            <button className="ghost" id="pReset" type="button" onClick={resetPuzzle}>Reset the board</button>
          </div>
        )}
        {has && <button className="tl-a" id="tpPrint" type="button" onClick={onPrint}>Print the worksheet</button>}
      </div>
    </div>
  );
}

function Row({ t, i, open, exOpen, detOpen, onToggle, onEx, onDet, onPre, onPrint }) {
  const ex = EXLABEL[t.n] && (t.fen || t.lesson || t.show);
  const time = t.min < 60 ? `${t.min} minutes` : `${Math.round(t.min / 6) / 10} hours`;
  return (
    <li className={`tl-item${open ? ' open' : ''}`} id={`topic-${t.n}`} data-i={i}>
      <button type="button" className="tl-row" aria-expanded={open} aria-controls={`tb-${t.n}`} onClick={onToggle}>
        <span className="tl-n">{t.n}</span><span className="tl-t">{t.title}</span><span className="tl-ic" aria-hidden="true"></span>
      </button>
      <div className="tl-body" id={`tb-${t.n}`} hidden={!open}>
        <p className="tl-d">{DESC[t.n]}</p>
        <div className="tl-links">
          {ex && <button type="button" className="tl-a tl-ex" aria-expanded={exOpen} onClick={onEx}>{exOpen ? 'Hide the example' : EXLABEL[t.n]}</button>}
          <button type="button" className="tl-a tl-more" aria-expanded={detOpen} onClick={onDet}>{detOpen ? 'Hide details' : 'Details'}</button>
        </div>
        {detOpen && (
          <div className="tl-det">
            <p><span className="dt-l">Time</span>About {time} to learn</p>
            <p><span className="dt-l">Practice</span>{t.pz ? `About ${t.pz} puzzles on this topic` : 'Learn it by playing games'}</p>
            <p><span className="dt-l">Goal</span>{t.out}.</p>
            <p><span className="dt-l">Priority</span>{PRI[t.pri]}</p>
            {t.pre.length > 0 && (
              <p className="pre-row"><span className="dt-l">Learn first</span>
                {t.pre.map(n => <button key={n} type="button" className="pre" onClick={() => onPre(n)}>{n}. {TOPICS[byN(n)].title}</button>)}
              </p>
            )}
          </div>
        )}
        <div className="tl-slot">{open && exOpen && <Example topic={t} onPrint={onPrint} />}</div>
      </div>
    </li>
  );
}

export default function Topics() {
  const [level, setLevelState] = useState('pawn');
  const [cur, setCur] = useState(-1);          // open topic index
  const [exOpen, setExOpen] = useState(-1);    // topic index with the example shown
  const [det, setDet] = useState({});          // topic index -> details open
  const ws = useRef(null);
  const scrollTo = useRef(null);

  const setLevel = (id, keep) => {
    setLevelState(id); setCur(-1); setExOpen(-1);
    if (!keep) history.replaceState(null, '', '#' + id);
  };

  const toggle = (i, forceOpen) => {
    const open = forceOpen || cur !== i;
    if (cur !== i) setExOpen(-1);
    setCur(open ? i : -1);
    if (open) scrollTo.current = i;
  };

  const openTopic = (n) => {
    const t = TOPICS[byN(n)];
    if (t.level !== level) { setLevelState(t.level); setExOpen(-1); history.replaceState(null, '', '#' + t.level); }
    toggle(byN(n), true);
  };

  useEffect(() => {
    const h = location.hash.slice(1);
    if (LEVELS.some(l => l.id === h)) setLevelState(h);
    const onHash = () => { const x = location.hash.slice(1); if (LEVELS.some(l => l.id === x)) setLevel(x, true); };
    window.addEventListener('hashchange', onHash);
    return () => window.removeEventListener('hashchange', onHash);
  }, []);

  useEffect(() => {
    if (scrollTo.current == null) return;
    const i = scrollTo.current; scrollTo.current = null;
    const li = document.querySelector(`.tl-item[data-i="${i}"]`);
    if (!li) return;
    const r = li.getBoundingClientRect();
    if (r.top < 90 || r.top > innerHeight * .6) li.scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth', block: 'start' });
  }, [cur, level]);

  const print = () => {
    const t = TOPICS[cur], L = LEVELS.find(x => x.id === t.level);
    let pos = t.lesson ? fen2pos(START_FEN) : fen2pos(t.fen);
    if (t.lesson) { const tmp = Object.assign({}, pos); LESSON.slice(1, 7).forEach(s => { tmp[s.m[1]] = tmp[s.m[0]]; delete tmp[s.m[0]]; }); pos = tmp; }
    ws.current.innerHTML = `<header><b>ChessVathiyar</b><span>Worksheet · ${L.name} level · Topic ${t.n}</span></header>
    <h1>${t.title}</h1><p class="ws-idea">${t.sub}.</p>
    <p class="ws-task"><b>${t.lesson ? 'Position after 3… Nf6. White to move.' : t.task}</b></p>
    ${staticBoard(pos)}
    <ol class="ws-q">${t.ws.map(q => `<li>${q}<span class="ws-line"></span><span class="ws-line"></span></li>`).join('')}</ol>
    <p class="ws-name">Name <span class="ws-line short"></span> Date <span class="ws-line short"></span></p>
    <footer>chessvathiyar · Chess, made simple</footer>`;
    window.print();
  };

  const L = LEVELS.find(x => x.id === level);
  return (
    <>
      <section className="sec" id="topics">
        <div className="wrap tl-wrap">
          <div className="head">
            <h1 className="p-title tl-h1">What should I learn next?</h1>
            <p>Pick your Chess.com rapid rating. The topics are in the order I&rsquo;d teach them. Tap a topic to see what it covers.</p>
          </div>
          <div className="lv2" id="lvList" role="group" aria-label="Choose your rating range">
            {LEVELS.map(l => (
              <button key={l.id} type="button" className={`lv2-b${l.id === level ? ' on' : ''}`} aria-pressed={l.id === level} onClick={() => setLevel(l.id)}>
                <b>{LVNAME[l.id]}</b> · {LVRANGE[l.id]}
              </button>
            ))}
          </div>
          <label className="lv2-m"><span className="sr">Choose your rating range</span>
            <select id="lvSelect" value={level} onChange={(e) => setLevel(e.target.value)}>
              {LEVELS.map(l => <option key={l.id} value={l.id}>{LVNAME[l.id]} · {LVRANGE[l.id]}</option>)}
            </select>
          </label>
          <p className="lv2-who" id="lvWho">{L.who}</p>
          <ol className="tl" id="tlList">
            {TOPICS.map((t, i) => t.level === level && (
              <Row key={t.n} t={t} i={i}
                open={cur === i} exOpen={exOpen === i} detOpen={!!det[i]}
                onToggle={() => toggle(i)}
                onEx={() => setExOpen(exOpen === i ? -1 : i)}
                onDet={() => setDet(d => ({ ...d, [i]: !d[i] }))}
                onPre={openTopic} onPrint={print} />
            ))}
          </ol>
        </div>
      </section>
      <div id="worksheet" aria-hidden="true" ref={ws}></div>
    </>
  );
}
