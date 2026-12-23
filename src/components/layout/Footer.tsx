import { useTexts } from "@/lib/i18n";

const link = "font-medium text-accent-soft-foreground underline-offset-4 hover:underline";

export function Footer() {
  const t = useTexts();
  return (
    <footer className="flex flex-wrap justify-between gap-x-6 gap-y-2 py-6 lg:py-4 text-sm text-muted">
      <p>{t.footer.idea}</p>
      <p>
        {t.footer.by}{" "}
        <a className={link} href="https://prince0xdev.vercel.app" target="_blank" rel="noreferrer">
          Prince Ekpinse
        </a>
        {" · "}
        <a className={link} href="https://github.com/prince0xdev/youtube-thumbnail-generator" target="_blank" rel="noreferrer">
          {t.ui.code}
        </a>
      </p>
    </footer>
  );
}
