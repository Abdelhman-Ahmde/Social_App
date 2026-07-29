"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.schema = void 0;
const graphql_1 = require("graphql");
const user_schema_gql_1 = require("../User/gql/user.schema.gql");
const post_schema_gql_1 = require("../Post/gql/post.schema.gql");
const query = new graphql_1.GraphQLObjectType({
    name: "Query",
    fields: {
        ...user_schema_gql_1.userGqlSchema.registerQuery(),
        ...post_schema_gql_1.postGQLSchema.registerQuery(),
    },
});
exports.schema = new graphql_1.GraphQLSchema({ query });
