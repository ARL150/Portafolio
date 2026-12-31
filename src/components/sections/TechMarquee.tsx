"use client";

import TechLogo, { techIconId } from "@/components/ui/TechLogo";
import { allTech, techRows, type Tech } from "@/data/tech";
import { useLang } from "@/lib/i18n";

function Row({ items, reverse }: { items: Tech[]; reverse?: boolean }) {
  return (
    <div className="marquee-mask marquee-row flex overflow-hidden py-3">
      {/* Copias idénticas para que la cinta no tenga costura, ni en pantallas muy anchas */}
      {[0, 1, 2].map((n) => (
        <ul
          key={n}
          aria-hidden={n > 0 || undefined}
          className={`marquee-track flex shrink-0 items-center gap-4 pr-4 ${reverse ? "marquee-reverse" : ""}`}
        >
          {items.map((t) => (
            <li
              key={t.name}
              style={{ "--tech": t.color ?? "#3b82f6" } as React.CSSProperties}
              className="tech-card flex items-center gap-2.5 whitespace-nowrap rounded-2xl sm:gap-3.5 border border-gray-200 bg-white py-2 pl-2 pr-4 sm:py-3 sm:pl-3 sm:pr-6 dark:border-white/10 dark:bg-gray-900"
            >
              <span className="tech-icon flex h-9 w-9 sm:h-12 sm:w-12 items-center justify-center rounded-xl">
                <TechLogo name={t.name} className="h-5 w-5 sm:h-7 sm:w-7 text-gray-900 dark:text-white" />
              </span>
              {/* En las copias el nombre se pinta con CSS: se ve igual, pero en el texto de la página aparece una sola vez */}
              <span
                data-name={n > 0 ? t.name : undefined}
                className={`text-sm sm:text-lg font-semibold tracking-tight text-gray-900 dark:text-white ${n > 0 ? "before:content-[attr(data-name)]" : ""}`}
              >
                {n === 0 && t.name}
              </span>
            </li>
          ))}
        </ul>
      ))}
    </div>
  );
}

export default function TechMarquee() {
  const { t } = useLang();
  return (
    <section aria-label={t("Tecnologías con las que trabajo", "Technologies I work with")} className="py-5 sm:py-12">
      {/* Cada trazo se define una sola vez y las copias lo reutilizan */}
      <svg aria-hidden="true" className="absolute h-0 w-0">
        {allTech.map((tech) => (
          <symbol key={tech.name} id={techIconId(tech.name)} viewBox="0 0 24 24">
            <path d={tech.path} />
          </symbol>
        ))}
      </svg>
      <Row items={techRows[0]} />
      <div className="hidden sm:block"><Row items={techRows[1]} reverse /></div>
    </section>
  );
}
