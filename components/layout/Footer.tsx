"use client";

import { useSyncExternalStore } from "react";
import { ArrowUp } from "lucide-react";
import { InstagramLink } from "@/components/ui/Instagram";
import { art, site } from "@/data/site";
import { useI18n } from "@/lib/i18n";
import { Logo } from "./Logo";

const year = () => new Date().getFullYear();

export function Footer() {
  const { t } = useI18n();
  const now = useSyncExternalStore(() => () => {}, year, year);
  return (
    <footer className="relative bg-brand text-white">
      <img {...art("lawn")} alt="" aria-hidden data-art="" loading="lazy" width={1920} height={110} className="scenery pointer-events-none absolute inset-x-0 bottom-[calc(100%-2px)] h-[clamp(3rem,7vw,5.2rem)] w-full object-cover object-bottom" />
      <div className="wrap flex flex-wrap items-center justify-between gap-x-8 gap-y-3 pt-3 pb-[max(1.1rem,env(safe-area-inset-bottom))]">
        <div className="max-w-full">
          <Logo />
          <p className="mt-1 text-sm">{site.officialName}</p>
        </div>
        <ul className="flex flex-wrap items-center gap-x-5 font-bold">
          {site.phones.map((p) => <li key={p.href}><a href={p.href} className="inline-block py-2 whitespace-nowrap hover:underline">{p.label}</a></li>)}
          <li><InstagramLink className="inline-flex items-center gap-1.5 py-2 hover:underline">Instagram</InstagramLink></li>
        </ul>
        <div className="flex items-center gap-4">
          <p className="text-sm" suppressHydrationWarning>© {now} Көктем</p>
          <a href="#top" className="icon-btn bg-sun text-ink hover:bg-peach" aria-label={t.ui.toTop} title={t.ui.toTop}><ArrowUp aria-hidden /></a>
        </div>
      </div>
    </footer>
  );
}
