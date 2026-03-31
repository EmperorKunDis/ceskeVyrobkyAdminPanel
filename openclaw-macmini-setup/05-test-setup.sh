#!/bin/bash
set -euo pipefail

# ============================================
# 05 - Testovani celeho setupu
# ============================================
# Overi ze vsechny komponenty funguji
# Spusteni: chmod +x 05-test-setup.sh && ./05-test-setup.sh

SCRIPT_DIR="$(cd "$(dirname "$0")" && pwd)"

if [[ -f "$SCRIPT_DIR/.env" ]]; then
    set -a
    source "$SCRIPT_DIR/.env"
    set +a
fi

PASS=0
FAIL=0

check() {
    local name="$1"
    local result="$2"
    if [[ "$result" == "ok" ]]; then
        echo "  [OK] $name"
        ((PASS++))
    else
        echo "  [FAIL] $name - $result"
        ((FAIL++))
    fi
}

echo "=== OpenClaw Setup Test ==="
echo ""

# --- 1. Node.js ---
echo "--- System ---"
if command -v node &>/dev/null && [[ $(node -v | cut -d'.' -f1 | tr -d 'v') -ge 22 ]]; then
    check "Node.js $(node -v)" "ok"
else
    check "Node.js 22+" "neni nainstalovan nebo stara verze"
fi

# --- 2. OpenClaw ---
if command -v openclaw &>/dev/null; then
    check "OpenClaw CLI" "ok"
else
    check "OpenClaw CLI" "neni nainstalovan"
fi

# --- 3. ngrok ---
if command -v ngrok &>/dev/null; then
    check "ngrok" "ok"
else
    check "ngrok" "neni nainstalovan"
fi

# --- 4. jq ---
if command -v jq &>/dev/null; then
    check "jq" "ok"
else
    check "jq" "neni nainstalovan"
fi

# --- 5. Konfigurace ---
echo ""
echo "--- Konfigurace ---"

if [[ -f ~/.openclaw/openclaw.json ]]; then
    check "openclaw.json" "ok"
else
    check "openclaw.json" "nenalezen v ~/.openclaw/"
fi

if [[ -f "$SCRIPT_DIR/.env" ]]; then
    check ".env soubor" "ok"
else
    check ".env soubor" "nenalezen"
fi

# --- 6. API klice ---
echo ""
echo "--- API klice ---"

if [[ -n "${ANTHROPIC_API_KEY:-}" && "${ANTHROPIC_API_KEY}" != sk-ant-xxxxxxxxxxxxxxxxxxxxx ]]; then
    check "ANTHROPIC_API_KEY" "ok"
else
    check "ANTHROPIC_API_KEY" "neni nastaven"
fi

if [[ -n "${ELEVENLABS_API_KEY:-}" && "${ELEVENLABS_API_KEY}" != xi_xxxxxxxxxxxxxxxxxxxxx ]]; then
    check "ELEVENLABS_API_KEY" "ok"
else
    check "ELEVENLABS_API_KEY" "neni nastaven"
fi

if [[ -n "${TWILIO_ACCOUNT_SID:-}" && "${TWILIO_ACCOUNT_SID}" != ACxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx ]]; then
    check "TWILIO_ACCOUNT_SID" "ok"
else
    check "TWILIO_ACCOUNT_SID" "neni nastaven"
fi

if [[ -n "${NGROK_AUTHTOKEN:-}" && "${NGROK_AUTHTOKEN}" != xxxxxxxxxxxxxxxxxxxxxxxxxxxx ]]; then
    check "NGROK_AUTHTOKEN" "ok"
else
    check "NGROK_AUTHTOKEN" "neni nastaven"
fi

# --- 7. Bezici sluzby ---
echo ""
echo "--- Sluzby ---"

if pgrep -f "openclaw gateway" > /dev/null 2>&1; then
    check "OpenClaw Gateway" "ok"
else
    check "OpenClaw Gateway" "nebezi"
fi

if pgrep -f "ngrok" > /dev/null 2>&1; then
    check "ngrok tunnel" "ok"
else
    check "ngrok tunnel" "nebezi"
fi

# --- 8. Konektivita ---
echo ""
echo "--- Konektivita ---"

HEALTH=$(curl -s -o /dev/null -w "%{http_code}" "http://127.0.0.1:${OPENCLAW_GATEWAY_PORT:-18789}/health" 2>/dev/null || echo "000")
if [[ "$HEALTH" == "200" ]]; then
    check "Gateway health endpoint" "ok"
else
    check "Gateway health endpoint" "HTTP $HEALTH"
fi

if [[ -n "${NGROK_STATIC_DOMAIN:-}" ]]; then
    NGROK_HEALTH=$(curl -s -o /dev/null -w "%{http_code}" "https://${NGROK_STATIC_DOMAIN}/health" 2>/dev/null || echo "000")
    if [[ "$NGROK_HEALTH" == "200" ]]; then
        check "ngrok -> Gateway" "ok"
    else
        check "ngrok -> Gateway" "HTTP $NGROK_HEALTH"
    fi
fi

# --- Vysledek ---
echo ""
echo "================================"
echo "Vysledek: ${PASS} OK / ${FAIL} FAIL"
echo "================================"

if [[ $FAIL -eq 0 ]]; then
    echo ""
    echo "Vsechno funguje! Zavolej na ${TWILIO_PHONE_NUMBER:-tvoje-cislo} pro test."
else
    echo ""
    echo "Nekteré kontroly selhaly. Oprav problemy a spust test znovu."
fi
