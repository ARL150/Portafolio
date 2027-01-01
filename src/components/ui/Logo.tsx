/** Ícono: la "A" del logo ARL en blanco sobre un cuadro negro. Mismo trazo que src/app/icon.svg. */
export default function Logo({ size = 32, className }: { size?: number; className?: string }) {
  return (
    <svg viewBox="0 0 64 64" width={size} height={size} className={className} aria-hidden="true">
      <rect width="64" height="64" rx="15" fill="#0a0a0a" />
      <path transform="translate(8.58 9.61) scale(0.085)" d="M302 38 527 470H438L294 196 119 470H24ZM271 290 370 470H271L218 371Z" fill="#fff" />
    </svg>
  );
}
