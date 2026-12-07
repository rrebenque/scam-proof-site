// Turns an example message with [[n:text]] marks into plain and marked pieces.
// n = the guide's warning sign number (1-based index into its redFlags).
export type Seg = { text: string; n?: number };
export const parseMarks = (s: string): Seg[] => {
  const out: Seg[] = [];
  let last = 0;
  for (const m of s.matchAll(/\[\[(\d+):(.+?)\]\]/g)) {
    if (m.index! > last) out.push({ text: s.slice(last, m.index) });
    out.push({ text: m[2], n: Number(m[1]) });
    last = m.index! + m[0].length;
  }
  if (last < s.length) out.push({ text: s.slice(last) });
  return out;
};
export const channelClass = (c: string) => c.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
