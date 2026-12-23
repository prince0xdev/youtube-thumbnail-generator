import { toast } from "@heroui/react";
import { Copy, Download, Share2 } from "lucide-react";
import { useMemo } from "react";
import { Button } from "@/components/ui/Button";
import { Choice } from "@/components/ui/Choice";
import { layoutOf, sizeOf } from "@/lib/card/layout";
import { isBare, type Scene } from "@/lib/card/types";
import { canShare, copyFile, makeFile, saveFile, type FileType } from "@/lib/export";
import { useTexts } from "@/lib/i18n";
import { useFonts } from "@/lib/use-fonts";
import { useSettings } from "@/store/settings";

const TYPES: { id: FileType; label: string }[] = [
  { id: "png", label: "PNG" },
  { id: "jpeg", label: "JPG" },
  { id: "webp", label: "WebP" },
];
const hasShare = canShare();

function useSize(scene: Scene, quality: number) {
  const areFontsReady = useFonts();
  return useMemo(() => {
    void areFontsReady;
    const layout = layoutOf(document.createElement("canvas").getContext("2d")!, scene);
    const { width, height } = sizeOf(layout, scene.style.format, quality);
    return `${width} × ${height} px`;
  }, [scene, quality, areFontsReady]);
}

export function ExportBar({ scene, isReady }: { scene: Scene; isReady: boolean }) {
  const t = useTexts().export;
  const { quality, type: wanted, set } = useSettings();
  // JPG has no transparency.
  const isJpgOff = isBare(scene.style);
  const type = isJpgOff && wanted === "jpeg" ? "png" : wanted;
  const types = TYPES.map((item) => ({ ...item, isDisabled: isJpgOff && item.id === "jpeg" }));
  const size = useSize(scene, quality);

  const download = () =>
    makeFile(scene, quality, type).then(
      (file) => {
        saveFile(file);
        toast.success(t.saved);
      },
      () => toast.danger(t.failed),
    );

  const copy = async () => {
    try {
      await copyFile(makeFile(scene, quality, "png"));
      toast.success(t.copied);
    } catch {
      toast.danger(t.copyFailed);
    }
  };

  const share = async () => {
    const file = await makeFile(scene, quality, type).catch(() => null);
    if (!file) return toast.danger(t.failed);
    // Closing the share window is not an error.
    await navigator.share({ files: [file] }).catch(() => {});
  };

  const isOff = !isReady;
  return (
    <section className="flex flex-wrap items-center gap-3 rounded-xl bg-surface p-3 lg:shrink-0">
      <Choice
        isLabelHidden
        label={t.quality}
        value={String(quality)}
        options={[
          { id: "1", label: "HD" },
          { id: "2", label: "4K" },
        ]}
        onChange={(value) => set({ quality: Number(value) })}
      />
      <Choice isLabelHidden label={t.type} value={type} options={types} onChange={(next) => set({ type: next })} />
      <span className="text-sm text-muted tabular-nums">{size}</span>
      <div className="flex flex-1 flex-wrap gap-2 sm:justify-end">
        {hasShare && (
          <Button className="max-sm:flex-1" variant="tertiary" isDisabled={isOff} icon={<Share2 />} onPress={share}>
            {t.share}
          </Button>
        )}
        <Button className="max-sm:flex-1" variant="tertiary" isDisabled={isOff} icon={<Copy />} onPress={copy}>
          {t.copy}
        </Button>
        <Button className="max-sm:flex-1" isDisabled={isOff} icon={<Download />} onPress={download}>
          {t.download}
        </Button>
      </div>
    </section>
  );
}
