import { Router } from "express";
import { authrntication, authorization } from "../../Middleware/authentication.middleware";
import { RoleEnum, TokenTypeEnum } from "../../Utils/enums/auth.enum";
import userService from "./user.service";

const router:Router = Router();

router.get(
    "/profile", 
    authrntication({ TokenType: TokenTypeEnum.ACCESS }), 
    userService.getProfile);
export default router;