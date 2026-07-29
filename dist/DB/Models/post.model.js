"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.PostModel = exports.PostSchema = void 0;
const mongoose_1 = require("mongoose");
const auth_enum_1 = require("../../Utils/enums/auth.enum");
exports.PostSchema = new mongoose_1.Schema({
    folderId: {
        type: String
    },
    content: {
        type: String,
        required: function () {
            return !this.attachments?.length;
        }
    },
    attachments: [String],
    likes: [{
            type: mongoose_1.Schema.Types.ObjectId,
            ref: "User",
        }],
    tags: [{
            type: mongoose_1.Schema.Types.ObjectId,
            ref: "User",
        }],
    availability: {
        type: Number,
        enum: auth_enum_1.AvailabilityEnum,
        default: auth_enum_1.AvailabilityEnum.PUBLIC
    },
    user: {
        type: mongoose_1.Types.ObjectId,
        ref: "User"
    },
    createdBy: {
        type: mongoose_1.Schema.Types.ObjectId,
        ref: "User",
        required: true
    },
    updatedBy: {
        type: mongoose_1.Schema.Types.ObjectId,
        ref: "User",
    },
    deletedAt: {
        type: Date
    },
    restoredAt: {
        type: Date
    },
    restoredBy: [{
            type: mongoose_1.Schema.Types.ObjectId,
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
});
exports.PostSchema.virtual("comments", {
    ref: "Comment",
    localField: "_id",
    foreignField: "postId"
});
exports.PostModel = (0, mongoose_1.model)("Post", exports.PostSchema);
