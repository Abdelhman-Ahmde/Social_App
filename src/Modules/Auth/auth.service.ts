import { Request, Response } from "express";
import { SignUpDto } from "./auth.dto";
import { UserModel } from "../../DB/Models/user.model";
import { UserRepository } from "../../DB/repositries/user.repo";
import { ConflictError } from "../../Utils/response/error.response";

class AuthService {
    private _userModel = new UserRepository(UserModel);
    constructor() { }

    signup = async (req: Request, res: Response): Promise<Response> => {
        const { userName, email, password }: SignUpDto = req.body;

        const checkUser = await this._userModel.findOne({
            filter: { email },
            select: "email",
        });
        if (checkUser) {
            throw new ConflictError("User already exists");
        }
        const createdUser = await this._userModel.create({ data: [{ userName, email, password }], option: { validateBeforeSave: true } });
        return res.status(200).json({ message: "User created successfully", createdUser });
    }

    login = (req: Request, res: Response): Response => {
        return res.status(200).json({ message: "Hello From Login API" });
    }
}

export default new AuthService();