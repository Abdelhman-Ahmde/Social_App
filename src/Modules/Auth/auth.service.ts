import { Request, Response } from "express";
import { SignUpDto, LoginDto, ConfirmEmailDto } from "./auth.dto";
import { UserModel } from "../../DB/Models/user.model";
import { UserRepository } from "../../DB/repositries/user.repo";
import { BadRequestError, ConflictError, NotFoundError } from "../../Utils/response/error.response";
import { compareHash } from "../../Utils/security/hash";
import { TokenService } from "../../Utils/services/token";
import { LogoutEnum, ProviderEnum } from "../../Utils/enums/auth.enum";
import { addFCM, getFCM, revokeTokenKey, set, update } from "../../DB/redis.service";
import { GOOGLE_CLIENT_ID, JWT_EXPIRES_TIME } from "../../Config/config.service";
import { OAuth2Client } from "google-auth-library";
import { notificationService } from "../../Utils/services/notification.service";

class AuthService {
    private _userRepo = new UserRepository(UserModel);
    private _tokenService = new TokenService();
    constructor() {
        this._tokenService = new TokenService();
    }

    // signup
    signup = async (req: Request, res: Response): Promise<Response> => {
        const { userName, email, password, phone }: SignUpDto = req.body;

        const checkUser = await this._userRepo.findOne({
            filter: { email },
            select: "email",
        });
        if (checkUser) {
            throw new ConflictError("User already exists");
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
    }

    // confirm email
    confirmEmail = async (req: Request, res: Response): Promise<Response> => {
        const { email, otp }: ConfirmEmailDto = req.body;
        const user = await this._userRepo.findOne({
            filter: {
                email,
                confirmEmailOTP: { $exists: true },
                confirmEmailAt: { $exists: false }
            },
            select: "email confirmEmailOTP",
        });
        if (!user) {
            throw new NotFoundError("User not found");
        }
        console.log("OTP in request:", otp);
        console.log("Hash in DB:", user.confirmEmailOTP);
        const isOtpValid = await compareHash(otp, user?.confirmEmailOTP as string);
        if (!isOtpValid) {
            throw new BadRequestError("Invalid OTP");
        }
        await this._userRepo.updateOne({
            filter: { email },
            update: {
                confirmEmailAt: new Date(),
                $unset: { confirmEmailOTP: true }
            }
        });
        return res.status(200).json({ message: "Email confirmed successfully" });
    }

    // login
    login = async (req: Request, res: Response): Promise<Response> => {
        const { email, password, FCM }: LoginDto = req.body;
        const user = await this._userRepo.findOne({
            filter: { email, confirmEmailAt: { $exists: true } },
            select: "email password",
        });
        if (!user) {
            throw new NotFoundError("User not found");
        }
        const isPasswordValid = await compareHash(password, user?.password as string);
        if (!isPasswordValid) {
            throw new BadRequestError("Invalid password");
        }
        if (FCM) {
            await addFCM({ userId: user._id, FCMToken: FCM });
            const tokens = await getFCM({ userId: user._id });
            console.log(tokens);
            
            if(tokens?.length){
                await notificationService.sendNotifications({
                    tokens,
                    data:{
                        title: "Login",
                        body: `Login successfully at ${Date.now()}`,
                    }
                })
            }
        }

        const credentials = await this._tokenService.getNewLoginCredentials(user as any)
        return res.status(200).json({ message: "Login successfully", data: { credentials } });
    }

    // logout
    logoutWithRedis = async (req: Request, res: Response): Promise<Response> => {
        const { flag } = req.body;
        let status = 200;
        switch (flag) {
            case LogoutEnum.LOGOUT:
                await set({
                    key: revokeTokenKey({ userId: req.decodedToken._id, jti: req.decodedToken.jti }),
                    value: req.decodedToken.jti,
                    ttl: Number(JWT_EXPIRES_TIME)
                })
                status = 201;
                break;
            case LogoutEnum.LOGOUT_FROM_ALL:
                await this._userRepo.updateOne({
                    filter: { _id: req.decodedToken._id },
                    update: { $unset: { changeCredentialTime: Date.now() } }
                })
                status = 200;
                break;
        }
        return res.status(status).json({ message: "Logout successfully" });
    }

    // verify google token
    verifyGoogleToken = async ({ idToken }: { idToken: string }) => {
        const client = new OAuth2Client(GOOGLE_CLIENT_ID);
        const ticket = await client.verifyIdToken({
            idToken,
            audience: GOOGLE_CLIENT_ID,
        });
        const payload = ticket.getPayload();
        return payload;
    }

    // social login
    googleLogin = async (req: Request, res: Response): Promise<Response> => {
        const { idToken } = req.body;
        const { email, picture, given_name, family_name, email_verified }: any = await this.verifyGoogleToken({ idToken });
        if (!email_verified)
            throw new BadRequestError("Email Not Verified");
        const user = await this._userRepo.findOne({ filter: { email } })
        if (user) {
            if (user.provider !== ProviderEnum.GOOGLE) {
                throw new BadRequestError(
                    "This email is registered using another login method."
                );
            }

            const credentials = await this._tokenService.getNewLoginCredentials(user as any);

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
                        provider: ProviderEnum.GOOGLE,
                    }
                ],

            })
            const credentials = await this._tokenService.getNewLoginCredentials(newUser as any);
            return res.status(201).json({ message: "User Created Successfully", data: { credentials } });
        }
    }
}

export default new AuthService();