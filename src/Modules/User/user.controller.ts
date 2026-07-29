import { Request, Response, Router } from "express";
import { authrntication, authorization } from "../../Middleware/authentication.middleware";
import { RoleEnum, TokenTypeEnum } from "../../Utils/enums/auth.enum";
import userService from "./user.service";

const router:Router = Router();

router.get(
    "/profile", 
    authrntication({ TokenType: TokenTypeEnum.ACCESS }),
    async (req:Request, res:Response) =>{
            const user = req.user;
            const data = await userService.getProfile(user);
            res.status(200).json({message: 'Profile get successfully', data})
    })
export default router;