import { Moon, RotateCcw, Sun } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Choice } from "@/components/ui/Choice";
import { Range } from "@/components/ui/Range";
import { Toggle } from "@/components/ui/Toggle";
import { isBare } from "@/lib/card/types";
import { useTexts } from "@/lib/i18n";
import { useSettings } from "@/store/settings";

export function StyleTab() {
  const t = useTexts().style;
  const { style, setStyle, applyPreset } = useSettings();
  return (
    <div className="grid gap-5">
      <Choice
        label={t.theme}
        value={style.isDark ? "dark" : "light"}
        options={[
          { id: "light", label: <><Sun /> {t.light}</> },
          { id: "dark", label: <><Moon /> {t.dark}</> },
        ]}
        onChange={(theme) => setStyle({ isDark: theme === "dark" })}
      />
      <div role="group" aria-label={t.show} className="grid gap-3">
        <Toggle label={t.avatar} isOn={style.showAvatar} onChange={(showAvatar) => setStyle({ showAvatar })} />
        <Toggle label={t.channel} isOn={style.showChannel} onChange={(showChannel) => setStyle({ showChannel })} />
        <Toggle label={t.stats} isOn={style.showStats} onChange={(showStats) => setStyle({ showStats })} />
        <Toggle label={t.duration} isOn={style.showDuration} onChange={(showDuration) => setStyle({ showDuration })} />
      </div>
      <div className="grid gap-4">
        <Range label={t.progress} unit=" %" max={100} value={style.progress} onChange={(progress) => setStyle({ progress })} />
        <Range label={t.rounding} max={48} value={style.rounding} onChange={(rounding) => setStyle({ rounding })} />
        <Range label={t.textSize} min={12} max={26} value={style.textSize} onChange={(textSize) => setStyle({ textSize })} />
        <Range label={t.padding} max={32} value={style.padding} onChange={(padding) => setStyle({ padding })} />
        <Range label={t.shadow} isDisabled={isBare(style)} max={100} value={style.shadow} onChange={(shadow) => setStyle({ shadow })} />
      </div>
      <Button fullWidth variant="tertiary" icon={<RotateCcw />} onPress={() => applyPreset({})}>
        {t.reset}
      </Button>
    </div>
  );
}
