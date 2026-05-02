"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.customRateLimiter = void 0;
const error_response_1 = require("../response/error.response");
const ipRequests = {};
const blokList = new Set();
const unblockTime = new Map();
const RATE_LIMIT = 10;
const WINDOW = 5 * 60 * 1000;
const customRateLimiter = (req, res, next) => {
    const ip = req.ip;
    if (!ip) {
        throw new error_response_1.BadRequestError("IP Address not found");
    }
    const currentTime = Date.now();
    if (blokList.has(ip)) {
        throw new error_response_1.ForbiddenError("You are temporarily blocked from accessing this resource");
    }
    if (!ipRequests[ip]) {
        ipRequests[ip] = {
            count: 1,
            startTime: currentTime
        };
        return next();
    }
    const diff = currentTime - ipRequests[ip].startTime;
    //5min
    if (diff < WINDOW) {
        ipRequests[ip].count++;
        if (ipRequests[ip].count > RATE_LIMIT) {
            blokList.add(ip);
            if (!unblockTime.has(ip)) {
                const timer = setTimeout(() => {
                    blokList.delete(ip);
                    unblockTime.delete(ip);
                }, WINDOW);
                unblockTime.set(ip, timer);
            }
            throw new error_response_1.TooManyRequestsError("Too many requests, please try again later");
        }
    }
    else {
        ipRequests[ip] = {
            count: 1,
            startTime: currentTime
        };
    }
    next();
};
exports.customRateLimiter = customRateLimiter;
