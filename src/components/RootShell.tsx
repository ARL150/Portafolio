import { Analytics } from "@vercel/analytics/next";
import { Inter } from "next/font/google";
import { ThemeProvider } from "next-themes";
import "@/app/globals.css";
import ThemeColorSync from "@/components/ThemeColorSync";
import { LangProvider } from "@/lib/i18n";
import type { Lang } from "@/lib/lang";
import { buildJsonLd } from "@/lib/metadata";

const inter = Inter({ subsets: ["latin"] });

/** Documento base. Cada idioma tiene su propio layout raíz para que <html lang> sea correcto. */
export default function RootShell({ lang, children }: { lang: Lang; children: React.ReactNode }) {
  return (
    <html lang={lang} suppressHydrationWarning className="bg-white dark:bg-gray-950">
      <body className={`${inter.className} antialiased`} suppressHydrationWarning>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(buildJsonLd(lang)).replace(/</g, "\\u003c") }}
        />
        <ThemeProvider attribute="class" defaultTheme="system" enableSystem>
          <ThemeColorSync />
          <LangProvider lang={lang}>{children}</LangProvider>
        </ThemeProvider>
        <Analytics />
      </body>
    </html>
  );
}
