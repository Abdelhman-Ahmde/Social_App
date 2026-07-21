import { resolve } from 'path';
import dotenv from 'dotenv';

const envPath = {
    development: `.env.dev`,
    production: `.env.prod`
};
dotenv.config({ path: resolve(`./src/config/${envPath.development}`) });

function getEnv(key: string): string {
    const value = process.env[key];
    if (!value) {
        throw new Error(`Environment variable ${key} is not defined`);
    }
    return value;
}

export const PORT = getEnv("PORT");
export const DB_URL = getEnv("DB_URL");
export const REDIS_URL = getEnv("REDIS_URL");
export const WHITE_LIST_URLS = getEnv("WHITE_LIST").split(",");
export const SALT = parseInt(getEnv("SALT"));
export const ENCRYPTION_SECRET = getEnv("ENCRYPTION_KEY");
//user
export const JWT_ACCESS_SECRET_USER = getEnv("JWT_ACCESS_SECRET_USER_KEY");
export const JWT_REFRESH_SECRET_USER = getEnv("JWT_REFRESH_SECRET_USER_KEY");
//admin
export const JWT_ACCESS_SECRET_ADMIN = getEnv("JWT_ACCESS_SECRET_ADMIN_KEY");
export const JWT_REFRESH_SECRET_ADMIN = getEnv("JWT_REFRESH_SECRET_ADMIN_KEY");
//expires
export const JWT_EXPIRES_TIME = getEnv("JWT_EXPIRES");
export const JWT_REFRESH_EXPIRES_TIME = getEnv("JWT_REFRESH_EXPIRES");
//email
export const EMAIL_ADDRESS = getEnv("EMAIL_ADDRESS");
export const EMAIL_PASSWORD = getEnv("EMAIL_PASSWORD");
//google
export const GOOGLE_CLIENT_ID = getEnv("GOOGLE_CLIENT_ID");