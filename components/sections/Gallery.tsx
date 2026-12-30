"use client";

import { useState } from "react";
import { Images, Play } from "lucide-react";
import { Art, Deco, Photo } from "@/components/decor/Art";
import { Edge, Shape } from "@/components/decor/Shapes";
import { InstagramLink } from "@/components/ui/Instagram";
import { Lightbox } from "@/components/ui/Lightbox";
import { Reveal } from "@/components/ui/Reveal";
import { SectionTitle } from "@/components/ui/SectionTitle";
import { media, type MediaItem } from "@/data/media";
import { asset } from "@/data/site";
import { useI18n } from "@/lib/i18n";

/* Пять снимков (3 + 2): два вертикальных встают в верхний ряд по краям, чтобы ряды были почти одной высоты. */
function arrange(list: MediaItem[]) {
  const tall = list.filter((x) => x.width < x.height);
  const wide = list.filter((x) => x.width >= x.height);
  return list.length === 5 && tall.length === 2 ? [tall[0], wide[0], tall[1], wide[1], wide[2]] : list;
}
const items = arrange(media.gallery);
/* Очень узкие и очень широкие кадры ограничены, чтобы ряд оставался аккуратным. */
const ratio = (x: MediaItem) => Math.min(2, Math.max(0.56, x.width / x.height));
const ribbons = ["#FF715B", "#78C960", "#FFD354", "#4BB4E6", "#F58CB0", "#FF9A45"];

export function Thumb({ item, index, sizes }: { item: MediaItem; index: number; sizes: string }) {
  const { t } = useI18n();
  const label = `${item.type === "video" ? t.gallery.video : t.gallery.photo} ${index + 1}`;
  return (
    <>
      {item.type === "video" ? (
        <>
          <video src={`${asset(item.src)}#t=0.1`} preload="metadata" muted playsInline tabIndex={-1} aria-hidden className="h-full w-full bg-ink object-contain" />
          <span className="art-box absolute inset-0 grid place-items-center"><span className="grid size-12 place-items-center rounded-full bg-sun text-ink"><Play aria-hidden /></span></span>
        </>
      ) : (
        <Photo photo={item} alt="" sizes={sizes} className="h-full w-full object-contain" />
      )}
      <span className="photo-label sr-only">{label}</span>
    </>
  );
}

function Album({ list, perRow, className, onOpen }: { list: MediaItem[]; perRow: number; className: string; onOpen: (i: number) => void }) {
  const rows = Array.from({ length: Math.ceil(list.length / perRow) }, (_, r) => list.slice(r * perRow, r * perRow + perRow));
  const k = 1 / rows.reduce((s, row) => s + 1 / row.reduce((a, x) => a + ratio(x), 0), 0);
  return (
    <div className={`album ${className}`} style={{ "--k": k.toFixed(3) } as React.CSSProperties}>
      {rows.map((row, r) => (
        <div key={r} className="album-row">
          {row.map((item, i) => {
            const n = r * perRow + i;
            return (
              <button key={n} type="button" onClick={() => onOpen(n)} style={{ flex: `${ratio(item)} 1 0`, aspectRatio: ratio(item) }}
                className="framed relative min-w-0 bg-white p-1.5 shadow-md transition-transform duration-200 hover:scale-[1.02]">
                <Thumb item={item} index={n} sizes="(min-width: 900px) 480px, 60vw" />
                <i aria-hidden className="shape !inset-auto !-top-2 !left-1/2 !h-4 !w-14 -translate-x-1/2 -rotate-3 opacity-90" style={{ background: ribbons[n % 6] }} />
              </button>
            );
          })}
        </div>
      ))}
    </div>
  );
}

export function Gallery() {
  const { t } = useI18n();
  /* null — закрыто, -1 — все снимки, 0… — просмотр */
  const [view, setView] = useState<number | null>(null);
  const g = t.gallery;
  return (
    <section id="gallery" className="sec bg-mint">
      <Edge kind="torn" color="#A8E6CF" />
      <Deco name="kite" w={200} h={420} className="top-[8%] left-[2.5%] hidden w-[clamp(3rem,4.6vw,4.4rem)] -rotate-[18deg] wide:block" />
      <Deco name="swallow" w={170} h={130} className="top-[9%] right-[5%] hidden w-20 -scale-x-100 wide:block" />
      <div className="wrap">
        <SectionTitle lead={g.lead} className="text-center">{g.title}</SectionTitle>
        {items.length === 0 ? (
          <Reveal className="framed relative mx-auto mt-[clamp(1rem,3.4svh,2rem)] grid max-w-[56rem] items-center gap-x-6 gap-y-3 px-6 py-7 text-center wide:grid-cols-[1.05fr_1fr] wide:px-14 wide:py-10 wide:text-left">
            <Shape name="meadow" color="#FFFAEE" />
            <Art name="camera" w={480} h={380} alt={g.artAlt} className="art-box relative mx-auto w-[min(88%,18rem,40svh)] wide:w-[min(100%,48svh)]" />
            <div className="relative">
              <h3 className="text-2xl">{g.emptyTitle}</h3>
              <p className="mt-2 text-lg">{g.emptyText}</p>
              <InstagramLink className="btn btn-main mt-4">{g.instagram}</InstagramLink>
            </div>
          </Reveal>
        ) : (
          <>
            <div className="mt-[clamp(1rem,3svh,1.8rem)]">
              <Album list={items.slice(0, 4)} perRow={2} className="wide:hidden" onOpen={setView} />
              <Album list={items.slice(0, 6)} perRow={3} className="!hidden wide:!grid" onOpen={setView} />
            </div>
            <div className="mt-[clamp(1rem,3svh,1.6rem)] flex flex-wrap justify-center gap-3">
              <button type="button" className="btn btn-main" onClick={() => setView(-1)} aria-haspopup="dialog"><Images aria-hidden />{g.all}</button>
              <InstagramLink className="btn btn-light">{g.instagram}</InstagramLink>
            </div>
            <Lightbox items={items} view={view} setView={setView} />
          </>
        )}
      </div>
    </section>
  );
}
