import { font, wrap } from "./text";
import { isBare, type Format, type Scene } from "./types";

export const CARD = 400;
export const AVATAR = 40;
const GAP = 12;

const RATIOS: Record<Exclude<Format, "fit">, number> = { "1:1": 1, "4:5": 4 / 5, "16:9": 16 / 9, "9:16": 9 / 16 };

export type Layout = ReturnType<typeof layoutOf>;

/** Every position of the card, in units where the card is 400 wide. */
export function layoutOf(ctx: CanvasRenderingContext2D, { style, texts }: Scene) {
  const { padding, textSize } = style;
  const margin = isBare(style) ? 0 : style.margin;
  const thumb = { w: CARD - padding * 2, h: ((CARD - padding * 2) * 9) / 16 };
  // With no padding the texts would touch the border of the card.
  const side = Math.max(padding, 12);
  const textX = side + (style.showAvatar ? AVATAR + GAP : 0);
  const textW = CARD - side - textX;
  const small = Math.round(textSize * 7.6) / 10;

  ctx.font = font(textSize, 600);
  const title = wrap(ctx, texts.title, textW, 3);
  const metas = [style.showChannel && texts.channel, style.showStats && texts.stats].filter(
    (text): text is string => !!text,
  );
  const lineH = textSize * 1.28;
  const smallH = small * 1.45;
  const textH = title.length * lineH + (metas.length ? 4 + metas.length * smallH : 0);
  const infoH = Math.max(textH, style.showAvatar ? AVATAR : 0);
  const infoY = padding + thumb.h + GAP;
  const height = infoH ? infoY + infoH + side : padding * 2 + thumb.h;

  const least = { w: CARD + margin * 2, h: height + margin * 2 };
  const ratio = style.format === "fit" ? least.w / least.h : RATIOS[style.format];
  const width = Math.max(least.w, least.h * ratio);
  const frame = { w: width, h: width / ratio };
  return { thumb, side, textX, textW, small, title, metas, lineH, smallH, infoY, height, frame };
}

/** The picture in pixels. The short side is always 1080, the size asked by social networks. */
export function sizeOf({ frame }: Layout, format: Format, quality: number) {
  const short = format === "fit" ? frame.w : Math.min(frame.w, frame.h);
  const scale = (1080 * quality) / short;
  return { width: Math.round(frame.w * scale), height: Math.round(frame.h * scale), scale };
}
