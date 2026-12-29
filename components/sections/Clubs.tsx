"use client";

import { Art } from "@/components/decor/Art";
import { Edge, Shape, type ShapeName } from "@/components/decor/Shapes";
import { SectionTitle } from "@/components/ui/SectionTitle";
import { clubs } from "@/data/clubs";
import { useI18n } from "@/lib/i18n";

const looks: [ShapeName, string][] = [["cloud", "#DDF5FF"], ["leaf", "#FFD354"], ["petal", "#FFB7CE"], ["shield", "#A8E6CF"], ["egg", "#FFB882"]];

/** Показывается, только когда в data/clubs.ts есть записи. */
export function Clubs() {
  const { t, lang } = useI18n();
  return (
    <section id="clubs" className="sec !min-h-0 bg-sky">
      <Edge kind="clouds" color="#87D8FF" />
      <div className="wrap">
        <div className="flex items-center justify-between gap-4">
          <SectionTitle lead={t.clubs.lead}>{t.clubs.title}</SectionTitle>
          <Art name="clubs" w={260} h={240} className="w-[clamp(5rem,14vw,9rem)]" />
        </div>
        <ul className="mt-5 flex flex-wrap justify-center gap-4">
          {clubs.map((c, i) => (
            <li key={c.name.kk} className="framed relative flex min-h-32 flex-[1_1_15rem] flex-col items-center justify-center px-8 py-7 text-center wide:max-w-[21rem]">
              <Shape name={looks[i % looks.length][0]} color={looks[i % looks.length][1]} />
              <h3 className="relative text-xl">{c.name[lang]}</h3>
              {c.text && <p className="relative mt-1 leading-snug">{c.text[lang]}</p>}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
