"use client";

import { useEffect, useRef } from "react";
import { m } from "framer-motion";
import { ChevronLeft, ChevronRight, LayoutGrid, X } from "lucide-react";
import { Photo } from "@/components/decor/Art";
import { Thumb } from "@/components/sections/Gallery";
import type { MediaItem } from "@/data/media";
import { asset } from "@/data/site";
import { useI18n } from "@/lib/i18n";
import { Dialog } from "./Dialog";

type Props = { items: MediaItem[]; view: number | null; setView: (v: number | null) => void };

export function Lightbox({ items, view, setView }: Props) {
  const { t } = useI18n();
  const g = t.gallery;
  const start = useRef<{ x: number; y: number } | null>(null);
  const dir = useRef(1);
  const current = view !== null && view >= 0 ? items[view] : null;

  const step = (d: number) => {
    if (view === null || view < 0 || items.length < 2) return;
    dir.current = d;
    setView((view + d + items.length) % items.length);
  };

  /* Слушаем окно целиком: миниатюра, на которой был фокус, исчезает при открытии снимка. */
  const stepRef = useRef(step);
  const closeRef = useRef<HTMLButtonElement>(null);
  const viewing = current !== null;
  useEffect(() => { stepRef.current = step; });
  useEffect(() => {
    if (view === null) return;
    if (!document.activeElement || document.activeElement === document.body) closeRef.current?.focus();
    if (!viewing) return;
    const onKey = (e: KeyboardEvent) => {
      if ((e.target as HTMLElement).tagName === "VIDEO") return;
      if (e.key === "ArrowRight") stepRef.current(1);
      if (e.key === "ArrowLeft") stepRef.current(-1);
    };
    addEventListener("keydown", onKey);
    return () => removeEventListener("keydown", onKey);
  }, [view === null, viewing]); // eslint-disable-line react-hooks/exhaustive-deps

  return (
    <Dialog open={view !== null} onClose={() => setView(null)} label={g.viewer} className="h-dvh w-screen">
      <div className="flex h-full flex-col bg-ink pt-[env(safe-area-inset-top)] pb-[env(safe-area-inset-bottom)] text-white">
        <div className="flex items-center justify-between gap-3 px-3 py-2">
          {current ? (
            <button type="button" className="btn btn-light !min-h-11 !py-1 !text-sm" onClick={() => setView(-1)}><LayoutGrid aria-hidden />{g.backToAll}</button>
          ) : <p className="font-display text-xl font-extrabold">{g.title}</p>}
          <p aria-live="polite" className="font-bold tabular-nums">{current ? `${view! + 1} / ${items.length}` : items.length}</p>
          <button ref={closeRef} type="button" autoFocus className="icon-btn bg-pink text-ink" onClick={() => setView(null)} aria-label={t.ui.close}><X aria-hidden /></button>
        </div>
        {current ? (
          <div className="relative min-h-0 flex-1 touch-pan-y"
            onPointerDown={(e) => { start.current = { x: e.clientX, y: e.clientY }; }}
            onPointerCancel={() => { start.current = null; }}
            onPointerUp={(e) => {
              const s = start.current;
              start.current = null;
              if (!s || (e.target as HTMLElement).closest("button, video")) return;
              const dx = e.clientX - s.x;
              if (Math.abs(dx) > 45 && Math.abs(dx) > Math.abs(e.clientY - s.y) * 1.3) step(dx < 0 ? 1 : -1);
            }}>
            <m.div key={view} className="absolute inset-0 grid place-items-center p-2 sm:px-20" initial={{ x: dir.current * 36 }} animate={{ x: 0 }} transition={{ duration: 0.2 }}>
              {current.type === "video" ? (
                <video src={asset(current.src)} controls playsInline autoPlay className="max-h-full max-w-full" />
              ) : (
                <Photo photo={current} alt={`${g.photo} ${view! + 1}`} sizes="100vw" priority className="absolute inset-2 h-[calc(100%-1rem)] w-[calc(100%-1rem)] object-contain sm:inset-x-20 sm:w-[calc(100%-10rem)]" />
              )}
              <span className="photo-label sr-only">{`${current.type === "video" ? g.video : g.photo} ${view! + 1}`}</span>
            </m.div>
            {items.length > 1 && (
              <>
                <button type="button" className="icon-btn absolute top-1/2 left-2 -translate-y-1/2 bg-sun text-ink" onClick={() => step(-1)} aria-label={g.prev}><ChevronLeft aria-hidden /></button>
                <button type="button" className="icon-btn absolute top-1/2 right-2 -translate-y-1/2 bg-sun text-ink" onClick={() => step(1)} aria-label={g.next}><ChevronRight aria-hidden /></button>
              </>
            )}
          </div>
        ) : (
          <ul className="grid min-h-0 flex-1 auto-rows-max grid-cols-2 gap-2 overflow-y-auto overscroll-contain p-3 sm:grid-cols-[repeat(auto-fill,minmax(13rem,1fr))]">
            {items.map((item, i) => (
              <li key={i}><button type="button" onClick={() => setView(i)} className="relative block aspect-square w-full bg-white/10 p-1"><Thumb item={item} index={i} sizes="(min-width: 640px) 240px, 48vw" /></button></li>
            ))}
          </ul>
        )}
      </div>
    </Dialog>
  );
}
