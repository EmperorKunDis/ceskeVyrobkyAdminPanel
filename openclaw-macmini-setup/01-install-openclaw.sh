#!/bin/bash
set -euo pipefail

# ============================================
# 01 - Instalace OpenClaw a zavislosti na MacMini
# ============================================
# Spusteni: chmod +x 01-install-openclaw.sh && ./01-install-openclaw.sh

echo "=== OpenClaw MacMini Setup ==="
echo ""

# --- 1. Kontrola Homebrew ---
if ! command -v brew &>/dev/null; then
    echo "[1/6] Instalace Homebrew..."
    /bin/bash -c "$(curl -fsSL https://raw.githubusercontent.com/Homebrew/install/HEAD/install.sh)"
    # Pridani do PATH pro Apple Silicon
    if [[ -f /opt/homebrew/bin/brew ]]; then
        eval "$(/opt/homebrew/bin/brew shellenv)"
        echo 'eval "$(/opt/homebrew/bin/brew shellenv)"' >> ~/.zprofile
    fi
else
    echo "[1/6] Homebrew OK"
fi

# --- 2. Instalace Node.js 22 ---
if ! command -v node &>/dev/null || [[ $(node -v | cut -d'.' -f1 | tr -d 'v') -lt 22 ]]; then
    echo "[2/6] Instalace Node.js 22..."
    brew install node@22
    brew link --force --overwrite node@22
else
    echo "[2/6] Node.js $(node -v) OK"
fi

# --- 3. Instalace ngrok ---
if ! command -v ngrok &>/dev/null; then
    echo "[3/6] Instalace ngrok..."
    brew install ngrok
else
    echo "[3/6] ngrok OK"
fi

# --- 4. Instalace jq (pro JSON zpracovani ve skriptech) ---
if ! command -v jq &>/dev/null; then
    echo "[4/6] Instalace jq..."
    brew install jq
else
    echo "[4/6] jq OK"
fi

# --- 5. Instalace OpenClaw ---
echo "[5/6] Instalace OpenClaw..."
curl -fsSL https://openclaw.ai/install.sh | bash

# --- 6. Vytvoreni adresarove struktury ---
echo "[6/6] Vytvoreni konfiguracnich adresaru..."
mkdir -p ~/.openclaw
mkdir -p ~/.openclaw/workspace
mkdir -p ~/.openclaw/skills

echo ""
echo "=== Instalace dokoncena ==="
echo ""
echo "Dalsi kroky:"
echo "  1. Vyplnit .env soubor s API klici"
echo "  2. Zkopirovat openclaw.json do ~/.openclaw/openclaw.json"
echo "  3. Spustit: openclaw onboard --install-daemon"
echo "  4. Pokracovat s 02-setup-ngrok.sh"
