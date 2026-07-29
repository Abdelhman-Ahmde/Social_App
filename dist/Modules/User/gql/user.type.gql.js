"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.profilResponseType = exports.ounUserGqlType = exports.ProviderEnumType = exports.RoleEnumType = exports.GenderEnumType = void 0;
const graphql_1 = require("graphql");
const auth_enum_1 = require("../../../Utils/enums/auth.enum");
exports.GenderEnumType = new graphql_1.GraphQLEnumType({
    name: "GenderEnumType",
    values: {
        MALE: {
            value: auth_enum_1.GenderEnum.MALE
        },
        FEMALE: {
            value: auth_enum_1.GenderEnum.FEMALE
        }
    }
});
exports.RoleEnumType = new graphql_1.GraphQLEnumType({
    name: "RoleEnumType",
    values: {
        USER: {
            value: auth_enum_1.RoleEnum.USER
        },
        ADMIN: {
            value: auth_enum_1.RoleEnum.ADMIN
        },
    }
});
exports.ProviderEnumType = new graphql_1.GraphQLEnumType({
    name: "ProviderEnumType",
    values: {
        SYSTEM: {
            value: auth_enum_1.ProviderEnum.SYSTEM
        },
        GOOGLE: {
            value: auth_enum_1.ProviderEnum.GOOGLE
        },
        GITHUB: {
            value: auth_enum_1.ProviderEnum.GITHUB
        },
    }
});
exports.ounUserGqlType = new graphql_1.GraphQLObjectType({
    name: "ounsUserGqlType",
    fields: () => ({
        _id: { type: graphql_1.GraphQLID },
        userName: {
            type: graphql_1.GraphQLString,
            resolve: (parent) => {
                return parent.gender === auth_enum_1.GenderEnum.MALE
                    ? `MR :: ${parent.userName}`
                    : `MS :: ${parent.userName}`;
            }
        },
        firstName: { type: graphql_1.GraphQLString },
        lastName: { type: graphql_1.GraphQLString },
        email: { type: graphql_1.GraphQLString },
        confirmEmailAt: { type: graphql_1.GraphQLString },
        confirmEmailOTP: { type: graphql_1.GraphQLString },
        password: { type: graphql_1.GraphQLString },
        resetPasswordOTP: { type: graphql_1.GraphQLString },
        changeCredentialTime: { type: graphql_1.GraphQLString },
        phone: { type: graphql_1.GraphQLString },
        address: { type: graphql_1.GraphQLString },
        gender: { type: exports.GenderEnumType },
        role: { type: exports.RoleEnumType },
        provider: { type: exports.ProviderEnumType },
        createdAt: { type: graphql_1.GraphQLString },
        updatedAt: { type: graphql_1.GraphQLString },
    }),
});
exports.profilResponseType = new graphql_1.GraphQLObjectType({
    name: "profilResponseType",
    fields: {
        message: { type: new graphql_1.GraphQLNonNull(graphql_1.GraphQLString) },
        data: { type: exports.ounUserGqlType },
    },
});
