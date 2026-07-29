"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __importStar = (this && this.__importStar) || (function () {
    var ownKeys = function(o) {
        ownKeys = Object.getOwnPropertyNames || function (o) {
            var ar = [];
            for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) ar[ar.length] = k;
            return ar;
        };
        return ownKeys(o);
    };
    return function (mod) {
        if (mod && mod.__esModule) return mod;
        var result = {};
        if (mod != null) for (var k = ownKeys(mod), i = 0; i < k.length; i++) if (k[i] !== "default") __createBinding(result, mod, k[i]);
        __setModuleDefault(result, mod);
        return result;
    };
})();
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const authentication_middleware_1 = require("../../Middleware/authentication.middleware");
const auth_enum_1 = require("../../Utils/enums/auth.enum");
const post_service_1 = __importDefault(require("./post.service"));
const validation_middleware_1 = require("../../Middleware/validation.middleware");
const PostValidation = __importStar(require("./post.validation"));
const index_1 = require("../index");
const router = (0, express_1.Router)();
router.use("/:postId/comments", index_1.CommentsController);
router.post("/create-post", (0, authentication_middleware_1.authrntication)({ TokenType: auth_enum_1.TokenTypeEnum.ACCESS }), (0, authentication_middleware_1.authorization)({ accessRole: [auth_enum_1.RoleEnum.USER] }), (0, validation_middleware_1.validation)(PostValidation.createPostSchema), post_service_1.default.createPost);
router.patch("/:postId/react", (0, authentication_middleware_1.authrntication)({ TokenType: auth_enum_1.TokenTypeEnum.ACCESS }), (0, authentication_middleware_1.authorization)({ accessRole: [auth_enum_1.RoleEnum.USER] }), (0, validation_middleware_1.validation)(PostValidation.reactPostSchema), post_service_1.default.reactToPost);
router.get("/", (0, authentication_middleware_1.authrntication)({ TokenType: auth_enum_1.TokenTypeEnum.ACCESS }), async (req, res) => {
    const data = await post_service_1.default.getAllPosts(req.user);
    return res.status(200).json({ message: "Posts fetched successfully", data });
});
exports.default = router;
