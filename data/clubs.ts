import type { Localized } from "./translations";

export type Club = { name: Localized; text?: Localized };

/*
 * Кружки. Пока список пуст, раздел «Үйірмелер» и пункт меню скрыты.
 * Пример записи:
 *   { name: { kk: "Сурет салу", ru: "Рисование" }, text: { kk: "…", ru: "…" } },
 */
export const clubs: Club[] = [];
