"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.getAvailbility = void 0;
const user_model_1 = require("../../DB/Models/user.model");
const post_model_1 = require("../../DB/Models/post.model");
const user_repo_1 = require("../../DB/repositries/user.repo");
const post_repo_1 = require("../../DB/repositries/post.repo");
const notification_service_1 = require("../../Utils/services/notification.service");
const error_response_1 = require("../../Utils/response/error.response");
const redis_service_1 = require("../../DB/redis.service");
const auth_enum_1 = require("../../Utils/enums/auth.enum");
const getAvailbility = (user) => {
    return [
        { availability: auth_enum_1.AvailabilityEnum.PUBLIC },
        { availability: auth_enum_1.AvailabilityEnum.ONLY_ME, createdBy: user._id },
        { tags: { $in: [user._id] } },
    ];
};
exports.getAvailbility = getAvailbility;
class PostService {
    _userRepo = new user_repo_1.UserRepository(user_model_1.UserModel);
    _postRepo = new post_repo_1.PostRepository(post_model_1.PostModel);
    _notificationRepo;
    constructor() {
        this._notificationRepo = new notification_service_1.NotificationService();
    }
    createPost = async (req, res) => {
        const { content, availability, tags = [] } = req.body;
        const taggedUser = tags.length ? await this._userRepo.find({ filter: { _id: { $in: tags } }, select: "firstName lastName email" }) : [];
        if (taggedUser.length != tags.length) {
            throw new error_response_1.NotFoundError("User not found you tagged");
        }
        const tagged = taggedUser.map((user) => user._id);
        const tokenResults = await Promise.all(tags.map((tag) => (0, redis_service_1.getFCM)({ userId: tag })));
        const FCM_Tokens = [
            ...new Set(tokenResults.flat().filter((token) => Boolean(token)))
        ];
        if (!content) {
            throw new error_response_1.BadRequestError("Content is required");
        }
        const post = await this._postRepo.create({
            data: [{
                    content,
                    availability,
                    tags: tagged,
                    createdBy: req.user._id,
                }],
        }) || [];
        if (FCM_Tokens.length) {
            await this._notificationRepo.sendNotifications({
                tokens: FCM_Tokens,
                data: {
                    title: "Post Mentioned",
                    body: JSON.stringify({
                        message: `${req.user.firstName} ${req.user.lastName} mentioned you in a new post`,
                        type: "POST_MENTION",
                        postId: post?.[0]?._id.toString(),
                    }),
                }
            });
        }
        const populatedPost = await post?.[0]?.populate([
            {
                path: "createdBy",
                select: "firstName lastName email",
            }, {
                path: "tags",
                select: "firstName lastName email",
            }
        ]);
        return res.status(201).json({
            status: "Success",
            message: "Post created successfully",
            data: populatedPost
        });
    };
    reactToPost = async (req, res) => {
        const { postId } = req.params;
        const { react } = req.query;
        const post = await this._postRepo.findOneAndUpdate({
            filter: {
                _id: postId,
                $or: (0, exports.getAvailbility)(req.user),
            },
            update: {
                ...(Number(react) > 0
                    ? { $addToSet: { likes: req.user._id } }
                    : { $pull: { likes: req.user._id } })
            }
        });
        if (!post) {
            throw new error_response_1.NotFoundError("Post not found");
        }
        return res.status(200).json({
            message: "Post reacted successfully",
            post,
        });
    };
    async getAllPosts(user) {
        const posts = this._postRepo.find({
            filter: {
                $or: (0, exports.getAvailbility)(user)
            },
            options: {
                populate: [{
                        path: "createdBy",
                    },
                    {
                        path: "comments"
                    },
                ]
            }
        });
        return posts;
    }
}
exports.default = new PostService();
// likePost = async (req: Request<{postId: string}>, res: Response): Promise<Response> => {
//     const postId = req.params.postId as string;
//     const post = await this._postRepo.findById({ id:postId,select:"likes" });
//     if (!post) {
//         throw new NotFoundError("Post not found");
//     }
//     const userId = req.user._id as unknown as Types.ObjectId;
//     const isLiked = post.likes.some((id) => id.toString() === userId.toString());
//     await this._postRepo.updateOne({
//         filter: { _id: postId },
//         update: isLiked
//             ? { $pull: { likes: userId } }
//             : { $addToSet: { likes: userId } }
//     });
//     return res.status(200).json({
//         status: "Success",
//         message: isLiked ? "Post unliked successfully" : "Post liked successfully"
//     });
// }     
