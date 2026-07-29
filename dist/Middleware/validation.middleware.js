"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.generalField = exports.validation = void 0;
const zod_1 = __importDefault(require("zod"));
const error_response_1 = require("../Utils/response/error.response");
const mongoose_1 = require("mongoose");
const validation = (schema) => {
    return (req, res, next) => {
        const valdationError = [];
        for (const key of Object.keys(schema)) {
            if (!schema[key])
                continue;
            const validationResult = schema[key].safeParse(req[key]);
            if (!validationResult.success) {
                const errors = validationResult.error;
                valdationError.push({
                    key: key,
                    issue: errors.issues.map((issue) => {
                        return {
                            massege: issue.message,
                            path: issue.path,
                            code: issue.code
                        };
                    })
                });
            }
            if (valdationError.length > 0) {
                throw new error_response_1.BadRequestError("Validation Error", { cause: valdationError });
            }
        }
        return next();
    };
};
exports.validation = validation;
exports.generalField = {
    userName: zod_1.default
        .string({ error: "Name must be a string" })
        .min(3, { error: "Name must be at least 3 characters long" })
        .max(20, { error: "Name must be at most 20 characters long" }),
    email: zod_1.default.email({ error: "Invalid email" }),
    password: zod_1.default.string().min(6, "Password must be at least 6 characters long"),
    confirmPassword: zod_1.default
        .string()
        .min(6, "Confirm Password must be at least 6 characters long"),
    gender: zod_1.default.enum(["male", "female"], {
        error: "Gender must be male or female"
    }),
    otp: zod_1.default.string().regex(/^[0-9]{6}$/, "OTP must be 6 digits"),
    file: function (mimType) {
        return zod_1.default.strictObject({
            fieldName: zod_1.default.string({ error: "File name is required" }),
            originalname: zod_1.default.string({ error: "Original name is required" }),
            encoding: zod_1.default.string({ error: "Encoding is required" }),
            mimType: zod_1.default.enum(mimType, { error: "Invalid file type" }),
            buffer: zod_1.default.string({ error: "Buffer is required" }),
            path: zod_1.default.string({ error: "Path is required" }).optional(),
            size: zod_1.default.number({ error: "Size is required" }).optional(),
        });
    },
    id: zod_1.default.string().refine((value) => {
        return mongoose_1.Types.ObjectId.isValid(value);
    }, "Invalid ID")
};
