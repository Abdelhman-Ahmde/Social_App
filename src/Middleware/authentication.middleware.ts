import { Request, Response, NextFunction } from "express";
import { RoleEnum, TokenTypeEnum } from "../Utils/enums/auth.enum";
import { BadRequestError, ForbiddenError } from "../Utils/response/error.response";
import { TokenService } from "../Utils/services/token";



export const authrntication = ({ TokenType = TokenTypeEnum.ACCESS }) => {
    return async (req: Request, res: Response, next: NextFunction) => {
        const tokenService = new TokenService();
        if (!req.headers.authorization)
            throw new BadRequestError("Authorization header is required");
        const { decodedToken, user } =
            await tokenService.decodedToken({
                authorization: req.headers.authorization as string,
                TokenType
            }) || {};
        req.user = user;
        req.decodedToken = decodedToken;
        return next()
    }
}

//

export const authorization = ({
    accessRole = []
}: {
    accessRole: RoleEnum[]
}) => {
    return async (req: Request, res: Response, next: NextFunction) => {
        if(!req.user.role || !accessRole.includes(req.user.role))
            throw new ForbiddenError("You don't have permission to access this resource")
        return next()
    }
}