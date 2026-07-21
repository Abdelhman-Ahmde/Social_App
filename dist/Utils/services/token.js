"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.TokenService = void 0;
const jsonwebtoken_1 = __importDefault(require("jsonwebtoken"));
const auth_enum_1 = require("../enums/auth.enum");
const config_service_1 = require("../../Config/config.service");
const uuid_1 = require("uuid");
const error_response_1 = require("../response/error.response");
const user_repo_1 = require("../../DB/repositries/user.repo");
const user_model_1 = require("../../DB/Models/user.model");
const redis_service_1 = require("../../DB/redis.service");
class TokenService {
    _userRepo = new user_repo_1.UserRepository(user_model_1.UserModel);
    constructor() { }
    sign = async (payload, secret, options) => {
        return jsonwebtoken_1.default.sign(payload, secret, options);
    };
    verify = async (token, secret) => {
        return jsonwebtoken_1.default.verify(token, secret);
    };
    getSignature = ({ signatureLevel = auth_enum_1.SignatureEnum.USER }) => {
        let signature = {
            accessSignature: "",
            refreshSignature: ""
        };
        switch (signatureLevel) {
            case auth_enum_1.SignatureEnum.USER:
                signature.accessSignature = config_service_1.JWT_ACCESS_SECRET_USER;
                signature.refreshSignature = config_service_1.JWT_REFRESH_SECRET_USER;
                break;
            case auth_enum_1.SignatureEnum.ADMIN:
                signature.accessSignature = config_service_1.JWT_ACCESS_SECRET_ADMIN;
                signature.refreshSignature = config_service_1.JWT_REFRESH_SECRET_ADMIN;
                break;
            default:
                signature.accessSignature = config_service_1.JWT_ACCESS_SECRET_USER;
                signature.refreshSignature = config_service_1.JWT_REFRESH_SECRET_USER;
                break;
        }
        return signature;
    };
    getNewLoginCredentials = async (user) => {
        const signature = await this.getSignature({
            signatureLevel: user.role != auth_enum_1.RoleEnum.ADMIN ? auth_enum_1.SignatureEnum.USER : auth_enum_1.SignatureEnum.ADMIN
        });
        const jti = (0, uuid_1.v4)();
        const accessToken = await this.sign({
            _id: user._id,
            jti
        }, signature.accessSignature, {
            expiresIn: Number(config_service_1.JWT_EXPIRES_TIME)
        });
        const refreshToken = await this.sign({
            _id: user._id,
            jti
        }, signature.refreshSignature, {
            expiresIn: Number(config_service_1.JWT_REFRESH_EXPIRES_TIME)
        });
        return { accessToken, refreshToken };
    };
    decodedToken = async ({ authorization, TokenType = auth_enum_1.TokenTypeEnum.ACCESS }) => {
        if (!authorization)
            throw new error_response_1.BadRequestError("Authorization header is required");
        const [Bearer, token] = authorization.split(" ") || [];
        if (!Bearer || !token)
            throw new error_response_1.BadRequestError("Invalid Token Format");
        //signature
        let signature = await this.getSignature({
            signatureLevel: Bearer === "Admin"
                ? auth_enum_1.SignatureEnum.ADMIN
                : auth_enum_1.SignatureEnum.USER
        });
        const secret = TokenType === auth_enum_1.TokenTypeEnum.ACCESS
            ? signature.accessSignature
            : signature.refreshSignature;
        const decodedToken = await this.verify(token, secret);
        const isRevoked = await (0, redis_service_1.get)({
            key: (0, redis_service_1.revokeTokenKey)({ userId: decodedToken._id, jti: decodedToken.jti })
        });
        if (isRevoked) {
            throw new error_response_1.UnauthorizedError("Token is revoked");
        }
        const user = await this._userRepo.findById({ id: decodedToken._id });
        if (!user) {
            throw new error_response_1.NotFoundError("User not found");
        }
        return { decodedToken, user };
    };
}
exports.TokenService = TokenService;
