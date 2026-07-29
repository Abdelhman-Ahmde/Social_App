"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.CommentModel = exports.CommentSchema = void 0;
const mongoose_1 = require("mongoose");
exports.CommentSchema = new mongoose_1.Schema({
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
    postId: {
        type: mongoose_1.Schema.Types.ObjectId,
        ref: "Post",
    },
    createdBy: {
        type: mongoose_1.Schema.Types.ObjectId,
        ref: "User",
        required: true
    },
    commentId: {
        type: mongoose_1.Schema.Types.ObjectId,
        ref: "Comment",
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
exports.CommentModel = (0, mongoose_1.model)("Comment", exports.CommentSchema);
