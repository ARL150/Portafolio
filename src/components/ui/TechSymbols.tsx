import { techIconId } from "@/components/ui/TechLogo";
import { allTech } from "@/data/tech";

/** Trazos de los logos, definidos una sola vez por página; TechLogo los reutiliza. */
export default function TechSymbols() {
  return (
    <svg aria-hidden="true" className="absolute h-0 w-0">
      {allTech.map((tech) => (
        <symbol key={tech.name} id={techIconId(tech.name)} viewBox="0 0 24 24">
          <path d={tech.path} />
        </symbol>
      ))}
    </svg>
  );
}
