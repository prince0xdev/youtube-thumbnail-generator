import { Choice } from "@/components/ui/Choice";
import { Range } from "@/components/ui/Range";
import { isBare, type Format } from "@/lib/card/types";
import { useTexts } from "@/lib/i18n";
import { useSettings } from "@/store/settings";
import { ColourChoice } from "./ColourChoice";
import { CustomColour } from "./CustomColour";

const FORMATS: Format[] = ["fit", "1:1", "4:5", "16:9", "9:16"];

export function BackgroundTab() {
  const t = useTexts().background;
  const { style, setStyle } = useSettings();
  return (
    <div className="grid gap-5">
      <Choice
        label={t.format}
        value={style.format}
        options={FORMATS.map((id) => ({ id, label: id === "fit" ? t.fit : id }))}
        onChange={(format) => setStyle({ format })}
      />
      <ColourChoice value={style.background} onChange={(background) => setStyle({ background })} />
      <CustomColour value={style.background} onChange={(background) => setStyle({ background })} />
      {isBare(style) && <p className="text-sm text-muted">{t.bare}</p>}
      <Range label={t.margin} isDisabled={isBare(style)} max={100} value={style.margin} onChange={(margin) => setStyle({ margin })} />
    </div>
  );
}
