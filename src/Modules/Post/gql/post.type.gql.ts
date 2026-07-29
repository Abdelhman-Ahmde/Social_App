import {
    GraphQLEnumType,
    GraphQLID,
    GraphQLInt,
    GraphQLList,
    GraphQLNonNull,
    GraphQLObjectType,
    GraphQLString,
} from "graphql";

import { AvailabilityEnum } from "../../../Utils/enums/auth.enum";
import { ounUserGqlType } from "../../User/gql/user.type.gql";

export const PostGqlAvailabilityEnum = new GraphQLEnumType({
    name: "AvailabilityEnum",

    values: {
        Public: {
            value: AvailabilityEnum.PUBLIC,
        },
        Friends: {
            value: AvailabilityEnum.FRIENDS,
        },
        Only_Me: {
            value: AvailabilityEnum.ONLY_ME,
        },
    },
});

export const OnePostType = new GraphQLObjectType({
    name: "OnePostResponse",
    fields: {
        _id: {type: new GraphQLNonNull(GraphQLID),},
        content: {type: GraphQLString,},
        attachments: {type: new GraphQLList(GraphQLString),},
        likes: {type: new GraphQLList(ounUserGqlType),},
        tags: {type: new GraphQLList(ounUserGqlType),},
        availability: {type: PostGqlAvailabilityEnum,},
        createdBy: {type: new GraphQLNonNull(ounUserGqlType),},
        updatedBy: {type: ounUserGqlType,},
        restoredBy: {type: new GraphQLList(ounUserGqlType),},
        createdAt: {type: GraphQLString,},
        updatedAt: {type: GraphQLString,},
        deletedAt: {type: GraphQLString,},
        restoredAt: {type: GraphQLString,},
        comments: {type: new GraphQLList(GraphQLString),},
    },
});
export const postList = new GraphQLObjectType({
    name: "PostList",
    description: "List of posts",
    fields: {
        message: { type: GraphQLString, },
        data: {
            type: new GraphQLObjectType({
                name:"PostListOutput",
                fields:{
                    docs:{
                        type: new GraphQLList(OnePostType)
                    }
                }
            }),
        },
    },
})