"use client";

import { createContext, useContext, useState, type ReactNode } from "react";
import { Phone, X } from "lucide-react";
import { Art } from "@/components/decor/Art";
import { site } from "@/data/site";
import { useI18n } from "@/lib/i18n";
import { Dialog } from "./Dialog";

const CallContext = createContext<() => void>(() => {});

/** Одно окно выбора номера на весь сайт. */
export function CallProvider({ children }: { children: ReactNode }) {
  const [open, setOpen] = useState(false);
  const { t } = useI18n();
  const close = () => setOpen(false);
  return (
    <CallContext.Provider value={() => setOpen(true)}>
      {children}
      <Dialog open={open} onClose={close} label={t.call.title} className="w-[min(25rem,calc(100vw-2rem))] overflow-visible">
        <div className="panel relative max-h-[88dvh] overflow-y-auto rounded-[2.2rem_1rem_2.2rem_1rem] bg-cream p-5 pt-4 shadow-2xl">
          <div className="flex items-start justify-between gap-3">
            <Art name="kite" w={200} h={420} className="art-box -mt-1 h-24 w-auto rotate-12" />
            <div className="flex-1 pt-2">
              <h2 className="text-xl">{t.call.title}</h2>
              <p className="mt-1 text-sm">{t.call.text}</p>
            </div>
            <button type="button" className="icon-btn bg-pink" onClick={close} aria-label={t.ui.close}><X aria-hidden /></button>
          </div>
          <ul className="mt-3 grid gap-3">
            {site.phones.map((p, i) => (
              <li key={p.href}>
                <a href={p.href} className={`btn w-full whitespace-nowrap ${i ? "btn-sun" : "btn-main"}`}><Phone aria-hidden />{p.label}</a>
              </li>
            ))}
          </ul>
        </div>
      </Dialog>
    </CallContext.Provider>
  );
}

export function CallButton({ children, className = "btn-main" }: { children: ReactNode; className?: string }) {
  const openCall = useContext(CallContext);
  return (
    <button type="button" className={`btn ${className}`} onClick={openCall} aria-haspopup="dialog">
      <Phone aria-hidden />
      {children}
    </button>
  );
}
