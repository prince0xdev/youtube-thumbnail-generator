import { ColorArea, ColorPicker, ColorSlider, ColorSwatch, parseColor } from "@heroui/react";
import { useTexts } from "@/lib/i18n";

type Props = { value: string; onChange: (value: string) => void };

export function CustomColour({ value, onChange }: Props) {
  const t = useTexts().background;
  const colour = value.startsWith("#") ? value.split(",")[0] : "#f59e0b";
  return (
    <ColorPicker value={parseColor(colour).toFormat("hsb")} onChange={(next) => onChange(next.toString("hex"))}>
      <ColorPicker.Trigger className="flex w-full items-center gap-3 text-sm font-medium">
        <ColorSwatch size="sm" shape="square" />
        {t.custom}
      </ColorPicker.Trigger>
      <ColorPicker.Popover className="grid w-64 gap-3 p-3">
        <ColorArea colorSpace="hsb" xChannel="saturation" yChannel="brightness" aria-label={t.custom} className="w-full">
          <ColorArea.Thumb />
        </ColorArea>
        <ColorSlider channel="hue" colorSpace="hsb" aria-label={t.colour}>
          <ColorSlider.Track>
            <ColorSlider.Thumb />
          </ColorSlider.Track>
        </ColorSlider>
      </ColorPicker.Popover>
    </ColorPicker>
  );
}
