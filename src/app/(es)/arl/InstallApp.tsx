"use client";

import { useState, useSyncExternalStore } from "react";
import { Download } from "lucide-react";
import Logo from "@/components/ui/Logo";

interface InstallEvent extends Event {
  prompt: () => Promise<void>;
  userChoice: Promise<{ outcome: "accepted" | "dismissed" }>;
}

declare global {
  interface Window {
    __install?: InstallEvent;
  }
}

const subscribe = (notify: () => void) => {
  window.addEventListener("install-ready", notify);
  return () => window.removeEventListener("install-ready", notify);
};

export default function InstallApp() {
  const ready = useSyncExternalStore(subscribe, () => !!window.__install, () => false);
  const [installed, setInstalled] = useState(false);

  const install = async () => {
    const event = window.__install;
    if (!event) return;
    await event.prompt();
    const { outcome } = await event.userChoice;
    // Cada evento sirve una sola vez; si se cancela, Chrome manda otro
    window.__install = undefined;
    window.dispatchEvent(new Event("install-ready"));
    if (outcome === "accepted") setInstalled(true);
  };

  return (
    <>
      <Logo size={120} className="mb-8 rounded-[26px] shadow-[0_0_60px_rgba(37,99,235,0.45)]" />
      <h1 className="text-3xl font-extrabold tracking-tight">Hola, Abraham</h1>
      {installed ? (
        <p role="status" className="mt-3 text-gray-300">Listo, ya tienes la app instalada.</p>
      ) : (
        <>
          <p className="mt-3 text-gray-300">Esta página solo la conoces tú.</p>
          {ready && (
            <button
              type="button"
              onClick={install}
              className="mt-8 inline-flex h-12 items-center gap-2 rounded-lg bg-indigo-600 px-6 font-semibold transition-colors hover:bg-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-400"
            >
              <Download size={18} aria-hidden="true" />
              Instalar app
            </button>
          )}
          <ul className="mt-8 max-w-sm space-y-2 text-left text-sm leading-relaxed text-gray-300">
            <li><strong className="text-white">iPhone:</strong> en Safari, toca Compartir y luego “Agregar a inicio”.</li>
            <li><strong className="text-white">Android:</strong> en el menú de Chrome, elige “Instalar app”.</li>
            <li><strong className="text-white">Compu:</strong> usa el ícono de instalar en la barra de direcciones de Chrome.</li>
          </ul>
        </>
      )}
    </>
  );
}
