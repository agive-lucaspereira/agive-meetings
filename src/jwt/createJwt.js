const crypto = require('crypto');

function base64Url(input) {
    return Buffer.from(input)
        .toString('base64')
        .replace(/=/g, '')
        .replace(/\+/g, '-')
        .replace(/\//g, '_');
}

function createJwt({ appId, issuer, audience, secret, room, user, expiresInMinutes }) {
    const now = Math.floor(Date.now() / 1000);
    const exp = now + (Number(expiresInMinutes || 120) * 60);

    const header = {
        alg: 'HS256',
        typ: 'JWT',
    };

    const payload = {
        aud: audience || appId,
        iss: issuer || appId,
        sub: '*',
        room,
        nbf: now - 10,
        iat: now,
        exp,
        context: {
            user: {
                id: user.id,
                name: user.name,
                email: user.email || '',
                avatar: user.avatar || '',
                moderator: !!user.moderator,
            },
            features: {
                livestreaming: false,
                recording: false,
                transcription: false,
                'outbound-call': false,
            },
        },
    };

    const encodedHeader = base64Url(JSON.stringify(header));
    const encodedPayload = base64Url(JSON.stringify(payload));
    const signature = crypto
        .createHmac('sha256', secret)
        .update(`${encodedHeader}.${encodedPayload}`)
        .digest('base64')
        .replace(/=/g, '')
        .replace(/\+/g, '-')
        .replace(/\//g, '_');

    return `${encodedHeader}.${encodedPayload}.${signature}`;
}

module.exports = { createJwt };
