"use client";

import { useRef, useState } from "react";
import { m } from "framer-motion";
import { ChevronDown } from "lucide-react";
import { Art, Deco } from "@/components/decor/Art";
import { Edge } from "@/components/decor/Shapes";
import { CallButton } from "@/components/ui/CallDialog";
import { SectionTitle } from "@/components/ui/SectionTitle";
import { useI18n } from "@/lib/i18n";

const tabs = [
  { id: "adaptation", color: "#FFD354", art: ["chick", 240, 270] },
  { id: "advice", color: "#A8E6CF", art: ["sprout", 240, 240] },
  { id: "bring", color: "#87D8FF", art: ["backpack", 230, 240] },
  { id: "faq", color: "#FFB882", art: null },
] as const;
type TabId = (typeof tabs)[number]["id"];

function Faq() {
  const { t } = useI18n();
  const [open, setOpen] = useState<number | null>(0);
  return (
    <div>
      <ul className="grid grid-cols-1 items-start gap-2 wide:grid-cols-2 wide:gap-x-5">
        {t.parents.faq.map(([q, a], i) => (
          <li key={i} className="framed rounded-[1.2rem_.5rem_1.2rem_.5rem] bg-[#FFE9D2]">
            <h3 className="font-body text-base font-extrabold">
              <button type="button" id={`faq-q${i}`} aria-expanded={open === i} aria-controls={`faq-a${i}`} onClick={() => setOpen(open === i ? null : i)}
                className="flex min-h-12 w-full items-center justify-between gap-3 rounded-[inherit] px-4 py-2 text-left leading-snug">
                {q}<ChevronDown aria-hidden className={`size-5 shrink-0 transition-transform duration-200 ${open === i ? "rotate-180" : ""}`} />
              </button>
            </h3>
            <div id={`faq-a${i}`} role="region" aria-labelledby={`faq-q${i}`} className="faq-body" data-open={open === i}>
              <div><p className="px-4 pb-3 leading-snug">{a}</p></div>
            </div>
          </li>
        ))}
      </ul>
      <CallButton className="btn-main mt-4">{t.ui.call}</CallButton>
    </div>
  );
}

function Tips({ id, art }: { id: Exclude<TabId, "faq">; art: readonly [string, number, number] }) {
  const { t } = useI18n();
  const data = t.parents[id];
  return (
    <div className="grid grid-cols-1 gap-x-8 gap-y-4 wide:grid-cols-[1fr_1fr_11rem]">
      {data.columns.map((c) => (
        <div key={c.title}>
          <h3 className="text-xl">{c.title}</h3>
          <ul className="leaf-list mt-2 grid grid-cols-1 gap-2 leading-snug">{c.items.map((x) => <li key={x}>{x}</li>)}</ul>
        </div>
      ))}
      <Art name={art[0]} w={art[1]} h={art[2]} className="hidden max-h-[26svh] w-auto max-w-full self-center justify-self-center wide:block" />
      <p className="framed rounded-[1.2rem_.5rem_1.2rem_.5rem] bg-lime/70 px-4 py-2.5 leading-snug font-bold wide:col-span-3">{data.note}</p>
    </div>
  );
}

export function Parents() {
  const { t } = useI18n();
  const [active, setActive] = useState<TabId>("adaptation");
  const refs = useRef<Record<string, HTMLButtonElement | null>>({});
  const index = tabs.findIndex((x) => x.id === active);

  const onKey = (e: React.KeyboardEvent) => {
    const next = { ArrowRight: index + 1, ArrowLeft: index - 1, Home: 0, End: tabs.length - 1 }[e.key];
    if (next === undefined) return;
    e.preventDefault();
    const id = tabs[(next + tabs.length) % tabs.length].id;
    setActive(id);
    refs.current[id]?.focus();
  };

  return (
    <section id="parents" className="sec bg-pink">
      <Edge kind="wave" color="#FFB7CE" />
      <div className="wrap">
        <div className="relative wide:pr-40">
          <SectionTitle lead={t.parents.lead}>{t.parents.title}</SectionTitle>
          <Deco name="pencils" w={190} h={210} className="right-2 -bottom-6 hidden w-[clamp(6rem,17svh,8.4rem)] wide:block" />
        </div>
        <div className="relative mt-[clamp(.9rem,3svh,1.7rem)]">
          <div role="tablist" aria-label={t.parents.tabsLabel} onKeyDown={onKey} className="tabs relative grid grid-cols-2 items-end gap-1.5 px-2 wide:grid-cols-4 wide:gap-2 wide:pr-8 wide:pl-6">
            {tabs.map((tab) => {
              const on = tab.id === active;
              return (
                <button key={tab.id} ref={(el) => { refs.current[tab.id] = el; }} type="button" role="tab" id={`tab-${tab.id}`} aria-selected={on} aria-controls="parents-panel" tabIndex={on ? 0 : -1}
                  onClick={() => setActive(tab.id)} style={{ background: tab.color }}
                  className={`bookmark h-full min-h-13 px-3 py-2 font-display text-sm leading-tight font-bold ${on ? "shadow-[inset_0_4px_0_#11654F]" : "hover:brightness-105"}`}>
                  {t.parents.tabs[tab.id]}
                </button>
              );
            })}
          </div>
          <div id="parents-panel" role="tabpanel" aria-labelledby={`tab-${active}`} tabIndex={0} className="notebook px-5 py-5 pl-8 wide:min-h-[20.5rem] wide:px-10 wide:py-6 wide:pl-14">
            <span className="spiral" aria-hidden />
            <m.div key={active} initial={{ y: 8 }} animate={{ y: 0 }} transition={{ duration: 0.2 }}>
              {active === "faq" ? <Faq /> : <Tips id={active} art={tabs[index].art!} />}
            </m.div>
          </div>
        </div>
      </div>
    </section>
  );
}
