"use client";

import { Art, Deco, Photo } from "@/components/decor/Art";
import { Edge } from "@/components/decor/Shapes";
import { CallButton } from "@/components/ui/CallDialog";
import { Reveal } from "@/components/ui/Reveal";
import { SectionTitle } from "@/components/ui/SectionTitle";
import { media } from "@/data/media";
import { useI18n } from "@/lib/i18n";

const frames = ["rounded-[58%_42%_48%_52%/48%_56%_44%_52%]", "rounded-[42%_58%_56%_44%/54%_44%_56%_46%]", "rounded-[50%_50%_42%_58%/44%_52%_48%_56%]"];

export function Food() {
  const { t } = useI18n();
  const photos = media.food.slice(0, 3);
  return (
    <section id="food" className="sec bg-sun">
      <Edge kind="petals" color="#FFD354" />
      <Deco name="butterfly-blue" w={110} h={90} className="top-[10%] left-[44%] hidden w-14 wide:block" />
      <div className="wrap grid grid-cols-1 items-center gap-x-8 gap-y-3 wide:grid-cols-[.82fr_1fr]">
        <div>
          <SectionTitle>{t.food.title}</SectionTitle>
          <p className="mt-2 -rotate-1 font-display text-2xl font-extrabold text-[#A32A18]">{t.food.accent}</p>
          <p className="mt-3 max-w-[34rem] text-lg font-semibold">{t.food.text}</p>
          {photos.length > 0 && (
            <ul className="mt-4 flex gap-3">
              {photos.map((p, i) => <li key={p.original} className="w-[min(30%,8.5rem)]"><Photo photo={p} alt={`${t.food.photoAlt} ${i + 1}`} sizes="140px" className={`aspect-square w-full border-5 border-cream object-cover shadow-md ${frames[i]}`} /></li>)}
            </ul>
          )}
          <div className="mt-[clamp(.9rem,3svh,1.6rem)]"><CallButton>{t.food.ask}</CallButton></div>
        </div>
        <Reveal className="art-box">
          <Art name="picnic" w={680} h={500} alt={t.food.artAlt} className="mx-auto w-[min(100%,36rem,56svh)] wide:w-[min(100%,88svh)]" />
        </Reveal>
      </div>
    </section>
  );
}
