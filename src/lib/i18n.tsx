"use client";

import { createContext, useCallback, useContext, useEffect, useState } from "react";
import { dict, LANGS, type Dict, type Lang } from "./translations";

type LangContext = {
  lang: Lang;
  t: Dict;
  setLang: (l: Lang) => void;
};

const Ctx = createContext<LangContext>({
  lang: "fr",
  t: dict.fr,
  setLang: () => {},
});

function isLang(value: unknown): value is Lang {
  return LANGS.some((l) => l.code === value);
}

// Première visite : on suit la langue du navigateur (anglais ou arabe), sinon le français.
function browserLang(): Lang {
  const code = (navigator.language || "").slice(0, 2).toLowerCase();
  return isLang(code) ? code : "fr";
}

// Garde la langue choisie par le visiteur et règle le sens d'écriture (droite à gauche en arabe).
export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [lang, setLangState] = useState<Lang>("fr");

  // Langue mémorisée lors d'une visite précédente, ou langue du navigateur
  useEffect(() => {
    try {
      const saved = localStorage.getItem("lang");
      setLangState(isLang(saved) ? saved : browserLang());
    } catch {
      /* stockage indisponible : on reste en français */
    }
  }, []);

  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";
  }, [lang]);

  const setLang = useCallback((l: Lang) => {
    setLangState(l);
    try {
      localStorage.setItem("lang", l);
    } catch {
      /* ignoré */
    }
  }, []);

  return <Ctx.Provider value={{ lang, t: dict[lang], setLang }}>{children}</Ctx.Provider>;
}

export function useLang() {
  return useContext(Ctx);
}
