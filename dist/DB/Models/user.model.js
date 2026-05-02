"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.UserModel = void 0;
const mongoose_1 = require("mongoose");
const auth_enum_1 = require("../../Utils/enums/auth.enum");
const UserSchema = new mongoose_1.Schema({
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
    phone: { type: String, unique: true },
    address: String,
    gender: {
        type: String,
        enum: Object.values(auth_enum_1.GenderEnum),
        default: auth_enum_1.GenderEnum.MALE
    },
    role: {
        type: String,
        enum: Object.values(auth_enum_1.RoleEnum),
        default: auth_enum_1.RoleEnum.USER
    },
    provider: {
        type: String,
        enum: Object.values(auth_enum_1.ProviderEnum),
        default: auth_enum_1.ProviderEnum.SYSTEM
    },
}, {
    timestamps: true,
    toJSON: { virtuals: true },
    toObject: { virtuals: true }
});
UserSchema.virtual("userName").set(function (value) {
    const [firstName, lastName] = value.split(" ") || [];
    this.set({ firstName, lastName });
}).get(function () {
    return `${this.firstName} ${this.lastName}`;
});
exports.UserModel = (0, mongoose_1.model)("User", UserSchema);
