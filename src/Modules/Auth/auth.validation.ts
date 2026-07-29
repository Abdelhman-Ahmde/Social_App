import * as z from "zod";
import { generalField } from "../../Middleware/validation.middleware";
import { LogoutEnum } from "../../Utils/enums/auth.enum";

export const loginSchema = {
    body: z.strictObject({
        email: generalField.email,
        password: generalField.password,
        FCM: z.string().optional(),
    })
}

export const confirmEmailSchema = {
    body: z.strictObject({
        email: generalField.email,
        otp: generalField.otp,
    })
}

export const signUpSchema = {
    body: loginSchema.body.extend({
        userName: generalField.userName,
        confirmPassword: generalField.confirmPassword,
        gender: generalField.gender.optional(),
        phone: z.string(),
    })
        .superRefine((data, ctx) => {
            if (data.password !== data.confirmPassword) {
                ctx.addIssue({
                    code: "custom",
                    message: "Passwords do not match",
                    path: ["confirmPassword"],
                })
            }
            if (data.userName?.split(" ").length !== 2) {
                ctx.addIssue({
                    code: "custom",
                    message: "Name must contain two words",
                    path: ["userName"],
                })
            }
        })
};

export const logoutSchema = {
    body: z.strictObject({
        flag: z.enum(LogoutEnum),
    })
}