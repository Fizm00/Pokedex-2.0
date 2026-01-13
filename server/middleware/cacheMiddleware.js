const { client } = require('../config/redis');

const cache = (duration = 3600) => {
    return async (req, res, next) => {
        if (req.method !== 'GET') {
            return next();
        }
        let key = `cache:${req.originalUrl}`;
        if (req.user && req.user._id) {
            key += `:${req.user._id}`;
        }

        try {
            const cachedResponse = await client.get(key);

            if (cachedResponse) {
                return res.json(JSON.parse(cachedResponse));
            } else {
                const originalJson = res.json;
                res.json = (body) => {
                    client.setEx(key, duration, JSON.stringify(body));
                    originalJson.call(res, body);
                };
                next();
            }
        } catch (error) {
            console.error('Redis cache error:', error);
            next();
        }
    };
};

module.exports = cache;
