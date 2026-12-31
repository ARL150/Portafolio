import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Necesario para una página 404 propia: hay un layout raíz por idioma
  experimental: { globalNotFound: true },
};

export default nextConfig;
