/*
 * Vercel serverless function: receives the contact form and sends it by email with Resend.
 * Environment variables (Vercel project settings):
 * - RESEND_API_KEY: Resend API key.
 * - CONTACT_TO: inbox that receives the ideas (e.g. hola@polpo.studio).
 * - CONTACT_FROM: verified sender in Resend (e.g. "Polpo Studio <ideas@polpo.studio>").
 */

type IdeaPayload = {
  name?: unknown;
  company?: unknown;
  project?: unknown;
  budget?: unknown;
  launch?: unknown;
  email?: unknown;
  language?: unknown;
  sentence?: unknown;
  privacyAcceptedAt?: unknown;
  // Honeypot: real visitors never fill it.
  website?: unknown;
};

const MAX_LENGTH = 300;
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const text = (value: unknown) => (typeof value === 'string' ? value.trim().slice(0, MAX_LENGTH) : '');

const json = (body: Record<string, unknown>, status = 200) =>
  new Response(JSON.stringify(body), { status, headers: { 'Content-Type': 'application/json' } });

export async function POST(request: Request) {
  const { RESEND_API_KEY, CONTACT_TO, CONTACT_FROM } = process.env;

  if (!RESEND_API_KEY || !CONTACT_TO || !CONTACT_FROM) {
    return json({ ok: false, error: 'not_configured' }, 500);
  }

  let payload: IdeaPayload;

  try {
    payload = (await request.json()) as IdeaPayload;
  } catch {
    return json({ ok: false, error: 'invalid_body' }, 400);
  }

  // Bots that fill the honeypot get a normal-looking answer and nothing is sent.
  if (text(payload.website)) {
    return json({ ok: true });
  }

  const idea = {
    name: text(payload.name),
    company: text(payload.company),
    project: text(payload.project),
    budget: text(payload.budget),
    launch: text(payload.launch),
    email: text(payload.email),
    language: text(payload.language) || 'es',
    privacyAcceptedAt: text(payload.privacyAcceptedAt),
    sentence: typeof payload.sentence === 'string' ? payload.sentence.trim().slice(0, 1500) : '',
  };

  // The form only sends after the data policy checkbox is ticked; keep a record of when.
  if (!idea.name || !idea.project || !EMAIL_PATTERN.test(idea.email) || !idea.privacyAcceptedAt) {
    return json({ ok: false, error: 'invalid_fields' }, 400);
  }

  const lines = [
    idea.sentence,
    '',
    `Nombre: ${idea.name}`,
    `Empresa o proyecto: ${idea.company || '—'}`,
    `Quiere: ${idea.project}`,
    `Presupuesto: ${idea.budget || '—'}`,
    `Lanzamiento: ${idea.launch || '—'}`,
    `Correo: ${idea.email}`,
    `Idioma: ${idea.language}`,
    `Aceptó la política de datos: ${idea.privacyAcceptedAt} (navegador) · ${new Date().toISOString()} (servidor)`,
  ];

  const response = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: { Authorization: `Bearer ${RESEND_API_KEY}`, 'Content-Type': 'application/json' },
    body: JSON.stringify({
      from: CONTACT_FROM,
      to: [CONTACT_TO],
      reply_to: idea.email,
      subject: `Nueva idea: ${idea.project} — ${idea.name}`,
      text: lines.join('\n'),
    }),
  });

  if (!response.ok) {
    return json({ ok: false, error: 'send_failed' }, 502);
  }

  return json({ ok: true });
}
