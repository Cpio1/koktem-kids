"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { lockScroll } from "@/lib/scroll";

type Props = { open: boolean; onClose: () => void; label: string; className?: string; children: ReactNode };

/** Нативный <dialog>: фокус внутри окна, Escape и возврат фокуса работают средствами браузера. */
export function Dialog({ open, onClose, label, className = "", children }: Props) {
  const ref = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const d = ref.current;
    if (!open || !d) return;
    d.showModal();
    const unlock = lockScroll();
    return () => {
      d.close();
      unlock();
    };
  }, [open]);

  return (
    <dialog ref={ref} aria-label={label} className={className}
      onCancel={(e) => { e.preventDefault(); onClose(); }}
      onClick={(e) => e.target === e.currentTarget && onClose()}>
      {open && children}
    </dialog>
  );
}
