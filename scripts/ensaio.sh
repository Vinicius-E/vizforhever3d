#!/bin/bash
# Ensaio local: sobe a pasta site/ no emulador do Cloudflare Pages e roda o teste de saúde.
# Requisitos: Node 20+, Python 3.12+, playwright (pip install playwright && playwright install chromium)
set -e
cd "$(dirname "$0")/.."
npx --yes wrangler@4 pages dev site --port 8788 --ip 127.0.0.1 >/tmp/wrangler.log 2>&1 &
PID=$!; trap "kill $PID" EXIT
for i in $(seq 1 40); do curl -s -o /dev/null http://127.0.0.1:8788/ && break; sleep 1; done
python3 scripts/health.py http://127.0.0.1:8788
