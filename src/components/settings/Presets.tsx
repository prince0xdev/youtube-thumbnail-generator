import { useMemo } from "react";
import { CardCanvas } from "@/components/preview/CardCanvas";
import { DEFAULT_STYLE, PRESETS, type Scene } from "@/lib/card/types";
import { useTexts } from "@/lib/i18n";
import { useSettings } from "@/store/settings";

/** Each choice is a small drawing of the user's own video. */
export function Presets({ scene }: { scene: Scene }) {
  const t = useTexts();
  const { style, applyPreset } = useSettings();
  const { thumbnail, avatar, texts } = scene;
  const scenes = useMemo(
    () => PRESETS.map((p) => ({ thumbnail, avatar, texts, style: { ...DEFAULT_STYLE, ...p.style } })),
    [thumbnail, avatar, texts],
  );
  const now = JSON.stringify(style);
  return (
    <div role="group" aria-label={t.presets.label} className="grid shrink-0 grid-cols-5 gap-2">
      {PRESETS.map((preset, i) => (
        <button
          key={preset.id}
          type="button"
          aria-pressed={now === JSON.stringify(scenes[i].style)}
          onClick={() => applyPreset(preset.style)}
          className="group grid cursor-pointer gap-1.5 text-xs text-muted outline-none aria-pressed:text-foreground"
        >
          <span className="checker grid h-16 place-items-center overflow-hidden rounded-md p-1 outline-accent group-hover:outline-2 group-hover:outline-border group-focus-visible:outline-2 group-aria-pressed:outline-2 group-aria-pressed:outline-accent">
            <CardCanvas scene={scenes[i]} quality={0.2} className="max-h-full min-h-0 max-w-full" />
          </span>
          <span className="truncate">{t.presets[preset.id as keyof typeof t.presets]}</span>
        </button>
      ))}
    </div>
  );
}
