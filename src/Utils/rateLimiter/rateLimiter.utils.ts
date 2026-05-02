import { NextFunction, Request, Response } from "express";
import { BadRequestError, ForbiddenError, TooManyRequestsError } from "../response/error.response";

type IpRequests = {
    count: number;
    startTime: number;
}
const ipRequests: Record<string, IpRequests> = {};
const blokList: Set<string> = new Set();
const unblockTime: Map<string, NodeJS.Timeout> = new Map();
const RATE_LIMIT = 10;
const WINDOW = 5 * 60 * 1000;

export const customRateLimiter = (
    req: Request,
    res: Response,
    next: NextFunction
) => {
    const ip = req.ip;
    if (!ip) {
        throw new BadRequestError("IP Address not found"); 
    }
    const currentTime = Date.now();

    if (blokList.has(ip)) {
        throw new ForbiddenError("You are temporarily blocked from accessing this resource");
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
                }, WINDOW)
                unblockTime.set(ip, timer);
            }
           throw new TooManyRequestsError("Too many requests, please try again later");
        }
    } else {
        ipRequests[ip] = {
            count: 1,
            startTime: currentTime
        };
    }

    next();

}