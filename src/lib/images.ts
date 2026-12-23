const cache = new Map<string, Promise<HTMLImageElement>>();

/** crossOrigin keeps the canvas readable: without it the browser refuses to export. */
export function loadImage(url: string): Promise<HTMLImageElement> {
  const known = cache.get(url);
  if (known) return known;
  const loading = new Promise<HTMLImageElement>((resolve, reject) => {
    const image = new Image();
    image.crossOrigin = "anonymous";
    image.onload = () => resolve(image);
    image.onerror = () => {
      cache.delete(url);
      reject(new Error("image"));
    };
    image.src = url;
  });
  cache.set(url, loading);
  return loading;
}

const SIZES = ["maxresdefault", "hq720", "sddefault", "hqdefault"];

/** The biggest thumbnail this video has. */
export async function loadThumbnail(id: string): Promise<HTMLImageElement> {
  for (const size of SIZES) {
    const image = await loadImage(`https://i.ytimg.com/vi/${id}/${size}.jpg`).catch(() => null);
    if (image && image.naturalWidth > 120) return image;
  }
  throw new Error("image");
}
