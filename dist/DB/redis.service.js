"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.getFCM = exports.deleteFCM = exports.addFCM = exports.FCM_Key = exports.keys = exports.ttl = exports.expire = exports.update = exports.exists = exports.del = exports.get = exports.set = exports.revokeTokenKey = exports.logoutAllKey = exports.logoutAllKeyPrefix = exports.revokeTokenKeyPrefix = void 0;
const redis_connction_1 = require("./redis.connction");
//revoke Token Key Prefix
const revokeTokenKeyPrefix = ({ userId }) => {
    return `user:revokeToken:${userId}`;
};
exports.revokeTokenKeyPrefix = revokeTokenKeyPrefix;
//logoutAll Key Prefix
const logoutAllKeyPrefix = ({ userId }) => {
    return `user:logoutAllTime:${userId}`;
};
exports.logoutAllKeyPrefix = logoutAllKeyPrefix;
//logoutAll Key
const logoutAllKey = ({ userId }) => {
    return `${(0, exports.logoutAllKeyPrefix)({ userId })}`;
};
exports.logoutAllKey = logoutAllKey;
//revoke Token Key
const revokeTokenKey = ({ userId, jti }) => {
    return `${(0, exports.revokeTokenKeyPrefix)({ userId })}:${jti}`;
};
exports.revokeTokenKey = revokeTokenKey;
// set key in redis
const set = async ({ key, value, ttl = null }) => {
    try {
        const data = typeof value != "string" ? JSON.stringify(value) : value;
        if (ttl) {
            return await redis_connction_1.redisClient.set(key, data, {
                expiration: { type: "EX", value: ttl }
            });
        }
        else {
            return await redis_connction_1.redisClient.set(key, data);
        }
    }
    catch (error) {
        console.log("Error setting key:", error);
        return null;
    }
};
exports.set = set;
// get key from redis
const get = async ({ key }) => {
    try {
        const data = await redis_connction_1.redisClient.get(key);
        return data;
    }
    catch (error) {
        console.log("Error getting key:", error);
        return null;
    }
};
exports.get = get;
// delete key from redis
const del = async ({ key }) => {
    try {
        const isExists = await (0, exports.exists)({ key });
        if (!isExists) {
            throw new Error("Key does not exist");
        }
        return await redis_connction_1.redisClient.del(key);
    }
    catch (error) {
        console.log("Error deleting key:", error);
        return 0;
    }
};
exports.del = del;
// check if key exists in redis
const exists = async ({ key }) => {
    try {
        const data = await redis_connction_1.redisClient.exists(key);
        return data;
    }
    catch (error) {
        console.log("Error checking key:", error);
        return 0;
    }
};
exports.exists = exists;
// update key in redis
const update = async ({ key, value, ttl = null }) => {
    try {
        const isExists = await (0, exports.exists)({ key });
        if (!isExists) {
            throw new Error("Key does not exist");
        }
        const data = typeof value != "string" ? JSON.stringify(value) : value;
        if (ttl) {
            return await redis_connction_1.redisClient.set(key, data, {
                expiration: { type: "EX", value: ttl }
            });
        }
        else {
            return await redis_connction_1.redisClient.set(key, data);
        }
    }
    catch (error) {
        console.log("Error updating key:", error);
        return null;
    }
};
exports.update = update;
//expire key in redis
const expire = async ({ key, ttl }) => {
    try {
        const isExists = await (0, exports.exists)({ key });
        if (!isExists) {
            throw new Error("Key does not exist");
        }
        return await redis_connction_1.redisClient.expire(key, ttl);
    }
    catch (error) {
        console.log("Error expiring key:", error);
        return 0;
    }
};
exports.expire = expire;
// get ttl of key in redis
const ttl = async ({ key }) => {
    try {
        const isExists = await (0, exports.exists)({ key });
        if (!isExists) {
            throw new Error("Key does not exist");
        }
        return await redis_connction_1.redisClient.ttl(key);
    }
    catch (error) {
        console.log("Error getting ttl of key:", error);
        return 0;
    }
};
exports.ttl = ttl;
// get keys in redis
const keys = async ({ pattern }) => {
    try {
        return await redis_connction_1.redisClient.keys(pattern);
    }
    catch (error) {
        console.log("Error getting keys:", error);
        return null;
    }
};
exports.keys = keys;
// FCM Key
const FCM_Key = async ({ userId }) => {
    return `user:FCM:${userId.toString()}`;
};
exports.FCM_Key = FCM_Key;
// Add FCM Key
const addFCM = async ({ userId, FCMToken }) => {
    return await redis_connction_1.redisClient.sAdd(await (0, exports.FCM_Key)({ userId }), FCMToken);
};
exports.addFCM = addFCM;
// Delete FCM Key
const deleteFCM = async ({ userId, FCMToken }) => {
    return await redis_connction_1.redisClient.sRem(await (0, exports.FCM_Key)({ userId }), FCMToken);
};
exports.deleteFCM = deleteFCM;
// Get FCM Key
const getFCM = async ({ userId }) => {
    return await redis_connction_1.redisClient.sMembers(await (0, exports.FCM_Key)({ userId }));
};
exports.getFCM = getFCM;
