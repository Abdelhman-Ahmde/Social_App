import { z } from "zod";
import { confirmEmailSchema, loginSchema, logoutSchema, signUpSchema } from "./auth.validation";



export type SignUpDto = z.infer<typeof signUpSchema.body>;

export type LoginDto = z.infer<typeof loginSchema.body>;

export type ConfirmEmailDto = z.infer<typeof confirmEmailSchema.body>;

export type LogoutDto = z.infer<typeof logoutSchema.body>;

