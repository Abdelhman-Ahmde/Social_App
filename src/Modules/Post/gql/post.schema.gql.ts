import * as postTypes from "./post.type.gql";
import { postResolver, PostResolver } from "./post.resolver";

export class PostGQLSchema {
    private resolver: PostResolver;

    constructor() {
        this.resolver = postResolver;
    }

    registerQuery() {
        return {
            postList: {
                type: postTypes.postList,
                resolve: this.resolver.getPosts,
            },
        };
    }
}

export const postGQLSchema = new PostGQLSchema();