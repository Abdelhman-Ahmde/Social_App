import {z} from "zod";
import { createPostSchema,reactPostSchema } from "./post.validation";

export type createPostDto  = z.infer< typeof createPostSchema.body>;
export type reactParamPostDto  = z.infer< typeof reactPostSchema.params>;
export type reactQueryPostDto  = z.infer< typeof reactPostSchema.query>;
