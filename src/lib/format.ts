import type { Lang } from "./i18n";

export function formatDuration(seconds: number): string {
  const h = Math.floor(seconds / 3600);
  const m = Math.floor((seconds % 3600) / 60);
  const s = String(Math.floor(seconds % 60)).padStart(2, "0");
  return h ? `${h}:${String(m).padStart(2, "0")}:${s}` : `${m}:${s}`;
}

export function formatViews(views: number, lang: Lang): string {
  const count = new Intl.NumberFormat(lang, { notation: "compact", maximumFractionDigits: 1 });
  if (lang === "fr") {
    const text = count.format(views);
    const word = views < 2 ? "vue" : "vues";
    return views >= 1e6 ? `${text} de ${word}` : `${text} ${word}`;
  }
  return `${count.format(views)} ${views === 1 ? "view" : "views"}`;
}

const STEPS = [
  ["year", 31536000],
  ["month", 2592000],
  ["week", 604800],
  ["day", 86400],
  ["hour", 3600],
  ["minute", 60],
] as const;

export function formatAge(date: string, lang: Lang, now = Date.now()): string {
  const seconds = Math.max(0, (now - new Date(date).getTime()) / 1000);
  const words = new Intl.RelativeTimeFormat(lang, { numeric: "always" });
  for (const [unit, size] of STEPS)
    if (seconds >= size) return words.format(-Math.floor(seconds / size), unit);
  return words.format(-Math.floor(seconds), "second");
}

export const slug = (text: string) =>
  text
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "")
    .slice(0, 60) || "youtube-card";
