import generated from "./media.generated.json";

/* Список собирает scripts/build-media.mjs из файлов в public/images и public/videos. */
export type Photo = { type: "image"; width: number; height: number; sources: { w: number; src: string }[]; original: string };
export type Video = { type: "video"; width: number; height: number; src: string };
export type MediaItem = Photo | Video;

export const media = generated as unknown as {
  mainPage: Photo | null;
  mainPage2: Photo | null;
  gallery: MediaItem[];
  food: Photo[];
  groups: { balapan: Photo | null; balausa: Photo | null };
};
