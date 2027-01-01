import type { Metadata, Viewport } from "next";
import { githubUrl, linkedinUrl, siteUrl } from "@/lib/site";
import { translate, type Lang } from "@/lib/lang";

const title = "Abraham Robledo | Software Developer & Full Stack Engineer";
const path = (lang: Lang) => (lang === "en" ? "/en" : "/");

const describe = (lang: Lang) =>
  translate(lang)(
    "Desarrollador de software full stack, egresado de Ingeniería en Sistemas Computacionales (UAA, promedio 9.65). Sistemas empresariales, tiendas en línea y sitios web en producción.",
    "Full stack software developer and Computer Systems Engineering graduate (UAA, GPA 9.65/10). Business systems, online stores and websites in production."
  );

export function buildMetadata(lang: Lang): Metadata {
  const description = describe(lang);
  const t = translate(lang);
  // Al compartir el enlace (WhatsApp, LinkedIn) hay poco espacio: título y texto cortos
  const share = {
    title: t("Abraham Robledo | Desarrollador Full Stack", "Abraham Robledo | Full Stack Developer"),
    description: t("Conoce quién soy, mis proyectos en producción y cómo contactarme.", "See who I am, my live projects and how to reach me."),
  };
  return {
    metadataBase: new URL(siteUrl),
    title,
    description,
    alternates: { canonical: path(lang), languages: { es: "/", en: "/en", "x-default": "/" } },
    keywords: ["Abraham Robledo", "Software Developer", "Full Stack Developer", "desarrollador de software", "React", "Next.js", "Astro", "Node.js", "Supabase", "PostgreSQL", "Shopify", "Softnext", "Aguascalientes"],
    authors: [{ name: "Abraham Robledo", url: siteUrl }],
    openGraph: {
      ...share,
      type: "website",
      siteName: "Abraham Robledo",
      locale: lang === "en" ? "en_US" : "es_MX",
      alternateLocale: lang === "en" ? "es_MX" : "en_US",
      url: path(lang),
    },
    twitter: { card: "summary_large_image", ...share },
  };
}

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#ffffff" },
    { media: "(prefers-color-scheme: dark)", color: "#030712" },
  ],
};

export function buildJsonLd(lang: Lang) {
  const t = translate(lang);
  const person = `${siteUrl}/#person`;
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "ProfilePage",
        "@id": `${siteUrl}${path(lang)}#page`,
        url: `${siteUrl}${path(lang)}`,
        name: title,
        inLanguage: lang,
        mainEntity: { "@id": person },
      },
      {
        "@type": "Person",
        "@id": person,
        name: "Abraham Robledo",
        url: siteUrl,
        image: `${siteUrl}/images/profile.jpg`,
        jobTitle: t("Desarrollador de software full stack", "Full stack software developer"),
        description: describe(lang),
        address: { "@type": "PostalAddress", addressLocality: "Aguascalientes", addressCountry: "MX" },
        alumniOf: [{ "@type": "CollegeOrUniversity", name: "Universidad Autónoma de Aguascalientes" }],
        knowsAbout: ["Full stack development", "Software engineering", "Databases", "Cloud computing", "E-commerce", "Business process automation"],
        knowsLanguage: ["es", "en"],
        sameAs: [githubUrl, linkedinUrl],
      },
      { "@type": "Organization", "@id": `${siteUrl}/#softnext`, name: "Softnext", url: "https://www.softnext.tech", founder: { "@id": person } },
    ],
  };
}
