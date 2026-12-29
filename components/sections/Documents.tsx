"use client";

import { FolderOpen } from "lucide-react";
import { Art } from "@/components/decor/Art";
import { Edge } from "@/components/decor/Shapes";
import { SectionTitle } from "@/components/ui/SectionTitle";
import { documentsUrl } from "@/data/site";
import { useI18n } from "@/lib/i18n";

/** Показывается, только когда в data/site.ts заполнен documentsUrl. */
export function Documents() {
  const { t } = useI18n();
  return (
    <section id="documents" className="sec !min-h-0 bg-peach">
      <Edge kind="hill" color="#FFB882" />
      <div className="wrap grid grid-cols-1 items-center gap-6 wide:grid-cols-2">
        <Art name="folder" w={460} h={370} alt={t.documents.artAlt} className="order-2 mx-auto w-[min(80%,26rem,46svh)] wide:order-1" />
        <div className="order-1 wide:order-2">
          <SectionTitle>{t.documents.title}</SectionTitle>
          <p className="mt-3 max-w-[32rem] text-lg font-semibold">{t.documents.text}</p>
          <a href={documentsUrl} target="_blank" rel="noopener noreferrer" className="btn btn-main mt-5"><FolderOpen aria-hidden />{t.documents.open}<span className="sr-only"> ({t.ui.newTab})</span></a>
        </div>
      </div>
    </section>
  );
}
