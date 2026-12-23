import { useEffect, useMemo, useState } from "react";
import { useSettings } from "@/store/settings";
import { useVideo } from "@/store/video";
import type { Scene, Texts } from "./card/types";
import { formatAge, formatDuration, formatViews } from "./format";
import { loadImage, loadThumbnail } from "./images";

/** The texts of the card: what YouTube says, then what the user changed. */
export function useCardTexts(): { original: Texts; texts: Texts } {
  const lang = useSettings((s) => s.lang);
  const { video, edits } = useVideo();
  return useMemo(() => {
    const age = video && formatAge(video.publishedAt, lang);
    const views = video && video.views !== null && formatViews(video.views, lang);
    const original: Texts = {
      title: video?.title ?? "",
      channel: video?.channel ?? "",
      stats: [views, age].filter(Boolean).join(" • "),
      duration: video?.seconds ? formatDuration(video.seconds) : "",
    };
    return { original, texts: { ...original, ...edits } };
  }, [video, edits, lang]);
}

type Picture = { key: string; image: HTMLImageElement | null };

/** Loads a picture. Until the new one is there, isReady is false. */
function usePicture(key: string, load: (key: string) => Promise<HTMLImageElement>) {
  const [picture, setPicture] = useState<Picture>({ key: "", image: null });
  useEffect(() => {
    let isCurrent = true;
    if (!key) return;
    load(key).then(
      (image) => isCurrent && setPicture({ key, image }),
      () => isCurrent && setPicture({ key, image: null }),
    );
    return () => {
      isCurrent = false;
    };
  }, [key, load]);
  return { image: key ? picture.image : null, isReady: !key || picture.key === key };
}

const loadMain = (key: string) => (key.startsWith("blob:") ? loadImage(key) : loadThumbnail(key));

export function useScene() {
  const style = useSettings((s) => s.style);
  const { video, image } = useVideo();
  const { texts } = useCardTexts();
  const main = usePicture(image ?? video?.id ?? "", loadMain);
  const avatar = usePicture(video?.avatar ?? "", loadImage);
  const isReady = !!video && main.isReady && avatar.isReady;
  const scene = useMemo<Scene>(
    () => ({ style, texts, thumbnail: main.image, avatar: avatar.image }),
    [style, texts, main.image, avatar.image],
  );
  return { scene, isReady, isImageMissing: isReady && !main.image };
}
