/** Trazo del logo "ARL" */
const ARL_PATH = "M302 38 527 470H438L294 196 119 470H24ZM271 290 370 470H271L218 371ZM366 38H618A126 126 0 0 1 618 290H595L703 470H602L449 211H618A45 45 0 0 0 618 121H416ZM774 38H868V384H1050L1107 470H774Z";

/** Logo "ARL" sin fondo. Toma el color del texto. */
export default function Wordmark({ className }: { className?: string }) {
  return (
    <svg viewBox="24 38 1083 432" fill="currentColor" className={className} aria-hidden="true">
      <path d={ARL_PATH} />
    </svg>
  );
}
