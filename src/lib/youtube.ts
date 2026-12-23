export type Video = {
  id: string;
  title: string;
  channel: string;
  views: number | null;
  publishedAt: string;
  seconds: number;
  avatar: string;
};

export type Problem = "link" | "missing" | "service" | "network";

export class YoutubeError extends Error {
  constructor(public problem: Problem) {
    super(problem);
  }
}

const API = "https://www.googleapis.com/youtube/v3";
const ID = /^[\w-]{11}$/;

/** Reads the video id from any YouTube link: watch, youtu.be, shorts, live, embed, or the id alone. */
export function readVideoId(text: string): string | null {
  const value = text.trim();
  if (ID.test(value)) return value;
  let url: URL;
  try {
    url = new URL(/^https?:\/\//i.test(value) ? value : `https://${value}`);
  } catch {
    return null;
  }
  const host = url.hostname.replace(/^(www|m|music)\./, "");
  const parts = url.pathname.split("/").filter(Boolean);
  let id: string | null | undefined;
  if (host === "youtu.be") id = parts[0];
  else if (host === "youtube.com" || host === "youtube-nocookie.com") {
    id = url.searchParams.get("v");
    if (!id && ["shorts", "live", "embed", "v"].includes(parts[0])) id = parts[1];
  }
  return id && ID.test(id) ? id : null;
}

/** "PT1H2M3S" gives 3723. */
export function readDuration(iso: string): number {
  const [, d, h, m, s] = iso.match(/^P(?:(\d+)D)?(?:T(?:(\d+)H)?(?:(\d+)M)?(?:(\d+)S)?)?$/) ?? [];
  return Number(d ?? 0) * 86400 + Number(h ?? 0) * 3600 + Number(m ?? 0) * 60 + Number(s ?? 0);
}

async function ask(path: string) {
  let answer: Response;
  try {
    answer = await fetch(`${API}/${path}&key=${import.meta.env.VITE_API_YOUTUBE}`);
  } catch {
    throw new YoutubeError("network");
  }
  if (!answer.ok) throw new YoutubeError("service");
  const { items } = await answer.json();
  return items?.[0];
}

export async function fetchVideo(id: string): Promise<Video> {
  const item = await ask(`videos?part=snippet,contentDetails,statistics&id=${id}`);
  if (!item) throw new YoutubeError("missing");
  const { snippet, statistics, contentDetails } = item;
  // Without its picture the card still works, so a refusal here is not an error.
  const owner = await ask(`channels?part=snippet&id=${snippet.channelId}`).catch(() => null);
  const pictures = owner?.snippet.thumbnails;
  return {
    id,
    title: snippet.title,
    channel: snippet.channelTitle,
    views: statistics?.viewCount ? Number(statistics.viewCount) : null,
    publishedAt: snippet.publishedAt,
    seconds: readDuration(contentDetails?.duration ?? ""),
    avatar: pictures?.medium?.url ?? pictures?.default?.url ?? "",
  };
}
