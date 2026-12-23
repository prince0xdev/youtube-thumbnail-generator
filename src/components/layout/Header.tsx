import { Moon, Sun } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { useTexts } from "@/lib/i18n";
import { useSettings } from "@/store/settings";

export function Header() {
  const t = useTexts();
  const { lang, isDark, set } = useSettings();
  const mode = isDark ? t.ui.toLight : t.ui.toDark;
  return (
    <header className="flex items-center gap-3 py-5 lg:py-4">
      <img src="/logo.svg" alt="" className="size-10 shrink-0" />
      <div className="min-w-0 flex-1">
        <h1 className="truncate text-lg leading-tight font-semibold">
          <span className="sm:hidden">YouTube Thumbnail</span>
          <span className="max-sm:hidden">YouTube Thumbnail Generator</span>
        </h1>
        <p className="text-sm text-muted max-sm:hidden">{t.tagline}</p>
      </div>
      <Button
        variant="tertiary"
        aria-label={t.ui.language}
        onPress={() => set({ lang: lang === "fr" ? "en" : "fr" })}
      >
        {lang === "fr" ? "EN" : "FR"}
      </Button>
      <Button
        isIconOnly
        variant="tertiary"
        aria-label={mode}
        icon={isDark ? <Sun /> : <Moon />}
        onPress={() => set({ isDark: !isDark })}
      />
    </header>
  );
}
