"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.authorization = exports.authrntication = void 0;
const auth_enum_1 = require("../Utils/enums/auth.enum");
const error_response_1 = require("../Utils/response/error.response");
const token_1 = require("../Utils/services/token");
const authrntication = ({ TokenType = auth_enum_1.TokenTypeEnum.ACCESS }) => {
    return async (req, res, next) => {
        const tokenService = new token_1.TokenService();
        if (!req.headers.authorization)
            throw new error_response_1.BadRequestError("Authorization header is required");
        const { decodedToken, user } = await tokenService.decodedToken({
            authorization: req.headers.authorization,
            TokenType
        }) || {};
        req.user = user;
        req.decodedToken = decodedToken;
        return next();
    };
};
exports.authrntication = authrntication;
//
const authorization = ({ accessRole = [] }) => {
    return async (req, res, next) => {
        if (!req.user.role || !accessRole.includes(req.user.role))
            throw new error_response_1.ForbiddenError("You don't have permission to access this resource");
        return next();
    };
};
exports.authorization = authorization;
