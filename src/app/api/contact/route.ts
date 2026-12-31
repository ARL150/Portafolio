import { canEmail, ownerEmail, replyEmail, sendEmail } from "@/lib/email";

const LIMIT = 4;
const WINDOW = 10 * 60 * 1000;
/** Envíos recientes por IP. Vive en memoria de cada instancia: frena abusos simples, no es un límite global. */
const recent = new Map<string, number[]>();

function tooMany(ip: string) {
  const now = Date.now();
  if (recent.size > 1000) recent.clear();
  const hits = (recent.get(ip) ?? []).filter((t) => now - t < WINDOW);
  hits.push(now);
  recent.set(ip, hits);
  return hits.length > LIMIT;
}

const line = (v: unknown, max: number) => (typeof v === "string" ? v.replace(/[\r\n\t]+/g, " ").trim().slice(0, max) : "");
const fail = (error: string, status: number) => Response.json({ error }, { status });

export async function POST(request: Request) {
  // Solo desde la propia página
  const origin = request.headers.get("origin");
  if (!origin || !URL.canParse(origin) || new URL(origin).host !== request.headers.get("host")) return fail("origin", 403);

  let data: Record<string, unknown>;
  try {
    data = await request.json();
  } catch {
    return fail("invalid", 400);
  }
  if (!data || typeof data !== "object") return fail("invalid", 400);

  // Campo trampa: una persona no lo ve; un bot lo llena. Se le dice que sí para que no insista
  if (line(data.website, 200)) return Response.json({ ok: true });

  const message = {
    name: line(data.name, 80),
    email: line(data.email, 160).toLowerCase(),
    reason: line(data.motivo, 40) || "Contacto",
    message: typeof data.message === "string" ? data.message.trim().slice(0, 4000) : "",
    lang: data.lang === "en" ? ("en" as const) : ("es" as const),
  };
  if (!message.name || !message.message || !/^[^\s@<>",;]+@[^\s@<>",;]+\.[a-z]{2,}$/.test(message.email)) return fail("invalid", 400);

  if (tooMany(request.headers.get("x-forwarded-for")?.split(",")[0].trim() || "local")) return fail("rate", 429);
  if (!canEmail()) return fail("unavailable", 503);

  try {
    await sendEmail(ownerEmail(message));
  } catch (e) {
    console.error("No se pudo enviar el aviso de contacto:", e instanceof Error ? e.message : "error");
    return fail("send", 502);
  }
  // El mensaje ya llegó: si falla la confirmación, no se le marca error a quien escribió
  try {
    await sendEmail(replyEmail(message));
  } catch (e) {
    console.error("No se pudo enviar la confirmación:", e instanceof Error ? e.message : "error");
  }
  return Response.json({ ok: true });
}
