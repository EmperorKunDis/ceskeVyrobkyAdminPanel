# Agent Team Instructions - OpenClaw MacMini Setup

Tyto instrukce jsou pro Claude Code agent teams na MacMini.

## Kontext

Nastavujeme OpenClaw - open-source AI osobniho asistenta na dedicovanem MacMini.
MacMini bude slouzit jako always-on server pro:
- AI asistenta dostupneho pres chat kanaly (WhatsApp, Telegram, Discord)
- Hlasove ovladani (Talk Mode s ElevenLabs TTS)
- Telefonovani s vlastnim telefonnim cislem (ElevenLabs + Twilio)

## Rozdeleni prace pro agenty

### Agent 1: System Setup
**Ukol:** Instalace zakladniho systemu
1. Spustit `01-install-openclaw.sh`
2. Overit ze Node.js 22+, ngrok, jq jsou nainstalovany
3. Overit ze `openclaw` CLI je dostupny
4. Spustit `openclaw onboard --install-daemon` a projit wizardem

### Agent 2: Configuration
**Ukol:** Konfigurace OpenClaw
1. Ziskat API klice od uzivatele a vyplnit `.env`
2. Substituovat env vars do `openclaw.json` a zkopirovat do `~/.openclaw/openclaw.json`
3. Overit validitu JSON konfigurace
4. Nastavit launchd daemon - zkopirovat plist, upravit username a cesty
5. Spustit gateway a overit health endpoint

### Agent 3: Networking
**Ukol:** ngrok tunnel setup
1. Spustit `02-setup-ngrok.sh`
2. Overit ze static domain je aktivni
3. Otestovat ze `https://DOMAIN/health` vraci 200
4. Overit ze launchd daemon pro ngrok funguje
5. Otestovat restart - killnout ngrok a overit ze se restartuje

### Agent 4: Voice & Phone
**Ukol:** ElevenLabs + Twilio integrace
1. Overit ze gateway bezi a ngrok tunnel je aktivni
2. Spustit `03-setup-elevenlabs-phone.sh`
3. Pokud skript selze, provest kroky rucne pres curl
4. Overit v ElevenLabs dashboardu ze agent je vytvoreny
5. Otestovat zavolanim na Twilio cislo
6. Overit ze Talk Mode funguje lokalne

### Agent 5: Testing & Validation
**Ukol:** Kompletni testovani
1. Spustit `05-test-setup.sh` a overit ze vsechny checky prochazi
2. Otestovat chat pres OpenClaw dashboard (http://127.0.0.1:18789)
3. Otestovat telefonni hovor
4. Otestovat restart MacMini - vsechny sluzby musi najet automaticky
5. Zkontrolovat logy v `~/.openclaw/logs/`

## Dulezite API endpointy

| Endpoint | Ucel |
|----------|------|
| `http://127.0.0.1:18789/health` | Health check gateway |
| `http://127.0.0.1:18789/v1/chat/completions` | OpenAI-compatible API (pro ElevenLabs) |
| `http://127.0.0.1:18789/` | Dashboard UI |
| `https://NGROK_DOMAIN/v1/chat/completions` | Verejny endpoint pro ElevenLabs |

## Troubleshooting

### Gateway nestartuje
```bash
# Zkontroluj logy
tail -50 ~/.openclaw/logs/gateway-stderr.log
# Zkontroluj port
lsof -i :18789
# Zkus rucni start
openclaw gateway --port 18789 --verbose
```

### ngrok nefunguje
```bash
# Zkontroluj authtoken
ngrok config check
# Zkontroluj domain
ngrok diagnose
# Restartuj
launchctl stop com.ngrok.openclaw && launchctl start com.ngrok.openclaw
```

### ElevenLabs agent neodpovida na hovory
```bash
# Over ze chat completions endpoint je dostupny
curl -X POST https://NGROK_DOMAIN/v1/chat/completions \
  -H "Authorization: Bearer GATEWAY_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{"messages":[{"role":"user","content":"test"}]}'

# Zkontroluj ElevenLabs agent status
curl -s https://api.elevenlabs.io/v1/convai/agents/AGENT_ID \
  -H "xi-api-key: ELEVENLABS_API_KEY" | jq .
```

### Talk Mode nefunguje lokalne
```bash
# Over mikrofon permissions v System Settings > Privacy > Microphone
# Over ze ElevenLabs API key je spravny
openclaw talk --verbose
```

## Bezpecnostni poznamky

- Gateway token NIKDY nesdilej verejne
- ngrok URL je de facto verejny endpoint - chran tokenem
- `.env` soubor NIKDY necommituj do gitu
- launchd plist obsahuje API klice - zabezpec file permissions:
  ```bash
  chmod 600 ~/Library/LaunchAgents/com.openclaw.gateway.plist
  chmod 600 ~/Library/LaunchAgents/com.ngrok.openclaw.plist
  ```
