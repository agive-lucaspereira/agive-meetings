# Agive Meetings v0.2.0

App privado para Rocket.Chat que cria reuniões Jitsi com link JWT a partir dos comandos `/agivemeet` ou `/meet`.

## Funcionalidades

- Configurações persistentes no painel do Rocket.Chat.
- Suporte a JWT.
- Comandos `/agivemeet` e `/meet`.
- Salas temporárias ou permanentes por canal.
- Mensagem personalizável publicada no canal.

## Configuração do App

Em **Administração > Apps > Agive Meetings > Configurações**, configure:

- Servidor Jitsi: `https://meet.agive.com.br`
- Ativar JWT: `true`
- JWT App ID: `rocketchat`
- JWT Secret: igual ao `JWT_APP_SECRET` do Jitsi
- JWT Issuer: `rocketchat`
- JWT Audience: `rocketchat`
- Prefixo das salas: `agive`
- Modo da sala: `temporary` ou `permanent`

## Configuração do Jitsi

No `.env` do Jitsi:

```env
ENABLE_AUTH=1
AUTH_TYPE=jwt
ENABLE_GUESTS=1
JWT_APP_ID=rocketchat
JWT_APP_SECRET=SUA_CHAVE
JWT_ACCEPTED_ISSUERS=rocketchat
JWT_ACCEPTED_AUDIENCES=rocketchat
```

Depois reinicie o Jitsi:

```bash
cd /opt/jitsi
docker compose down
docker compose up -d
```

## Uso

No Rocket.Chat, em qualquer canal:

```text
/meet
```

ou:

```text
/agivemeet reunião-suporte
```
