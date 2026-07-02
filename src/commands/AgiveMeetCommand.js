const { createJwt } = require('../jwt/createJwt');

class AgiveMeetCommand {
    constructor(app, commandName) {
        this.app = app;
        this.command = commandName || 'agivemeet';
        this.i18nParamsExample = 'agive_meetings_command_params';
        this.i18nDescription = 'agive_meetings_command_description';
        this.providesPreview = false;
    }

    async executor(context, read, modify, http, persis) {
        const sender = context.getSender();
        const room = context.getRoom();
        const args = context.getArguments() || [];

        const settings = read.getEnvironmentReader().getSettings();
        const enabled = await settings.getValueById('agive_meetings_enabled');

        if (enabled === false) {
            await this.sendMessage(modify, room, sender, '⚠️ Agive Meetings está desativado nas configurações do app.');
            return;
        }

        const jitsiUrl = String(await settings.getValueById('agive_meetings_jitsi_url') || '').replace(/\/$/, '');
        const jwtEnabled = await settings.getValueById('agive_meetings_jwt_enabled');
        const appId = String(await settings.getValueById('agive_meetings_jwt_app_id') || 'rocketchat');
        const secret = String(await settings.getValueById('agive_meetings_jwt_secret') || '');
        const issuer = String(await settings.getValueById('agive_meetings_jwt_issuer') || appId);
        const audience = String(await settings.getValueById('agive_meetings_jwt_audience') || appId);
        const prefix = String(await settings.getValueById('agive_meetings_room_prefix') || 'agive');
        const roomMode = String(await settings.getValueById('agive_meetings_room_mode') || 'temporary');
        const expMinutes = Number(await settings.getValueById('agive_meetings_token_exp_minutes') || 120);
        const moderatorByDefault = await settings.getValueById('agive_meetings_moderator_by_default');
        const messageTemplate = String(await settings.getValueById('agive_meetings_message_template') || '🎥 **{user} iniciou uma reunião Agive Meetings**\n\n[Entrar na reunião]({link})');

        if (!jitsiUrl) {
            await this.sendMessage(modify, room, sender, '⚠️ Configure o Servidor Jitsi nas configurações do Agive Meetings.');
            return;
        }

        if (jwtEnabled !== false && !secret) {
            await this.sendMessage(modify, room, sender, '⚠️ Configure o JWT Secret nas configurações do Agive Meetings.');
            return;
        }

        const roomBase = args.length ? args.join('-') : (room.slugifiedName || room.displayName || room.id);
        const entropy = roomMode === 'permanent' ? '' : `-${Date.now().toString(36)}`;
        const safeRoom = `${prefix}-${roomBase}-${room.id}${entropy}`
            .toLowerCase()
            .replace(/[^a-z0-9-_]/g, '-')
            .replace(/-+/g, '-')
            .replace(/^-|-$/g, '')
            .slice(0, 140);

        let link = `${jitsiUrl}/${encodeURIComponent(safeRoom)}`;

        if (jwtEnabled !== false) {
            const token = createJwt({
                appId,
                issuer,
                audience,
                secret,
                room: safeRoom,
                user: {
                    id: sender.id,
                    name: sender.name || sender.username,
                    email: sender.emails && sender.emails.length ? sender.emails[0].address : undefined,
                    avatar: sender.avatarUrl,
                    moderator: moderatorByDefault !== false,
                },
                expiresInMinutes: expMinutes,
            });
            link += `?jwt=${encodeURIComponent(token)}`;
        }

        const userName = sender.name || sender.username;
        const msg = messageTemplate
            .replace(/\{user\}/g, userName)
            .replace(/\{room\}/g, safeRoom)
            .replace(/\{link\}/g, link);

        await this.sendMessage(modify, room, sender, msg);
    }

    async sendMessage(modify, room, sender, text) {
        const builder = modify.getCreator().startMessage()
            .setRoom(room)
            .setSender(sender)
            .setText(text);
        await modify.getCreator().finish(builder);
    }
}

module.exports = { AgiveMeetCommand };
