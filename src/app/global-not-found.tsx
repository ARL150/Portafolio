import type { Metadata } from "next";
import RootShell from "@/components/RootShell";
import Wordmark from "@/components/ui/Wordmark";

export { viewport } from "@/lib/metadata";

export const metadata: Metadata = {
  title: "404 | Abraham Robledo",
  description: "Esta página no existe. This page does not exist.",
  robots: { index: false, follow: true },
};

export default function GlobalNotFound() {
  return (
    <RootShell lang="es">
      <main className="relative flex min-h-dvh flex-col items-center justify-center overflow-hidden px-6 py-16 text-center text-gray-900 dark:text-white">
        <div aria-hidden="true" className="absolute left-1/2 top-1/3 -z-10 h-[420px] w-[420px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-indigo-200/60 blur-3xl dark:bg-indigo-900/30" />
        <Wordmark className="h-9 w-auto" />
        <p className="mt-10 bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 bg-clip-text text-8xl font-extrabold tracking-tight text-transparent dark:from-indigo-400 dark:via-purple-400 dark:to-pink-400 sm:text-9xl">
          404
        </p>
        <h1 className="mt-4 text-2xl font-extrabold tracking-tight sm:text-3xl">Esta página no existe</h1>
        <p className="mt-3 text-gray-600 dark:text-gray-400">Puede que el enlace haya cambiado o esté mal escrito.</p>
        <p lang="en" className="mt-1 text-gray-600 dark:text-gray-400">
          This page does not exist.
        </p>
        {/* Enlaces normales: cada idioma tiene su propio documento */}
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          {/* eslint-disable-next-line @next/next/no-html-link-for-pages */}
          <a href="/#inicio" className="inline-flex items-center rounded-lg bg-indigo-600 px-6 py-3 font-semibold text-white transition-colors hover:bg-indigo-700">
            Volver al inicio
          </a>
          <a href="/en#inicio" lang="en" hrefLang="en" className="inline-flex items-center rounded-lg border-2 border-indigo-600 px-6 py-3 font-semibold text-indigo-600 transition-colors hover:bg-indigo-600 hover:text-white dark:border-indigo-400 dark:text-indigo-400">
            Go to English site
          </a>
        </div>
      </main>
    </RootShell>
  );
}
