import { useId } from "react";

/** Logo "ARL" en su cuadro. Mismo trazo que src/app/icon.svg. */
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
      </defs>
      <rect width="64" height="64" rx="14" fill={`url(#${id}t)`}/>
      <rect x="1" y="1" width="62" height="62" rx="13" fill="none" stroke={`url(#${id}r)`} strokeWidth="2"/>
      <g transform="translate(3.281 19.101) scale(0.05078)">
      <path d="M302 38 527 470H438L294 196 119 470H24ZM366 38H618A126 126 0 0 1 618 290H595L703 470H602L449 211H618A45 45 0 0 0 618 121H416ZM774 38H868V384H943L996 470H774Z" fill="#fff"/>
      <path d="M271 290 370 470H271L218 371ZM943 384H1050L1107 470H996Z" fill="#7c5cff"/>
      </g>
    </svg>
  );
}
