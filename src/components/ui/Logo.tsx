import { useId } from "react";

/** Monograma "A" de la marca. Mismo trazo que src/app/icon.svg. */
export default function Logo({ size = 32, className }: { size?: number; className?: string }) {
  // id único: si se repite y la primera copia está oculta, el degradado desaparece en todas
  const id = useId();
  return (
    <svg viewBox="0 0 64 64" width={size} height={size} className={className} aria-hidden="true">
      <defs>
        <linearGradient id={id} x1="0" y1="0" x2="1" y2="1">
          <stop stopColor="#4f46e5" />
          <stop offset="1" stopColor="#9333ea" />
        </linearGradient>
      </defs>
      <rect width="64" height="64" rx="15" fill={`url(#${id})`} />
      <path d="M8 53 28 11h8l20 42H44.6L32 25.6 19.4 53Z" fill="#fff" />
      <path d="m32 35.5 8 17.5H29.4l-3.2-6.2Z" fill="#67e8f9" />
    </svg>
  );
}
