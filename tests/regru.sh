#!/usr/bin/env bash
set -euo pipefail

php -l dist/api/leads.php
node tests/metadata.mjs
php -r 'exit(extension_loaded("curl") ? 0 : 1);'
test -f dist/index.html
test -s dist/logo.png
test -z "$(find dist -name '.env*' -o -name 'telegram.json')"

# Use a clean root so tests never read a real bot configuration.
root=$(mktemp -d)
cp -R dist "$root/site"
php -S 127.0.0.1:18080 -t "$root/site" >"$root/php.log" 2>&1 &
server=$!
trap 'kill "$server" 2>/dev/null || true' EXIT
base=http://127.0.0.1:18080
curl -fsS --retry 4 --retry-connrefused "$base/" -o "$root/page"
cmp dist/index.html "$root/page"

check() {
  local expected="$1" status
  shift
  status=$(curl -sS -o "$root/result" -w '%{http_code}' "$@" "$base/api/leads.php")
  if [[ "$status" != "$expected" ]] || ! grep -Fxq '{"ok":false}' "$root/result"; then
    echo "Expected HTTP $expected, got $status"
    cat "$root/php.log"
    exit 1
  fi
}
check 405
check 415 -d '{}'
check 403 -H 'Sec-Fetch-Site: cross-site' --json '{}'
check 403 -H 'Origin: https://example.invalid' --json '{}'
check 400 -H 'Origin: https://citykeytlt.ru' --json '{}'
check 400 -H 'Origin: https://www.citykeytlt.ru' --json '{}'
check 400 --json '{"name":"Test\u0007Name","phone":"70000000000"}'
check 400 --json '{'
check 400 --json '{"name":"Test","phone":"123"}'
check 400 --json '{"name":"Test","phone":"+7999123456"}'
check 400 --json '{"name":"Test","phone":"8999123456"}'
check 503 --json '{"name":"Test","phone":"89991234567"}'
check 503 --json '{"name":"Test","phone":"9991234567"}'
check 400 --json '{"name":"Test","phone":"70000000000","website":"spam"}'
check 413 --json "$(printf '%08200d' 0)"
check 503 --json '{"name":"Тест","phone":"+7 (000) 000-00-00","message":"Ключ"}'

# Exercise the real pull script against a local release, without a hosting credential.
cp hosting/update-citykey.sh "$root/"
mkdir -p "$root/www/citykeytlt.ru"
echo original > "$root/www/citykeytlt.ru/index.html"
git init -q -b regru "$root/site"
git -C "$root/site" add .
git -C "$root/site" -c user.email=ci@example.org -c user.name=CI commit -qm test
export GIT_CONFIG_GLOBAL="$root/test-gitconfig"
git config --file "$GIT_CONFIG_GLOBAL" url."file://$root/site".insteadOf https://github.com/Lazybon/citykey.git
for run in 1 2; do
  bash "$root/update-citykey.sh" || { cat "$root/.citykey-deploy/last-run.log"; exit 1; }
  cmp "$root/www/citykeytlt.ru/index.html" dist/index.html
  cmp "$root/www/citykeytlt.ru/robots.txt" dist/robots.txt
  cmp "$root/www/citykeytlt.ru/sitemap.xml" dist/sitemap.xml
  cmp "$root/www/citykeytlt.ru/api/leads.php" dist/api/leads.php
  grep -Fxq original "$root/.citykey-deploy/initial.html"
done
