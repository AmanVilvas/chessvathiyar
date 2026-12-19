/* Sunday tournament rules. An event shows only when its Lichess link and both
   timestamps are valid, it starts before it ends, and it has not ended yet. */
const STAMP = /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}(:\d{2}(\.\d+)?)?(Z|[+-]\d{2}:\d{2})$/;

export function readEvent(event, now = Date.now()) {
  const { url, startsAt, endsAt } = event || {};
  if (!STAMP.test(startsAt) || !STAMP.test(endsAt)) return null;
  let link;
  try { link = new URL(url); } catch { return null; }
  if (link.protocol !== 'https:' || link.hostname !== 'lichess.org' || !/^\/(tournament|swiss)\/[A-Za-z0-9]+\/?$/.test(link.pathname)) return null;
  const start = Date.parse(startsAt), end = Date.parse(endsAt);
  if (!(start < end) || !(end > now)) return null;
  return { url, start, end };
}

export function formatIST(ms) {
  const parts = (options) => Object.fromEntries(
    new Intl.DateTimeFormat('en-US', { timeZone: 'Asia/Kolkata', ...options }).formatToParts(ms).map((p) => [p.type, p.value]),
  );
  const d = parts({ weekday: 'long', day: 'numeric', month: 'long' });
  const t = parts({ hour: 'numeric', minute: '2-digit', hour12: true });
  return { date: `${d.weekday}, ${d.day} ${d.month}`, time: `${t.hour}:${t.minute} ${t.dayPeriod} IST` };
}
