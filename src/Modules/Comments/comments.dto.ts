import { z } from "zod";
import { createCommentSchema, reactCommentSchema, createReplySchema } from "./comments.validation";

export type createCommentDto = z.infer<typeof createCommentSchema.body>;
export type createCommentParamDto = z.infer<typeof createCommentSchema.params>;
export type reactParamCommentDto = z.infer<typeof reactCommentSchema.params>;
export type reactQueryCommentDto = z.infer<typeof reactCommentSchema.query>;
export type replyParamCommentDto = z.infer<typeof createReplySchema.params>;
export type replyBodyCommentDto = z.infer<typeof createReplySchema.body>;
