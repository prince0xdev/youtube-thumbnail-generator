type Ctx = CanvasRenderingContext2D;

export const font = (size: number, weight: number) =>
  `${weight} ${size}px "Roboto Variable", Roboto, Arial, sans-serif`;

export function cut(ctx: Ctx, text: string, width: number): string {
  if (ctx.measureText(text).width <= width) return text;
  const letters = Array.from(text);
  while (letters.length && ctx.measureText(`${letters.join("").trimEnd()}…`).width > width)
    letters.pop();
  return `${letters.join("").trimEnd()}…`;
}

/** Breaks a text into lines. What does not fit in the last line ends with "…". */
export function wrap(ctx: Ctx, text: string, width: number, max: number): string[] {
  const words = text.split(/\s+/).filter(Boolean);
  const lines: string[] = [];
  let line = "";
  for (let i = 0; i < words.length; i++) {
    const next = line ? `${line} ${words[i]}` : words[i];
    if (!line || ctx.measureText(next).width <= width) {
      line = next;
      continue;
    }
    if (lines.length === max - 1) return [...lines, cut(ctx, words.slice(i).reduce((a, b) => `${a} ${b}`, line), width)];
    lines.push(cut(ctx, line, width));
    line = words[i];
  }
  return line ? [...lines, cut(ctx, line, width)] : lines;
}
