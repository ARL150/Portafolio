"use client";

import { useEffect, useRef } from "react";
import { motion } from "framer-motion";
import { BadgeCheck, Binary, Code2, Cpu, Database, Network, Sigma } from "lucide-react";
import { studyAreas } from "@/data/experience";
import RailHint from "@/components/ui/RailHint";
import RotateControls from "@/components/ui/RotateControls";
import { useLang } from "@/lib/i18n";
import { useRotate } from "@/lib/useRotate";

const icons = { code: Code2, database: Database, network: Network, compiler: Binary, chip: Cpu, math: Sigma };

const MS = 5000;

/** Rotan solas. En pantallas grandes, paneles que se abren al pasar o tocar; en celular, tarjetas que se deslizan. */
export default function StudyAreas() {
  const { t } = useLang();
  const ref = useRef<HTMLUListElement>(null);
  const { index: open, peek, select, stop, hold, ...rotate } = useRotate(ref, studyAreas.length, MS);

  // En celular la fila se desliza hasta la tarjeta que toca (solo la fila, nunca la página)
  useEffect(() => {
    const list = ref.current;
    if (!list || !rotate.playing || !matchMedia("(max-width: 639px)").matches) return;
    const item = list.children[open] as HTMLElement;
    list.scrollTo({ left: item.offsetLeft - (list.children[0] as HTMLElement).offsetLeft, behavior: "smooth" });
  }, [open, rotate.playing]);

  return (
    // Entra toda la fila junta: así en celular se asoma la siguiente tarjeta y se nota que hay más
    <>
    <motion.ul
      ref={ref}
      id="rail-areas"
      {...hold}
      onTouchStart={stop}
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
      className="rail relative mt-5 grid gap-4 sm:mt-10 md:grid-cols-2 lg:flex lg:h-[27rem] lg:gap-3"
    >
      {studyAreas.map((area, i) => {
        const Icon = icons[area.icon];
        const on = open === i;
        return (
          <li
            key={area.icon}
            className={`group relative overflow-hidden rounded-3xl bg-gradient-to-br text-white lg:min-w-0 lg:basis-0 lg:transition-[flex-grow] lg:duration-500 lg:ease-[cubic-bezier(0.22,1,0.36,1)] ${area.color} ${on ? "lg:grow-[6.5]" : "lg:grow"}`}
          >
            <Icon aria-hidden="true" strokeWidth={1} className={`pointer-events-none absolute -bottom-8 -right-8 h-44 w-44 opacity-15 transition-opacity duration-500 lg:h-72 lg:w-72 ${on ? "" : "lg:opacity-0"}`} />

            {/* Panel cerrado (solo pantallas grandes) */}
            <button
              type="button"
              aria-expanded={on}
              aria-controls={`area-${area.icon}`}
              onClick={() => select(i)}
              onMouseEnter={() => peek(i)}
              className={`absolute inset-0 hidden flex-col items-center justify-between rounded-3xl py-7 transition-opacity duration-300 focus:outline-none focus-visible:ring-4 focus-visible:ring-inset focus-visible:ring-white lg:flex ${on ? "pointer-events-none opacity-0 focus-visible:opacity-100" : ""}`}
            >
              <Icon size={28} aria-hidden="true" className={on ? "invisible" : ""} />
              <span className={`rotate-180 whitespace-nowrap text-lg font-extrabold tracking-tight [writing-mode:vertical-rl] ${on ? "text-transparent" : ""}`}>{t(area.title)}</span>
            </button>

            <div
              id={`area-${area.icon}`}
              className={`relative flex h-full flex-col p-6 transition-[opacity,visibility] lg:w-[30rem] lg:p-9 ${on ? "lg:opacity-100 lg:delay-200 lg:duration-500" : "lg:pointer-events-none lg:invisible lg:opacity-0 lg:duration-100"}`}
            >
              <div aria-hidden="true" className="flex items-start justify-between">
                <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-white/20 ring-1 ring-white/30"><Icon size={29} strokeWidth={1.75} /></span>
                <span className="font-mono text-sm font-semibold">{String(i + 1).padStart(2, "0")} / {String(studyAreas.length).padStart(2, "0")}</span>
              </div>
              <h4 className="mt-5 text-3xl font-extrabold leading-[1.1] tracking-tight lg:text-[2.75rem]">{t(area.title)}</h4>
              <ul className="mt-4 flex flex-1 flex-wrap content-start gap-2 lg:mt-6">
                {area.subjects.map((s, j) => (
                  <li key={j} className="rounded-full bg-black/20 px-3 py-1.5 text-sm font-medium">{t(s)}</li>
                ))}
              </ul>
              <p className="mt-6 flex items-start gap-2.5 border-t border-white/30 pt-4 font-semibold leading-snug lg:text-lg">
                <BadgeCheck size={21} aria-hidden="true" className="mt-0.5 shrink-0" />
                {t(area.applied)}
              </p>
            </div>
          </li>
        );
      })}
    </motion.ul>
    {!rotate.reduced && <RotateControls count={studyAreas.length} index={open} running={rotate.running} playing={rotate.playing} ms={MS} onToggle={rotate.toggle} className="mt-7 hidden lg:flex" />}
    <RailHint railId="rail-areas" onUse={stop} />
    </>
  );
}
