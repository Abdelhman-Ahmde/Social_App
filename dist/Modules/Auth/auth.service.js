"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const user_model_1 = require("../../DB/Models/user.model");
const user_repo_1 = require("../../DB/repositries/user.repo");
const error_response_1 = require("../../Utils/response/error.response");
const hash_1 = require("../../Utils/security/hash");
const token_1 = require("../../Utils/services/token");
const auth_enum_1 = require("../../Utils/enums/auth.enum");
const redis_service_1 = require("../../DB/redis.service");
const config_service_1 = require("../../Config/config.service");
const google_auth_library_1 = require("google-auth-library");
const notification_service_1 = require("../../Utils/services/notification.service");
class AuthService {
    _userRepo = new user_repo_1.UserRepository(user_model_1.UserModel);
    _tokenService = new token_1.TokenService();
    constructor() {
        this._tokenService = new token_1.TokenService();
    }
    // signup
    signup = async (req, res) => {
        const { userName, email, password, phone } = req.body;
        const checkUser = await this._userRepo.findOne({
            filter: { email },
            select: "email",
        });
        if (checkUser) {
            throw new error_response_1.ConflictError("User already exists");
        }
        const createdUser = await this._userRepo.create({
            data: [
                {
                    userName,
                    email,
                    password,
                    phone,
                }
            ],
            option: { validateBeforeSave: true }
        });
        return res.status(200).json({ message: "User created successfully", createdUser });
    };
    // confirm email
    confirmEmail = async (req, res) => {
        const { email, otp } = req.body;
        const user = await this._userRepo.findOne({
            filter: {
                email,
                confirmEmailOTP: { $exists: true },
                confirmEmailAt: { $exists: false }
            },
            select: "email confirmEmailOTP",
        });
        if (!user) {
            throw new error_response_1.NotFoundError("User not found");
        }
        console.log("OTP in request:", otp);
        console.log("Hash in DB:", user.confirmEmailOTP);
        const isOtpValid = await (0, hash_1.compareHash)(otp, user?.confirmEmailOTP);
        if (!isOtpValid) {
            throw new error_response_1.BadRequestError("Invalid OTP");
        }
        await this._userRepo.updateOne({
            filter: { email },
            update: {
                confirmEmailAt: new Date(),
                $unset: { confirmEmailOTP: true }
            }
        });
        return res.status(200).json({ message: "Email confirmed successfully" });
    };
    // login
    login = async (req, res) => {
        const { email, password, FCM } = req.body;
        const user = await this._userRepo.findOne({
            filter: { email, confirmEmailAt: { $exists: true } },
            select: "email password",
        });
        if (!user) {
            throw new error_response_1.NotFoundError("User not found");
        }
        const isPasswordValid = await (0, hash_1.compareHash)(password, user?.password);
        if (!isPasswordValid) {
            throw new error_response_1.BadRequestError("Invalid password");
        }
        if (FCM) {
            await (0, redis_service_1.addFCM)({ userId: user._id, FCMToken: FCM });
            const tokens = await (0, redis_service_1.getFCM)({ userId: user._id });
            console.log(tokens);
            if (tokens?.length) {
                await notification_service_1.notificationService.sendNotifications({
                    tokens,
                    data: {
                        title: "Login",
                        body: `Login successfully at ${Date.now()}`,
                    }
                });
            }
        }
        const credentials = await this._tokenService.getNewLoginCredentials(user);
        return res.status(200).json({ message: "Login successfully", data: { credentials } });
    };
    // logout
    logoutWithRedis = async (req, res) => {
        const { flag } = req.body;
        let status = 200;
        switch (flag) {
            case auth_enum_1.LogoutEnum.LOGOUT:
                await (0, redis_service_1.set)({
                    key: (0, redis_service_1.revokeTokenKey)({ userId: req.decodedToken._id, jti: req.decodedToken.jti }),
                    value: req.decodedToken.jti,
                    ttl: Number(config_service_1.JWT_EXPIRES_TIME)
                });
                status = 201;
                break;
            case auth_enum_1.LogoutEnum.LOGOUT_FROM_ALL:
                await this._userRepo.updateOne({
                    filter: { _id: req.decodedToken._id },
                    update: { $unset: { changeCredentialTime: Date.now() } }
                });
                status = 200;
                break;
        }
        return res.status(status).json({ message: "Logout successfully" });
    };
    // verify google token
    verifyGoogleToken = async ({ idToken }) => {
        const client = new google_auth_library_1.OAuth2Client(config_service_1.GOOGLE_CLIENT_ID);
        const ticket = await client.verifyIdToken({
            idToken,
            audience: config_service_1.GOOGLE_CLIENT_ID,
        });
        const payload = ticket.getPayload();
        return payload;
    };
    // social login
    googleLogin = async (req, res) => {
        const { idToken } = req.body;
        const { email, picture, given_name, family_name, email_verified } = await this.verifyGoogleToken({ idToken });
        if (!email_verified)
            throw new error_response_1.BadRequestError("Email Not Verified");
        const user = await this._userRepo.findOne({ filter: { email } });
        if (user) {
            if (user.provider !== auth_enum_1.ProviderEnum.GOOGLE) {
                throw new error_response_1.BadRequestError("This email is registered using another login method.");
            }
            const credentials = await this._tokenService.getNewLoginCredentials(user);
            return res.status(200).json({
                message: "Login With Google Successfully",
                data: { credentials }
            });
        }
        else {
            //create user
            const newUser = await this._userRepo.create({
                data: [
                    {
                        firstName: given_name,
                        lastName: family_name,
                        email,
                        profileImage: picture,
                        provider: auth_enum_1.ProviderEnum.GOOGLE,
                    }
                ],
            });
            const credentials = await this._tokenService.getNewLoginCredentials(newUser);
            return res.status(201).json({ message: "User Created Successfully", data: { credentials } });
        }
    };
}
exports.default = new AuthService();
