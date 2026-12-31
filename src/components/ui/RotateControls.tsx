"use client";

import { Pause, Play } from "lucide-react";
import { useLang } from "@/lib/i18n";

/** Barras de avance y botón de pausa para lo que rota solo. */
export default function RotateControls({ count, index, running, playing, ms, onToggle, className = "" }: {
  count: number; index: number; running: boolean; playing: boolean; ms: number; onToggle: () => void; className?: string;
}) {
  const { t } = useLang();
  return (
    <div className={`items-center justify-center gap-4 ${className}`}>
      <div aria-hidden="true" className="flex gap-1.5">
        {Array.from({ length: count }, (_, i) => (
          <span key={i} className={`h-1.5 overflow-hidden rounded-full bg-gray-300 transition-[width] duration-500 dark:bg-gray-700 ${i === index ? "w-10" : "w-3"}`}>
            {i === index && <span key={String(running)} className="block h-full origin-left rounded-full bg-indigo-600 dark:bg-indigo-400" style={running ? { animation: `rotate-fill ${ms}ms linear both` } : undefined} />}
          </span>
        ))}
      </div>
      <button
        type="button"
        onClick={onToggle}
        aria-label={playing ? t("Pausar la rotación", "Pause rotation") : t("Reanudar la rotación", "Resume rotation")}
        className="flex h-9 w-9 items-center justify-center rounded-full border border-gray-300 text-gray-700 transition-colors hover:border-indigo-600 hover:bg-indigo-600 hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 dark:border-gray-700 dark:text-gray-200"
      >
        {playing ? <Pause size={15} aria-hidden="true" /> : <Play size={15} aria-hidden="true" />}
      </button>
    </div>
  );
}
