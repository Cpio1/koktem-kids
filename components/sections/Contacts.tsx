"use client";

import { CalendarDays, MapPin, Phone } from "lucide-react";
import { Art, Deco } from "@/components/decor/Art";
import { Edge } from "@/components/decor/Shapes";
import { CallButton } from "@/components/ui/CallDialog";
import { InstagramIcon, InstagramLink } from "@/components/ui/Instagram";
import { Reveal } from "@/components/ui/Reveal";
import { SectionTitle } from "@/components/ui/SectionTitle";
import { art, mapUrl, site } from "@/data/site";
import { useI18n } from "@/lib/i18n";

const Leaf = ({ color, children }: { color: string; children: React.ReactNode }) => (
  <span className="framed grid size-11 shrink-0 place-items-center rounded-[1.4rem_.35rem_1.4rem_.35rem] shadow-[0_3px_0_rgb(14_58_52/.18)] [&_svg]:size-5.5" style={{ background: color }}>{children}</span>
);

export function Contacts() {
  const { t } = useI18n();
  const c = t.contact;
  return (
    <section id="contacts" className="sec bg-sky !pb-[clamp(4.6rem,14svh,8rem)]">
      <Edge kind="hill" color="#87D8FF" />
      <Deco name="kite" w={200} h={420} className="top-[4%] right-[2%] hidden w-[clamp(3rem,4.6vw,4.4rem)] rotate-[20deg] wide:block" />
      <img {...art("hills-contact")} alt="" aria-hidden data-art="" width={1920} height={260} loading="lazy" className="scenery pointer-events-none absolute inset-x-0 bottom-0 h-[clamp(5rem,17svh,10rem)] w-full object-cover object-bottom" />
      <div className="wrap grid grid-cols-1 items-center gap-x-8 gap-y-3 wide:grid-cols-[1.13fr_1fr]">
        <div>
          <SectionTitle lead={c.lead}>{c.title}</SectionTitle>
          <p className="mt-3 font-display text-lg leading-tight font-bold">{site.officialName}</p>
          <ul className="mt-3 flex flex-wrap gap-x-8 gap-y-2.5 wide:gap-y-3">
            <li className="flex basis-full gap-3">
              <Leaf color="#FFD354"><MapPin aria-hidden /></Leaf>
              <div><p className="text-sm font-extrabold">{c.addressLabel}</p>
                <div><a href={mapUrl} target="_blank" rel="noopener noreferrer" className="leading-snug font-semibold underline decoration-2 underline-offset-3 hover:decoration-coral">{c.address}<span className="sr-only"> ({t.ui.newTab})</span></a></div></div>
            </li>
            <li className="flex basis-full gap-3">
              <Leaf color="#B8E986"><Phone aria-hidden /></Leaf>
              <div><p className="text-sm font-extrabold">{c.phonesLabel}</p>
                <div className="flex flex-wrap gap-x-5">{site.phones.map((p) => <a key={p.href} href={p.href} className="py-0.5 text-lg font-extrabold whitespace-nowrap hover:underline">{p.label}</a>)}</div></div>
            </li>
            <li className="flex gap-3">
                <Leaf color="#FFB7CE"><CalendarDays aria-hidden /></Leaf>
                <div><p className="text-sm font-extrabold">{c.scheduleLabel}</p><div className="font-semibold">{c.schedule}</div></div>
            </li>
            <li className="flex gap-3">
                <Leaf color="#FFB882"><InstagramIcon /></Leaf>
                <div><p className="text-sm font-extrabold">{c.instagram}</p>
                  <div><a href={site.instagramUrl} target="_blank" rel="noopener noreferrer" className="font-semibold underline decoration-2 underline-offset-3">{c.instagramText}<span className="sr-only"> ({t.ui.newTab})</span></a></div></div>
            </li>
          </ul>
          <div className="btn-row relative z-10 mt-[clamp(.9rem,3svh,1.5rem)] flex flex-wrap gap-2.5">
            <CallButton>{t.ui.call}</CallButton>
            <a href={mapUrl} target="_blank" rel="noopener noreferrer" className="btn btn-sun"><MapPin aria-hidden />{c.map}<span className="sr-only"> ({t.ui.newTab})</span></a>
            <InstagramLink className="btn btn-light">{c.instagram}</InstagramLink>
          </div>
        </div>
        <Reveal className="art-box">
          <Art name="contact-path" w={660} h={520} alt={c.artAlt} className="relative mx-auto w-[min(100%,30rem,30svh)] wide:w-[min(100%,82svh)]" />
        </Reveal>
      </div>
    </section>
  );
}
