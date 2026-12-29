/* Фигурные «вырезанные из бумаги» подложки и кромки разделов. */

const shapes = {
  egg: "M50,1C76,1 99,22 99,55C99,84 78,99 50,99C22,99 1,84 1,55C1,22 24,1 50,1Z",
  meadow: "M9,9C22,0 38,5 50,4C66,2 82,0 92,9C101,19 97,36 98,50C99,66 102,82 91,92C80,101 64,95 50,96C34,97 18,101 8,91C-2,80 2,64 2,50C2,34 -2,18 9,9Z",
  leaf: "M3,16C2,6 7,2 16,2C40,3 62,0 80,5C94,10 98,26 98,44C98,60 99,74 97,86C96,95 92,98 83,98C60,97 40,100 21,95C7,91 2,76 2,58C2,42 3,30 3,16Z",
  cloud: "M16,92C2,92 -2,70 7,58C-2,38 12,20 25,25C31,4 54,2 62,18C76,8 93,20 90,40C102,50 102,76 90,84C86,94 74,96 66,92C54,98 44,98 36,93C30,97 22,96 16,92Z",
  petal: "M50,2C64,-2 74,8 76,20C90,20 100,32 97,46C102,60 94,74 81,77C76,92 62,100 50,96C38,100 24,92 19,77C6,74 -2,60 3,46C0,32 10,20 24,20C26,8 36,-2 50,2Z",
  drop: "M52,2C70,10 98,34 97,62C96,86 76,98 50,98C24,98 3,84 3,60C3,36 32,22 52,2Z",
  shield: "M12,8C34,2 66,2 88,8C98,24 99,48 94,66C86,86 66,96 50,99C34,96 14,86 6,66C1,48 2,24 12,8Z",
} as const;
export type ShapeName = keyof typeof shapes;

export function Shape({ name, color, className = "" }: { name: ShapeName; color: string; className?: string }) {
  return (
    <svg className={`shape ${className}`} viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
      <path d={shapes[name]} fill={color} />
      <path d={shapes[name]} fill="none" stroke="#fff" strokeOpacity=".75" strokeWidth="3" strokeDasharray="9 7" strokeLinecap="round" vectorEffect="non-scaling-stroke" transform="translate(3.2 3.2) scale(.936)" />
    </svg>
  );
}

const repeat = (n: number, f: (i: number) => string) => Array.from({ length: n }, (_, i) => f(i)).join("");
const edges = {
  hill: "M0,40C180,4 380,2 620,30C860,58 1080,14 1440,26V60H0Z",
  clouds: `M0,60V40${repeat(16, (i) => `a${45},${i % 2 ? 30 : 38} 0 0 1 90,0`)}V60Z`,
  grass: `M0,60V46${repeat(48, (i) => `q${6 + (i % 3) * 3},${-22 - ((i * 7) % 5) * 4} ${12 + (i % 4)},${-26 - ((i * 7) % 5) * 4}q2,${18} ${18 - (i % 4)},${26 + ((i * 7) % 5) * 4}`)}V60Z`,
  petals: `M0,60V20${repeat(18, () => "q40,44 80,0")}V60Z`,
  torn: `M0,60V30${repeat(24, (i) => `l22,${[-10, 8, -4, 11][i % 4]}l38,${[8, -6, 6, -13][i % 4]}`)}V60Z`,
  wave: "M0,24C120,54 240,54 360,24C480,-4 600,-4 720,24C840,54 960,54 1080,24C1200,-4 1320,-4 1440,24V60H0Z",
} as const;

/** Верхняя кромка раздела: бумажный слой, заходящий на предыдущий раздел. */
export function Edge({ kind, color }: { kind: keyof typeof edges; color: string }) {
  return (
    <svg className="edge" viewBox="0 0 1440 60" preserveAspectRatio="none" aria-hidden="true">
      <path d={edges[kind]} fill={color} />
    </svg>
  );
}
