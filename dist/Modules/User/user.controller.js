"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const authentication_middleware_1 = require("../../Middleware/authentication.middleware");
const auth_enum_1 = require("../../Utils/enums/auth.enum");
const user_service_1 = __importDefault(require("./user.service"));
const router = (0, express_1.Router)();
router.get("/profile", (0, authentication_middleware_1.authrntication)({ TokenType: auth_enum_1.TokenTypeEnum.ACCESS }), async (req, res) => {
    const user = req.user;
    const data = await user_service_1.default.getProfile(user);
    res.status(200).json({ message: 'Profile get successfully', data });
});
exports.default = router;
