"use client";

import type { Lang } from "@/data/translations";
import { useI18n } from "@/lib/i18n";
import { setLang } from "@/lib/preferences";
import { flushSync } from "react-dom";

const options: { lang: Lang; label: string; name: string }[] = [
  { lang: "kk", label: "ҚАЗ", name: "Қазақ тілі" },
  { lang: "ru", label: "РУС", name: "Русский язык" },
];

/** Меняет язык и удерживает раздел, который читает пользователь, на том же месте экрана. */
function switchTo(lang: Lang) {
  const line = window.innerHeight * 0.4;
  const anchor = [...document.querySelectorAll<HTMLElement>("main > section, footer")].find((s) => s.getBoundingClientRect().bottom > line);
  const before = anchor?.getBoundingClientRect().top ?? 0;
  flushSync(() => setLang(lang));
  if (anchor && window.scrollY > 0) window.scrollBy({ top: anchor.getBoundingClientRect().top - before, behavior: "instant" });
}

export function LanguageSwitch() {
  const { lang, t } = useI18n();
  return (
    <div role="group" aria-label={t.ui.language} className="framed flex shrink-0 rounded-[1.1rem_.55rem_1.1rem_.55rem] bg-sky-light p-0.5">
      {options.map((o) => (
        <button key={o.lang} type="button" lang={o.lang} aria-label={`${o.label} — ${o.name}`} aria-pressed={lang === o.lang} onClick={() => lang !== o.lang && switchTo(o.lang)}
          className={`min-h-10 rounded-[1rem_.5rem_1rem_.5rem] px-2 text-[calc(.8125rem*min(var(--ts),1.4))] font-extrabold transition-colors sm:px-2.5 ${lang === o.lang ? "bg-brand text-white" : "text-ink hover:bg-white"}`}>
          {o.label}
        </button>
      ))}
    </div>
  );
}
