import { useEffect } from "react";

import i18n from "../i18n/i18n";
import { useUIStore } from "../stores/useUIStore";

export function useLanguage() {
  const lang = useUIStore((s: any) => s.lang);
  const setLang = useUIStore((s: any) => s.setLang);

  useEffect(() => {
    i18n.changeLanguage(lang);
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === "fa" ? "rtl" : "ltr";
  }, [lang]);

  return { lang, setLang };
}
