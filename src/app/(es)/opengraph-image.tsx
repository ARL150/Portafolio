import { renderOg } from "@/lib/og";

export const alt = "Abraham Robledo | Software Developer & Full Stack Engineer";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function Image() {
  return renderOg("es");
}
