"use client";

import { useEffect, useState } from "react";
import { ChevronLeft, ChevronRight, MoveHorizontal } from "lucide-react";
import { useLang } from "@/lib/i18n";

/** Solo en celular: avisa que la fila `railId` se desliza, por cuál vas y deja avanzar con botones. */
export default function RailHint({ railId, onUse }: { railId: string; onUse?: () => void }) {
  const { t } = useLang();
  const [{ index, count }, setState] = useState({ index: 0, count: 0 });
  const [moved, setMoved] = useState(false);

  useEffect(() => {
    const rail = document.getElementById(railId);
    if (!rail) return;
    let frame = 0;
    const read = () => {
      const items = Array.from(rail.children) as HTMLElement[];
      const atEnd = rail.scrollLeft + rail.clientWidth >= rail.scrollWidth - 8;
      const start = items[0]?.offsetLeft ?? 0;
      let near = 0;
      items.forEach((el, i) => {
        if (Math.abs(el.offsetLeft - start - rail.scrollLeft) < Math.abs(items[near].offsetLeft - start - rail.scrollLeft)) near = i;
      });
      setState({ index: atEnd && rail.scrollLeft > 0 ? items.length - 1 : near, count: items.length });
    };
    const onScroll = () => {
      if (rail.scrollLeft > 24) setMoved(true);
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(read);
    };
    read();
    rail.addEventListener("scroll", onScroll, { passive: true });
    const changes = new MutationObserver(read); // al filtrar cambia cuántas hay
    changes.observe(rail, { childList: true });
    return () => {
      cancelAnimationFrame(frame);
      rail.removeEventListener("scroll", onScroll);
      changes.disconnect();
    };
  }, [railId]);

  const go = (step: number) => {
    const rail = document.getElementById(railId);
    if (!rail) return;
    const items = Array.from(rail.children) as HTMLElement[];
    const next = Math.max(0, Math.min(items.length - 1, index + step));
    onUse?.();
    rail.scrollTo({ left: items[next].offsetLeft - items[0].offsetLeft, behavior: "smooth" });
  };

  if (count < 2) return null;
  const button = "flex h-11 w-11 items-center justify-center rounded-full border border-gray-300 bg-white text-gray-900 transition-colors active:bg-indigo-600 active:text-white disabled:opacity-35 focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 dark:border-gray-700 dark:bg-gray-900 dark:text-white";

  return (
    <div className="mt-1 flex items-center gap-3 sm:hidden">
      <p className="flex items-center gap-1.5 text-sm font-semibold text-indigo-700 dark:text-indigo-300">
        <MoveHorizontal size={18} aria-hidden="true" className={moved ? "" : "swipe-nudge"} />
        {t("Desliza", "Swipe")}
      </p>
      <span aria-hidden="true" className="h-1 flex-1 overflow-hidden rounded-full bg-gray-200 dark:bg-gray-800">
        <span className="block h-full origin-left rounded-full bg-indigo-600 transition-transform duration-300 dark:bg-indigo-400" style={{ transform: `scaleX(${(index + 1) / count})` }} />
      </span>
      <span className="text-sm font-semibold tabular-nums text-gray-700 dark:text-gray-300">{index + 1}/{count}</span>
      <div className="flex gap-1.5">
        <button type="button" onClick={() => go(-1)} disabled={index === 0} aria-label={t("Anterior", "Previous")} className={button}><ChevronLeft size={19} aria-hidden="true" /></button>
        <button type="button" onClick={() => go(1)} disabled={index === count - 1} aria-label={t("Siguiente", "Next")} className={button}><ChevronRight size={19} aria-hidden="true" /></button>
      </div>
    </div>
  );
}
