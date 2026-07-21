import { createClient } from "redis";
import { REDIS_URL } from "../Config/config.service";

export const redisClient = createClient({
    url: REDIS_URL
});

export const redisConnection = async () => {
    try {
        await redisClient.connect();
        console.log("Connected to Redis");
    } catch (error) {
        console.log("Redis Connection Error",error);
    }
}
