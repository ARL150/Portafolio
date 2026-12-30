import { techRows, type Tech } from "@/data/tech";

const iconId = (name: string) => `tech-${name.toLowerCase().replace(/[^a-z0-9]/g, "-")}`;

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
              style={{ "--tech": t.color ?? "#6366f1" } as React.CSSProperties}
              className="tech-card flex items-center gap-3.5 whitespace-nowrap rounded-2xl border border-gray-200 bg-white py-3 pl-3 pr-6 dark:border-white/10 dark:bg-gray-900"
            >
              <span className="tech-icon flex h-12 w-12 items-center justify-center rounded-xl">
                <svg
                  viewBox="0 0 24 24"
                  aria-hidden="true"
                  className="h-7 w-7 fill-current text-gray-900 dark:text-white"
                  style={{ color: t.color }}
                >
                  <use href={`#${iconId(t.name)}`} />
                </svg>
              </span>
              <span className="text-lg font-semibold tracking-tight text-gray-900 dark:text-white">{t.name}</span>
            </li>
          ))}
        </ul>
      ))}
    </div>
  );
}

export default function TechMarquee() {
  return (
    <section aria-label="Tecnologías con las que trabajo" className="py-12">
      {/* Cada trazo se define una sola vez y las copias lo reutilizan */}
      <svg aria-hidden="true" className="absolute h-0 w-0">
        {techRows.flat().map((t) => (
          <symbol key={t.name} id={iconId(t.name)} viewBox="0 0 24 24">
            <path d={t.path} />
          </symbol>
        ))}
      </svg>
      <Row items={techRows[0]} />
      <Row items={techRows[1]} reverse />
    </section>
  );
}
