import { z } from 'zod';
import { normalizePhone } from '../src/lib/phone.ts';

const leadSchema = z.object({
  name: z.string().trim().min(1).max(80).regex(/^[^\r\n]+$/),
  phone: z.string().trim().max(32).transform(normalizePhone).pipe(z.string().min(1)),
  message: z.string().trim().max(1000).default(''),
  website: z.literal('').optional(),
});

// Best effort per warm instance. Other instances have their own counters.
const attempts = new Map<string, number>();
let windowEnd = 0;
function rateLimited(ip: string | null) {
  if (!ip) return false;
  const now = Date.now();
  if (now >= windowEnd) {
    attempts.clear();
    windowEnd = now + 60_000;
  }
  const count = attempts.get(ip) ?? 0;
  if (count >= 5) return true;
  attempts.set(ip, count + 1);
  return false;
}

function failure(status: number, headers?: Record<string, string>) {
  return Response.json({ ok: false }, { status, headers });
}

export default {
  async fetch(request: Request): Promise<Response> {
    if (request.method !== 'POST') return failure(405, { Allow: 'POST' });
    if (request.headers.get('sec-fetch-site') === 'cross-site') return failure(403);
    if (request.headers.get('content-type')?.split(';')[0].trim() !== 'application/json') {
      return failure(415);
    }
    if (Number(request.headers.get('content-length')) > 8192) return failure(413);
    const body = await request.text();
    if (Buffer.byteLength(body) > 8192) return failure(413);

    let payload: unknown;
    try {
      payload = JSON.parse(body);
    } catch {
      return failure(400);
    }
    const lead = leadSchema.safeParse(payload);
    if (!lead.success) return failure(400);

    const token = process.env.TELEGRAM_BOT_TOKEN?.trim();
    const chatId = process.env.TELEGRAM_CHAT_ID?.trim();
    // Private chats only. Groups and channels use negative IDs.
    if (!token || !chatId || !/^[1-9]\d*$/.test(chatId)) return failure(503);
    if (rateLimited(request.headers.get('x-vercel-forwarded-for'))) return failure(429);

    const { name, phone, message } = lead.data;
    const text = [
      'Новая заявка с сайта City Key',
      `Имя: ${name}`,
      `Телефон: ${phone}`,
      ...(message ? ['Комментарий клиента:', message] : []),
    ].join('\n');

    try {
      const response = await fetch(`https://api.telegram.org/bot${token}/sendMessage`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          chat_id: chatId,
          text,
          link_preview_options: { is_disabled: true },
        }),
        signal: AbortSignal.timeout(8000),
        redirect: 'error',
      });
      if (response.status === 429) return failure(429);
      if (!response.ok) return failure(502);
      const sent = z.object({ ok: z.literal(true) }).safeParse(await response.json());
      if (!sent.success) return failure(502);
      return Response.json({ ok: true });
    } catch {
      // Never log the Telegram URL (token) or the request body (customer data).
      return failure(502);
    }
  },
};
