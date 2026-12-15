#!/bin/bash
# Keep this script in the hosting account's home, outside www.
set -euo pipefail
export PATH="/usr/local/bin:/usr/bin:/bin:$PATH"
export GIT_TERMINAL_PROMPT=0
cd "$(dirname "$0")"
base=$PWD
site="$base/www/citykeytlt.ru"
state="$base/.citykey-deploy"
repo="$state/site.git"
test -d "$site" && test ! -L "$site"
umask 077
mkdir -p "$state"
exec 9>"$state/lock"
flock -n 9 || exit 0
exec >"$state/last-run.log" 2>&1
date -u
if [[ ! -f "$repo/HEAD" ]]; then git init --bare "$repo"; fi
git -C "$repo" fetch --no-tags --depth=1 https://github.com/Lazybon/citykey.git refs/heads/regru
version=$(git -C "$repo" rev-parse FETCH_HEAD)
echo "$version"
if [[ -f "$state/current" && $(cat "$state/current") == "$version" &&
      -s "$site/robots.txt" && -s "$site/sitemap.xml" ]]; then exit 0; fi
stage=$(mktemp -d "$state/release.XXXXXXXX")
trap 'rm -rf -- "$stage"' EXIT
git -C "$repo" archive "$version" | tar -xf - -C "$stage"
cd "$stage"
files=(assets/*.css assets/*.js logo.png robots.txt sitemap.xml api/leads.php index.html)
for path in "${files[@]}"; do
  test -f "$path" && test -s "$path" || exit 1
done
[[ -z $(find . -type l -print -quit) ]]
[[ ! -L "$site/api" && ! -L "$site/assets" ]]
if [[ ! -f "$state/current" && -f "$site/index.html" && ! -e "$state/initial.html" ]]; then
  cp "$site/index.html" "$state/initial.html"
fi
mkdir -p -m 755 "$site/assets" "$site/api"
# Keep the old hashed assets for visitors who already loaded the page.
for path in "${files[@]}"; do
  chmod 644 "$path"
  mv -f "$path" "$site/$path"
done
printf '%s\n' "$version" > "$state/current"
echo "Published"
