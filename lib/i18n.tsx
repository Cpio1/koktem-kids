"use client";

import { createContext, useContext, useEffect, useLayoutEffect, useRef, type ReactNode } from "react";
import { LazyMotion, MotionConfig } from "framer-motion";
import { translations, type Dict, type Lang } from "@/data/translations";
import { usePreferences } from "./preferences";

const loadFeatures = () => import("./motion-features").then((x) => x.default);

const I18n = createContext<{ lang: Lang; t: Dict }>({ lang: "kk", t: translations.kk });
export const useI18n = () => useContext(I18n);

export function Providers({ children }: { children: ReactNode }) {
  const { lang, a11y } = usePreferences();
  const first = useRef(true);

  useLayoutEffect(() => {
    const h = document.documentElement;
    h.lang = lang;
    // При первом проходе гидратации язык ещё «kk»: показываем страницу, только когда нужный язык отрисован.
    if (!first.current || lang === "ru") delete h.dataset.pending;
    first.current = false;
  }, [lang]);

  // После загрузки первого экрана заранее подгружаем остальные иллюстрации: при прокрутке они уже на месте.
  useEffect(() => {
    const warm = () => document.querySelectorAll<HTMLImageElement>('img[data-art][loading="lazy"]').forEach((i) => { i.loading = "eager"; });
    const later = () => setTimeout(warm, 300);
    if (document.readyState === "complete") later();
    else addEventListener("load", later, { once: true });
    return () => removeEventListener("load", later);
  }, []);

  return (
    <I18n.Provider value={{ lang, t: translations[lang] }}>
      <title>{translations[lang].meta.title}</title>
      <LazyMotion features={loadFeatures} strict>
        <MotionConfig reducedMotion={a11y.motion ? "user" : "always"} transition={{ duration: 0.25, ease: "easeOut" }}>
          {children}
        </MotionConfig>
      </LazyMotion>
    </I18n.Provider>
  );
}
