import { Types } from "mongoose";
import { redisClient } from "./redis.connction"

interface TokenParams{
    userId: string | number;
}

interface RevokeTokenParams extends TokenParams{
    jti: string;
}

interface SetParams{
    key: string;
    value: string | object;
    ttl?: number|null;
}

//revoke Token Key Prefix
export const revokeTokenKeyPrefix = ({ userId }: TokenParams) => {
    return `user:revokeToken:${userId}`;
};

//logoutAll Key Prefix
export const logoutAllKeyPrefix = ({ userId }: TokenParams) => {
    return `user:logoutAllTime:${userId}`;
};

//logoutAll Key
export const logoutAllKey = ({ userId }: TokenParams) => {
    return `${logoutAllKeyPrefix({ userId })}`;
};

//revoke Token Key
export const revokeTokenKey = ({ userId, jti }: RevokeTokenParams) => {
    return `${revokeTokenKeyPrefix({ userId })}:${jti}`;
};


// set key in redis
export const set = async ({ key, value, ttl = null }: SetParams): Promise<string | null> => {
    try {
        const data = typeof value != "string" ? JSON.stringify(value) : value;
        if (ttl) {
            return await redisClient.set(key, data, {
                expiration: { type: "EX", value: ttl }
            });
        } else {
            return await redisClient.set(key, data);
        }
    } catch (error) {
        console.log("Error setting key:", error);
        return null;
    }
}

// get key from redis
export const get = async ({ key }: { key: string }): Promise<string | null> => {
    try {
        const data = await redisClient.get(key);
        return data;
    } catch (error) {
        console.log("Error getting key:", error);
        return null;
    }
}

// delete key from redis
export const del = async ({ key }: { key: string }): Promise<number|boolean|null> => {
    try {
        const isExists = await exists({ key });
        if (!isExists) {
            throw new Error("Key does not exist");
        }
        return await redisClient.del(key);
    } catch (error) {
        console.log("Error deleting key:", error);
        return 0;
    }
}

// check if key exists in redis
export const exists = async ({ key }: { key: string }): Promise<number|boolean|null> => {
    try {
        const data = await redisClient.exists(key);
        return data;
    } catch (error) {
        console.log("Error checking key:", error);
        return 0;
    }
}

// update key in redis
export const update = async ({ key, value, ttl = null }: {key: string, value: string , ttl?: number|null}): Promise<string |boolean| null> => {
    try {
        const isExists = await exists({ key });
        if (!isExists) {
            throw new Error("Key does not exist");
        }
        const data = typeof value != "string" ? JSON.stringify(value) : value;
        if (ttl) {
            return await redisClient.set(key, data, {
                expiration: { type: "EX", value: ttl }
            });
        } else {
            return await redisClient.set(key, data);
        }
    } catch (error) {
        console.log("Error updating key:", error);
        return null;
    }
}

//expire key in redis
export const expire = async ({ key, ttl }: {key: string, ttl: number}): Promise<number|boolean|null> => {
    try {
        const isExists = await exists({ key });
        if (!isExists) {
            throw new Error("Key does not exist");
        }
        return await redisClient.expire(key, ttl);
    } catch (error) {
        console.log("Error expiring key:", error);
        return 0;
    }
}

// get ttl of key in redis
export const ttl = async ({ key }: { key: string }): Promise<number|boolean|null> => {
    try {
        const isExists = await exists({ key });
        if (!isExists) {
            throw new Error("Key does not exist");
        }
        return await redisClient.ttl(key);
    } catch (error) {
        console.log("Error getting ttl of key:", error);
        return 0;
    }
}

// get keys in redis
export const keys = async ({ pattern }: { pattern: string }): Promise<string[]|null> => {
    try {
        return await redisClient.keys(pattern);
    } catch (error) {
        console.log("Error getting keys:", error);
        return null;
    }
}

// FCM Key
export const FCM_Key = async ({userId}: {userId: Types.ObjectId|string})=>{
    return `user:FCM:${userId.toString()}`;
}

// Add FCM Key
export const addFCM = async ({userId,FCMToken}: {userId: Types.ObjectId|string,FCMToken:string})=>{
    return await redisClient.sAdd(await FCM_Key({userId}),FCMToken);
}

// Delete FCM Key
export const deleteFCM = async ({userId,FCMToken}: {userId: Types.ObjectId|string,FCMToken:string})=>{
    return await redisClient.sRem(await FCM_Key({userId}),FCMToken);

}

// Get FCM Key
export const getFCM = async ({userId}: {userId: Types.ObjectId|string})=>{
    return await redisClient.sMembers(await FCM_Key({userId}));

}