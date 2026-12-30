"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight, Pause, Play } from "lucide-react";
import { projects } from "@/data/projects";

const deck = projects.filter((p) => p.image && p.demo);
const host = (url: string) => new URL(url).hostname.replace(/^www\./, "");

/** Baraja de proyectos en producción: la primera carta pasa al fondo cada pocos segundos. */
export default function ProjectDeck() {
  const reduce = useReducedMotion();
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const [hover, setHover] = useState(false);
  const stopped = paused || hover || !!reduce;

  useEffect(() => {
    if (stopped) return;
    const t = setInterval(() => setActive((a) => (a + 1) % deck.length), 3800);
    return () => clearInterval(t);
  }, [stopped]);

  const current = deck[active];

  return (
    <div
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
      onFocus={() => setHover(true)}
      onBlur={() => setHover(false)}
      className="mx-auto w-full max-w-xl"
      role="group"
      aria-label="Proyectos en producción"
    >
      <div className="relative mt-14 aspect-[16/11]">
        {deck.map((p, i) => {
          const depth = (i - active + deck.length) % deck.length;
          const visible = depth < 3;
          return (
            <motion.a
              key={p.title}
              href={p.demo}
              target="_blank"
              rel="noopener noreferrer"
              tabIndex={depth === 0 ? 0 : -1}
              aria-hidden={depth !== 0}
              aria-label={`Visitar ${p.title}`}
              initial={false}
              animate={{
                y: visible ? depth * -26 : -60,
                scale: visible ? 1 - depth * 0.07 : 0.8,
                opacity: visible ? 1 - depth * 0.25 : 0,
              }}
              transition={{ duration: reduce ? 0 : 0.7, ease: [0.22, 1, 0.36, 1] }}
              style={{ zIndex: deck.length - depth, pointerEvents: depth === 0 ? "auto" : "none" }}
              className="absolute inset-0 flex origin-top flex-col overflow-hidden rounded-xl border border-gray-200 bg-white shadow-2xl shadow-indigo-950/20 focus:outline-none focus-visible:ring-4 focus-visible:ring-indigo-500 dark:border-white/10 dark:bg-gray-900 dark:shadow-black/60"
            >
              <span className="flex items-center gap-1.5 px-3 py-2">
                <span className="h-2.5 w-2.5 rounded-full bg-red-400" />
                <span className="h-2.5 w-2.5 rounded-full bg-amber-400" />
                <span className="h-2.5 w-2.5 rounded-full bg-green-400" />
                <span className="ml-2 truncate text-xs text-gray-600 dark:text-gray-400">{host(p.demo!)}</span>
              </span>
              <span className="relative block flex-1">
                <Image
                  src={p.image!}
                  alt=""
                  fill
                  loading={i < 3 ? "eager" : "lazy"}
                  sizes="(min-width: 1024px) 560px, 92vw"
                  className="object-cover object-top"
                />
              </span>
            </motion.a>
          );
        })}
      </div>

      <div className="mt-5 flex items-center gap-4 text-left">
        <div className="flex shrink-0 items-center flex-row-reverse gap-3">
          <span className="text-sm tabular-nums text-gray-600 dark:text-gray-400">
            {active + 1} / {deck.length}
          </span>
          {!reduce && (
            <button
              type="button"
              onClick={() => setPaused((p) => !p)}
              aria-label={paused ? "Reanudar carrusel" : "Pausar carrusel"}
              className="flex h-11 w-11 items-center justify-center rounded-full border border-gray-300 text-gray-700 transition-colors hover:border-indigo-500 hover:text-indigo-600 focus:outline-none focus:ring-2 focus:ring-indigo-500 dark:border-gray-700 dark:text-gray-300 dark:hover:text-indigo-400"
            >
              {paused ? <Play size={15} /> : <Pause size={15} />}
            </button>
          )}
        </div>
        <div className="min-w-0">
          <a
            href={current.demo}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 font-semibold text-gray-900 hover:text-indigo-600 dark:text-white dark:hover:text-indigo-400"
          >
            {current.title}
            <ArrowUpRight size={16} aria-hidden="true" />
          </a>
          <p className="truncate text-sm text-gray-600 dark:text-gray-400">{current.client}</p>
        </div>
      </div>
    </div>
  );
}
