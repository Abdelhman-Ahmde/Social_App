import { model, Schema } from "mongoose";
import { GenderEnum, ProviderEnum, RoleEnum } from "../../Utils/enums/auth.enum";
import { HydratedDocument } from "mongoose";
import { generateHash } from "../../Utils/security/hash";
import { encrypt } from "../../Utils/security/encryption";
import { emailEvent } from "../../Utils/events/email.event";
import { generateOTP } from "../../Utils/generateOTP";

interface IUserLocals {
    otp?: string;
}
export interface IUser {
    firstName: string;
    lastName: string;
    userName?: string;

    email: string;
    confirmEmailOTP?: string;
    confirmEmailAt?: Date;

    password: string;
    resetPasswordOTP?: string;

    phone: string;
    address?: string;

    gender: GenderEnum;
    role?: RoleEnum;
    provider: ProviderEnum;
    profileImage?: string;

    createdAt: Date;
    updatedAt?: Date;

    changeCredentialTime?: Date;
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
    confirmEmailAt: Date,
    password: {
        type: String,
        required: function (): boolean {
            return this.provider === ProviderEnum.SYSTEM;
        },
        minlength: 6
    },
    resetPasswordOTP: String,
    phone: {
        type: String,
        unique: true,
        required: true
    },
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
    changeCredentialTime: Date,
    profileImage: String,

}
    , {
        timestamps: true,
        toJSON: { virtuals: true },
        toObject: { virtuals: true }
    })

UserSchema.virtual("userName").set(function (value: string) {
    const [firstName, lastName] = value.split(" ") || [];
    this.set({ firstName, lastName });
}).get(function () {
    return `${this.firstName} ${this.lastName}`;
})

UserSchema.pre("validate", function () {
    this.email = this.email.toLowerCase().trim();
})

UserSchema.pre("save", async function (this: HUserDocument & { wasNew: boolean, $locals: IUserLocals }) {
    if (this.isNew) {
        const otp = generateOTP();

        this.confirmEmailOTP = await generateHash(otp);

        this.$locals.otp = otp;
    }
    this.wasNew = this.isNew;
    if (this.isModified("password")) {
        this.password = await generateHash(this.password);
    }
    if (this.isModified("phone")) {
        this.phone = await encrypt(this.phone);
    }
});

UserSchema.post("save", async function () {
    const that = this as HUserDocument & { wasNew: boolean };
    if (that.wasNew) {
        await emailEvent.emit("confirmEmail", {
            otp: (this.$locals as IUserLocals).otp!,
            to: that.email,
            firstName: that.userName
        });
    }

})

export const UserModel = model<IUser>("User", UserSchema);
export type HUserDocument = HydratedDocument<IUser>;