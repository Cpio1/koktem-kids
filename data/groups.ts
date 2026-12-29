import type { Localized } from "./translations";

export type Group = { id: "balapan" | "balausa"; name: string; art: string; category: Localized; age: Localized; text: Localized };

/* Названия групп не переводятся. */
export const groups: Group[] = [
  {
    id: "balapan",
    name: "Балапан",
    art: "group-balapan",
    category: { kk: "Ортаңғы топ", ru: "Средняя группа" },
    age: { kk: "3 жас", ru: "3 года" },
    text: {
      kk: "Ойын арқылы қоршаған ортаны танып, алғашқы достық пен жаңа дағдыларды қалыптастыратын кезең.",
      ru: "Время, когда через игру малыш узнаёт мир вокруг, находит первых друзей и осваивает новые навыки.",
    },
  },
  {
    id: "balausa",
    name: "Балауса",
    art: "group-balausa",
    category: { kk: "Ересек топ", ru: "Старшая группа" },
    age: { kk: "4 жас", ru: "4 года" },
    text: {
      kk: "Баланың шығармашылық қабілеті мен танымдық қызығушылығы артып, дербестігі қалыптасатын кезең.",
      ru: "Время, когда раскрываются творческие способности, растёт любознательность и формируется самостоятельность.",
    },
  },
];
