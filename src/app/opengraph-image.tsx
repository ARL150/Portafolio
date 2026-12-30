import { ImageResponse } from "next/og";

export const alt = "Abraham Robledo — Desarrollador de Software";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function Image() {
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
            Recién egresado y disponible
          </span>
        </div>

        <svg width="96" height="96" viewBox="0 0 64 64" style={{ marginBottom: 24 }}>
          <rect width="64" height="64" rx="15" fill="#6d28d9" />
          <path d="M8 53 28 11h8l20 42H44.6L32 25.6 19.4 53Z" fill="#fff" />
          <path d="m32 35.5 8 17.5H29.4l-3.2-6.2Z" fill="#67e8f9" />
        </svg>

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
          Sistemas web, tiendas en línea y automatización
        </div>

        {/* Tags stack */}
        <div style={{ display: "flex", gap: 14, marginTop: 44 }}>
          {["React", "Next.js", "Node.js", "Shopify", "AWS"].map((tag) => (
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
