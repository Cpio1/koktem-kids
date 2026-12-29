"use client";

import { Art, Deco, Photo } from "@/components/decor/Art";
import { Edge, Shape } from "@/components/decor/Shapes";
import { CallButton } from "@/components/ui/CallDialog";
import { Reveal } from "@/components/ui/Reveal";
import { SectionTitle } from "@/components/ui/SectionTitle";
import { groups } from "@/data/groups";
import { media } from "@/data/media";
import { useI18n } from "@/lib/i18n";

const look = {
  balapan: { shape: "meadow", color: "#FFD354", tag: "bg-cream", name: "#8A3B12" },
  balausa: { shape: "leaf", color: "#8FDDC0", tag: "bg-cream", name: "#0E5A47" },
} as const;

export function Groups() {
  const { t, lang } = useI18n();
  return (
    <section id="groups" className="sec bg-sky-light">
      <Edge kind="clouds" color="#DDF5FF" />
      <Deco name="cloud" w={240} h={120} className="top-[5%] left-[3%] hidden w-32 wide:block" />
      <Deco name="kite" w={200} h={420} className="top-[2%] right-[4%] hidden w-[clamp(3rem,4.6vw,4.4rem)] rotate-[24deg] wide:block" />
      <div className="wrap">
        <SectionTitle lead={t.groups.lead} className="text-center">{t.groups.title}</SectionTitle>
        <div className="mt-[clamp(.9rem,3svh,1.8rem)] grid grid-cols-1 gap-3 wide:grid-cols-2 wide:gap-6">
          {groups.map((g) => {
            const v = look[g.id];
            const photo = media.groups[g.id];
            return (
              <Reveal key={g.id}>
                <article className="framed relative grid h-full grid-cols-[35%_1fr] items-center gap-x-3 px-5 py-4 big-stack wide:grid-cols-[46%_1fr] wide:gap-x-4 wide:px-8 wide:py-[clamp(1.4rem,6svh,3.4rem)]">
                  <Shape name={v.shape} color={v.color} />
                  <div className="art-box relative">
                    {photo && <Photo photo={photo} alt={`${g.name} ${t.groups.photoAlt}`} sizes="(min-width: 900px) 260px, 40vw" className="arch-frame mb-[-18%] aspect-square w-full border-6 border-cream object-cover" />}
                    <Art name={g.art} w={340} h={330} className={photo ? "relative ml-auto w-1/2" : "mx-auto w-[min(100%,17rem,40svh)]"} />
                  </div>
                  <div className="relative py-1">
                    <h3 className="text-3xl" style={{ color: v.name }}>{g.name}</h3>
                    <p className="mt-1.5 flex flex-wrap gap-1 font-display text-xs font-bold sm:text-sm">
                      <span className={`rounded-[1rem_.4rem_1rem_.4rem] px-2.5 py-1 ${v.tag}`}>{g.category[lang]}</span>
                      <span className="rounded-[1rem_.4rem_1rem_.4rem] bg-brand px-2.5 py-1 text-white">{g.age[lang]}</span>
                    </p>
                    <p className="mt-2 text-sm leading-snug font-semibold sm:text-base">{g.text[lang]}</p>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>
        <div className="mt-[clamp(1rem,3svh,1.8rem)] text-center"><CallButton>{t.groups.ask}</CallButton></div>
      </div>
    </section>
  );
}
