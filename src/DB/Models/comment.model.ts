import { Schema, Types, model } from "mongoose";
import { IUser } from "./user.model";
import { AvailabilityEnum } from "../../Utils/enums/auth.enum";
import { IPost } from "./post.model";


export interface IComment {
    content?: string;
    attachments?: string[];

    likes: Types.ObjectId[] | IUser[];
    tags?: Types.ObjectId[] | IUser[];

    postId: Types.ObjectId | IPost;
    createdBy: Types.ObjectId | IUser;
    updatedBy?: Types.ObjectId | IUser;
    commentId: Types.ObjectId | IComment;

    deletedAt?: Date;
    restoredAt?: Date;
    restoredBy?: Types.ObjectId | IUser;

    createdAt: Date;
    updatedAt?: Date;
}

export const CommentSchema = new Schema<IComment>(
    {
        content: {
            type: String,
            required: function (this) {
                return !this.attachments?.length;
            }
        },
        attachments: [String],
        likes: [{
            type: Schema.Types.ObjectId,
            ref: "User",
        }],
        tags: [{
            type: Schema.Types.ObjectId,
            ref: "User",
        }],
        postId: {
            type: Schema.Types.ObjectId,
            ref: "Post",
        },
        createdBy: {
            type: Schema.Types.ObjectId,
            ref: "User",
            required: true
        },
        commentId: {
            type: Schema.Types.ObjectId,
            ref: "Comment",
        },
        updatedBy: {
            type: Schema.Types.ObjectId,
            ref: "User",
        },
        deletedAt: {
            type: Date
        },
        restoredAt: {
            type: Date
        },
        restoredBy: [{
            type: Schema.Types.ObjectId,
            ref: "User",
        }],
        createdAt: {
            type: Date
        },
        updatedAt: {
            type: Date
        }
    }, {
    timestamps: true,
    toJSON: { virtuals: true },
    toObject: { virtuals: true }
}
)

export const CommentModel = model<IComment>("Comment", CommentSchema)   