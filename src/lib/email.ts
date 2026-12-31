import { cvFiles, linkedinUrl, siteUrl, whatsappUrl } from "@/lib/site";
import type { Lang } from "@/lib/lang";

/* Correos del formulario, enviados con Brevo. Solo se usa en el servidor. */

const OWNER = { name: "Abraham Robledo", email: "abrahamrobledo0402@gmail.com" };
/** El dominio tiene que estar autenticado en Brevo */
const SENDER = { name: "Abraham Robledo", email: "contacto@abrahamrobledo.dev" };

export interface ContactMessage {
  name: string;
  email: string;
  reason: string;
  message: string;
  lang: Lang;
}

export const canEmail = () => Boolean(process.env.BREVO_API_KEY);
const esc = (s: string) => s.replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);

const button = (href: string, label: string, main = false) =>
  `<tr><td style="padding-top:10px"><a href="${esc(href)}" style="display:block;padding:14px 20px;border-radius:12px;border:1px solid ${main ? "#2563eb" : "#cbd5e1"};background:${main ? "#2563eb" : "#ffffff"};color:${main ? "#ffffff" : "#0f172a"};font-size:16px;font-weight:700;text-align:center;text-decoration:none">${label}</a></td></tr>`;

/** Todo lo que recibe ya debe venir escapado */
const layout = (o: { lang: Lang; preview: string; title: string; body: string; footer: string }) => `<!doctype html><html lang="${o.lang}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="color-scheme" content="light"><title>Abraham Robledo</title></head>
<body style="margin:0;padding:0;background:#eff4fb;font-family:Inter,-apple-system,'Segoe UI',Roboto,Helvetica,Arial,sans-serif;color:#0f172a">
<div style="display:none;max-height:0;overflow:hidden">${o.preview}</div>
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#eff4fb"><tr><td align="center" style="padding:28px 14px">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:540px;background:#ffffff;border-radius:22px;overflow:hidden">
<tr><td style="background:#1d4ed8;background-image:linear-gradient(120deg,#1e3a8a,#2563eb 60%,#0891b2);padding:24px 28px"><table role="presentation" cellpadding="0" cellspacing="0"><tr>
<td><img src="${siteUrl}/apple-icon.png" width="44" height="44" alt="" style="display:block;border-radius:12px"></td>
<td style="padding-left:14px;color:#ffffff"><div style="font-size:19px;font-weight:800;letter-spacing:-0.3px">Abraham Robledo</div><div style="font-size:14px;color:#dbeafe">Full Stack Developer</div></td></tr></table></td></tr>
<tr><td style="padding:30px 28px"><h1 style="margin:0;font-size:26px;line-height:1.2;letter-spacing:-0.6px;font-weight:800">${o.title}</h1>${o.body}</td></tr>
<tr><td style="padding:18px 28px;border-top:1px solid #e2e8f0;font-size:13px;line-height:1.6;color:#64748b">${o.footer}</td></tr>
</table></td></tr></table></body></html>`;

/** Aviso para Abraham. "Responder" le contesta directo a quien escribió. */
export function ownerEmail(m: ContactMessage) {
  const row = (k: string, v: string) =>
    `<tr><td style="padding:10px 0;border-bottom:1px solid #e2e8f0;font-size:14px;color:#64748b;width:84px">${k}</td><td style="padding:10px 0;border-bottom:1px solid #e2e8f0;font-size:16px;font-weight:600">${v}</td></tr>`;
  const subject = `${m.reason}: ${m.name} te escribió`;
  return {
    to: OWNER,
    replyTo: { email: m.email, name: m.name },
    subject,
    tag: "portafolio-aviso",
    text: `${subject}\n\nNombre: ${m.name}\nCorreo: ${m.email}\nMotivo: ${m.reason}\nIdioma: ${m.lang}\n\n${m.message}`,
    html: layout({
      lang: "es",
      preview: esc(m.message.slice(0, 120)),
      title: "Tienes un mensaje nuevo",
      body: `<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="margin-top:16px">${row("Nombre", esc(m.name))}${row("Correo", esc(m.email))}${row("Motivo", esc(m.reason))}${row("Idioma", m.lang === "en" ? "Inglés" : "Español")}</table>
<div style="margin-top:20px;padding:18px 20px;background:#eff6ff;border-radius:14px;font-size:16px;line-height:1.6;white-space:pre-wrap;word-break:break-word">${esc(m.message)}</div>
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="margin-top:12px">${button(`mailto:${encodeURIComponent(m.email)}`, "Responder", true)}</table>`,
      footer: "Llegó desde el formulario de abrahamrobledo.dev.",
    }),
  };
}

