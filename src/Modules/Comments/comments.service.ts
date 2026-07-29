import { Request, Response } from "express";
import { BadRequestError, NotFoundError } from "../../Utils/response/error.response";
import { UserRepository } from "../../DB/repositries/user.repo";
import { PostRepository } from "../../DB/repositries/post.repo";
import { NotificationService } from "../../Utils/services/notification.service";
import { UserModel } from "../../DB/Models/user.model";
import { IPost, PostModel } from "../../DB/Models/post.model";
import { getAvailbility } from "../Post/post.service";
import { HydrateOptions, Types } from "mongoose";
import { getFCM } from "../../DB/redis.service";
import { CommentRepository } from "../../DB/repositries/comment.repo";
import { CommentModel } from "../../DB/Models/comment.model";
import { reactParamCommentDto, replyBodyCommentDto, replyParamCommentDto } from "./comments.dto";
import { HydratedDocument } from "mongoose";



class CommentService {
    private readonly _userRepo = new UserRepository(UserModel);
    private readonly _postRepo = new PostRepository(PostModel);
    private readonly _commentRepo = new CommentRepository(CommentModel);
    private readonly _notificationRepo: NotificationService;

    constructor() {
        this._notificationRepo = new NotificationService();
    }

    createComment = async (req: Request, res: Response): Promise<Response> => {
        const { postId } = req.params;
        const { content, tags = [] } = req.body;

        const post = await this._postRepo.findOne(
            { filter: { _id: postId, $or: getAvailbility(req.user), } }
        );
        if (!post) throw new BadRequestError("Post not found");

        const mentions: Types.ObjectId[] = [];
        const FCM_Tokens: string[] = [];

        if (tags?.length) {
            const mentionedUser = await this._userRepo.find({
                filter: {
                    _id: { $in: tags }
                },
            });
            if (mentionedUser.length !== tags.length) {
                throw new NotFoundError("Tagged user not found");
            }
            for (const tag of tags) {
                mentions.push(tag);
                const tagged = await getFCM({ userId: tag });
                tagged.map((token: string) => FCM_Tokens.push(token))
            }
        }
        const [comment] = (await this._commentRepo.create({
            data: [{
                content: content as string,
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


        return res.status(200).json({ message: "Comment created successfully", comment })
    }
    reactToComment = async (req: Request, res: Response): Promise<Response> => {
        const { commentId } = req.params as reactParamCommentDto;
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
        })

        if (!comment) {
            throw new NotFoundError("Comment not found");
        }

        return res.status(200).json({
            message: "Comment reacted successfully",
            comment,
        })
    }
    createReply = async (req: Request, res: Response): Promise<Response> => {
        const { postId, commentId } = req.params as replyParamCommentDto;
        const { content, tags = [] } = req.body;

        const comment = await this._commentRepo.findOne({
            filter: { _id: commentId, postId },
            options: {
                populate: [
                    {
                        path: "postId",
                        match: {
                            $or: getAvailbility(req.user)
                        }
                    }]
            }
        }
        );
        if (!comment) throw new BadRequestError("Comment not found");

        const mentions: Types.ObjectId[] = [];
        const FCM_Tokens: string[] = [];

        if (tags?.length) {
            const mentionedUser = await this._userRepo.find({
                filter: {
                    _id: { $in: tags }
                },
            });
            if (mentionedUser.length !== tags.length) {
                throw new NotFoundError("Tagged user not found");
            }
            for (const tag of tags) {
                mentions.push(tag);
                const tagged = await getFCM({ userId: tag });
                tagged.map((token: string) => FCM_Tokens.push(token))
            }
        }
        const post = comment.postId as HydratedDocument<IPost>;
        const [reply] = (await this._commentRepo.create({
            data: [{
                content: content as string,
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


        return res.status(200).json({ message: "Reply created successfully", reply })
    }
}

export default new CommentService();