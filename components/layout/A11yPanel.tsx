"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { RotateCcw, X } from "lucide-react";
import { useI18n } from "@/lib/i18n";
import { resetA11y, setA11y, usePreferences, type A11y } from "@/lib/preferences";

function Group({ title, children }: { title: string; children: ReactNode }) {
  return (
    <fieldset className="min-w-0">
      <legend className="mb-1.5 text-sm font-extrabold">{title}</legend>
      <div className="flex flex-wrap gap-2">{children}</div>
    </fieldset>
  );
}
function Choice({ on, onClick, children, label, style }: { on: boolean; onClick: () => void; children: ReactNode; label?: string; style?: React.CSSProperties }) {
  return (
    <button type="button" aria-pressed={on} aria-label={label} onClick={onClick} style={style}
      className={`framed min-h-11 rounded-xl border-2 px-3 py-1.5 text-sm font-bold ${on ? "border-ink bg-brand text-white" : "border-ink/25 bg-white text-ink"}`}>
      {children}
    </button>
  );
}

const schemes: Record<Exclude<A11y["scheme"], "normal">, [string, string]> = { bw: ["#fff", "#000"], wb: ["#000", "#fff"], blue: ["#cfeaff", "#062a5c"] };

export function A11yPanel({ open, onClose }: { open: boolean; onClose: () => void }) {
  const { t } = useI18n();
  const { a11y } = usePreferences();
  const box = useRef<HTMLDivElement>(null);
  const [status, setStatus] = useState("");
  const a = t.a11y;

  useEffect(() => {
    if (!open) return;
    const opener = document.activeElement as HTMLElement | null;
    box.current?.focus();
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    addEventListener("keydown", onKey);
    return () => {
      removeEventListener("keydown", onKey);
      opener?.focus({ preventScroll: true });
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open]);

  if (!open) return null;
  const levels = [0, 1, 2] as const;

  /* Окно не модальное: изменения сразу видны на странице. */
  return (
    <div id="a11y-panel" ref={box} role="dialog" aria-label={a.title} tabIndex={-1}
      className="panel fixed inset-x-0 bottom-0 z-50 max-h-[72dvh] overflow-y-auto overscroll-contain rounded-t-[2rem] bg-cream p-4 pb-[max(1rem,env(safe-area-inset-bottom))] shadow-[0_0_40px_rgb(14_58_52/.35)] sm:inset-x-auto sm:top-[calc(var(--hh)+.6rem)] sm:right-3 sm:bottom-auto sm:max-h-[calc(100dvh-var(--hh)-1.4rem)] sm:w-[27rem] sm:max-w-[calc(100vw-1.5rem)] sm:rounded-[2.2rem_1rem_2.2rem_1rem] sm:p-5">
      <div className="flex items-start justify-between gap-3">
        <h2 className="text-xl">{a.title}</h2>
        <button type="button" className="icon-btn bg-pink" onClick={onClose} aria-label={t.ui.close}><X aria-hidden /></button>
      </div>
      <div className="mt-3 grid gap-3.5">
        <Group title={a.text}>
          {([100, 125, 150, 200] as const).map((v) => <Choice key={v} on={a11y.text === v} onClick={() => setA11y({ text: v })}>{v}%</Choice>)}
        </Group>
        <Group title={a.scheme}>
          <Choice on={a11y.scheme === "normal"} onClick={() => setA11y({ scheme: "normal" })}>{a.schemes.normal}</Choice>
          {(Object.keys(schemes) as (keyof typeof schemes)[]).map((k) => (
            <button key={k} type="button" aria-pressed={a11y.scheme === k} onClick={() => setA11y({ scheme: k })}
              className={`framed scheme-${k} flex min-h-11 items-center gap-2 rounded-xl border-2 bg-white px-3 py-1.5 text-left text-sm font-bold ${a11y.scheme === k ? "border-ink ring-3 ring-spring" : "border-ink/25"}`}>
              <svg viewBox="0 0 28 28" width="28" height="28" className="shrink-0" aria-hidden><rect x="1" y="1" width="26" height="26" rx="7" fill={schemes[k][0]} stroke={schemes[k][1]} strokeWidth="2" /><path d="M8.5 20 14 7.5 19.5 20M10.4 15.8h7.2" fill="none" stroke={schemes[k][1]} strokeWidth="2.4" strokeLinecap="round" /></svg>
              {a.schemes[k]}
            </button>
          ))}
        </Group>
        <Group title={a.lineHeight}>{levels.map((v) => <Choice key={v} on={a11y.line === v} onClick={() => setA11y({ line: v })}>{a.spacing[v]}</Choice>)}</Group>
        <Group title={a.letterSpacing}>{levels.map((v) => <Choice key={v} on={a11y.letter === v} onClick={() => setA11y({ letter: v })}>{a.spacing[v]}</Choice>)}</Group>
        <Group title={a.images}>{(["normal", "gray", "hidden"] as const).map((v) => <Choice key={v} on={a11y.images === v} onClick={() => setA11y({ images: v })}>{a.imageModes[v]}</Choice>)}</Group>
        <Group title={a.motion}>
          <Choice on={a11y.motion} onClick={() => setA11y({ motion: true })}>{a.motionOn}</Choice>
          <Choice on={!a11y.motion} onClick={() => setA11y({ motion: false })}>{a.motionOff}</Choice>
        </Group>
        <div className="flex flex-wrap gap-2.5 pt-1">
          <button type="button" className="btn btn-sun" onClick={() => { resetA11y(); setStatus(a.resetDone); }}><RotateCcw aria-hidden />{a.reset}</button>
          <button type="button" className="btn btn-main" onClick={() => { resetA11y(); onClose(); }}>{a.exit}</button>
        </div>
        <p role="status" className="sr-only">{status}</p>
      </div>
    </div>
  );
}
