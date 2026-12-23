import { create } from "zustand";
import { persist } from "zustand/middleware";
import { DEFAULT_STYLE, type Style } from "@/lib/card/types";
import type { FileType } from "@/lib/export";
import type { Lang } from "@/lib/i18n";

type Settings = {
  style: Style;
  quality: number;
  type: FileType;
  lang: Lang;
  isDark: boolean;
  setStyle: (change: Partial<Style>) => void;
  /** A ready-made style starts again from the default one. */
  applyPreset: (change: Partial<Style>) => void;
  set: (change: Partial<Pick<Settings, "quality" | "type" | "lang" | "isDark">>) => void;
};

export const useSettings = create<Settings>()(
  persist(
    (set) => ({
      style: DEFAULT_STYLE,
      quality: 1,
      type: "png",
      lang: navigator.language.toLowerCase().startsWith("fr") ? "fr" : "en",
      isDark: true,
      setStyle: (change) => set((s) => ({ style: { ...s.style, ...change } })),
      applyPreset: (change) => set({ style: { ...DEFAULT_STYLE, ...change } }),
      set,
    }),
    { name: "yt-card-settings", version: 1 },
  ),
);
