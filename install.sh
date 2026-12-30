#!/bin/bash
# Builds (or pulls) the image on this server and starts it. Run it again to update.
# Different port:  PORT=9090 bash install.sh
# Use the image GitHub built instead:  IMAGE=ghcr.io/YOU/time-atlas:latest bash install.sh
set -euo pipefail
cd "$(dirname "$0")"
NAME=time-atlas
PORT="${PORT:-8789}"
[[ "$PORT" =~ ^[0-9]+$ ]] || { echo "PORT must be a number."; exit 1; }

if [ -n "${IMAGE:-}" ]; then
  docker pull "$IMAGE"
else
  IMAGE="$NAME:latest"
  echo "Building the image..."
  docker build -t "$IMAGE" .
fi

# Only ever replaces the container called time-atlas
OLD=""
if docker container inspect "$NAME" >/dev/null 2>&1; then
  OLD="$NAME-old"
  # Left behind if an earlier run was interrupted
  docker rm -f "$OLD" >/dev/null 2>&1 || true
  docker stop "$NAME" >/dev/null
  docker rename "$NAME" "$OLD"
fi

start() {
  docker run -d --name "$NAME" --restart unless-stopped -p "$PORT:80" \
    --label net.unraid.docker.managed=dockerman \
    --label "net.unraid.docker.webui=http://[IP]:[PORT:80]/" \
    --label "net.unraid.docker.icon=http://localhost:$PORT/icon.png" \
    "$IMAGE" >/dev/null || return 1
  # Only call it ready once the page really answers
  for _ in $(seq 20); do
    docker exec "$NAME" wget -qO- http://127.0.0.1/healthz >/dev/null 2>&1 && return 0
    sleep 1
  done
  docker logs --tail 5 "$NAME" || true
  return 1
}

if ! start; then
  docker rm -f "$NAME" >/dev/null 2>&1 || true
  if [ -n "$OLD" ]; then docker rename "$OLD" "$NAME"; docker start "$NAME" >/dev/null; echo "Put the previous version back."; fi
  echo "Could not start. If port $PORT is in use, try: PORT=9090 bash install.sh"
  exit 1
fi
[ -z "$OLD" ] || docker rm "$OLD" >/dev/null

# Unraid keeps its container templates here; this makes Edit work in the Docker tab
T="${TEMPLATES:-/boot/config/plugins/dockerMan/templates-user}"
if [ -d "$T" ]; then
  sed -e "s#localhost:8789#localhost:$PORT#" -e "s#<Repository>.*</Repository>#<Repository>$IMAGE</Repository>#" -e "s#>8789</Config>#>$PORT</Config>#" unraid/my-time-atlas.xml > "$T/my-time-atlas.xml"
  echo "Added to the Unraid Docker tab."
fi
IP=$(hostname -I 2>/dev/null | awk '{print $1}' || true)
echo "Ready: http://${IP:-your-server}:$PORT"
