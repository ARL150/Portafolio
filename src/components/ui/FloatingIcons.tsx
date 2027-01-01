import TechLogo from "@/components/ui/TechLogo";

/* Posiciones fijas y pegadas a las orillas, para no estorbar el texto del centro. En celular no salen (taparían el nombre); con "tablet" salen desde 768 px y las demás desde 1024 px. */
const ICONS = [
  { name: "React", pos: "left-[4%] top-[17.5%] lg:left-[8%] lg:top-[22%]", tablet: true },
  { name: "TypeScript", pos: "right-[4%] top-[17.5%] lg:right-[9%] lg:top-[20%]", tablet: true },
  { name: "Next.js", pos: "left-[4%] top-[44%]" },
  { name: "PostgreSQL", pos: "right-[4%] top-[46%]" },
  { name: "Supabase", pos: "left-[11%] top-[68%]" },
  { name: "Node.js", pos: "right-[12%] top-[70%]" },
];

const SYMBOLS = [
  { s: "</>", pos: "left-[7%] top-[71%] lg:hidden xl:block xl:left-[13%] xl:top-[37%]", c: "text-indigo-700 dark:text-indigo-400" },
  { s: "{ }", pos: "right-[7%] top-[71%] lg:hidden xl:block xl:right-[13%] xl:top-[35%]", c: "text-cyan-700 dark:text-cyan-400" },
  { s: "=>", pos: "left-[15%] top-[56%] hidden xl:block", c: "text-rose-700 dark:text-rose-400" },
  { s: "&&", pos: "right-[16%] top-[58%] hidden xl:block", c: "text-orange-700 dark:text-orange-400" },
  { s: "( )", pos: "left-[24%] top-[84%] hidden xl:block", c: "text-emerald-700 dark:text-emerald-400" },
  { s: "[ ]", pos: "right-[25%] top-[85%] hidden xl:block", c: "text-amber-700 dark:text-amber-400" },
];

/** Logos y símbolos de código flotando alrededor del nombre. Decorativos. */
export default function FloatingIcons() {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 mx-auto max-w-[1500px]">
      {ICONS.map(({ name, pos, tablet }, i) => (
        <span key={name} className={`float-slow absolute ${pos} ${tablet ? "hidden md:block" : "hidden lg:block"}`} style={{ animationDelay: `${-i * 1.1}s` }}>
          <span className={`flex h-10 w-10 items-center justify-center rounded-xl border border-gray-200 bg-white/80 text-gray-900 shadow-sm dark:border-gray-700 dark:bg-gray-800/80 dark:text-white lg:h-14 lg:w-14 md:rounded-2xl ${i % 2 ? "rotate-6" : "-rotate-6"}`}>
            <TechLogo name={name} className="h-5 w-5 lg:h-7 lg:w-7" />
          </span>
        </span>
      ))}
      {SYMBOLS.map(({ s, pos, c }, i) => (
        <span key={s} className={`float-slow absolute font-mono text-base font-bold md:text-xl ${pos} ${c}`} style={{ animationDelay: `${-i * 0.8}s` }}>{s}</span>
      ))}
    </div>
  );
}
