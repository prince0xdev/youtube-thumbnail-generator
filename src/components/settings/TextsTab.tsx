import { Input, Label, TextArea, TextField } from "@heroui/react";
import { ImagePlus, RotateCcw } from "lucide-react";
import { useRef } from "react";
import { Button } from "@/components/ui/Button";
import type { Texts } from "@/lib/card/types";
import { useTexts } from "@/lib/i18n";
import { useCardTexts } from "@/lib/use-scene";
import { useVideo } from "@/store/video";

const FIELDS = ["title", "channel", "stats", "duration"] as const satisfies (keyof Texts)[];

export function TextsTab() {
  const t = useTexts().texts;
  const { texts } = useCardTexts();
  const { edits, edit, resetEdits, image, setImage } = useVideo();
  const picker = useRef<HTMLInputElement>(null);
  return (
    <div className="grid gap-4">
      <p className="text-sm text-muted">{t.help}</p>
      {FIELDS.map((name) => (
        <TextField
          key={name}
          fullWidth
          variant="secondary"
          value={texts[name]}
          maxLength={name === "title" ? 200 : 60}
          onChange={(value) => edit({ [name]: value })}
        >
          <Label>{t[name]}</Label>
          {name === "title" ? <TextArea rows={3} /> : <Input />}
        </TextField>
      ))}
      <Button
        fullWidth
        variant="tertiary"
        icon={<RotateCcw />}
        isDisabled={!Object.keys(edits).length}
        onPress={resetEdits}
      >
        {t.reset}
      </Button>
      <div className="grid gap-2 border-t border-separator pt-4">
        <p className="text-sm text-muted">{t.imageHelp}</p>
        <input
          ref={picker}
          hidden
          type="file"
          accept="image/*"
          onChange={(event) => {
            const file = event.target.files?.[0];
            if (file) setImage(file);
            event.target.value = "";
          }}
        />
        <Button fullWidth variant="tertiary" icon={<ImagePlus />} onPress={() => picker.current?.click()}>
          {t.image}
        </Button>
        {image && (
          <Button fullWidth variant="ghost" icon={<RotateCcw />} onPress={() => setImage(null)}>
            {t.imageBack}
          </Button>
        )}
      </div>
    </div>
  );
}
