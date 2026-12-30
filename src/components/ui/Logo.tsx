import { useId } from "react";

/** Monograma "A" de la marca. Mismo trazo que src/app/icon.svg. */
export default function Logo({ size = 32, className }: { size?: number; className?: string }) {
  // ids únicos: si se repiten y la primera copia está oculta, los degradados desaparecen en todas
  const id = useId();
  return (
    <svg viewBox="0 0 64 64" width={size} height={size} className={className} aria-hidden="true">
      <defs>
      <linearGradient id={`${id}t`} x1="0" y1="0" x2="1" y2="1">
      <stop stopColor="#1b2f7d"/>
      <stop offset=".5" stopColor="#080b1f"/>
      <stop offset="1" stopColor="#1e0f4d"/>
      </linearGradient>
      <linearGradient id={`${id}r`} x1="0" y1="0" x2="1" y2="1">
      <stop stopColor="#60a5fa"/>
      <stop offset=".5" stopColor="#4338ca"/>
      <stop offset="1" stopColor="#a855f7"/>
      </linearGradient>
      <linearGradient id={`${id}w`} x1="0" y1="0" x2="0" y2="1">
      <stop stopColor="#fff"/>
      <stop offset="1" stopColor="#c7d2fe"/>
      </linearGradient>
      <linearGradient id={`${id}v`} x1="0" y1="0" x2="0" y2="1">
      <stop stopColor="#a78bfa"/>
      <stop offset="1" stopColor="#5b21ff"/>
      </linearGradient>
      <radialGradient id={`${id}h`} cx=".52" cy=".74" r=".42">
      <stop stopColor="#7c3aed" stopOpacity=".75"/>
      <stop offset="1" stopColor="#7c3aed" stopOpacity="0"/>
      </radialGradient>
      </defs>
      <rect width="64" height="64" rx="15" fill={`url(#${id}t)`}/>
      <rect width="64" height="64" rx="15" fill={`url(#${id}h)`}/>
      <rect x="1.25" y="1.25" width="61.5" height="61.5" rx="13.75" fill="none" stroke={`url(#${id}r)`} strokeWidth="2.5"/>
      <path d="M6.5 51.5 28 12.5h8.5L57.5 51.5H46L32 25.5 18 51.5Z" fill={`url(#${id}w)`}/>
      <path d="m32 33.5 9.700 18H30.300l-4.700-7Z" fill={`url(#${id}v)`}/>
    </svg>
  );
}
