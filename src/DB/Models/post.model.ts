import { Schema, Types, model } from "mongoose";
import { IUser } from "./user.model";
import { AvailabilityEnum } from "../../Utils/enums/auth.enum";


export interface IPost {
    folderId?: string;
    content?: string;
    attachments?: string[];

    likes: Types.ObjectId[] | IUser[];
    tags?: Types.ObjectId[] | IUser[];
    availability: AvailabilityEnum;

    user: Types.ObjectId | IUser;
    createdBy: Types.ObjectId | IUser;
    updatedBy?: Types.ObjectId | IUser;

    deletedAt?: Date;
    restoredAt?: Date;
    restoredBy?: Types.ObjectId | IUser;

    createdAt: Date;
    updatedAt?: Date;
}

export const PostSchema = new Schema<IPost>(
    {
        folderId: {
            type: String
        },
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
        availability: {
            type: Number,
            enum: AvailabilityEnum,
            default: AvailabilityEnum.PUBLIC
        },
        user: {
            type: Types.ObjectId,
            ref: "User"
        },
        createdBy: {
            type: Schema.Types.ObjectId,
            ref: "User",
            required: true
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
);

PostSchema.virtual("comments",{
    ref:"Comment",
    localField:"_id",
    foreignField:"postId"
})


export const PostModel = model<IPost>("Post", PostSchema)   