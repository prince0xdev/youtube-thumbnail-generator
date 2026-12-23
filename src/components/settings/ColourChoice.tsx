import { Radio, RadioGroup } from "react-aria-components";
import { useTexts } from "@/lib/i18n";
import { useVideo } from "@/store/video";

const COLOURS = [
  "#ffffff",
  "#18181b",
  "#fbbf24",
  "#ef4444",
  "#0ea5e9",
  "#fde68a,#f97316",
  "#fb7185,#9f1239",
  "#7dd3fc,#1d4ed8",
  "#6ee7b7,#047857",
];

type Props = { value: string; onChange: (value: string) => void };

export function ColourChoice({ value, onChange }: Props) {
  const t = useTexts().background;
  const id = useVideo((s) => s.video?.id);
  const picture = id ? `url(https://i.ytimg.com/vi/${id}/default.jpg)` : undefined;
  const options = [
    { id: "none", label: t.none, className: "checker" },
    { id: "blur", label: t.blur, className: "bg-cover bg-center blur-[3px]", style: { backgroundImage: picture } },
    { id: "auto", label: t.auto, className: "bg-[length:600%] bg-center blur-md", style: { backgroundImage: picture } },
    ...COLOURS.map((colour) => {
      const [from, to = from] = colour.split(",");
      const style = { backgroundImage: `linear-gradient(135deg, ${from}, ${to})` };
      return { id: colour, label: colour.replace(",", " "), className: "", style };
    }),
  ];
  return (
    <div className="grid gap-2">
      <span className="text-sm font-medium">{t.label}</span>
      <RadioGroup aria-label={t.label} value={value} onChange={onChange} className="grid grid-cols-6 gap-2">
        {options.map((option) => (
          <Radio
            key={option.id}
            value={option.id}
            aria-label={option.label}
            className="h-10 cursor-pointer overflow-hidden rounded-md border border-border outline-offset-2 outline-accent data-[focus-visible]:outline-2 data-[selected]:outline-2"
          >
            <span className={`block size-full ${option.className}`} style={"style" in option ? option.style : undefined} />
          </Radio>
        ))}
      </RadioGroup>
    </div>
  );
}
