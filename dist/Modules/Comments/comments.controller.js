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
const validation_middleware_1 = require("../../Middleware/validation.middleware");
const CommentValidation = __importStar(require("./comments.validation"));
const authentication_middleware_1 = require("../../Middleware/authentication.middleware");
const auth_enum_1 = require("../../Utils/enums/auth.enum");
const comments_service_1 = __importDefault(require("./comments.service"));
const router = (0, express_1.Router)({ mergeParams: true });
router.post("/create-comment", (0, authentication_middleware_1.authrntication)({ TokenType: auth_enum_1.TokenTypeEnum.ACCESS }), (0, authentication_middleware_1.authorization)({ accessRole: [auth_enum_1.RoleEnum.USER, auth_enum_1.RoleEnum.ADMIN] }), (0, validation_middleware_1.validation)(CommentValidation.createCommentSchema), comments_service_1.default.createComment);
router.post("/:commentId/reply", (0, authentication_middleware_1.authrntication)({ TokenType: auth_enum_1.TokenTypeEnum.ACCESS }), (0, authentication_middleware_1.authorization)({ accessRole: [auth_enum_1.RoleEnum.USER, auth_enum_1.RoleEnum.ADMIN] }), (0, validation_middleware_1.validation)(CommentValidation.createReplySchema), comments_service_1.default.createReply);
router.patch("/react-to-comment/:commentId", (0, authentication_middleware_1.authrntication)({ TokenType: auth_enum_1.TokenTypeEnum.ACCESS }), (0, authentication_middleware_1.authorization)({ accessRole: [auth_enum_1.RoleEnum.USER, auth_enum_1.RoleEnum.ADMIN] }), (0, validation_middleware_1.validation)(CommentValidation.reactCommentSchema), comments_service_1.default.reactToComment);
exports.default = router;
