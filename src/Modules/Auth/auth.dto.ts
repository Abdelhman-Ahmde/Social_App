import { z } from "zod";
import { loginSchema, signUpSchema } from "./auth.validation";



export type SignUpDto = z.infer<typeof signUpSchema.body>;

export type LoginDto = z.infer<typeof loginSchema.body>;
