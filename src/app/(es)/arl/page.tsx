import type { Metadata } from "next";
import InstallApp from "./InstallApp";

// Página privada para instalar la app: no está enlazada ni en el sitemap.
// Es la única que declara el manifest, así el resto del sitio no ofrece "Instalar".
export const metadata: Metadata = {
  title: "ARL",
  manifest: "/arl.webmanifest",
  robots: { index: false, follow: false },
  alternates: { canonical: null },
  appleWebApp: { capable: true, title: "ARL", statusBarStyle: "black" },
};

// El navegador puede avisar antes de que React cargue; se guarda el evento para usarlo después.
const capture = `addEventListener("beforeinstallprompt",function(e){e.preventDefault();window.__install=e;dispatchEvent(new Event("install-ready"))})`;

export default function Page() {
  return (
    <main className="flex min-h-dvh flex-col items-center justify-center bg-gray-950 px-6 text-center text-white">
      <script dangerouslySetInnerHTML={{ __html: capture }} />
      <InstallApp />
    </main>
  );
}
