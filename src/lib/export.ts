import { drawCard } from "./card/draw";
import type { Scene } from "./card/types";
import { slug } from "./format";

export type FileType = "png" | "jpeg" | "webp";

export async function makeFile(scene: Scene, quality: number, type: FileType): Promise<File> {
  const canvas = document.createElement("canvas");
  // JPG has no transparency: without white paper an empty background becomes black.
  drawCard(canvas, scene, quality, type === "jpeg" ? "#fff" : undefined);
  const blob = await new Promise<Blob | null>((done) => canvas.toBlob(done, `image/${type}`, 0.95));
  if (!blob) throw new Error("export");
  // A browser that cannot write a format gives a PNG: the name must say what the file really is.
  const end = blob.type.replace("image/", "").replace("jpeg", "jpg");
  return new File([blob], `${slug(scene.texts.title)}.${end}`, { type: blob.type });
}

export function saveFile(file: File) {
  const url = URL.createObjectURL(file);
  const link = document.createElement("a");
  link.href = url;
  link.download = file.name;
  link.click();
  setTimeout(() => URL.revokeObjectURL(url), 10_000);
}

/** Safari only allows the copy when the promise is given right in the click. */
export const copyFile = (file: Promise<File>) =>
  navigator.clipboard.write([new ClipboardItem({ "image/png": file })]);

export const canShare = () =>
  !!navigator.canShare?.({ files: [new File([""], "card.png", { type: "image/png" })] });
