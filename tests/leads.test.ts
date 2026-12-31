import assert from 'node:assert/strict';
import { afterEach, beforeEach, test } from 'node:test';
import leads from '../api/leads.ts';

const lead = { name: ' Анна ', phone: '+7 (000) 000-00-00', message: 'Ключ <A> & B' };
const env = { ...process.env };

beforeEach(() => {
  process.env = { ...env, TELEGRAM_BOT_TOKEN: '123:fake', TELEGRAM_CHAT_ID: '123456' };
});
afterEach(() => { process.env = env; });

function submit(data: unknown, headers: Record<string, string> = {}) {
  return leads.fetch(new Request('https://citykey.test/api/leads', {
    method: 'POST',
    headers: { 'content-type': 'application/json', ...headers },
    body: typeof data === 'string' ? data : JSON.stringify(data),
  }));
}

test('sends plain text to the configured chat only and returns no customer data', async t => {
  const send = t.mock.method(globalThis, 'fetch', async (url: string, init: RequestInit) => {
    assert.equal(url, 'https://api.telegram.org/bot123:fake/sendMessage');
    assert.equal(init.method, 'POST');
    const payload = JSON.parse(String(init.body));
    assert.equal(payload.chat_id, '123456');
    assert.equal(payload.parse_mode, undefined);
    assert.equal(payload.link_preview_options.is_disabled, true);
    assert.ok(payload.text.includes('Имя: Анна\n'));
    assert.ok(payload.text.includes('Телефон: +70000000000'));
    assert.ok(payload.text.includes(lead.message));
    return Response.json({ ok: true, result: { message_id: 1 } });
  });
  const response = await submit({ ...lead, chat_id: '999', website: '' });
  assert.equal(send.mock.callCount(), 1);
  assert.equal(response.status, 200);
  assert.deepEqual(await response.json(), { ok: true });
});

test('rejects invalid requests before calling Telegram', async t => {
  const send = t.mock.method(globalThis, 'fetch', () => Response.error());
  assert.equal((await leads.fetch(new Request('https://citykey.test/api/leads'))).status, 405);
  assert.equal((await submit(lead, { 'content-type': 'text/plain' })).status, 415);
  assert.equal((await submit(lead, { 'sec-fetch-site': 'cross-site' })).status, 403);
  assert.equal((await submit('a'.repeat(8193))).status, 413);
  for (const data of ['{', {}, { name: '  ' }, { phone: '123' }, { phone: '+7999123456' }, { phone: '8999123456' }, { phone: 'x70000000000' },
    { message: 'a'.repeat(1001) }, { website: 'spam' }]) {
    const invalid = typeof data === 'string' || !Object.keys(data).length ? data : { ...lead, ...data };
    assert.equal((await submit(invalid)).status, 400);
  }
  process.env.TELEGRAM_CHAT_ID = '-100123';
  assert.equal((await submit(lead)).status, 503);
  process.env.TELEGRAM_CHAT_ID = '123456';
  delete process.env.TELEGRAM_BOT_TOKEN;
  assert.equal((await submit(lead)).status, 503);
  assert.equal(send.mock.callCount(), 0);
});

test('handles rejection, Telegram limits, network errors and malformed responses', async t => {
  const send = t.mock.method(globalThis, 'fetch', async () => {
    throw new Error('network error with secret');
  });
  for (const [response, status] of [
    [Response.json({ ok: false, description: 'secret' }), 502],
    [new Response('bad response'), 502],
    [new Response(null, { status: 403 }), 502],
    [new Response(null, { status: 429 }), 429],
    [null, 502],
  ] as const) {
    if (response) send.mock.mockImplementationOnce(async () => response);
    const result = await submit(lead);
    assert.equal(result.status, status);
    assert.deepEqual(await result.json(), { ok: false });
  }
});

test('throttles repeated submissions from the same IP only', async t => {
  const send = t.mock.method(globalThis, 'fetch', async () => Response.json({ ok: true }));
  const post = (ip: string) => submit({ name: 'Иван', phone: '80000000000' }, { 'x-vercel-forwarded-for': ip });
  for (let i = 0; i < 5; i++) assert.equal((await post('192.0.2.1')).status, 200);
  assert.equal((await post('192.0.2.1')).status, 429);
  assert.equal((await post('192.0.2.2')).status, 200);
  assert.equal(send.mock.callCount(), 6);
});
