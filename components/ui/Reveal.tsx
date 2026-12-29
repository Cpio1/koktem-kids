"use client";

import type { ReactNode } from "react";
import { m } from "framer-motion";

/** Лёгкий подъём при первом появлении. Элемент всегда видим (без opacity) и не прячется повторно. */
export function Reveal({ children, className, delay = 0 }: { children: ReactNode; className?: string; delay?: number }) {
  return (
    <m.div className={className} initial={{ y: 14 }} whileInView={{ y: 0 }} viewport={{ once: true, amount: 0.15 }} transition={{ duration: 0.28, delay, ease: "easeOut" }}>
      {children}
    </m.div>
  );
}
