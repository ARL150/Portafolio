import { useEffect, useState, type RefObject } from "react";
import { useInView, useReducedMotion } from "framer-motion";

/**
 * Avanza solo entre `count` elementos mientras `ref` está a la vista.
 * `media` limita la rotación a ciertas pantallas. Se detiene con el cursor o el foco encima, y para siempre si la persona elige uno.
 */
export function useRotate(ref: RefObject<HTMLElement | null>, count: number, ms: number, media?: string) {
  const [index, setIndex] = useState(0);
  const [playing, setPlaying] = useState(true);
  const [held, setHeld] = useState(false);
  const inView = useInView(ref, { amount: 0.35 });
  const reduced = !!useReducedMotion();
  const running = playing && !held && inView && !reduced;

  useEffect(() => {
    if (!running) return;
    if (media && !matchMedia(media).matches) return;
    const id = setTimeout(() => setIndex((i) => (i + 1) % count), ms);
    return () => clearTimeout(id);
  }, [running, index, count, ms, media]);

  return {
    index,
    running,
    playing: playing && !reduced,
    reduced,
    /** Mostrar sin detener la rotación (al pasar el cursor) */
    peek: setIndex,
    /** Elegir: se queda ahí */
    select: (i: number) => { setIndex(i); setPlaying(false); },
    toggle: () => setPlaying((p) => !p),
    stop: () => setPlaying(false),
    hold: {
      onMouseEnter: () => setHeld(true),
      onMouseLeave: () => setHeld(false),
      onFocus: () => setHeld(true),
      onBlur: () => setHeld(false),
    },
  };
}
