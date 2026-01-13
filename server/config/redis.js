const { createClient } = require('redis');
const dotenv = require('dotenv');

dotenv.config();

const client = createClient({
    url: process.env.REDIS_URL || 'redis://localhost:6379'
});

client.on('error', (err) => console.log('Redis Client Error', err));
client.on('connect', () => console.log('✅ Redis Client Connected'));

const connectRedis = async () => {
    try {
        await client.connect();
    } catch (error) {
        console.error('❌ Could not connect to Redis:', error);
    }
};

module.exports = { client, connectRedis };
