import { NextFunction, Request, Response } from "express";
import z, { ZodError, ZodType } from "zod";
import { BadRequestError } from "../Utils/response/error.response";
import { Types } from "mongoose";

type KeyReqType = keyof Request;
type SchemaType = Partial<Record<KeyReqType, ZodType>>;

export const validation = (schema: SchemaType) => {
    return (req: Request, res: Response, next: NextFunction): NextFunction => {
        const valdationError: Array<{
            key: KeyReqType;
            issue: Array<{
                massege: string;
                path: (string | number | symbol)[];
                code: string;
            }>
        }> = [];
        for (const key of Object.keys(schema) as KeyReqType[]) {
            if (!schema[key]) continue;

            const validationResult = schema[key].safeParse(req[key]);
            if (!validationResult.success) {
                const errors = validationResult.error as ZodError;
                valdationError.push({
                    key: key,
                    issue: errors.issues.map((issue) => {
                        return {
                            massege: issue.message,
                            path: issue.path,
                            code: issue.code
                        }
                    })
                });
            }
            if (valdationError.length > 0) {
                throw new BadRequestError("Validation Error", { cause: valdationError });
            }
        }
        return next() as unknown as NextFunction;
    }
}


export const generalField = {
    userName: z
        .string({ error: "Name must be a string" })
        .min(3, { error: "Name must be at least 3 characters long" })
        .max(20, { error: "Name must be at most 20 characters long" }),
    email: z.email({ error: "Invalid email" }),
    password: z.string().min(6, "Password must be at least 6 characters long"),
    confirmPassword: z
        .string()
        .min(6, "Confirm Password must be at least 6 characters long"),
    gender: z.enum(["male", "female"], {
        error: "Gender must be male or female"
    }),
    otp: z.string().regex(/^[0-9]{6}$/, "OTP must be 6 digits"),
    file:function(mimType: string[]){
        return z.strictObject({
            fieldName:z.string({ error: "File name is required" }),
            originalname:z.string({ error: "Original name is required" }),
            encoding:z.string({ error: "Encoding is required" }),
            mimType:z.enum(mimType,{ error: "Invalid file type" }),
            buffer:z.string({ error: "Buffer is required" }),
            path:z.string({ error: "Path is required" }).optional(),
            size:z.number({ error: "Size is required" }).optional(),
        });
    },
    id: z.string().refine((value) => {
        return Types.ObjectId.isValid(value);
    }, "Invalid ID")
}