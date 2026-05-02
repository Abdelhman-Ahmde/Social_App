"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.JWT_REFRESH_EXPIRES_TIME = exports.JWT_EXPIRES_TIME = exports.JWT_REFRESH_KEY_ADMIN = exports.JWT_SECRET_ADMIN = exports.JWT_REFRESH_KEY_USER = exports.JWT_SECRET_USER = exports.ENCRYPTION_SECRET = exports.SALT = exports.WHITE_LIST_URLS = exports.DB_URL = exports.PORT = void 0;
const path_1 = require("path");
const dotenv_1 = __importDefault(require("dotenv"));
const envPath = {
    development: `.env.dev`,
    production: `.env.prod`
};
dotenv_1.default.config({ path: (0, path_1.resolve)(`./src/config/${envPath.development}`) });
function getEnv(key) {
    const value = process.env[key];
    if (!value) {
        throw new Error(`Environment variable ${key} is not defined`);
    }
    return value;
}
exports.PORT = getEnv("PORT");
exports.DB_URL = getEnv("DB_URL");
exports.WHITE_LIST_URLS = getEnv("WHITE_LIST").split(",");
exports.SALT = parseInt(getEnv("SALT"));
exports.ENCRYPTION_SECRET = getEnv("ENCRYPTION_KEY");
//user
exports.JWT_SECRET_USER = getEnv("JWT_SECRET_USER_KEY");
exports.JWT_REFRESH_KEY_USER = getEnv("JWT_REFRESH_SECRET_USER_KEY");
//admin
exports.JWT_SECRET_ADMIN = getEnv("JWT_SECRET_ADMIN_KEY");
exports.JWT_REFRESH_KEY_ADMIN = getEnv("JWT_REFRESH_SECRET_ADMIN_KEY");
exports.JWT_EXPIRES_TIME = getEnv("JWT_EXPIRES");
exports.JWT_REFRESH_EXPIRES_TIME = getEnv("JWT_REFRESH_EXPIRES");
