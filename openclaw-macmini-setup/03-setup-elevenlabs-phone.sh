#!/bin/bash
set -euo pipefail

# ============================================
# 03 - ElevenLabs Agent + Twilio Phone Setup
# ============================================
# Tento skript:
# 1. Vytvori ElevenLabs secret pro OpenClaw gateway token
# 2. Vytvori ElevenLabs Conversational AI agenta
# 3. Importuje Twilio telefoni cislo do ElevenLabs
# 4. Propoji agenta s telefonnim cislem
#
# Spusteni: chmod +x 03-setup-elevenlabs-phone.sh && ./03-setup-elevenlabs-phone.sh

SCRIPT_DIR="$(cd "$(dirname "$0")" && pwd)"

# Nacti .env
if [[ -f "$SCRIPT_DIR/.env" ]]; then
    set -a
    source "$SCRIPT_DIR/.env"
    set +a
else
    echo "CHYBA: .env soubor nenalezen."
    exit 1
fi

ELEVENLABS_BASE="https://api.elevenlabs.io/v1"
NGROK_URL="https://${NGROK_STATIC_DOMAIN}"

echo "=== ElevenLabs + Twilio Phone Setup ==="
echo ""
echo "ngrok URL: ${NGROK_URL}"
echo "Twilio cislo: ${TWILIO_PHONE_NUMBER}"
echo ""

# --- 1. Vytvoreni ElevenLabs secret ---
echo "[1/4] Vytvoreni ElevenLabs secret pro gateway token..."

SECRET_RESPONSE=$(curl -s -X POST "${ELEVENLABS_BASE}/convai/secrets" \
    -H "xi-api-key: ${ELEVENLABS_API_KEY}" \
    -H "Content-Type: application/json" \
    -d "{
        \"type\": \"new\",
        \"name\": \"openclaw_gateway_token\",
        \"value\": \"${OPENCLAW_GATEWAY_TOKEN}\"
    }")

SECRET_ID=$(echo "$SECRET_RESPONSE" | jq -r '.secret_id // .id // empty')

if [[ -z "$SECRET_ID" ]]; then
    echo "   CHYBA: Nepodařilo se vytvořit secret."
    echo "   Odpoved: $SECRET_RESPONSE"
    echo ""
    echo "   Mozna uz secret existuje. Zkus ho najit v ElevenLabs dashboardu"
    echo "   a vloz secret_id rucne:"
    read -rp "   Secret ID (nebo Enter pro ukonceni): " SECRET_ID
    if [[ -z "$SECRET_ID" ]]; then
        exit 1
    fi
fi

echo "   Secret ID: ${SECRET_ID}"

# --- 2. Vytvoreni ElevenLabs agenta ---
echo "[2/4] Vytvoreni ElevenLabs Conversational AI agenta..."

AGENT_RESPONSE=$(curl -s -X POST "${ELEVENLABS_BASE}/convai/agents/create" \
    -H "xi-api-key: ${ELEVENLABS_API_KEY}" \
    -H "Content-Type: application/json" \
    -d "{
        \"name\": \"OpenClaw Phone Agent\",
        \"conversation_config\": {
            \"agent\": {
                \"language\": \"cs\",
                \"prompt\": {
                    \"llm\": \"custom-llm\",
                    \"prompt\": \"Jsi uzitecny osobni asistent. Mluvis cesky. Odpovidas strucne a jasne. Jsi pratelsky a profesionalni.\",
                    \"custom_llm\": {
                        \"url\": \"${NGROK_URL}/v1/chat/completions\",
                        \"model\": \"anthropic/claude-sonnet-4-5-20250929\",
                        \"api_key\": {
                            \"secret_id\": \"${SECRET_ID}\"
                        }
                    }
                },
                \"first_message\": \"Ahoj! Jak ti muzu pomoci?\",
                \"voice\": {
                    \"voice_id\": \"${ELEVENLABS_VOICE_ID}\",
                    \"model_id\": \"eleven_v3\",
                    \"stability\": 0.5,
                    \"similarity_boost\": 0.75
                }
            },
            \"turn\": {
                \"mode\": \"turn_based\",
                \"turn_timeout\": 10
            }
        }
    }")

