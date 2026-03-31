#!/bin/bash
set -euo pipefail

# ============================================
# 04 - Start vsech sluzeb
# ============================================
# Spusti OpenClaw gateway + ngrok tunnel
# Spusteni: chmod +x 04-start-all.sh && ./04-start-all.sh

SCRIPT_DIR="$(cd "$(dirname "$0")" && pwd)"

# Nacti .env
if [[ -f "$SCRIPT_DIR/.env" ]]; then
    set -a
    source "$SCRIPT_DIR/.env"
    set +a
fi

echo "=== Spousteni OpenClaw + ngrok ==="
echo ""

# --- 1. Zkontrolovat jestli uz bezi ---
echo "[1/4] Kontrola bezicich sluzeb..."

if pgrep -f "openclaw gateway" > /dev/null 2>&1; then
    echo "   OpenClaw gateway uz bezi"
else
    echo "   OpenClaw gateway nebezi - spoustim..."
fi

if pgrep -f "ngrok" > /dev/null 2>&1; then
    echo "   ngrok uz bezi"
else
    echo "   ngrok nebezi - spoustim..."
fi

# --- 2. Zkopirovat konfiguraci ---
echo "[2/4] Aktualizace konfigurace..."

# Substituovat env vars v openclaw.json a zkopirovat
if [[ -f "$SCRIPT_DIR/openclaw.json" ]]; then
    # Jednoducha substituce env vars
    envsubst < "$SCRIPT_DIR/openclaw.json" > ~/.openclaw/openclaw.json 2>/dev/null || \
        cp "$SCRIPT_DIR/openclaw.json" ~/.openclaw/openclaw.json
    echo "   openclaw.json -> ~/.openclaw/openclaw.json"
fi

# --- 3. Spustit ngrok ---
echo "[3/4] Spousteni ngrok tunnel..."

if ! pgrep -f "ngrok" > /dev/null 2>&1; then
    # Spustit ngrok na pozadi
    nohup ngrok start openclaw > ~/.openclaw/logs/ngrok.log 2>&1 &
    sleep 3
    echo "   ngrok spusten - https://${NGROK_STATIC_DOMAIN}"
else
    echo "   ngrok uz bezi"
fi

# --- 4. Spustit/restartovat OpenClaw gateway ---
echo "[4/4] Spousteni OpenClaw gateway..."

if ! pgrep -f "openclaw gateway" > /dev/null 2>&1; then
    # Zkusit launchd daemon
    if launchctl list | grep -q "com.openclaw.gateway" 2>/dev/null; then
        launchctl start com.openclaw.gateway
        echo "   OpenClaw gateway spusten pres launchd"
    else
        # Rucni spusteni
        nohup openclaw gateway --port "${OPENCLAW_GATEWAY_PORT:-18789}" > ~/.openclaw/logs/gateway.log 2>&1 &
        echo "   OpenClaw gateway spusten na portu ${OPENCLAW_GATEWAY_PORT:-18789}"
    fi
else
    echo "   OpenClaw gateway uz bezi"
fi

sleep 2

echo ""
echo "=== Vsechny sluzby spusteny ==="
echo ""
echo "Prehled:"
echo "  OpenClaw dashboard: http://127.0.0.1:${OPENCLAW_GATEWAY_PORT:-18789}/"
echo "  ngrok tunnel:       https://${NGROK_STATIC_DOMAIN:-nebyl-nastaven}"
echo "  Telefon:            ${TWILIO_PHONE_NUMBER:-nebyl-nastaven}"
echo ""
echo "Kontrola stavu:"
echo "  openclaw gateway status"
echo "  curl -s http://127.0.0.1:${OPENCLAW_GATEWAY_PORT:-18789}/health"
echo ""
echo "Logy:"
echo "  tail -f ~/.openclaw/logs/gateway.log"
echo "  tail -f ~/.openclaw/logs/ngrok.log"
