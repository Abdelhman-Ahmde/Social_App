"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.UserModel = void 0;
const mongoose_1 = require("mongoose");
const auth_enum_1 = require("../../Utils/enums/auth.enum");
const hash_1 = require("../../Utils/security/hash");
const encryption_1 = require("../../Utils/security/encryption");
const email_event_1 = require("../../Utils/events/email.event");
const generateOTP_1 = require("../../Utils/generateOTP");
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
    confirmEmailAt: Date,
    password: {
        type: String,
        required: function () {
            return this.provider === auth_enum_1.ProviderEnum.SYSTEM;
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
    changeCredentialTime: Date,
    profileImage: String,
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
UserSchema.pre("validate", function () {
    this.email = this.email.toLowerCase().trim();
});
UserSchema.pre("save", async function () {
    if (this.isNew) {
        const otp = (0, generateOTP_1.generateOTP)();
        this.confirmEmailOTP = await (0, hash_1.generateHash)(otp);
        this.$locals.otp = otp;
    }
    this.wasNew = this.isNew;
    if (this.isModified("password")) {
        this.password = await (0, hash_1.generateHash)(this.password);
    }
    if (this.isModified("phone")) {
        this.phone = await (0, encryption_1.encrypt)(this.phone);
    }
});
UserSchema.post("save", async function () {
    const that = this;
    if (that.wasNew) {
        await email_event_1.emailEvent.emit("confirmEmail", {
            otp: this.$locals.otp,
            to: that.email,
            firstName: that.userName
        });
    }
});
exports.UserModel = (0, mongoose_1.model)("User", UserSchema);
