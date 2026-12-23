import { cover, drawBackground } from "./background";
import { AVATAR, CARD, layoutOf, sizeOf, type Layout } from "./layout";
import { cut, font } from "./text";
import { isBare, type Scene } from "./types";

type Ctx = CanvasRenderingContext2D;

/** Draws the card. The preview and the exported file both come from here, so they are the same. */
export function drawCard(canvas: HTMLCanvasElement, scene: Scene, quality: number, paper?: string) {
  const ctx = canvas.getContext("2d")!;
  const layout = layoutOf(ctx, scene);
  const { width, height, scale } = sizeOf(layout, scene.style.format, quality);
  canvas.width = width;
  canvas.height = height;
  if (paper) {
    ctx.fillStyle = paper;
    ctx.fillRect(0, 0, width, height);
  }
  ctx.imageSmoothingQuality = "high";
  ctx.scale(scale, scale);
  const { frame } = layout;
  drawBackground(ctx, scene.style.background, scene.thumbnail, frame.w, frame.h);
  ctx.translate((frame.w - CARD) / 2, (frame.h - layout.height) / 2);
  drawPaper(ctx, scene, layout, scale);
  drawPicture(ctx, scene, layout);
  drawInfo(ctx, scene, layout);
  return { width, height };
}

function box(ctx: Ctx, x: number, y: number, w: number, h: number, radius: number) {
  ctx.beginPath();
  ctx.roundRect(x, y, w, h, Math.min(radius, w / 2, h / 2));
}

function drawPaper(ctx: Ctx, { style }: Scene, { height }: Layout, scale: number) {
  ctx.save();
  if (style.shadow && !isBare(style)) {
    ctx.shadowColor = `rgb(0 0 0 / ${0.12 + style.shadow / 280})`;
    ctx.shadowBlur = style.shadow * 0.5 * scale;
    ctx.shadowOffsetY = style.shadow * 0.18 * scale;
  }
  ctx.fillStyle = style.isDark ? "#0f0f0f" : "#fff";
  box(ctx, 0, 0, CARD, height, style.rounding);
  ctx.fill();
  ctx.restore();
}

function drawPicture(ctx: Ctx, { style, thumbnail, texts }: Scene, { thumb }: Layout) {
  const { padding, progress } = style;
  ctx.save();
  box(ctx, padding, padding, thumb.w, thumb.h, Math.max(style.rounding - padding * 0.6, style.rounding / 3));
  ctx.clip();
  ctx.translate(padding, padding);
  ctx.fillStyle = style.isDark ? "#272727" : "#e5e5e5";
  ctx.fillRect(0, 0, thumb.w, thumb.h);
  if (thumbnail) cover(ctx, thumbnail, 0, 0, thumb.w, thumb.h);
  if (progress) {
    ctx.fillStyle = "rgb(200 200 200 / 0.6)";
    ctx.fillRect(0, thumb.h - 4, thumb.w, 4);
    ctx.fillStyle = "#f03";
    ctx.fillRect(0, thumb.h - 4, (thumb.w * progress) / 100, 4);
  }
  if (style.showDuration && texts.duration) {
    ctx.font = font(12, 500);
    const w = ctx.measureText(texts.duration).width + 10;
    const inset = 8 + style.rounding / 8;
    ctx.fillStyle = "rgb(0 0 0 / 0.75)";
    box(ctx, thumb.w - w - inset, thumb.h - 20 - inset, w, 20, 5);
    ctx.fill();
    ctx.fillStyle = "#fff";
    ctx.textBaseline = "middle";
    ctx.fillText(texts.duration, thumb.w - w - inset + 5, thumb.h - 9.5 - inset);
  }
  ctx.restore();
}

function drawInfo(ctx: Ctx, { style, avatar }: Scene, layout: Layout) {
  const { side, infoY, textX, title, metas, lineH, smallH, small, textW } = layout;
  if (style.showAvatar) {
    ctx.save();
    box(ctx, side, infoY, AVATAR, AVATAR, AVATAR);
    ctx.clip();
    ctx.fillStyle = style.isDark ? "#3f3f3f" : "#d4d4d4";
    ctx.fillRect(side, infoY, AVATAR, AVATAR);
    if (avatar) cover(ctx, avatar, side, infoY, AVATAR, AVATAR);
    ctx.restore();
  }
  ctx.textBaseline = "middle";
  ctx.font = font(style.textSize, 600);
  ctx.fillStyle = style.isDark ? "#f1f1f1" : "#0f0f0f";
  title.forEach((line, i) => ctx.fillText(line, textX, infoY + lineH * (i + 0.5)));
  ctx.font = font(small, 400);
  ctx.fillStyle = style.isDark ? "#aaa" : "#606060";
  const top = infoY + title.length * lineH + 4;
  metas.forEach((line, i) => ctx.fillText(cut(ctx, line, textW), textX, top + smallH * (i + 0.5)));
}
