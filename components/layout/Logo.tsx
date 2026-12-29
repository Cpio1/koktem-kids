import { Art } from "@/components/decor/Art";

export const Logo = ({ className = "" }: { className?: string }) => (
  <span className={`flex items-center gap-1.5 ${className}`}>
    <Art name="logo" w={100} h={100} priority className="size-11" />
    <span className="logo-word font-display text-[calc(1.45rem*min(var(--ts),1.5))] leading-none font-extrabold">Көктем</span>
  </span>
);
