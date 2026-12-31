<?php
declare(strict_types=1);

ini_set('display_errors', '0');
header('Content-Type: application/json; charset=utf-8');
header('Cache-Control: no-store');
header('X-Content-Type-Options: nosniff');
header('X-Robots-Tag: noindex');
header("Content-Security-Policy: default-src 'none'; frame-ancestors 'none'");

function respond(int $status): void
{
    http_response_code($status);
    echo json_encode(['ok' => $status === 200]);
    exit;
}

// Shared by PHP workers. Keep only this minute's hashed addresses, never form data.
function reserveAttempt(string $directory): bool
{
    $file = fopen($directory . '/attempts.json', 'c+');
    if (!$file || !flock($file, LOCK_EX)) {
        respond(503);
    }
    $minute = intdiv(time(), 60);
    $state = json_decode(stream_get_contents($file), true);
    if (($state['minute'] ?? null) !== $minute) {
        $state = ['minute' => $minute, 'counts' => []];
    }
    $ip = hash('sha256', $_SERVER['REMOTE_ADDR']);
    $count = $state['counts'][$ip] ?? 0;
    if ($count >= 5) {
        fclose($file);
        return false;
    }
    $state['counts'][$ip] = $count + 1;
    $json = json_encode($state);
    if (!rewind($file) || !ftruncate($file, 0) || fwrite($file, $json) !== strlen($json)) {
        respond(503);
    }
    fclose($file);
    return true;
}

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    header('Allow: POST');
    respond(405);
}
$origin = $_SERVER['HTTP_ORIGIN'] ?? null;
if (($_SERVER['HTTP_SEC_FETCH_SITE'] ?? '') === 'cross-site'
    || ($origin !== null && !in_array($origin, ['https://citykeytlt.ru', 'https://www.citykeytlt.ru'], true))) {
    respond(403);
}
if (trim(explode(';', $_SERVER['CONTENT_TYPE'] ?? '')[0]) !== 'application/json') {
    respond(415);
}
$body = file_get_contents('php://input', false, null, 0, 8193);
if (strlen($body) > 8192) {
    respond(413);
}
$data = json_decode($body);
if (!is_object($data) || !is_string($data->name ?? null) || !is_string($data->phone ?? null)
    || (property_exists($data, 'message') && !is_string($data->message))
    || (property_exists($data, 'website') && $data->website !== '')) {
    respond(400);
}
$name = trim($data->name);
$phone = preg_replace('/[\s()\-‐‑–]/u', '', $data->phone);
if (preg_match('/\A[78]([0-9]{10})\z/', $phone, $matches)) {
    $phone = '+7' . $matches[1];
} elseif (preg_match('/\A[1-69][0-9]{9}\z/', $phone)) {
    $phone = '+7' . $phone;
}
$message = trim($data->message ?? '');
if (!preg_match('/\A[^\p{Cc}\p{Zl}\p{Zp}]{1,80}\z/u', $name) || !preg_match('/\S/u', $name)
    || strlen($data->phone) > 96 || !preg_match('/\A\+(?:7[0-9]{10}|[1-689][0-9]{9,14})\z/', $phone)
    || !preg_match('/\A.{0,1000}\z/us', $message)) {
    respond(400);
}

// This directory is a sibling of the document root, never part of the release.
$private = dirname(__DIR__, 2) . '/.citykeytlt.ru';
$path = $private . '/telegram.json';
if (!is_readable($path) || !extension_loaded('curl')) {
    respond(503);
}
$config = json_decode(file_get_contents($path), true);
$token = $config['TELEGRAM_BOT_TOKEN'] ?? '';
$chat = $config['TELEGRAM_CHAT_ID'] ?? '';
if (!is_string($token) || !preg_match('/\A\d+:[A-Za-z0-9_-]+\z/', $token)
    || !is_string($chat) || !preg_match('/\A[1-9]\d*\z/', $chat)) {
    respond(503);
}
if (!reserveAttempt($private)) {
    respond(429);
}

$text = "Новая заявка с сайта City Key\nИмя: $name\nТелефон: $phone";
if ($message !== '') {
    $text .= "\nКомментарий клиента:\n$message";
}
$request = curl_init("https://api.telegram.org/bot$token/sendMessage");
curl_setopt_array($request, [
    CURLOPT_POST => true,
    CURLOPT_HTTPHEADER => ['Content-Type: application/json'],
    CURLOPT_POSTFIELDS => json_encode([
        'chat_id' => $chat,
        'text' => $text,
        'link_preview_options' => ['is_disabled' => true],
    ]),
    CURLOPT_CONNECTTIMEOUT => 3,
    CURLOPT_TIMEOUT => 8,
    CURLOPT_RETURNTRANSFER => true,
]);
$result = curl_exec($request);
$status = curl_getinfo($request, CURLINFO_HTTP_CODE);
if ($status === 429) {
    respond(429);
}
if ($status !== 200 || !is_string($result) || (json_decode($result)->ok ?? false) !== true) {
    respond(502);
}
respond(200);
