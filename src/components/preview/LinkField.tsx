import { FieldError, InputGroup, TextField, toast } from "@heroui/react";
import { ClipboardPaste, Link2, WandSparkles } from "lucide-react";
import { useEffect } from "react";
import { Button } from "@/components/ui/Button";
import { useTexts } from "@/lib/i18n";
import { readVideoId } from "@/lib/youtube";
import { useVideo } from "@/store/video";

export function LinkField({ isImageMissing }: { isImageMissing: boolean }) {
  const t = useTexts();
  const { link, problem, isLoading, setLink, open } = useVideo();
  const error = problem ? t.errors[problem] : isImageMissing ? t.errors.image : "";

  // A complete link opens at once: there is nothing more to press.
  const change = (text: string) => {
    const isPasted = Math.abs(text.length - link.length) > 5;
    if (isPasted && readVideoId(text)) void open(text);
    else setLink(text);
  };

  // Ctrl + V works anywhere on the page, not only in the field.
  useEffect(() => {
    const paste = (event: ClipboardEvent) => {
      const isField = event.target instanceof Element && event.target.closest("input, textarea");
      const text = event.clipboardData?.getData("text") ?? "";
      if (!isField && readVideoId(text)) void open(text);
    };
    window.addEventListener("paste", paste);
    return () => window.removeEventListener("paste", paste);
  }, [open]);

  const readClipboard = async () => {
    const text = await navigator.clipboard?.readText().catch(() => null);
    if (text) await open(text);
    else toast.warning(t.errors.paste);
  };

  return (
    <form
      className="flex items-start gap-2"
      onSubmit={(event) => {
        event.preventDefault();
        void open(link);
      }}
    >
      <TextField
        aria-label={t.link.label}
        value={link}
        onChange={change}
        isInvalid={!!error}
        validationBehavior="aria"
        className="min-w-0 flex-1"
      >
        <InputGroup>
          <InputGroup.Prefix>
            <Link2 className="size-4 text-muted" />
          </InputGroup.Prefix>
          <InputGroup.Input
            inputMode="url"
            autoComplete="off"
            spellCheck={false}
            placeholder={t.link.placeholder}
            onFocus={(event) => event.currentTarget.select()}
          />
        </InputGroup>
        <FieldError>{error}</FieldError>
      </TextField>
      <Button variant="tertiary" icon={<ClipboardPaste />} aria-label={t.link.paste} onPress={readClipboard}>
        <span className="max-sm:hidden">{t.link.paste}</span>
      </Button>
      <Button type="submit" icon={<WandSparkles />} isPending={isLoading} aria-label={t.link.create}>
        <span className="max-sm:hidden">{t.link.create}</span>
      </Button>
    </form>
  );
}
