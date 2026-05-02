import * as z from "zod";
import { generalField } from "../../Middleware/validation.middleware";

export const loginSchema = {
    body: z.strictObject({
        email: generalField.email,
        password: generalField.password,
    })
}


export const signUpSchema = {
    body: loginSchema.body.extend({
        userName: generalField.userName,
        confirmPassword: generalField.confirmPassword,
        gender: generalField.gender.optional()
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

export type SignUpDto = z.infer<typeof signUpSchema>;