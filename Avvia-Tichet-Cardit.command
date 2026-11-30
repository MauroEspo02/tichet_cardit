#!/bin/sh
cd "$(dirname "$0")"
if ! command -v node >/dev/null 2>&1; then echo 'Installa Node.js 22 LTS da https://nodejs.org/ e riprova.'; exit 1; fi
(sleep 2; open http://localhost:8080/board) &
node server/local.mjs
