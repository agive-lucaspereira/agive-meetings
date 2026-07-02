# Agive Meetings v0.1.2

App inicial para Rocket.Chat que cria links Jitsi com JWT pelo comando `/agivemeet`.

## Uso

1. Instale o ZIP em Administração > Apps > Aplicativos privados.
2. Configure:
   - Jitsi URL: `https://meet.agive.com.br`
   - JWT App ID: `rocketchat`
   - JWT Secret: igual ao `JWT_APP_SECRET` do Jitsi
3. Em um canal, execute:

```text
/agivemeet
```

## Jitsi

No `.env` do Jitsi, use:

```env
ENABLE_AUTH=1
AUTH_TYPE=jwt
ENABLE_GUESTS=1
JWT_APP_ID=rocketchat
JWT_APP_SECRET=SUA_CHAVE
JWT_ACCEPTED_ISSUERS=rocketchat
JWT_ACCEPTED_AUDIENCES=rocketchat
```
