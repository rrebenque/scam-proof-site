import data from '../data/videos.json';

export interface Vid { short?: string; long?: string }

// A guide's videos: IDs in the guide's own frontmatter (added by hand), plus any
// scheduled video in src/data/videos.json that the daily check has marked live.
export function videosFor(guide: { id: string; data: { videoId?: string; longVideoId?: string } }): Vid {
  const live = data.videos.filter((v) => v.guide === guide.id && v.live);
  return {
    short: guide.data.videoId ?? live.find((v) => v.kind === 'short')?.id,
    long: guide.data.longVideoId ?? live.find((v) => v.kind === 'long')?.id,
  };
}

// True when the guide's only YouTube video is (or will be) a long-form, with no Short.
export function longOnly(guide: { id: string; data: { videoId?: string; longVideoId?: string } }): boolean {
  const planned = data.videos.filter((v) => v.guide === guide.id);
  const hasShort = !!guide.data.videoId || planned.some((v) => v.kind === 'short');
  const hasLong = !!guide.data.longVideoId || planned.some((v) => v.kind === 'long');
  return hasLong && !hasShort;
}

// When the guide was first published: its first video's YouTube publish time.
// Frontmatter `published` (hand-added guides) wins; otherwise the earliest live video in
// videos.json, using its recorded publish time or, failing that, its scheduled date.
export function publishedFor(guide: { id: string; data: { published?: string } }): string | undefined {
  if (guide.data.published) return guide.data.published;
  const times = data.videos
    .filter((v) => v.guide === guide.id && v.live)
    .map((v) => (v as { published?: string }).published ?? v.scheduled)
    .sort((a, b) => Date.parse(a) - Date.parse(b));
  return times[0];
}

// One video's title and YouTube publish time, for VideoObject structured data.
export function videoInfo(
  guide: { id: string; data: { videoId?: string; longVideoId?: string; published?: string } },
  id: string,
): { id: string; title?: string; uploadDate?: string } {
  const v = data.videos.find((x) => x.id === id) as { title?: string; published?: string } | undefined;
  if (v) return { id, title: v.title, uploadDate: v.published };
  // Hand-added frontmatter video: its publish time is the guide's `published`.
  const first = guide.data.videoId ?? guide.data.longVideoId;
  return { id, uploadDate: id === first ? guide.data.published : undefined };
}
