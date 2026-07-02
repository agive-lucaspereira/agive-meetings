const { App } = require('@rocket.chat/apps-engine/definition/App');
const { SettingType } = require('@rocket.chat/apps-engine/definition/settings');
const { AgiveMeetCommand } = require('./commands/AgiveMeetCommand');

class AgiveMeetingsApp extends App {
    constructor(info, logger, accessors) {
        super(info, logger, accessors);
    }

    async initialize(configurationExtend, environmentRead) {
        await this.provideSettings(configurationExtend);
        await configurationExtend.slashCommands.provideSlashCommand(new AgiveMeetCommand(this, 'agivemeet'));
        await configurationExtend.slashCommands.provideSlashCommand(new AgiveMeetCommand(this, 'meet'));
    }

    async provideSettings(configurationExtend) {
        await configurationExtend.settings.provideSetting({
            id: 'agive_meetings_enabled',
            type: SettingType.BOOLEAN,
            packageValue: true,
            required: true,
            public: false,
            i18nLabel: 'Ativar Agive Meetings',
            i18nDescription: 'Ativa ou desativa a criação de reuniões pelo app.'
        });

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
            id: 'agive_meetings_jwt_enabled',
            type: SettingType.BOOLEAN,
            packageValue: true,
            required: true,
            public: false,
            i18nLabel: 'Ativar JWT',
            i18nDescription: 'Quando ativo, adiciona JWT ao link da reunião.'
        });

        await configurationExtend.settings.provideSetting({
            id: 'agive_meetings_jwt_app_id',
            type: SettingType.STRING,
            packageValue: 'rocketchat',
            required: true,
            public: false,
            i18nLabel: 'JWT App ID',
            i18nDescription: 'Mesmo valor de JWT_APP_ID no Jitsi.'
        });

        await configurationExtend.settings.provideSetting({
            id: 'agive_meetings_jwt_secret',
            type: SettingType.PASSWORD,
            packageValue: '',
            required: false,
            public: false,
            i18nLabel: 'JWT Secret',
            i18nDescription: 'Mesmo segredo configurado em JWT_APP_SECRET no Jitsi.'
        });

        await configurationExtend.settings.provideSetting({
            id: 'agive_meetings_jwt_issuer',
            type: SettingType.STRING,
            packageValue: 'rocketchat',
            required: true,
            public: false,
            i18nLabel: 'JWT Issuer',
            i18nDescription: 'Mesmo valor de JWT_ACCEPTED_ISSUERS no Jitsi.'
        });

        await configurationExtend.settings.provideSetting({
            id: 'agive_meetings_jwt_audience',
            type: SettingType.STRING,
            packageValue: 'rocketchat',
            required: true,
            public: false,
            i18nLabel: 'JWT Audience',
            i18nDescription: 'Mesmo valor de JWT_ACCEPTED_AUDIENCES no Jitsi.'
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
            id: 'agive_meetings_room_mode',
            type: SettingType.STRING,
            packageValue: 'temporary',
            required: true,
            public: false,
            i18nLabel: 'Modo da sala',
            i18nDescription: 'temporary cria uma sala única por comando. permanent usa uma sala fixa por canal.'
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

        await configurationExtend.settings.provideSetting({
            id: 'agive_meetings_moderator_by_default',
            type: SettingType.BOOLEAN,
            packageValue: true,
            required: true,
            public: false,
            i18nLabel: 'Criador entra como moderador',
            i18nDescription: 'Define se o usuário que criou a reunião será moderador no JWT.'
        });

        await configurationExtend.settings.provideSetting({
            id: 'agive_meetings_message_template',
            type: SettingType.STRING,
            packageValue: '🎥 **{user} iniciou uma reunião Agive Meetings**\n\n[Entrar na reunião]({link})',
            required: true,
            public: false,
            i18nLabel: 'Mensagem publicada no canal',
            i18nDescription: 'Variáveis disponíveis: {user}, {room}, {link}'
        });
    }
}

module.exports = { AgiveMeetingsApp };
