"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.schema = void 0;
const graphql_1 = require("graphql");
const query = new graphql_1.GraphQLObjectType({
    name: "Query",
    fields: {
    //fields Here
    }
});
const mutation = new graphql_1.GraphQLObjectType({
    name: "Mutation",
    fields: {
    //fields Here
    }
});
exports.schema = new graphql_1.GraphQLSchema({ query, mutation });
