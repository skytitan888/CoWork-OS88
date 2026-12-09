import { useCallback, useSyncExternalStore } from "react";
import { zhLocale } from "./locales/zh";
import { zhFragmentsMerged } from "./locales/zh-fragments";

export const SUPPORTED_LANGUAGES = ["en", "zh"] as const;
export type SupportedLanguage = (typeof SUPPORTED_LANGUAGES)[number];

export const LANGUAGE_NAMES: Record<SupportedLanguage, string> = {
  en: "English",
  zh: "简体中文",
};

type LocaleMessages = Record<string, string>;

/** `en` is the source language: its copy lives at each call site as the fallback. */
const LOCALES: Record<SupportedLanguage, LocaleMessages> = {
  en: {},
  zh: { ...zhLocale, ...zhFragmentsMerged },
};

let currentLanguage: SupportedLanguage = "en";
const languageListeners = new Set<() => void>();

const getLanguageSnapshot = (): SupportedLanguage => currentLanguage;

export function subscribeLanguage(listener: () => void): () => void {
  languageListeners.add(listener);
  return () => {
    languageListeners.delete(listener);
  };
}

/** Normalize a stored language code (e.g. "zh", "zh-CN") to a supported language. */
export function normalizeLanguage(value: unknown): SupportedLanguage {
  if (value === "zh" || value === "zh-CN" || value === "zh_CN") return "zh";
  return "en";
}

export function getLanguage(): SupportedLanguage {
  return currentLanguage;
}

/**
 * Switch the in-memory UI language. Components using `useI18n` re-render on
 * the change; components reading `tr` directly pick it up on their next
 * render. Persist with `changeLanguage`.
 */
export function setLanguage(language: SupportedLanguage): void {
  if (language === currentLanguage) return;
  currentLanguage = language;
  if (typeof document !== "undefined") {
    document.documentElement.lang = language;
  }
  languageListeners.forEach((listener) => listener());
}

/** Apply a persisted language value (from appearance settings) to the module. */
export function applyStoredLanguage(value?: string | null): void {
  setLanguage(normalizeLanguage(value));
}

/**
 * Translate `key` in the active language, falling back to the English copy.
 * `{name}` tokens are interpolated from `params`.
 */
export function tr(
  key: string,
  fallback: string,
  params?: Record<string, string | number>,
): string {
  const entry = LOCALES[currentLanguage][key];
  let result = entry ?? fallback;
  if (params) {
    for (const [name, value] of Object.entries(params)) {
      result = result.replace(new RegExp(`\\{${name}\\}`, "g"), String(value));
    }
  }
  return result;
}

export interface I18nContext {
  language: SupportedLanguage;
  t: (key: string, fallback: string, params?: Record<string, string | number>) => string;
}

/** Reactive i18n: the component re-renders when the UI language changes. */
export function useI18n(): I18nContext {
  const language = useSyncExternalStore(
    subscribeLanguage,
    getLanguageSnapshot,
    getLanguageSnapshot,
  );
  const t = useCallback(
    (key: string, fallback: string, params?: Record<string, string | number>): string =>
      tr(key, fallback, params),
    [language],
  );
  return { language, t };
}

export async function changeLanguage(lang: SupportedLanguage): Promise<void> {
  setLanguage(lang);
  try {
    if (typeof window !== "undefined" && window.electronAPI?.saveAppearanceSettings) {
      await window.electronAPI.saveAppearanceSettings({ language: lang });
    }
  } catch {
    // Non-critical; the UI can continue with the current language.
  }
}
