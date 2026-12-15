// One-time setup for a new bot. Never print tokens, updates or message text.
import { readFile, writeFile } from 'node:fs/promises';

const marker = process.argv[2];
const token = process.env.TELEGRAM_BOT_TOKEN?.trim();
function fail(message) {
  console.error(message);
  process.exit(1);
}

if (!token || !/^\d+:[A-Za-z0-9_-]+$/.test(token)) {
  fail('Укажите токен нового бота в .env.local.');
}
if (!marker || !/^[A-Za-z0-9_-]{8,64}$/.test(marker)) {
  fail('Передайте уникальную метку из команды /start длиной от 8 до 64 символов.');
}
const config = await readFile('.env.local', 'utf8');
if (!/^TELEGRAM_CHAT_ID=[ \t]*$/m.test(config) || process.env.TELEGRAM_CHAT_ID) {
  fail('Для привязки нужна пустая строка TELEGRAM_CHAT_ID= в .env.local.');
}

let updates;
try {
  const response = await fetch(`https://api.telegram.org/bot${token}/getUpdates`, {
    method: 'POST', signal: AbortSignal.timeout(10000), redirect: 'error',
  });
  if (!response.ok) fail(`Telegram вернул HTTP ${response.status}. Проверьте токен и настройки бота.`);
  updates = await response.json();
} catch {
  fail('Не удалось получить ответ Telegram.');
}
if (!updates?.ok || !Array.isArray(updates.result)) fail('Не удалось проверить чат.');
const matches = new Set();
for (const { message } of updates.result) {
  if (message?.chat?.type === 'private' && message.chat.id === message.from?.id &&
      !message.from?.is_bot && message.text === `/start ${marker}`) {
    matches.add(message.chat.id);
  }
}
if (matches.size !== 1) fail('Нужен один личный чат с указанной командой. Проверьте метку.');
const [id] = matches;
if (!Number.isSafeInteger(id) || id <= 0) fail('Не удалось подтвердить личный чат.');
await writeFile('.env.local', config.replace(/^TELEGRAM_CHAT_ID=[ \t]*$/m, `TELEGRAM_CHAT_ID=${id}`));
console.log('Личный чат подтверждён. TELEGRAM_CHAT_ID сохранён в .env.local.');
