/* Video id and start point (in seconds) from a YouTube watch or youtu.be link. */
export function youtube(url) {
  const u = new URL(url);
  const id = u.hostname === 'youtu.be' ? u.pathname.slice(1) : u.searchParams.get('v');
  const t = u.searchParams.get('t') || u.searchParams.get('start') || '';
  const [, h = 0, m = 0, s = 0] = t.match(/^(?:(\d+)h)?(?:(\d+)m)?(?:(\d+)s?)?$/) || [];
  return { id, start: h * 3600 + m * 60 + Number(s) };
}
