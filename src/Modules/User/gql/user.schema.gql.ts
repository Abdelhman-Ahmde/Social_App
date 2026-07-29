import { GraphQLObjectType, GraphQLString } from "graphql";
import { UserResolver, userResolver } from "./user.resolver";
import * as userGqlType from "./user.type.gql";
import * as userGqlArg from "./user.arg.gql";

class UserGqlSchema {
    private readonly resolver: UserResolver;
    constructor(){
        this.resolver = userResolver;
    }
    registerQuery() {
        return {
            getProfile:{
                type: userGqlType.profilResponseType,
                args: userGqlArg.profile,
                resolve: this.resolver.getProfile,
            }
        }
    }
}

export const userGqlSchema = new UserGqlSchema();