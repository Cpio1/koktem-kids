"use client";

import { Clock, FolderOpen } from "lucide-react";
import { Art, Deco } from "@/components/decor/Art";
import { Edge, Shape } from "@/components/decor/Shapes";
import { Reveal } from "@/components/ui/Reveal";
import { SectionTitle } from "@/components/ui/SectionTitle";
import { documentsUrl } from "@/data/site";
import { useI18n } from "@/lib/i18n";

/** Кнопка становится ссылкой, как только в data/site.ts заполнен documentsUrl. */
export function Documents() {
  const { t } = useI18n();
  const d = t.documents;
  return (
    <section id="documents" className="sec !min-h-0 bg-[#FFDDBD]">
      <Edge kind="petals" color="#FFDDBD" />
      <Deco name="branch" w={220} h={130} className="top-[9%] left-[2%] hidden w-[clamp(7rem,11vw,11rem)] min-[1240px]:block" />
      <Deco name="tulips" w={170} h={130} className="right-[2.5%] bottom-[16%] hidden w-[clamp(5.5rem,8.5vw,8.5rem)] min-[1240px]:block" />
      <div className="wrap">
        <Reveal className="framed relative mx-auto grid max-w-[60rem] grid-cols-1 items-center gap-x-10 gap-y-4 px-6 pt-8 pb-11 text-center wide:grid-cols-[1.05fr_1fr] wide:px-14 wide:py-10 wide:text-left">
          <Shape name="meadow" color="#FFFAEE" />
          <div className="art-box relative mx-auto w-[min(88%,18rem,34svh)] wide:w-[min(100%,25rem,48svh)]">
            <Shape name="petal" color="#FFD0A6" className="!-inset-x-[4%] !-inset-y-[4%] !h-[108%] !w-[108%]" />
            <Art name="folder" w={460} h={370} alt={d.artAlt} className="relative w-full" />
          </div>
          <div className="relative">
            <SectionTitle>{d.title}</SectionTitle>
            <p className="mx-auto mt-3 max-w-[32rem] text-lg font-semibold">{d.text}</p>
            <div className="btn-row mt-5">
              {documentsUrl ? (
                <a href={documentsUrl} target="_blank" rel="noopener noreferrer" className="btn btn-main"><FolderOpen aria-hidden />{d.open}<span className="sr-only"> ({t.ui.newTab})</span></a>
              ) : (
                <button type="button" disabled className="btn btn-soon"><Clock aria-hidden />{d.soon}</button>
              )}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
