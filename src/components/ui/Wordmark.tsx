/** Logo "ARL" completo, trazado del original. Las letras toman el color del texto. */
export default function Wordmark({ className }: { className?: string }) {
  return (
    <svg viewBox="24 38 1083 432" fill="currentColor" className={className} aria-hidden="true">
      <path d="M302 38 527 470H438L294 196 119 470H24Z" />
      <path d="M366 38H618A126 126 0 0 1 618 290H595L703 470H602L449 211H618A45 45 0 0 0 618 121H416Z" />
      <path d="M774 38H868V384H943L996 470H774Z" />
      <path d="M271 290 370 470H271L218 371ZM943 384H1050L1107 470H996Z" className="fill-indigo-600 dark:fill-indigo-500" />
    </svg>
  );
}
