import { useSettings } from "@/store/settings";
import { en } from "./texts.en";
import { fr } from "./texts.fr";

export type Lang = "en" | "fr";

const TEXTS = { en, fr };

export const useTexts = () => TEXTS[useSettings((s) => s.lang)];
