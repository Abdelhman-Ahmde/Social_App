"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const error_response_1 = require("../../Utils/response/error.response");
const user_repo_1 = require("../../DB/repositries/user.repo");
const post_repo_1 = require("../../DB/repositries/post.repo");
const notification_service_1 = require("../../Utils/services/notification.service");
const user_model_1 = require("../../DB/Models/user.model");
const post_model_1 = require("../../DB/Models/post.model");
const post_service_1 = require("../Post/post.service");
const redis_service_1 = require("../../DB/redis.service");
const comment_repo_1 = require("../../DB/repositries/comment.repo");
const comment_model_1 = require("../../DB/Models/comment.model");
class CommentService {
    _userRepo = new user_repo_1.UserRepository(user_model_1.UserModel);
    _postRepo = new post_repo_1.PostRepository(post_model_1.PostModel);
    _commentRepo = new comment_repo_1.CommentRepository(comment_model_1.CommentModel);
    _notificationRepo;
    constructor() {
        this._notificationRepo = new notification_service_1.NotificationService();
    }
    createComment = async (req, res) => {
        const { postId } = req.params;
        const { content, tags = [] } = req.body;
        const post = await this._postRepo.findOne({ filter: { _id: postId, $or: (0, post_service_1.getAvailbility)(req.user), } });
        if (!post)
            throw new error_response_1.BadRequestError("Post not found");
        const mentions = [];
        const FCM_Tokens = [];
        if (tags?.length) {
            const mentionedUser = await this._userRepo.find({
                filter: {
                    _id: { $in: tags }
                },
            });
            if (mentionedUser.length !== tags.length) {
                throw new error_response_1.NotFoundError("Tagged user not found");
            }
            for (const tag of tags) {
                mentions.push(tag);
                const tagged = await (0, redis_service_1.getFCM)({ userId: tag });
                tagged.map((token) => FCM_Tokens.push(token));
            }
        }
        const [comment] = (await this._commentRepo.create({
            data: [{
                    content: content,
                    postId: post._id,
                    createdBy: req.user._id,
                    tags: mentions,
                },],
        })) || [];
        if (FCM_Tokens.length && comment) {
            await this._notificationRepo.sendNotifications({
                tokens: FCM_Tokens,
                data: {
                    title: "Comment Mentioned",
                    body: JSON.stringify({
                        message: `${req.user.firstName} ${req.user.lastName} mentioned you in a new comment`,
                        postId: post._id.toString(),
                        commentId: comment?._id.toString(),
                    }),
                }
            });
        }
        return res.status(200).json({ message: "Comment created successfully", comment });
    };
    reactToComment = async (req, res) => {
        const { commentId } = req.params;
        const { react } = req.query;
        const comment = await this._commentRepo.findOneAndUpdate({
            filter: {
                _id: commentId,
            },
            update: {
                ...(Number(react) > 0
                    ? { $addToSet: { likes: req.user._id } }
                    : { $pull: { likes: req.user._id } })
            }
        });
        if (!comment) {
            throw new error_response_1.NotFoundError("Comment not found");
        }
        return res.status(200).json({
            message: "Comment reacted successfully",
            comment,
        });
    };
    createReply = async (req, res) => {
        const { postId, commentId } = req.params;
        const { content, tags = [] } = req.body;
        const comment = await this._commentRepo.findOne({
            filter: { _id: commentId, postId },
            options: {
                populate: [
                    {
                        path: "postId",
                        match: {
                            $or: (0, post_service_1.getAvailbility)(req.user)
                        }
                    }
                ]
            }
        });
        if (!comment)
            throw new error_response_1.BadRequestError("Comment not found");
        const mentions = [];
        const FCM_Tokens = [];
        if (tags?.length) {
            const mentionedUser = await this._userRepo.find({
                filter: {
                    _id: { $in: tags }
                },
            });
            if (mentionedUser.length !== tags.length) {
                throw new error_response_1.NotFoundError("Tagged user not found");
            }
            for (const tag of tags) {
                mentions.push(tag);
                const tagged = await (0, redis_service_1.getFCM)({ userId: tag });
                tagged.map((token) => FCM_Tokens.push(token));
            }
        }
        const post = comment.postId;
        const [reply] = (await this._commentRepo.create({
            data: [{
                    content: content,
                    postId: post._id,
                    createdBy: req.user._id,
                    tags: mentions,
                    commentId: comment._id,
                },],
        })) || [];
        if (FCM_Tokens.length && reply) {
            await this._notificationRepo.sendNotifications({
                tokens: FCM_Tokens,
                data: {
                    title: "Comment Mentioned",
                    body: JSON.stringify({
                        message: `${req.user.firstName} ${req.user.lastName} mentioned you in a new comment`,
                        postId: post._id,
                        commentId: comment._id,
                        replyId: reply._id,
                    }),
                }
            });
        }
        return res.status(200).json({ message: "Reply created successfully", reply });
    };
}
exports.default = new CommentService();
