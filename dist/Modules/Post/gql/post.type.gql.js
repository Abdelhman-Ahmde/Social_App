"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.postList = exports.OnePostType = exports.PostGqlAvailabilityEnum = void 0;
const graphql_1 = require("graphql");
const auth_enum_1 = require("../../../Utils/enums/auth.enum");
const user_type_gql_1 = require("../../User/gql/user.type.gql");
exports.PostGqlAvailabilityEnum = new graphql_1.GraphQLEnumType({
    name: "AvailabilityEnum",
    values: {
        Public: {
            value: auth_enum_1.AvailabilityEnum.PUBLIC,
        },
        Friends: {
            value: auth_enum_1.AvailabilityEnum.FRIENDS,
        },
        Only_Me: {
            value: auth_enum_1.AvailabilityEnum.ONLY_ME,
        },
    },
});
exports.OnePostType = new graphql_1.GraphQLObjectType({
    name: "OnePostResponse",
    fields: {
        _id: { type: new graphql_1.GraphQLNonNull(graphql_1.GraphQLID), },
        content: { type: graphql_1.GraphQLString, },
        attachments: { type: new graphql_1.GraphQLList(graphql_1.GraphQLString), },
        likes: { type: new graphql_1.GraphQLList(user_type_gql_1.ounUserGqlType), },
        tags: { type: new graphql_1.GraphQLList(user_type_gql_1.ounUserGqlType), },
        availability: { type: exports.PostGqlAvailabilityEnum, },
        createdBy: { type: new graphql_1.GraphQLNonNull(user_type_gql_1.ounUserGqlType), },
        updatedBy: { type: user_type_gql_1.ounUserGqlType, },
        restoredBy: { type: new graphql_1.GraphQLList(user_type_gql_1.ounUserGqlType), },
        createdAt: { type: graphql_1.GraphQLString, },
        updatedAt: { type: graphql_1.GraphQLString, },
        deletedAt: { type: graphql_1.GraphQLString, },
        restoredAt: { type: graphql_1.GraphQLString, },
        comments: { type: new graphql_1.GraphQLList(graphql_1.GraphQLString), },
    },
});
exports.postList = new graphql_1.GraphQLObjectType({
    name: "PostList",
    description: "List of posts",
    fields: {
        message: { type: graphql_1.GraphQLString, },
        data: {
            type: new graphql_1.GraphQLObjectType({
                name: "PostListOutput",
                fields: {
                    docs: {
                        type: new graphql_1.GraphQLList(exports.OnePostType)
                    }
                }
            }),
        },
    },
});
