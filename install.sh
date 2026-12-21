#!/bin/sh
set -eu
cd "$(dirname "$0")"
umask 077
mountpoint -q /data || { echo 'Missing /data mount'; exit 1; }
store=/data/shadowx-store
mkdir -p "$store"
chmod 700 "$store"
if [ ! -f "$store/admin.key" ]; then
  node -p "require('node:crypto').randomBytes(32).toString('hex')" > "$store/admin.key"
fi
export LOCAL_UID="$(id -u)" LOCAL_GID="$(id -g)"
docker compose up -d --force-recreate
for attempt in $(seq 1 25); do
  if curl -fsS http://127.0.0.1:3100/ -H 'Content-Type: application/json' -d '{"action":"content"}' >/dev/null; then
    echo 'Ready. Publish port 3100 as private only.'
    exit 0
  fi
  sleep 1
done
docker compose logs --tail 12
exit 1
