import { Request, Response } from "express";
import { HUserDocument, UserModel } from "../../DB/Models/user.model";
import { PostModel } from "../../DB/Models/post.model";
import { UserRepository } from "../../DB/repositries/user.repo";
import { PostRepository } from "../../DB/repositries/post.repo";
import { NotificationService } from "../../Utils/services/notification.service";
import { createPostDto, reactParamPostDto, reactQueryPostDto } from "./post.dto";
import { BadRequestError, NotFoundError } from "../../Utils/response/error.response";
import { Types } from "mongoose";
import { getFCM } from "../../DB/redis.service";
import { AvailabilityEnum } from "../../Utils/enums/auth.enum";


export const getAvailbility = (user: HUserDocument) => {
    return [
        { availability: AvailabilityEnum.PUBLIC },
        { availability: AvailabilityEnum.ONLY_ME, createdBy: user._id },
        { tags: { $in: [user._id] } },
    ]
}
class PostService {

    private readonly _userRepo = new UserRepository(UserModel);
    private readonly _postRepo = new PostRepository(PostModel);
    private readonly _notificationRepo: NotificationService;

    constructor() {
        this._notificationRepo = new NotificationService();
    }

    createPost = async (req: Request, res: Response): Promise<Response> => {
        const { content, availability, tags = [] }: createPostDto = req.body;

        const taggedUser = tags.length ? await this._userRepo.find({ filter: { _id: { $in: tags } }, select: "firstName lastName email" }) : [];

        if (taggedUser.length != tags.length) {
            throw new NotFoundError("User not found you tagged");
        }

        const tagged = taggedUser.map((user) => user._id as Types.ObjectId);
        const tokenResults = await Promise.all(
            tags.map((tag: string) => getFCM({ userId: tag }))
        );
        const FCM_Tokens = [
            ...new Set(
                tokenResults.flat().filter((token): token is string => Boolean(token))
            )]

        if (!content) {
            throw new BadRequestError("Content is required");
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
        ])


        return res.status(201).json({
            status: "Success",
            message: "Post created successfully",
            data: populatedPost
        })
    }

    reactToPost = async (req: Request, res: Response): Promise<Response> => {
        const { postId } = req.params as reactParamPostDto;
        const { react } = req.query;

        const post = await this._postRepo.findOneAndUpdate({
            filter: {
                _id: postId,
                $or: getAvailbility(req.user),
            },
            update: {
                ...(Number(react) > 0
                    ? { $addToSet: { likes: req.user._id } }
                    : { $pull: { likes: req.user._id } })
            }
        })

        if (!post) {
            throw new NotFoundError("Post not found");
        }

        return res.status(200).json({
            message: "Post reacted successfully",
            post,
        })
    }
    async getAllPosts(user:HUserDocument){
        const posts = this._postRepo.find({
            filter:{
                $or:getAvailbility(user)
            },
            options:{
                populate:[{
                    path:"createdBy",
                },
            {
                path:"comments"
            },
        ]
            }
        });
        return posts;
    }
}
export default new PostService();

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