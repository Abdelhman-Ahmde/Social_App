import { GraphQLSchema, GraphQLObjectType } from "graphql"
import { userGqlSchema } from "../User/gql/user.schema.gql"
import { postGQLSchema } from "../Post/gql/post.schema.gql"
const query = new GraphQLObjectType({
    name: "Query",
    fields: {
        ...userGqlSchema.registerQuery(),
        ...postGQLSchema.registerQuery(),
    },

})




export const schema = new GraphQLSchema({ query })
