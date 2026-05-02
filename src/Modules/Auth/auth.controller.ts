import { Router } from "express";
import authService from "./auth.service";
import { validation } from "../../Middleware/validation.middleware";
import * as authValidation from "./auth.validation";
const router: Router = Router();
router.post("/signup", validation(authValidation.signUpSchema), authService.signup)
router.post("/login", validation(authValidation.loginSchema), authService.login)

export default router;