// Tiny formatter for text typed in the admin panel.
// Supports: blank line = new paragraph, *italic*, [label](url).
const esc = (s: string) =>
  s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

export function inline(src: string): string {
  let s = esc(src.trim());
  s = s.replace(/\[([^\]]+)\]\(([^)\s]+)\)/g, (_m, label, url) => {
    const safe = /^(https?:|mailto:|\/)/.test(url) ? url : '#';
    const ext = /^https?:/.test(safe) ? ' target="_blank" rel="noopener"' : '';
    return `<a href="${safe}"${ext}>${label}</a>`;
  });
  s = s.replace(/\*([^*]+)\*/g, '<em>$1</em>');
  return s;
}

export function paragraphs(src: string): string[] {
  return (src || '')
    .split(/\n\s*\n/)
    .map((p) => p.trim())
    .filter(Boolean)
    .map(inline);
}

const MONTHS_EN = ['January','February','March','April','May','June','July','August','September','October','November','December'];
export const monthYear = (d: Date) => `${MONTHS_EN[d.getUTCMonth()]} ${d.getUTCFullYear()}`;
export const fullDate = (d: Date) => `${d.getUTCDate()} ${MONTHS_EN[d.getUTCMonth()]} ${d.getUTCFullYear()}`;
