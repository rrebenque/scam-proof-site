// 3D scene pictures of Grandma June and Slick, made with the Toon Story Studio (see tools/scenes/README.md).
// Full size: /img/guides/<guide id>.webp (1200x675). Small: /img/guides/thumb/<guide id>.webp (480x270).
// Types of scam: /img/topics/<topic slug>.webp. A new guide without its own picture shows its topic's picture.
import { existsSync } from 'node:fs';
import { join } from 'node:path';
import { clusters } from '../data/clusters';

const has = (p: string) => existsSync(join(process.cwd(), 'public', p));
export interface Scene { full: string; thumb: string; own: boolean }

export const topicScene = (slug: string) => `/img/topics/${slug}.webp`;
export function sceneFor(id: string): Scene | undefined {
  const full = `/img/guides/${id}.webp`;
  const thumb = `/img/guides/thumb/${id}.webp`;
  if (has(full) && has(thumb)) return { full, thumb, own: true };
  const c = clusters.find((x) => x.guides.includes(id));
  if (c && has(topicScene(c.slug))) return { full: topicScene(c.slug), thumb: topicScene(c.slug), own: false };
  return undefined;
}
