import { z } from "zod";
import { generalField } from "../../Middleware/validation.middleware";
import { AvailabilityEnum } from "../../Utils/enums/auth.enum";
import { Types } from "mongoose";



export const createPostSchema = {
    body: z.strictObject({
        content: z.string({ error: "Content is required" }).optional(),
        files: z.array(generalField.file(["image/jpeg", "image/png", "video/mp4"])).optional(),
        tags: z.array(z.string()).optional(),
        availability: z.coerce.number().default(AvailabilityEnum.PUBLIC)
    })
        .superRefine((args, ctx) => {
            if (!args.content && !args.files?.length) {
                ctx.addIssue({
                    code: "custom",
                    message: "Content or files is required",
                    path: ["content", "files"]
                });
            }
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
            for (const tag of args.tags || []) {
                if (!Types.ObjectId.isValid(tag)) {
                    ctx.addIssue({
                        code: "custom",
                        message: `Invalid tag id ${tag}`,
                        path: ["tags"]
                    });
                }
            }
        })
}

export const reactPostSchema = {
    params: z.strictObject({
        postId: generalField.id,
    }),
    query: z.strictObject({
        react: z.coerce.number(),
    })  
}
