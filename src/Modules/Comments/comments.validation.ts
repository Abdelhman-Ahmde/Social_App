import { z } from "zod";
import { generalField } from "../../Middleware/validation.middleware";

export const createCommentSchema = {
    params: z.strictObject({
        postId: generalField.id
    }),
    body: z.strictObject({
        content: z.string({ error: "Content is required" }),
        tags: z.array(generalField.id).optional(),
    }).superRefine((args, ctx) => {
        if (args.tags?.length) {
            const uniqueTags = [... new Set(args.tags)]
            if (uniqueTags.length !== args.tags.length) {
                ctx.addIssue({
                    code: "custom",
                    message: "Tags must be unique",
                    path: ["tags"]
                });
            }
        }
    })

}
export const createReplySchema = {
    params: z.strictObject({
        postId: generalField.id,
        commentId: generalField.id,
    }),
    body: createCommentSchema.body,
}

export const reactCommentSchema = {
    params: z.strictObject({
        commentId: generalField.id,
        postId: generalField.id,
    }),
    query: z.strictObject({
        react: z.enum(["1", "0"])
    })
}
