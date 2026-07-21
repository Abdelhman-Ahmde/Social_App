import { Router } from "express";
import authService from "./auth.service";
import { validation } from "../../Middleware/validation.middleware";
import * as authValidation from "./auth.validation";
import { authrntication } from "../../Middleware/authentication.middleware";
import { TokenTypeEnum } from "../../Utils/enums/auth.enum";
const router: Router = Router();
router.post(
    "/signup",
    validation(authValidation.signUpSchema),
    authService.signup
);

router.patch(
    "/confirm-email",
    validation(authValidation.confirmEmailSchema),
    authService.confirmEmail
);

router.post(
    "/login", 
    validation(authValidation.loginSchema), 
    authService.login
);

router.patch(
    "/logout",
    authrntication({ TokenType: TokenTypeEnum.ACCESS }),
    validation(authValidation.logoutSchema),
    authService.logoutWithRedis
);

router.post(
    "/google-login", 
    authService.googleLogin
);


export default router;