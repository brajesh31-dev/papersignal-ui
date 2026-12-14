#!/usr/bin/env bash
set -euo pipefail
cd "$(dirname "$0")/.."
chrome="${CHROME:-$(command -v chromium || command -v google-chrome || true)}"
if [[ -z "$chrome" ]]; then echo 'Chromium is required (set CHROME)' >&2; exit 1; fi
tmp=$(mktemp -d)
trap 'rm -rf "$tmp"' EXIT
flags=(--headless --disable-gpu --no-sandbox --no-first-run --allow-file-access-from-files --virtual-time-budget=1000 --user-data-dir="$tmp/chromium")
"$chrome" "${flags[@]}" --dump-dom "file://$PWD/tests/browser.html" >"$tmp/report" 2>"$tmp/errors"
grep -q 'data-test="passed"' "$tmp/report" || { cat "$tmp/report"; exit 1; }
"$chrome" "${flags[@]}" --force-prefers-reduced-motion=reduce --dump-dom "file://$PWD/tests/browser.html" >"$tmp/report" 2>"$tmp/errors"
grep -q 'data-test="passed"' "$tmp/report" || { cat "$tmp/report"; exit 1; }
"$chrome" "${flags[@]}" --dump-dom "file://$PWD/index.html?component=stamp#stamp" >"$tmp/report" 2>"$tmp/errors"
grep -q 'class="isolated"' "$tmp/report"
grep -q 'Back to all components' "$tmp/report"
echo 'Six interactions, reduced motion and isolated gallery route passed'
"$chrome" "${flags[@]}" --dump-dom "file://$PWD/tests/isolated.html" >"$tmp/report" 2>"$tmp/errors"
grep -q 'data-standalone="pass"' "$tmp/report" || { cat "$tmp/report"; exit 1; }
echo 'Seven isolated routes register exactly one element each'
