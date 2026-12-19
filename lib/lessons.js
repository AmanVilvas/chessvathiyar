/* The course: data/lessons.json is the source of truth for order, links and tasks.
   Reviewed links replace the provisional ones there, matched by lesson id. */
import data from '../data/lessons.json';

const EXTRA = {
  1: { slug: 'beginner', piece: 'wP', who: 'Rules, the board, and not giving pieces away. A student finishing here plays legal, complete games online and can mate a bare king.' },
  2: { slug: 'developing', piece: 'wN', who: 'Learn to spot threats, calculate short exchanges and use simple tactics in your games.' },
  3: { slug: 'intermediate', piece: 'wB', who: 'A thinking routine, wider tactics, king safety, piece activity and the first theoretical endgame.' },
  4: { slug: 'club-player', piece: 'wR', who: 'Calculation, pawn structure and simple planning, plus the rook endgames every club player needs.' },
  5: { slug: 'strong-club', piece: 'wQ', who: 'Disciplined calculation, winning won positions, saving lost ones, and practical skills specific to Rapid.' },
};

export const LEVELS = data.levels.map((l) => ({ ...l, ...EXTRA[l.level] }));

/* Core rows in supplied order, then that level's optional row. Ids are strings: never sort them. */
export const lessonsFor = (level) => {
  const rows = data.lessons.filter((l) => l.level === level);
  return [...rows.filter((l) => !l.optional), ...rows.filter((l) => l.optional)];
};

export const CORE = data.lessons.filter((l) => !l.optional);
export const OPTIONAL_COUNT = data.lessons.length - CORE.length;
