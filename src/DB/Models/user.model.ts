import { model, Schema } from "mongoose";
import { GenderEnum, ProviderEnum, RoleEnum } from "../../Utils/enums/auth.enum";
import { HydratedDocument } from "mongoose";


export interface IUser {
    firstName: string;
    lastName: string;
    userName?: string;

    email: string;
    confirmEmailOTP?: string;
    confirmEmail: Date;

    password: string;
    resetPasswordOTP?: string;

    phone?: string;
    address?: string;
    
    gender: GenderEnum;
    role?: RoleEnum;
    provider: ProviderEnum;

    createdAt: Date;
    updatedAt?: Date;
    
}

const UserSchema = new Schema<IUser>({
    firstName: {
        type: String,
        required: true,
        trim: true,
        minlength: 3,
        maxlength: 30
    },
    lastName: {
        type: String,
        required: true,
        trim: true,
        minlength: 3,
        maxlength: 30
    },
    email: {
        type: String,
        required: true,
        unique: true,
    },
    confirmEmailOTP: String,
    confirmEmail: Date,
    password: {
        type: String,
        required: true,
        minlength: 6
    },
    resetPasswordOTP: String,
    phone: {type: String,unique: true},
    address: String,
    gender: {
        type: String,
        enum: Object.values(GenderEnum),
        default: GenderEnum.MALE
    },
    role: {
        type: String,
        enum: Object.values(RoleEnum),
        default: RoleEnum.USER
    },
    provider: {
        type: String,
        enum: Object.values(ProviderEnum),
        default: ProviderEnum.SYSTEM
    },
    
}
,{
    timestamps: true,
    toJSON: { virtuals: true },
    toObject: { virtuals: true }
})

UserSchema.virtual("userName").set(function (value: string) {
    const [firstName, lastName] = value.split(" ") || [];
    this.set({firstName, lastName});
}).get(function () {
    return `${this.firstName} ${this.lastName}`;
})

export const UserModel = model<IUser>("User", UserSchema);
export type HUserDocument = HydratedDocument<IUser>;