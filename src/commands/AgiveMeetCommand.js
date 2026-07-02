const { createJwt } = require('../jwt/createJwt');

class AgiveMeetCommand {
    constructor(app) {
        this.app = app;
        this.command = 'agivemeet';
        this.i18nParamsExample = 'agive_meetings_command_params';
        this.i18nDescription = 'agive_meetings_command_description';
        this.providesPreview = false;
    }

    async executor(context, read, modify, http, persis) {
        const sender = context.getSender();
        const room = context.getRoom();
        const args = context.getArguments() || [];

        const settings = read.getEnvironmentReader().getSettings();
        const jitsiUrl = String(await settings.getValueById('agive_meetings_jitsi_url') || '').replace(/\/$/, '');
        const appId = String(await settings.getValueById('agive_meetings_jwt_app_id') || 'rocketchat');
        const secret = String(await settings.getValueById('agive_meetings_jwt_secret') || '');
        const prefix = String(await settings.getValueById('agive_meetings_room_prefix') || 'agive');
        const expMinutes = Number(await settings.getValueById('agive_meetings_token_exp_minutes') || 120);

        const roomBase = args.length ? args.join('-') : (room.slugifiedName || room.displayName || room.id);
        const safeRoom = `${prefix}-${roomBase}-${room.id}`
            .toLowerCase()
            .replace(/[^a-z0-9-_]/g, '-')
            .replace(/-+/g, '-')
            .slice(0, 120);

        if (!jitsiUrl || !secret) {
            await this.sendMessage(modify, room, sender, '⚠️ Agive Meetings ainda não foi configurado. Verifique Jitsi URL e JWT Secret nas configurações do app.');
            return;
        }

        const token = createJwt({
            appId,
            secret,
            room: safeRoom,
            user: {
                id: sender.id,
                name: sender.name || sender.username,
                email: sender.emails && sender.emails.length ? sender.emails[0].address : undefined,
                avatar: sender.avatarUrl,
                moderator: true,
            },
            expiresInMinutes: expMinutes,
        });

        const link = `${jitsiUrl}/${encodeURIComponent(safeRoom)}?jwt=${encodeURIComponent(token)}`;
        const msg = `🎥 **${sender.name || sender.username} iniciou uma reunião Agive Meetings**\n\n[Entrar na reunião](${link})`;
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
