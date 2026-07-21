"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.redisConnection = exports.redisClient = void 0;
const redis_1 = require("redis");
const config_service_1 = require("../Config/config.service");
exports.redisClient = (0, redis_1.createClient)({
    url: config_service_1.REDIS_URL
});
const redisConnection = async () => {
    try {
        await exports.redisClient.connect();
        console.log("Connected to Redis");
    }
    catch (error) {
        console.log("Redis Connection Error", error);
    }
};
exports.redisConnection = redisConnection;