/**
 * Confirmación para quien escribió. No repite su mensaje ni su nombre completo:
 * así nadie puede usar el formulario para mandar texto o enlaces a terceros.
 */
export function replyEmail(m: ContactMessage) {
  const t = (es: string, en: string) => (m.lang === "en" ? en : es);
  const first = m.name.split(/\s+/)[0];
  const hi = /^\p{L}[\p{L}'’-]{1,24}$/u.test(first) ? `, ${first}` : "";
  const cv = siteUrl + t(...cvFiles);
  const intro = t("Ya recibí tu mensaje y lo voy a leer personalmente. Te respondo a este correo lo antes posible.", "I got your message and will read it personally. I'll reply to this address as soon as possible.");
  const meanwhile = t("Mientras tanto, aquí tienes lo más útil:", "In the meantime, here is what you may find useful:");
  const title = t(`¡Gracias por escribirme${hi}!`, `Thanks for reaching out${hi}!`);
  return {
    to: { email: m.email },
    replyTo: OWNER,
    subject: t("Recibí tu mensaje · Abraham Robledo", "I got your message · Abraham Robledo"),
    tag: "portafolio-confirmacion",
    text: `${title}\n\n${intro}\n\n${meanwhile}\nCV: ${cv}\nLinkedIn: ${linkedinUrl}\nWhatsApp: ${whatsappUrl}\n\nAbraham Robledo\n${siteUrl}`,
    html: layout({
      lang: m.lang,
      preview: esc(intro),
      title: esc(title),
      body: `<p style="margin:14px 0 0;font-size:16px;line-height:1.65;color:#475569">${intro}</p><p style="margin:18px 0 4px;font-size:16px;line-height:1.65;color:#475569">${meanwhile}</p>
<table role="presentation" width="100%" cellpadding="0" cellspacing="0">${button(cv, t("Descargar mi CV", "Download my résumé"), true)}${button(`${siteUrl}${m.lang === "en" ? "/en" : "/"}#proyectos`, t("Ver mis proyectos", "See my projects"))}${button(linkedinUrl, "LinkedIn")}${button(whatsappUrl, "WhatsApp")}</table>`,
      footer: t("Recibes este correo porque alguien escribió esta dirección en el formulario de abrahamrobledo.dev. Si no fuiste tú, ignóralo.", "You are receiving this because someone entered this address in the form at abrahamrobledo.dev. If it wasn't you, please ignore it."),
    }),
  };
}

export async function sendEmail(m: ReturnType<typeof ownerEmail> | ReturnType<typeof replyEmail>) {
  const res = await fetch("https://api.brevo.com/v3/smtp/email", {
    method: "POST",
    headers: { "api-key": process.env.BREVO_API_KEY!, "Content-Type": "application/json", Accept: "application/json" },
    body: JSON.stringify({ sender: SENDER, replyTo: m.replyTo, to: [m.to], subject: m.subject, htmlContent: m.html, textContent: m.text, tags: [m.tag] }),
    signal: AbortSignal.timeout(10000),
    cache: "no-store",
  });
  if (!res.ok) throw new Error(`Brevo respondió ${res.status}`);
}
