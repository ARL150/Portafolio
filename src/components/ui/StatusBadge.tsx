"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";

const phrases = [
  "Disponible para oportunidades en 2027",
  "Recién egresado de la UAA",
  "Listo para sumarme a tu equipo",
  "Con ganas de nuevos retos",
  "Siempre aprendiendo algo nuevo",
];

/** Etiqueta de disponibilidad con frases que rotan. El ancho lo fija la más larga, así nada brinca. */
export default function StatusBadge() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const t = setInterval(() => setIndex((i) => (i + 1) % phrases.length), 3200);
    return () => clearInterval(t);
  }, []);

  return (
    <span className="inline-flex items-center gap-2 rounded-full border border-green-200 bg-green-50 px-4 py-1.5 text-sm font-medium text-green-700 dark:border-green-800 dark:bg-green-900/30 dark:text-green-400">
      <span className="relative flex h-2 w-2" aria-hidden="true">
        <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-green-400 opacity-75" />
        <span className="relative inline-flex h-2 w-2 rounded-full bg-green-500" />
      </span>
      <span className="sr-only">{phrases[0]}</span>
      <span className="grid overflow-hidden" aria-hidden="true">
        {phrases.map((p, i) => (
          <motion.span
            key={p}
            initial={false}
            animate={{ opacity: i === index ? 1 : 0, y: i === index ? 0 : 14 }}
            transition={{ duration: 0.4, ease: "easeOut" }}
            className="col-start-1 row-start-1 text-center"
          >
            {p}
          </motion.span>
        ))}
      </span>
    </span>
  );
}
