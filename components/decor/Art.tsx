import { art, asset } from "@/data/site";
import type { Photo as PhotoData } from "@/data/media";

type ArtProps = { name: string; w: number; h: number; alt?: string; className?: string; style?: React.CSSProperties; priority?: boolean };

/** Иллюстрация. priority — для первого экрана; остальные Providers догружает сразу после старта страницы. */
export function Art({ name, w, h, alt = "", className = "", style, priority }: ArtProps) {
  return <img {...art(name)} width={w} height={h} alt={alt} aria-hidden={alt ? undefined : true} className={`art ${className}`} style={style} data-art="" loading={priority ? "eager" : "lazy"} decoding="async" fetchPriority={priority ? "high" : "auto"} draggable={false} />;
}
export const Deco = ({ className = "", ...p }: ArtProps) => <Art {...p} className={`deco ${className}`} />;

type PhotoProps = { photo: PhotoData; alt: string; sizes: string; className?: string; style?: React.CSSProperties; priority?: boolean };

/** Фотография с WebP-копиями нескольких размеров. */
export function Photo({ photo, alt, sizes, className, style, priority }: PhotoProps) {
  const last = photo.sources[photo.sources.length - 1];
  return (
    <img
      src={asset(last.src)} srcSet={photo.sources.map((s) => `${asset(s.src)} ${s.w}w`).join(", ")} sizes={sizes}
      width={photo.width} height={photo.height} alt={alt} className={className} style={style}
      loading={priority ? "eager" : "lazy"} fetchPriority={priority ? "high" : "auto"} decoding="async" draggable={false}
    />
  );
}
