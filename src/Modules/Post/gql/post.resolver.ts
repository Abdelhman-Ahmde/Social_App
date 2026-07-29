import { HUserDocument } from "../../../DB/Models/user.model";
import postService from "../post.service";

export class PostResolver {
    getPosts = async (_: any, __: any, context: any) => {
        const { user } = context;
        const data = await postService.getAllPosts(user);
        return {
            message: "Posts fetched successfully",
            data: {
                docs: data,
            }
        }
    }

}

export const postResolver = new PostResolver();