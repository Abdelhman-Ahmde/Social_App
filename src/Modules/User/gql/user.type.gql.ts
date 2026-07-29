import { GraphQLEnumType, GraphQLID, GraphQLNonNull, GraphQLObjectType, GraphQLString } from "graphql";
import { GenderEnum, ProviderEnum, RoleEnum } from "../../../Utils/enums/auth.enum";
import { HUserDocument } from "../../../DB/Models/user.model";



export const GenderEnumType = new GraphQLEnumType({
    name: "GenderEnumType",
    values: {
        MALE: {
            value: GenderEnum.MALE
        },
        FEMALE: {
            value: GenderEnum.FEMALE
        }
    }
});

export const RoleEnumType = new GraphQLEnumType({
    name: "RoleEnumType",
    values: {
        USER: {
            value: RoleEnum.USER
        },
        ADMIN: {
            value: RoleEnum.ADMIN
        },

    }
});

export const ProviderEnumType = new GraphQLEnumType({
    name: "ProviderEnumType",
    values: {
        SYSTEM: {
            value: ProviderEnum.SYSTEM
        },
        GOOGLE: {
            value: ProviderEnum.GOOGLE
        },
        GITHUB: {
            value: ProviderEnum.GITHUB
        },
    }
});

export const ounUserGqlType: GraphQLObjectType = new GraphQLObjectType({
    name: "ounsUserGqlType",
    fields: () => ({
        _id: { type: GraphQLID },
        userName: {
            type: GraphQLString,
            resolve: (parent: HUserDocument) => {
                return parent.gender === GenderEnum.MALE
                    ? `MR :: ${parent.userName}`
                    : `MS :: ${parent.userName}`;
            }
        },
        firstName: { type: GraphQLString },
        lastName: { type: GraphQLString },
        email: { type: GraphQLString },
        confirmEmailAt: { type: GraphQLString },
        confirmEmailOTP: { type: GraphQLString },
        password: { type: GraphQLString },
        resetPasswordOTP: { type: GraphQLString },
        changeCredentialTime: { type: GraphQLString },
        phone: { type: GraphQLString },
        address: { type: GraphQLString },
        gender: { type: GenderEnumType },
        role: { type: RoleEnumType },
        provider: { type: ProviderEnumType },
        createdAt: { type: GraphQLString },
        updatedAt: { type: GraphQLString },


    }),
});

export const profilResponseType = new GraphQLObjectType({
    name: "profilResponseType",
    fields: {
        message: { type: new GraphQLNonNull(GraphQLString) },
        data: { type: ounUserGqlType },
    },
});

