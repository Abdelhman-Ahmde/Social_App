import jwt, { JwtPayload } from "jsonwebtoken";
import { RoleEnum, SignatureEnum, TokenTypeEnum } from "../enums/auth.enum";
import {
    JWT_ACCESS_SECRET_USER,
    JWT_REFRESH_SECRET_USER,
    JWT_ACCESS_SECRET_ADMIN,
    JWT_REFRESH_SECRET_ADMIN,
    JWT_EXPIRES_TIME,
    JWT_REFRESH_EXPIRES_TIME
} from "../../Config/config.service";
import { v4 as uuid } from "uuid";
import { BadRequestError, NotFoundError, UnauthorizedError } from "../response/error.response";
import { UserRepository } from "../../DB/repositries/user.repo";
import { HUserDocument, UserModel } from "../../DB/Models/user.model";
import { get, revokeTokenKey } from "../../DB/redis.service";

export interface CustomPayload extends JwtPayload {
    _id: string;
    jti: string;
}

export class TokenService {
    private readonly _userRepo = new UserRepository(UserModel);
    constructor() { }

    sign = async (
        payload: object,
        secret: string,
        options?: jwt.SignOptions
    ): Promise<string> => {
        return jwt.sign(payload, secret, options);
    };

    verify = async (
        token: string,
        secret: string
    ):Promise<CustomPayload> => {
        return jwt.verify(token, secret) as CustomPayload;
    };

    getSignature = ({ signatureLevel = SignatureEnum.USER }) => {
        let signature: { accessSignature: string, refreshSignature: string } = {
            accessSignature: "",
            refreshSignature: ""
        }
        switch (signatureLevel) {
            case SignatureEnum.USER:
                signature.accessSignature = JWT_ACCESS_SECRET_USER as string;
                signature.refreshSignature = JWT_REFRESH_SECRET_USER as string;
                break;
            case SignatureEnum.ADMIN:
                signature.accessSignature = JWT_ACCESS_SECRET_ADMIN as string;
                signature.refreshSignature = JWT_REFRESH_SECRET_ADMIN as string;
                break;
            default:
                signature.accessSignature = JWT_ACCESS_SECRET_USER as string;
                signature.refreshSignature = JWT_REFRESH_SECRET_USER as string;
                break;
        }

        return signature;
    };

    getNewLoginCredentials = async (user: { _id: string, role: RoleEnum }) => {
        const signature = await this.getSignature({
            signatureLevel: user.role != RoleEnum.ADMIN ? SignatureEnum.USER : SignatureEnum.ADMIN
        });
        const jti = uuid();
        const accessToken = await this.sign(
            {
                _id: user._id,
                jti
            },
            signature.accessSignature,
            {
                expiresIn: Number(JWT_EXPIRES_TIME)
            }
        );
        const refreshToken = await this.sign(
            {
                _id: user._id,
                jti
            },
            signature.refreshSignature,
            {
                expiresIn: Number(JWT_REFRESH_EXPIRES_TIME)
            }
        );
        return { accessToken, refreshToken };
    };

    decodedToken = async ({
        authorization,
        TokenType = TokenTypeEnum.ACCESS
    }: {
        authorization: string;
        TokenType: TokenTypeEnum
    }): Promise<{ decodedToken: CustomPayload, user: HUserDocument }> => {
        if (!authorization)
            throw new BadRequestError("Authorization header is required");
        const [Bearer, token] = authorization.split(" ") || [];
        if (!Bearer || !token)
            throw new BadRequestError("Invalid Token Format")
        //signature
        let signature = await this.getSignature({
            signatureLevel: Bearer === "Admin"
                ? SignatureEnum.ADMIN
                : SignatureEnum.USER
        })
        const secret =
            TokenType === TokenTypeEnum.ACCESS
                ? signature.accessSignature
                : signature.refreshSignature;
        const decodedToken = await this.verify(token, secret);
        const isRevoked = await get({
            key: revokeTokenKey({userId: decodedToken._id , jti:decodedToken.jti})
        })
        if (isRevoked) {
            throw new UnauthorizedError("Token is revoked");
        }
        const user = await this._userRepo.findById({ id: decodedToken._id});
        if (!user) {
            throw new NotFoundError("User not found");
        }
        return {decodedToken, user};
    }
}