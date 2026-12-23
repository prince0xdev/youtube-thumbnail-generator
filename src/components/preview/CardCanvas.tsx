import { useEffect, useRef } from "react";
import { drawCard } from "@/lib/card/draw";
import type { Scene } from "@/lib/card/types";
import { useFonts } from "@/lib/use-fonts";

type Props = { scene: Scene; quality?: number; label?: string; className?: string };

/** Shows the card with the same drawing as the exported file. */
export function CardCanvas({ scene, quality = 1, label, className }: Props) {
  const ref = useRef<HTMLCanvasElement>(null);
  const areFontsReady = useFonts();
  useEffect(() => {
    const frame = requestAnimationFrame(() => {
      if (ref.current) drawCard(ref.current, scene, quality);
    });
    return () => cancelAnimationFrame(frame);
  }, [scene, quality, areFontsReady]);
  return <canvas ref={ref} className={className} role={label && "img"} aria-label={label} aria-hidden={!label} />;
}
