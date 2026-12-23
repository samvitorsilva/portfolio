import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import { dictionaries, type Dictionary } from "./translations";

export type Locale = "en" | "pt-BR";

const STORAGE_KEY = "samfolio:locale";

/** Detect the locale from the browser's language settings (in preference order). */
export function detectLocale(): Locale {
  if (typeof navigator === "undefined") return "en";
  const candidates = navigator.languages?.length
    ? navigator.languages
    : [navigator.language];
  // The browser's first preference wins: if it is English or any Portuguese
  // variant, use that; if it is some other language, fall back to English
  // rather than jumping to a later preference.
  for (const lang of candidates) {
    if (!lang) continue;
    const lower = lang.toLowerCase();
    if (lower === "pt" || lower.startsWith("pt-")) return "pt-BR";
    return "en";
  }
  return "en";
}

function initialLocale(): Locale {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved === "en" || saved === "pt-BR") return saved;
  } catch {
    /* storage unavailable (private mode) — fall through to detection */
  }
  return detectLocale();
}

type LanguageContextValue = {
  locale: Locale;
  dict: Dictionary;
  setLocale: (locale: Locale) => void;
  toggleLocale: () => void;
  /** Locale-aware number formatting (e.g. 1,234 vs 1.234). */
  formatNumber: (n: number) => string;
  /** Locale-aware relative time ("3h ago" / "há 3h"). */
  timeAgo: (iso: string) => string;
};

const LanguageContext = createContext<LanguageContextValue | null>(null);

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [locale, setLocaleState] = useState<Locale>(initialLocale);

  useEffect(() => {
    document.documentElement.lang = locale === "pt-BR" ? "pt-BR" : "en";
    document.title = dictionaries[locale].meta.title;
    const meta = document.querySelector<HTMLMetaElement>('meta[name="description"]');
    if (meta) meta.content = dictionaries[locale].meta.description;
    try {
      localStorage.setItem(STORAGE_KEY, locale);
    } catch {
      /* ignore */
    }
  }, [locale]);

  const setLocale = useCallback((next: Locale) => setLocaleState(next), []);
  const toggleLocale = useCallback(
    () => setLocaleState((l) => (l === "pt-BR" ? "en" : "pt-BR")),
    [],
  );

  const formatNumber = useCallback(
    (n: number) => n.toLocaleString(locale === "pt-BR" ? "pt-BR" : "en-US"),
    [locale],
  );

  const timeAgo = useCallback(
    (iso: string) => {
      const diff = (Date.now() - new Date(iso).getTime()) / 1000;
      const pt = locale === "pt-BR";
      if (diff < 60) return pt ? "agora" : "just now";
      const m = Math.floor(diff / 60);
      if (m < 60) return pt ? `há ${m}min` : `${m}m ago`;
      const h = Math.floor(m / 60);
      if (h < 24) return pt ? `há ${h}h` : `${h}h ago`;
      const d = Math.floor(h / 24);
      if (d < 30) return pt ? `há ${d}d` : `${d}d ago`;
      const mo = Math.floor(d / 30);
      if (mo < 12) return pt ? `há ${mo}mês` : `${mo}mo ago`;
      const y = Math.floor(mo / 12);
      return pt ? `há ${y}a` : `${y}y ago`;
    },
    [locale],
  );

  const value = useMemo<LanguageContextValue>(
    () => ({
      locale,
      dict: dictionaries[locale],
      setLocale,
      toggleLocale,
      formatNumber,
      timeAgo,
    }),
    [locale, setLocale, toggleLocale, formatNumber, timeAgo],
  );

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
}

export function useLanguage() {
  const ctx = useContext(LanguageContext);
  if (!ctx) throw new Error("useLanguage must be used within LanguageProvider");
  return ctx;
}
