const crypto = require('crypto');

function base64url(input) {
    return Buffer.from(input)
        .toString('base64')
        .replace(/=/g, '')
        .replace(/\+/g, '-')
        .replace(/\//g, '_');
}

function createJwt({ appId, secret, room, user, expiresInMinutes }) {
    const now = Math.floor(Date.now() / 1000);
    const header = { alg: 'HS256', typ: 'JWT' };
    const payload = {
        aud: appId,
        iss: appId,
        sub: '*',
        room,
        exp: now + (expiresInMinutes * 60),
        nbf: now - 10,
        context: {
            user: {
                id: user.id,
                name: user.name,
                email: user.email,
                avatar: user.avatar,
                moderator: Boolean(user.moderator),
            },
            features: {
                livestreaming: false,
                recording: false,
                transcription: false,
                'outbound-call': false,
            }
        }
    };

    const unsigned = `${base64url(JSON.stringify(header))}.${base64url(JSON.stringify(payload))}`;
    const signature = crypto.createHmac('sha256', secret).update(unsigned).digest('base64')
        .replace(/=/g, '').replace(/\+/g, '-').replace(/\//g, '_');
    return `${unsigned}.${signature}`;
}

module.exports = { createJwt };
