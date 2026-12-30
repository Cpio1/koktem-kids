/* Контакты и общие настройки сайта. Меняйте информацию здесь — она обновится во всех разделах. */

export const site = {
  name: "Көктем",
  officialName: "ЖМ «Көктем» бөбекжай балабақшасы",

  phones: [
    { label: "+7 775 671 76 76", href: "tel:+77756717676" },
    { label: "+7 747 904 05 85", href: "tel:+77479040585" },
  ],

  instagramUrl: "https://www.instagram.com/reel/DdsvMwnK4px/?jplx=MXRhamN6OWRvamJ6aA==",

  /** Адрес на казахском; русский вариант — в data/translations.ts (contact.address). */
  address: "Алматы облысы, Еңбекшіқазақ ауданы, Жаңашар ауылдық округі, Космос ауылы, Жастар көшесі, 27б",

  /**
   * Ссылка на папку с документами (Google Drive или Cloud Mail.ru).
   * Пока строка пустая, в разделе «Құжаттар» вместо ссылки стоит неактивная кнопка «Жақында қолжетімді болады».
   */
  documentsUrl: "",
} as const;

export const documentsUrl: string = site.documentsUrl.trim();
export const mapUrl = `https://2gis.kz/search/${encodeURIComponent(site.address)}`;

export const basePath = (process.env.NEXT_PUBLIC_BASE_PATH ?? "").replace(/\/$/, "");
export const siteUrl = (process.env.NEXT_PUBLIC_SITE_URL ?? "").replace(/\/$/, "");
/** Путь к файлу из public/ с учётом подпапки GitHub Pages. */
export const asset = (path: string) => `${basePath}${path}`;
/** Иллюстрация: обычная и двойная плотность. Логотип — чистый SVG. */
export const art = (name: string) => {
  if (name === "logo") return { src: asset("/icons/logo.svg") };
  const file = (k: number) => asset(`/images/illustrations/${name}@${k}x.webp`);
  return { src: file(1), srcSet: `${file(1)} 1x, ${file(2)} 2x` };
};
