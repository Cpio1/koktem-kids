"use client";

import { useEffect, useState } from "react";
import { Eye, Menu, X } from "lucide-react";
import { Art } from "@/components/decor/Art";
import { CallButton } from "@/components/ui/CallDialog";
import { Dialog } from "@/components/ui/Dialog";
import { navSections, type SectionId } from "@/data/sections";
import { useI18n } from "@/lib/i18n";
import { goTo } from "@/lib/scroll";
import { A11yPanel } from "./A11yPanel";
import { LanguageSwitch } from "./LanguageSwitch";
import { Logo } from "./Logo";

function useActiveSection() {
  const [active, setActive] = useState<SectionId | null>(null);
  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => {
        const id = e.target.id === "top" ? null : (e.target.id as SectionId);
        if (e.isIntersecting) setActive(id);
      }),
      { rootMargin: "-40% 0px -59% 0px" },
    );
    document.querySelectorAll("main > section[id]").forEach((s) => io.observe(s));
    return () => io.disconnect();
  }, []);
  return active;
}

const tabColors = ["bg-lime", "bg-sky", "bg-sun", "bg-pink", "bg-mint", "bg-peach", "bg-lime", "bg-sky"];

export function Header() {
  const { t } = useI18n();
  const [menu, setMenu] = useState(false);
  const [panel, setPanel] = useState(false);
  const active = useActiveSection();

  const follow = (id: SectionId) => {
    setMenu(false);
    // Переход — после закрытия окна и снятия блокировки прокрутки.
    requestAnimationFrame(() => requestAnimationFrame(() => goTo(id)));
  };

  return (
    <>
      <a href="#main" className="btn btn-main fixed top-2 left-2 z-[60] -translate-y-24 focus:translate-y-0">{t.ui.skip}</a>
      <header className="sticky top-0 z-40 bg-cream pt-[env(safe-area-inset-top)] shadow-[0_3px_10px_rgb(14_58_52/.18)]">
        <div className="wrap flex min-h-[calc(var(--hh)-env(safe-area-inset-top))] items-center justify-between gap-2">
          <a href="#top" aria-label={t.ui.home} className="rounded-xl"><Logo /></a>
          <nav aria-label={t.ui.mainNav} className="nav-full">
            <ul className="flex items-center gap-0.5">
              {navSections.map((id) => (
                <li key={id}>
                  <a href={`#${id}`} aria-current={active === id ? "true" : undefined}
                    className={`block rounded-[1.1rem_.45rem_1.1rem_.45rem] px-2.5 py-2 text-sm font-bold whitespace-nowrap transition-colors ${active === id ? "bg-lime" : "hover:bg-sky-light"}`}>
                    {t.nav[id]}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
          <div className="flex items-center gap-1.5">
            <LanguageSwitch />
            <button type="button" className="icon-btn bg-sun hover:bg-peach" onClick={() => setPanel((v) => !v)} aria-expanded={panel} aria-controls="a11y-panel" aria-label={t.ui.a11y} title={t.ui.a11y}><Eye aria-hidden /></button>
            <button type="button" className="nav-burger icon-btn bg-brand text-white" onClick={() => setMenu(true)} aria-haspopup="dialog" aria-label={t.ui.openMenu}><Menu aria-hidden /></button>
          </div>
        </div>
      </header>
      <A11yPanel open={panel} onClose={() => setPanel(false)} />

      <Dialog open={menu} onClose={() => setMenu(false)} label={t.ui.mainNav} className="mt-0 mr-0 ml-auto h-dvh w-[min(24rem,100vw)]">
        <div className="flex h-full flex-col overflow-y-auto bg-sky-light px-5 pt-[max(.6rem,env(safe-area-inset-top))] pb-[max(1.25rem,env(safe-area-inset-bottom))]">
          <div className="flex items-center justify-between">
            <p className="font-display text-xl font-extrabold">{t.ui.menu}</p>
            <button type="button" className="icon-btn bg-pink" onClick={() => setMenu(false)} aria-label={t.ui.close}><X aria-hidden /></button>
          </div>
          <nav aria-label={t.ui.mainNav} className="my-3">
            <ul className="grid gap-2">
              {navSections.map((id, i) => (
                <li key={id}>
                  <a href={`#${id}`} onClick={(e) => { e.preventDefault(); follow(id); }} aria-current={active === id ? "true" : undefined}
                    className={`framed flex min-h-12 items-center rounded-[1.5rem_.6rem_1.5rem_.6rem] px-5 py-2 font-display text-lg font-bold ${tabColors[i]}`}>
                    {t.nav[id]}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
          <div className="mt-auto flex items-end justify-between gap-3">
            <CallButton className="btn-main mb-1">{t.ui.call}</CallButton>
            <Art name="kite" w={200} h={420} className="h-[min(8.5rem,20dvh)] w-auto rotate-12" />
          </div>
        </div>
      </Dialog>
    </>
  );
}
