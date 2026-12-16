// Resolve local public assets for both root and GitHub Pages deployments.
export function mediaUrl(value: string | undefined, base: string): string {
  const s = (value || '').trim();
  if (!s) return '';
  // A copied GitHub file page is HTML, not the actual image/video.
  const github = s.match(/^https:\/\/github\.com\/([^/]+)\/([^/]+)\/blob\/(.+)$/i);
  if (github) return `https://raw.githubusercontent.com/${github[1]}/${github[2]}/${github[3].split('?')[0]}`;
  if (/^https?:\/\//i.test(s)) return s;
  if (/^[a-z][a-z0-9+.-]*:/i.test(s) || s.startsWith('//')) return '';
  const path = '/' + s.replace(/^\.?\/+/, '').replace(/^public\//, '');
  if (base && (path === base || path.startsWith(base + '/'))) return path;
  return base + path;
}
export function directVideo(value: string | undefined): boolean {
  return /\.(mp4|webm|ogv|ogg)(?:[?#].*)?$/i.test((value || '').trim());
}
export function bounded(value: unknown, fallback: number, max: number): number {
  const n = value === '' || value == null ? fallback : Number(value);
  return Number.isFinite(n) ? Math.max(0, Math.min(max, n)) : fallback;
}
