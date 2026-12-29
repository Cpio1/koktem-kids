"use client";

import { ArrowDown } from "lucide-react";
import { m } from "framer-motion";
import { Art, Deco, Photo } from "@/components/decor/Art";
import { CallButton } from "@/components/ui/CallDialog";
import { media } from "@/data/media";
import { art } from "@/data/site";
import { useI18n } from "@/lib/i18n";

const letters: [string, string][] = [["«", "#E08A00"], ["К", "#11654F"], ["ө", "#E04B35"], ["к", "#1478B8"], ["т", "#C43D77"], ["е", "#2E8B3D"], ["м", "#11654F"], ["»", "#E08A00"]];

/** Лучи солнца из левого верхнего угла. */
const Rays = () => (
  <svg className="scenery absolute top-0 left-0 h-full w-full" viewBox="0 0 1000 600" preserveAspectRatio="xMinYMin slice" aria-hidden="true">
    {Array.from({ length: 9 }, (_, i) => {
      const at = (deg: number) => `${Math.round(Math.cos((deg * Math.PI) / 180) * 1500)},${Math.round(Math.sin((deg * Math.PI) / 180) * 1500)}`;
      return <path key={i} d={`M-40,-60L${at(i * 11)}L${at(i * 11 + 5)}Z`} fill="#fff" opacity={i % 2 ? 0.16 : 0.26} />;
    })}
  </svg>
);

export function Hero() {
  const { t } = useI18n();
  const photo = media.mainPage;
  return (
    <section id="top" className="sec hero-sec overflow-x-clip !content-stretch bg-sky !pt-0 !pb-0">
      <Rays />
      <Deco name="cloud" w={240} h={120} className="top-[2.5%] left-[36%] hidden w-[clamp(5rem,8vw,8rem)] wide:block" />
      <Deco name="cloud" w={240} h={120} className="top-[3%] right-[1%] w-[clamp(4.5rem,9vw,8.5rem)] opacity-90 max-[380px]:hidden" />
      <Deco name="swallow" w={170} h={130} className="top-[13%] left-[55%] hidden w-[clamp(3.5rem,5.4vw,5rem)] wide:block" />
      <img {...art("hills-hero")} alt="" aria-hidden width={1920} height={300} fetchPriority="high" className="scenery pointer-events-none absolute inset-x-0 bottom-0 h-[clamp(7rem,25svh,16rem)] w-full object-cover object-[30%_100%]" />

      <div className="wrap grid grid-cols-1 items-center gap-x-6 wide:grid-cols-[1.02fr_1fr]">
        <div className="relative z-10 pt-[clamp(.8rem,3svh,2rem)] text-center wide:pb-[clamp(5rem,20svh,12rem)] wide:text-left">
          <p className="inline-flex items-center gap-1.5 rounded-[1.2rem_.5rem_1.2rem_.5rem] bg-sun px-4 py-1 font-display text-sm font-bold shadow-[0_3px_0_rgb(14_58_52/.18)]">
            <Art name="ladybug" w={48} h={56} className="h-5 w-auto rotate-45" />{t.hero.place}
          </p>
          <h1 className="mt-[clamp(.4rem,1.6svh,1rem)]">
            <span className="sr-only">«Көктем» </span>
            <span aria-hidden="true" className="sticker block text-[calc(clamp(3.1rem,min(8vw,12.5svh),6.2rem)*min(var(--ts),1.5))] leading-[1.02]">
              {letters.map(([ch, color], i) => <span key={i} style={{ color, rotate: `${[0, -4, 3, -2, 3, -3, 2, 0][i]}deg`, translate: `0 ${[0, 0, 3, -2, 2, -1, 2, 0][i]}%` }}>{ch}</span>)}
            </span>
            <span className="mt-1 block text-2xl">{t.hero.titleRest}</span>
          </h1>
          <p className="mx-auto mt-[clamp(.4rem,1.5svh,.9rem)] max-w-[32rem] text-lg font-bold wide:mx-0">{t.hero.lead}</p>
          <p className="mx-auto mt-1.5 max-w-[32rem] wide:mx-0">{t.hero.text.map((line) => <span key={line} className="sm:block">{line} </span>)}</p>
          <div className="btn-row mt-[clamp(.8rem,2.6svh,1.5rem)] flex flex-wrap justify-center gap-3 wide:justify-start">
            <CallButton>{t.ui.call}</CallButton>
            <a href="#groups" className="btn btn-light">{t.hero.groups}<ArrowDown aria-hidden /></a>
          </div>
        </div>

        <div className="hero-scene relative mx-auto mt-3 self-end">
          {photo ? (
            <>
              <div className="cloud-mask mx-auto w-[88%]"><Photo photo={photo} alt={t.hero.photoAlt} priority sizes="(min-width: 900px) 520px, 88vw" className="aspect-[5/4] w-full object-cover" /></div>
              <Deco name="branch" w={220} h={130} className="top-[4%] -left-[1%] w-[30%]" />
              <div className="scenery h-[9%]" />
            </>
          ) : (
            <Art name="hero-house" w={680} h={560} alt={t.hero.artAlt} priority className="w-full" />
          )}
          <m.div className="absolute -top-[4%] right-[3%] w-[17%] origin-top rotate-[16deg]" whileHover={{ y: -6 }}><Art name="kite" w={200} h={420} priority className="w-full" /></m.div>
          <Art name="chick" w={240} h={270} priority className="absolute bottom-[2%] left-[9%] w-[21%]" />
          <Art name="sprout" w={240} h={240} priority className="absolute right-[10%] bottom-[2%] w-[22%]" />
        </div>
      </div>
    </section>
  );
}
