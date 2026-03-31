#!/bin/bash
set -euo pipefail

# ============================================
# 02 - Setup ngrok se static domain
# ============================================
# Spusteni: chmod +x 02-setup-ngrok.sh && ./02-setup-ngrok.sh

SCRIPT_DIR="$(cd "$(dirname "$0")" && pwd)"

# Nacti .env
if [[ -f "$SCRIPT_DIR/.env" ]]; then
    set -a
    source "$SCRIPT_DIR/.env"
    set +a
else
    echo "CHYBA: .env soubor nenalezen. Zkopiruj .env.template jako .env a vyplni."
    exit 1
fi

echo "=== ngrok Setup ==="
echo ""

# --- 1. Autentizace ngrok ---
echo "[1/4] Nastaveni ngrok authtoken..."
ngrok config add-authtoken "$NGROK_AUTHTOKEN"

# --- 2. Zkopirovat ngrok konfiguraci ---
echo "[2/4] Konfigurace ngrok tunnel..."
NGROK_CONFIG_DIR="$HOME/.config/ngrok"
mkdir -p "$NGROK_CONFIG_DIR"

# Zapsat konfiguraci (prida tunnel definici)
cat > "$NGROK_CONFIG_DIR/ngrok.yml" <<EOF
version: "3"
authtoken: ${NGROK_AUTHTOKEN}
tunnels:
  openclaw:
    proto: http
    addr: ${OPENCLAW_GATEWAY_PORT:-18789}
    domain: ${NGROK_STATIC_DOMAIN}
EOF

echo "   Konfigurace zapsana do $NGROK_CONFIG_DIR/ngrok.yml"

# --- 3. Test ngrok ---
echo "[3/4] Testovaci spusteni ngrok (5 sekund)..."
ngrok start openclaw &
NGROK_PID=$!
sleep 5
kill $NGROK_PID 2>/dev/null || true

echo "   ngrok tunnel test OK"

# --- 4. Instalace jako launchd service ---
echo "[4/4] Instalace ngrok jako launchd daemon..."
PLIST_PATH="$HOME/Library/LaunchAgents/com.ngrok.openclaw.plist"

cat > "$PLIST_PATH" <<EOF
<?xml version="1.0" encoding="UTF-8"?>
<!DOCTYPE plist PUBLIC "-//Apple//DTD PLIST 1.0//EN" "http://www.apple.com/DTDs/PropertyList-1.0.dtd">
<plist version="1.0">
<dict>
    <key>Label</key>
    <string>com.ngrok.openclaw</string>
    <key>ProgramArguments</key>
    <array>
        <string>$(which ngrok)</string>
        <string>start</string>
        <string>openclaw</string>
    </array>
    <key>RunAtLoad</key>
    <true/>
    <key>KeepAlive</key>
    <true/>
    <key>StandardOutPath</key>
    <string>${HOME}/.openclaw/logs/ngrok-stdout.log</string>
    <key>StandardErrorPath</key>
    <string>${HOME}/.openclaw/logs/ngrok-stderr.log</string>
</dict>
</plist>
EOF

mkdir -p ~/.openclaw/logs
launchctl load "$PLIST_PATH"

echo ""
echo "=== ngrok Setup dokoncen ==="
echo ""
echo "ngrok tunnel bezi na: https://${NGROK_STATIC_DOMAIN}"
echo "Tuto URL pouzij v kroku 03 pro ElevenLabs."
echo ""
echo "Uzitecne prikazy:"
echo "  launchctl start com.ngrok.openclaw   # Start"
echo "  launchctl stop com.ngrok.openclaw    # Stop"
echo "  ngrok status                          # Status"
