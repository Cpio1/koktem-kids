import { clubs } from "./clubs";
import { documentsUrl } from "./site";

export type SectionId = "about" | "groups" | "food" | "parents" | "clubs" | "gallery" | "documents" | "contacts";

/* Порядок пунктов меню. Разделы без данных в меню не попадают. */
export const navSections: SectionId[] = (["about", "groups", "food", "parents", "clubs", "gallery", "documents", "contacts"] as SectionId[]).filter(
  (id) => (id !== "clubs" || clubs.length > 0) && (id !== "documents" || documentsUrl !== ""),
);
