# OpenClaw MacMini Setup - Complete Guide

Kompletni navod pro nastaveni OpenClaw s voice ovladanim a telefonovanim na MacMini.

## Architektura

```
MacMini (always-on)
  ├── OpenClaw Gateway (port 18789)
  │     ├── /v1/chat/completions  <-- ElevenLabs se pripoji sem
  │     ├── WhatsApp / Telegram / Discord channels
  │     └── Talk Mode (local voice)
  ├── ngrok tunnel (static domain)
  │     └── https://tvoje-domena.ngrok-free.app -> localhost:18789
  └── ElevenLabs Agent
        ├── Voice synthesis (eleven_v3)
        ├── Speech recognition
        └── Twilio Phone Number
              ├── Inbound calls
              └── Outbound calls
```

## Prerekvizity

- macOS na MacMini
- Node.js 22+
- Ucty: Anthropic, ElevenLabs, Twilio, ngrok
- Homebrew (pro instalaci zavislosti)

## Poradí kroků

1. `./01-install-openclaw.sh` - Instalace OpenClaw + zavislosti
2. Vyplnit `.env` soubor s API klici
3. Zkopirovat `openclaw.json` do `~/.openclaw/openclaw.json`
4. `./02-setup-ngrok.sh` - Nastaveni ngrok s static domain
5. `./03-setup-elevenlabs-phone.sh` - Propojeni ElevenLabs + Twilio
6. `./04-start-all.sh` - Spusteni vsech sluzeb
7. Otestovat zavolanim na Twilio cislo

## Soubory

| Soubor | Ucel |
|--------|------|
| `.env.template` | Sablona pro API klice |
| `openclaw.json` | Hlavni konfigurace OpenClaw |
| `ngrok.yml` | Konfigurace ngrok tunnel |
| `01-install-openclaw.sh` | Instalace OpenClaw a zavislosti |
| `02-setup-ngrok.sh` | Setup ngrok static domain |
| `03-setup-elevenlabs-phone.sh` | ElevenLabs agent + Twilio phone |
| `04-start-all.sh` | Start vsech sluzeb |
| `com.openclaw.gateway.plist` | launchd daemon pro auto-start |

## Dulezite poznamky

- OpenClaw gateway MUSI bezet na pozadi (launchd)
- ngrok MUSI bezet na pozadi (launchd)
- ElevenLabs agent se konfiguruje jednorazove pres API
- Twilio cislo se importuje do ElevenLabs dashboardu
- Pro ceske cislo: Twilio podporuje +420 prefix
