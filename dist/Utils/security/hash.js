"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.compareHash = exports.generateHash = void 0;
const bcrypt_1 = require("bcrypt");
const config_service_1 = require("../../Config/config.service");
const generateHash = async (plainText, saltRounds = Number(config_service_1.SALT)) => {
    return await (0, bcrypt_1.hash)(plainText, saltRounds);
};
exports.generateHash = generateHash;
const compareHash = async (plainText, hash) => {
    return await (0, bcrypt_1.compare)(plainText, hash);
};
exports.compareHash = compareHash;
