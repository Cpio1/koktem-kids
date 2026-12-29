"use client";

import { Art, Deco, Photo } from "@/components/decor/Art";
import { Edge, Shape, type ShapeName } from "@/components/decor/Shapes";
import { Reveal } from "@/components/ui/Reveal";
import { SectionTitle } from "@/components/ui/SectionTitle";
import { media } from "@/data/media";
import { useI18n } from "@/lib/i18n";

/* У каждой характеристики свой силуэт, цвет и посадка. */
const facts: { id: "groups" | "age" | "language" | "week" | "food"; shape: ShapeName; color: string; shift: string }[] = [
  { id: "groups", shape: "leaf", color: "#FFD354", shift: "wide:translate-y-2" },
  { id: "age", shape: "cloud", color: "#87D8FF", shift: "wide:-translate-y-2" },
  { id: "language", shape: "shield", color: "#FFB882", shift: "wide:translate-y-1" },
  { id: "week", shape: "petal", color: "#A8E6CF", shift: "wide:-translate-y-1" },
  { id: "food", shape: "egg", color: "#FFB7CE", shift: "wide:translate-y-2" },
];

export function About() {
  const { t } = useI18n();
  const photo = media.mainPage2;
  return (
    <section id="about" className="sec bg-lime">
      <Edge kind="grass" color="#B8E986" />
      <Deco name="butterfly" w={110} h={90} className="top-[12%] right-[2%] hidden w-16 wide:block" />
      <div className="wrap">
        <div className="grid grid-cols-1 items-center gap-x-10 gap-y-3 wide:grid-cols-[.92fr_1fr]">
          <Reveal className="art-box order-2 wide:order-1">
            {photo ? (
              <div className="relative mx-auto w-[min(100%,26rem,34svh)] wide:w-[min(100%,54svh)]">
                <div className="arch-frame bg-cream p-2.5 shadow-lg"><Photo photo={photo} alt={t.about.photoAlt} sizes="(min-width: 900px) 460px, 90vw" className="arch-frame aspect-[4/3] w-full object-cover" /></div>
                <Deco name="branch" w={220} h={130} className="-top-3 -left-4 w-[34%]" />
                <Deco name="tulips" w={170} h={130} className="-right-3 -bottom-2 w-[26%]" />
              </div>
            ) : (
              <Art name="about-book" w={620} h={566} alt={t.about.artAlt} className="mx-auto w-[min(100%,24rem,24svh)] wide:w-[min(100%,54svh)]" />
            )}
          </Reveal>
          <div className="order-1 wide:order-2">
            <SectionTitle>{t.about.title}</SectionTitle>
            <div className="mt-3 grid gap-2 text-lg max-sm:text-base wide:gap-2.5">{t.about.text.map((p) => <p key={p}>{p}</p>)}</div>
          </div>
        </div>
        <ul className="facts mt-[clamp(.7rem,2.4svh,2rem)] flex flex-wrap justify-center gap-x-2 gap-y-3 wide:flex-nowrap wide:justify-between">
          {facts.map((f) => (
            <li key={f.id} className={`framed relative grid min-w-[7rem] flex-[1_1_30%] justify-items-center px-3 pt-3 pb-5 text-center sm:flex-[1_1_0] ${f.shift}`}>
              <Shape name={f.shape} color={f.color} />
              <Art name={`fact-${f.id}`} w={120} h={120} className="relative w-[clamp(3.2rem,8.6svh,4.8rem)]" />
              <p className="relative font-display text-base leading-tight font-extrabold">{t.about.facts[f.id][0]}</p>
              <p className="relative max-w-[10em] text-xs leading-tight font-bold">{t.about.facts[f.id][1]}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
