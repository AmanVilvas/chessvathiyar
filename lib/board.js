/* Imperative chess board with sliding pieces (ported from the original site.js) */
export const FILES = 'abcdefgh';
const xy = s => [FILES.indexOf(s[0]), 8 - +s[1]];
export const pieceSrc = code => `/images/pieces/${code}.svg`;

export function fen2pos(fen) {
  const pos = {};
  fen.split(' ')[0].split('/').forEach((row, i) => {
    let f = 0;
    for (const c of row) {
      if (/\d/.test(c)) { f += +c; continue; }
      pos[FILES[f] + (8 - i)] = (c === c.toUpperCase() ? 'w' : 'b') + c.toUpperCase();
      f++;
    }
  });
  return pos;
}

export function Board(el, { clickable = () => false, onClick = () => {} } = {}) {
  el.innerHTML = '';
  const grid = document.createElement('div'); grid.className = 'squares'; el.appendChild(grid);
  const sqEls = {};
  for (let r = 8; r >= 1; r--) for (let f = 0; f < 8; f++) {
    const name = FILES[f] + r;
    const s = document.createElement('button');
    s.type = 'button'; s.className = 'sq' + ((f + r) % 2 === 1 ? ' d' : '');
    s.setAttribute('aria-label', name); s.onclick = () => clickable() && onClick(name);
    if (r === 1) s.insertAdjacentHTML('beforeend', `<span class="co f">${FILES[f]}</span>`);
    if (f === 0) s.insertAdjacentHTML('beforeend', `<span class="co r">${r}</span>`);
    grid.appendChild(s); sqEls[name] = s;
  }
  let pieces = {};
  const place = (p, sq) => { const [x, y] = xy(sq); p.style.transform = `translate(${x * 100}%, ${y * 100}%)`; };
  return {
    set(pos) {
      Object.values(pieces).forEach(p => p.remove()); pieces = {};
      for (const [sq, code] of Object.entries(pos)) {
        const p = document.createElement('span');
        p.className = 'piece ' + code[0]; p.style.backgroundImage = `url("${pieceSrc(code)}")`;
        place(p, sq); el.appendChild(p); pieces[sq] = p;
      }
      this.clear();
    },
    move(from, to) {
      const p = pieces[from]; if (!p) return;
      if (pieces[to]) { const cap = pieces[to]; cap.classList.add('gone'); setTimeout(() => cap.remove(), 300); }
      place(p, to); delete pieces[from]; pieces[to] = p;
    },
    mark(sqs, cls) { sqs.forEach(s => sqEls[s] && sqEls[s].classList.add(cls)); },
    clear(cls = ['hl', 'sel', 'ok', 'bad', 'chk', 'ill']) { Object.values(sqEls).forEach(s => s.classList.remove(...cls)); },
    color: sq => pieces[sq] ? (pieces[sq].classList.contains('w') ? 'w' : 'b') : null,
  };
}

/* Worksheet: printable board with <img> pieces so they print */
export function staticBoard(pos) {
  let h = '<div class="ws-board">';
  for (let r = 8; r >= 1; r--) for (let f = 0; f < 8; f++) {
    const sq = FILES[f] + r, c = pos[sq];
    h += `<div class="ws-sq${(f + r) % 2 === 1 ? ' d' : ''}">${c ? `<img src="${pieceSrc(c)}" alt="">` : ''}${r === 1 ? `<i class="f">${FILES[f]}</i>` : ''}${f === 0 ? `<i class="r">${r}</i>` : ''}</div>`;
  }
  return h + '</div>';
}