AGENT_ID=$(echo "$AGENT_RESPONSE" | jq -r '.agent_id // empty')

if [[ -z "$AGENT_ID" ]]; then
    echo "   CHYBA: Nepodařilo se vytvořit agenta."
    echo "   Odpoved: $AGENT_RESPONSE"
    exit 1
fi

echo "   Agent ID: ${AGENT_ID}"

# --- 3. Import Twilio cisla do ElevenLabs ---
echo "[3/4] Import Twilio telefoniho cisla do ElevenLabs..."

PHONE_RESPONSE=$(curl -s -X POST "${ELEVENLABS_BASE}/convai/phone-numbers/create" \
    -H "xi-api-key: ${ELEVENLABS_API_KEY}" \
    -H "Content-Type: application/json" \
    -d "{
        \"provider\": \"twilio\",
        \"phone_number\": \"${TWILIO_PHONE_NUMBER}\",
        \"label\": \"OpenClaw MacMini\",
        \"twilio_config\": {
            \"account_sid\": \"${TWILIO_ACCOUNT_SID}\",
            \"auth_token\": \"${TWILIO_AUTH_TOKEN}\"
        }
    }")

PHONE_ID=$(echo "$PHONE_RESPONSE" | jq -r '.phone_number_id // .id // empty')

if [[ -z "$PHONE_ID" ]]; then
    echo "   CHYBA: Nepodařilo se importovat cislo."
    echo "   Odpoved: $PHONE_RESPONSE"
    echo ""
    echo "   Alternativne muzes cislo importovat rucne v ElevenLabs dashboardu:"
    echo "   https://elevenlabs.io/app/conversational-ai/phone-numbers"
    echo ""
    read -rp "   Phone Number ID (nebo Enter pro preskoceni): " PHONE_ID
fi

if [[ -n "$PHONE_ID" ]]; then
    echo "   Phone ID: ${PHONE_ID}"

    # --- 4. Propojeni agenta s cislem ---
    echo "[4/4] Propojeni agenta s telefonnim cislem..."

    LINK_RESPONSE=$(curl -s -X POST "${ELEVENLABS_BASE}/convai/phone-numbers/${PHONE_ID}/agent" \
        -H "xi-api-key: ${ELEVENLABS_API_KEY}" \
        -H "Content-Type: application/json" \
        -d "{
            \"agent_id\": \"${AGENT_ID}\"
        }")

    echo "   Odpoved: $LINK_RESPONSE"
else
    echo "[4/4] Preskakuji propojeni - nebyl zadan Phone ID."
    echo "   Propoj rucne v ElevenLabs dashboardu."
fi

# --- Ulozit IDs pro budouci pouziti ---
cat > "$SCRIPT_DIR/.elevenlabs-ids" <<EOF
# ElevenLabs IDs (vygenerovano automaticky)
ELEVENLABS_SECRET_ID=${SECRET_ID}
ELEVENLABS_AGENT_ID=${AGENT_ID}
ELEVENLABS_PHONE_ID=${PHONE_ID:-NOT_SET}
EOF

echo ""
echo "=== Setup dokoncen ==="
echo ""
echo "Ulozene IDs v .elevenlabs-ids:"
echo "  Secret ID:  ${SECRET_ID}"
echo "  Agent ID:   ${AGENT_ID}"
echo "  Phone ID:   ${PHONE_ID:-NOT_SET}"
echo ""
echo "Telefonni cislo: ${TWILIO_PHONE_NUMBER}"
echo "Zavolej na toto cislo pro otestovani!"
echo ""
echo "ElevenLabs dashboard: https://elevenlabs.io/app/conversational-ai"
echo ""
echo "DULEZITE: Ujisti se ze OpenClaw gateway a ngrok bezi pred zavolanim!"
