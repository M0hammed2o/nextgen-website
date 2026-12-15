/**
 * Tiny inline parser shared by the React legal pages and the build-time static HTML generator,
 * so both render identical text. Supports only [label](href); everything else is plain text.
 */
export type InlinePart = { text: string } | { text: string; href: string };

const LINK = /\[([^\]]+)\]\(((?:https?:\/\/|mailto:|tel:|\/)[^)\s]*)\)/g;

export const parseInline = (s: string): InlinePart[] => {
  const parts: InlinePart[] = [];
  let last = 0;
  for (const m of s.matchAll(LINK)) {
    if (m.index! > last) parts.push({ text: s.slice(last, m.index) });
    parts.push({ text: m[1], href: m[2] });
    last = m.index! + m[0].length;
  }
  if (last < s.length) parts.push({ text: s.slice(last) });
  return parts;
};

const esc = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

export const inlineToHtml = (s: string) =>
  parseInline(s)
    .map((p) =>
      "href" in p
        ? `<a href="${esc(p.href)}"${p.href.startsWith("http") ? ' rel="noopener noreferrer"' : ""}>${esc(p.text)}</a>`
        : esc(p.text),
    )
    .join("");

/** Plain text (for search/test comparisons) */
export const inlineToText = (s: string) => parseInline(s).map((p) => p.text).join("");
