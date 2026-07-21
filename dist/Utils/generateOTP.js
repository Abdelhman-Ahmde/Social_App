"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.generateOTP = void 0;
const nanoid_1 = require("nanoid");
const generateOTP = (length = 6) => {
    return (0, nanoid_1.customAlphabet)("1234567890", length)();
};
exports.generateOTP = generateOTP;
