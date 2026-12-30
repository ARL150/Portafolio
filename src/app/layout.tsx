import type { Metadata, Viewport } from "next";
import { Archivo, Inter } from "next/font/google";
import { ThemeProvider } from "next-themes";
import "./globals.css";
import ThemeColorSync from "@/components/ThemeColorSync";
import { siteUrl } from "@/lib/site";

const inter = Inter({ subsets: ["latin"] });
const archivo = Archivo({ subsets: ["latin"], axes: ["wdth"], variable: "--font-archivo" });

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Abraham Robledo",
  url: siteUrl,
  image: `${siteUrl}/images/profile.jpg`,
  jobTitle: "Desarrollador de Software",
  address: { "@type": "PostalAddress", addressLocality: "Aguascalientes", addressCountry: "MX" },
  alumniOf: { "@type": "CollegeOrUniversity", name: "Universidad Autónoma de Aguascalientes" },
  sameAs: ["https://github.com/ARL150", "https://linkedin.com/in/abraham-robledo-82a750271"],
};

// Corre antes del primer pintado: la pantalla de carga solo sale una vez por sesión.
const skipLoader = `try{if(sessionStorage.getItem("loader"))document.documentElement.classList.add("skip-loader")}catch(e){}`;

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: "Abraham Robledo — Desarrollador de Software",
  alternates: { canonical: "/" },
  twitter: { card: "summary_large_image" },
  description:
    "Abraham Robledo, egresado de Ingeniería en Sistemas (UAA, promedio 9.65). Desarrollador de software con sistemas web en producción, disponible para home office.",
  keywords: [
    "Abraham Robledo",
    "desarrollador",
    "software",
    "portafolio",
    "React",
    "Angular",
    "Node.js",
    "Aguascalientes",
    "freelance",
  ],
  openGraph: {
    title: "Abraham Robledo — Desarrollador de Software",
    description:
      "Egresado de Ingeniería en Sistemas (UAA). Desarrollador de software con sistemas web en producción, disponible para home office.",
    type: "website",
    locale: "es_MX",
    url: "/",
  },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#ffffff" },
    { media: "(prefers-color-scheme: dark)", color: "#030712" },
  ],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="es" suppressHydrationWarning className="bg-white dark:bg-gray-950">
      <body className={`${inter.className} ${archivo.variable} antialiased`} suppressHydrationWarning>
        <script dangerouslySetInnerHTML={{ __html: skipLoader }} />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
        />
        <ThemeProvider attribute="class" defaultTheme="system" enableSystem>
          <ThemeColorSync />
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
