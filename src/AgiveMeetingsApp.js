const { App } = require('@rocket.chat/apps-engine/definition/App');
const { SettingType } = require('@rocket.chat/apps-engine/definition/settings');
const { AgiveMeetCommand } = require('./commands/AgiveMeetCommand');

class AgiveMeetingsApp extends App {
    constructor(info, logger, accessors) {
        super(info, logger, accessors);
    }

    async initialize(configurationExtend, environmentRead) {
        await configurationExtend.settings.provideSetting({
            id: 'agive_meetings_jitsi_url',
            type: SettingType.STRING,
            packageValue: 'https://meet.agive.com.br',
            required: true,
            public: false,
            i18nLabel: 'Servidor Jitsi',
            i18nDescription: 'URL base do Jitsi, sem barra no final. Ex: https://meet.agive.com.br'
        });

        await configurationExtend.settings.provideSetting({
            id: 'agive_meetings_jwt_app_id',
            type: SettingType.STRING,
            packageValue: 'rocketchat',
            required: true,
            public: false,
            i18nLabel: 'JWT App ID',
            i18nDescription: 'App ID configurado no Jitsi. Ex: rocketchat'
        });

        await configurationExtend.settings.provideSetting({
            id: 'agive_meetings_jwt_secret',
            type: SettingType.PASSWORD,
            packageValue: '',
            required: true,
            public: false,
            i18nLabel: 'JWT Secret',
            i18nDescription: 'Mesmo segredo configurado em JWT_APP_SECRET no Jitsi.'
        });

        await configurationExtend.settings.provideSetting({
            id: 'agive_meetings_room_prefix',
            type: SettingType.STRING,
            packageValue: 'agive',
            required: false,
            public: false,
            i18nLabel: 'Prefixo das salas',
            i18nDescription: 'Prefixo usado para gerar nomes de salas.'
        });

        await configurationExtend.settings.provideSetting({
            id: 'agive_meetings_token_exp_minutes',
            type: SettingType.NUMBER,
            packageValue: 120,
            required: true,
            public: false,
            i18nLabel: 'Expiração do token em minutos',
            i18nDescription: 'Tempo de validade do link JWT.'
        });

        await configurationExtend.slashCommands.provideSlashCommand(new AgiveMeetCommand(this));
    }
}

module.exports = { AgiveMeetingsApp };
