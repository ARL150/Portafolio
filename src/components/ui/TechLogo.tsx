import { techRows } from "@/data/tech";

export const techIconId = (name: string) => `tech-${name.toLowerCase().replace(/[^a-z0-9]/g, "-")}`;

const byName = new Map(techRows.flat().map((t) => [t.name, t]));

/** Logo de una tecnología. Reutiliza los trazos que define la cinta de tecnologías. */
export default function TechLogo({ name, className }: { name: string; className?: string }) {
  const tech = byName.get(name);
  if (!tech) return null;
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className={`fill-current ${className ?? ""}`} style={{ color: tech.color }}>
      <use href={`#${techIconId(name)}`} />
    </svg>
  );
}
