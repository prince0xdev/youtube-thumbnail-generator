type Ctx = CanvasRenderingContext2D;

/** Draws an image so that it covers a box, like object-fit: cover. */
export function cover(ctx: Ctx, image: CanvasImageSource & { width: number; height: number }, x: number, y: number, w: number, h: number) {
  const ratio = Math.max(w / image.width, h / image.height);
  const sw = w / ratio;
  const sh = h / ratio;
  ctx.drawImage(image, (image.width - sw) / 2, (image.height - sh) / 2, sw, sh, x, y, w, h);
}

function canvasOf(width: number, height: number) {
  const canvas = document.createElement("canvas");
  canvas.width = width;
  canvas.height = height;
  return [canvas, canvas.getContext("2d")!] as const;
}

const blurs = new WeakMap<HTMLImageElement, HTMLCanvasElement>();

/** Safari has no canvas blur: shrinking then growing the picture step by step gives the same look. */
function blurred(image: HTMLImageElement): HTMLCanvasElement {
  const known = blurs.get(image);
  if (known) return known;
  const [small, ctx] = canvasOf(16, 9);
  let current = small;
  ctx.imageSmoothingQuality = "high";
  cover(ctx, image, 0, 0, 16, 9);
  for (let width = 32; width <= 512; width *= 2) {
    const [next, nextCtx] = canvasOf(width, (width * 9) / 16);
    nextCtx.imageSmoothingQuality = "high";
    nextCtx.drawImage(current, 0, 0, next.width, next.height);
    current = next;
  }
  blurs.set(image, current);
  return current;
}

const tints = new WeakMap<HTMLImageElement, [string, string]>();

/** Two colours taken from the picture, one for each half. */
function tint(image: HTMLImageElement): [string, string] {
  const known = tints.get(image);
  if (known) return known;
  const [, ctx] = canvasOf(2, 1);
  ctx.imageSmoothingQuality = "high";
  ctx.drawImage(blurred(image), 0, 0, 2, 1);
  const { data } = ctx.getImageData(0, 0, 2, 1);
  const pick = (at: number, light: number) => {
    const [r, g, b] = [data[at] / 255, data[at + 1] / 255, data[at + 2] / 255];
    const max = Math.max(r, g, b);
    const range = max - Math.min(r, g, b);
    if (range < 0.02) return `hsl(0 0% ${light}%)`;
    const hue = max === r ? ((g - b) / range) % 6 : max === g ? (b - r) / range + 2 : (r - g) / range + 4;
    return `hsl(${Math.round(hue * 60 + 360) % 360} 48% ${light}%)`;
  };
  const colours: [string, string] = [pick(0, 58), pick(4, 34)];
  tints.set(image, colours);
  return colours;
}

export function drawBackground(ctx: Ctx, kind: string, image: HTMLImageElement | null, w: number, h: number) {
  if (kind === "none") return;
  if (kind === "blur" && image) {
    cover(ctx, blurred(image), 0, 0, w, h);
    ctx.fillStyle = "rgb(0 0 0 / 0.25)";
    ctx.fillRect(0, 0, w, h);
    return;
  }
  const isMade = kind === "blur" || kind === "auto";
  const [from, to] = isMade ? (image ? tint(image) : ["#a1a1aa", "#52525b"]) : kind.split(",");
  const fill = ctx.createLinearGradient(0, 0, w, h);
  fill.addColorStop(0, from);
  fill.addColorStop(1, to ?? from);
  ctx.fillStyle = fill;
  ctx.fillRect(0, 0, w, h);
}
