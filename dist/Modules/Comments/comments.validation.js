"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.reactCommentSchema = exports.createReplySchema = exports.createCommentSchema = void 0;
const zod_1 = require("zod");
const validation_middleware_1 = require("../../Middleware/validation.middleware");
exports.createCommentSchema = {
    params: zod_1.z.strictObject({
        postId: validation_middleware_1.generalField.id
    }),
    body: zod_1.z.strictObject({
        content: zod_1.z.string({ error: "Content is required" }),
        tags: zod_1.z.array(validation_middleware_1.generalField.id).optional(),
    }).superRefine((args, ctx) => {
        if (args.tags?.length) {
            const uniqueTags = [...new Set(args.tags)];
            if (uniqueTags.length !== args.tags.length) {
                ctx.addIssue({
                    code: "custom",
                    message: "Tags must be unique",
                    path: ["tags"]
                });
            }
        }
    })
};
exports.createReplySchema = {
    params: zod_1.z.strictObject({
        postId: validation_middleware_1.generalField.id,
        commentId: validation_middleware_1.generalField.id,
    }),
    body: exports.createCommentSchema.body,
};
exports.reactCommentSchema = {
    params: zod_1.z.strictObject({
        commentId: validation_middleware_1.generalField.id,
        postId: validation_middleware_1.generalField.id,
    }),
    query: zod_1.z.strictObject({
        react: zod_1.z.enum(["1", "0"])
    })
};
