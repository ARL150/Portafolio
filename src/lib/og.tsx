import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { translate, type Lang } from "@/lib/lang";

const size = { width: 1200, height: 630 };

/** Imagen que se ve al compartir el enlace. */
export async function renderOg(lang: Lang) {
  const t = translate(lang);
  const png = await readFile(join(process.cwd(), "public/icons/icon-512.png"), "base64");
  const icon = `data:image/png;base64,${png}`;

  return new ImageResponse(
    (
      <div
        style={{
          background: "linear-gradient(135deg, #030712 0%, #1e1b4b 55%, #6d28d9 100%)",
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          fontFamily: "sans-serif",
          padding: "60px",
          position: "relative",
        }}
      >
        {/* Círculo decorativo */}
        <div
          style={{
            position: "absolute",
            top: -120,
            right: -120,
            width: 400,
            height: 400,
            borderRadius: "50%",
            background: "rgba(255,255,255,0.06)",
          }}
        />
        <div
          style={{
            position: "absolute",
            bottom: -80,
            left: -80,
            width: 300,
            height: 300,
            borderRadius: "50%",
            background: "rgba(255,255,255,0.04)",
          }}
        />

        {/* Badge disponible */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 10,
            background: "rgba(134,239,172,0.2)",
            border: "1px solid rgba(134,239,172,0.4)",
            borderRadius: 100,
            padding: "8px 24px",
            marginBottom: 36,
          }}
        >
          <div style={{ width: 10, height: 10, borderRadius: "50%", background: "#4ade80" }} />
          <span style={{ color: "#86efac", fontSize: 22, fontWeight: 600 }}>
            {t("Disponible para oportunidades en 2027", "Open to opportunities in 2027")}
          </span>
        </div>

        {/* eslint-disable-next-line @next/next/no-img-element -- next/og solo admite <img> */}
        <img src={icon} alt="" width={110} height={110} style={{ marginBottom: 24 }} />

        {/* Nombre */}
        <div
          style={{
            fontSize: 86,
            fontWeight: 800,
            color: "white",
            letterSpacing: "-3px",
            lineHeight: 1.05,
            textAlign: "center",
          }}
        >
          Abraham Robledo
        </div>

        {/* Título */}
        <div
          style={{
            fontSize: 34,
            color: "rgba(255,255,255,0.75)",
            marginTop: 20,
            textAlign: "center",
          }}
        >
          {t("Software Developer · Ingeniería en Sistemas, UAA", "Software Developer · Computer Systems Engineering, UAA")}
        </div>

        {/* Tags stack */}
        <div style={{ display: "flex", gap: 14, marginTop: 44 }}>
          {["React", "Node.js", "Supabase", "PostgreSQL", "Shopify"].map((tag) => (
            <div
              key={tag}
              style={{
                background: "rgba(255,255,255,0.12)",
                border: "1px solid rgba(255,255,255,0.2)",
                borderRadius: 8,
                padding: "8px 20px",
                color: "white",
                fontSize: 22,
                fontWeight: 500,
              }}
            >
              {tag}
            </div>
          ))}
        </div>
      </div>
    ),
    { ...size }
  );
}
