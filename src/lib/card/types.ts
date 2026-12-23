export type Format = "fit" | "1:1" | "4:5" | "16:9" | "9:16";

export type Style = {
  isDark: boolean;
  showAvatar: boolean;
  showChannel: boolean;
  showStats: boolean;
  showDuration: boolean;
  progress: number;
  rounding: number;
  textSize: number;
  padding: number;
  shadow: number;
  margin: number;
  format: Format;
  /** "none", "blur", "auto", one colour, or two colours split by a comma. */
  background: string;
};

/** Transparent means the card alone: a shadow or a space around would leave a grey halo on another page. */
export const isBare = (style: Style) => style.background === "none";

export type Texts = { title: string; channel: string; stats: string; duration: string };

export type Scene = {
  style: Style;
  texts: Texts;
  thumbnail: HTMLImageElement | null;
  avatar: HTMLImageElement | null;
};

export const DEFAULT_STYLE: Style = {
  isDark: false,
  showAvatar: true,
  showChannel: true,
  showStats: true,
  showDuration: true,
  progress: 30,
  rounding: 28,
  textSize: 17,
  padding: 14,
  shadow: 40,
  margin: 40,
  format: "fit",
  background: "none",
};

export const PRESETS: { id: string; style: Partial<Style> }[] = [
  { id: "classic", style: {} },
  { id: "night", style: { isDark: true, background: "#27272a,#09090b" } },
  { id: "blur", style: { isDark: true, background: "blur", format: "16:9", shadow: 70 } },
  { id: "auto", style: { background: "auto", format: "1:1", shadow: 55 } },
  { id: "story", style: { background: "blur", format: "9:16", rounding: 34, textSize: 19 } },
];
