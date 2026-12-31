"use client";

import { useRef } from "react";
import { motion, useMotionTemplate, useReducedMotion, useScroll, useTransform, type MotionValue } from "framer-motion";

function Word({ text, color, progress, from, to, still }: { text: string; color?: string; progress: MotionValue<number>; from: number; to: number; still: boolean }) {
  // De un gris que aún se lee (--dim) al color propio de la palabra
  const lit = useTransform(progress, [from, to], [0, 100]);
  const mix = useMotionTemplate`color-mix(in srgb, currentColor ${lit}%, var(--dim))`;
  return (
    <span aria-hidden="true" className={color}>
      <motion.span style={still ? undefined : { color: mix }}>{text} </motion.span>
    </span>
  );
}

/** Frase grande que se enciende palabra por palabra al bajar. `accents` da color a palabras clave. */
export default function LitPhrase({ text, accents }: { text: string; accents: Record<string, string> }) {
  const ref = useRef<HTMLParagraphElement>(null);
  const still = !!useReducedMotion();
  // Termina cuando la frase ya cabe entera en pantalla, para que se alcance a leer completa
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.9", "end 0.7"] });
  const words = text.split(" ");

  return (
    <p ref={ref} className="relative text-balance text-center text-[1.75rem] font-extrabold leading-[1.2] tracking-tight text-gray-900 [--dim:#868e9c] dark:text-white dark:[--dim:#5f687a] sm:text-5xl sm:leading-[1.12] lg:text-6xl">
      <span className="sr-only">{text}</span>
      {words.map((w, i) => (
        <Word key={i} text={w} color={accents[w.replace(/[.,]/g, "")]} progress={scrollYProgress} from={i / words.length} to={(i + 1) / words.length} still={still} />
      ))}
    </p>
  );
}
