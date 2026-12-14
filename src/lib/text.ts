// Tiny formatter for text typed in the admin panel.
// Supports: blank line = new paragraph, *italic*, [label](url),
// numbered lists (1. ...), bullet lists (- ...), and simple tables (| a | b |).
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

// Block-level HTML: paragraphs, lists and tables.
export function blocks(src: string): string {
  return (src || '')
    .split(/\n\s*\n/)
    .map((b) => b.trim())
    .filter(Boolean)
    .map((b) => {
      const lines = b.split('\n').map((l) => l.trim()).filter(Boolean);
      if (lines.every((l) => /^\d+\.\s+/.test(l)))
        return `<ol>${lines.map((l) => `<li>${inline(l.replace(/^\d+\.\s+/, ''))}</li>`).join('')}</ol>`;
      if (lines.every((l) => /^[-*]\s+/.test(l)))
        return `<ul>${lines.map((l) => `<li>${inline(l.replace(/^[-*]\s+/, ''))}</li>`).join('')}</ul>`;
      if (lines.length >= 2 && lines.every((l) => l.startsWith('|'))) {
        const cells = (l: string) => l.replace(/^\|/, '').replace(/\|$/, '').split('|').map((c) => c.trim());
        const rows = lines.filter((l) => !/^\|[\s|:-]+\|?$/.test(l)).map(cells);
        const [head, ...body] = rows;
        return `<div class="table"><table><thead><tr>${head.map((c) => `<th>${inline(c)}</th>`).join('')}</tr></thead><tbody>${body
          .map((r) => `<tr>${r.map((c) => `<td>${inline(c)}</td>`).join('')}</tr>`)
          .join('')}</tbody></table></div>`;
      }
      return `<p>${inline(b)}</p>`;
    })
    .join('');
}

// Case studies: oldest year first; same year falls back to the manual order number.
const yearNum = (y: string) => { const n = parseInt(y, 10); return Number.isFinite(n) ? n : 9999; };
export const byYear = (a: any, b: any) =>
  yearNum(a.data.year) - yearNum(b.data.year) || a.data.order - b.data.order;
