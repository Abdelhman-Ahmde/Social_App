"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const user_model_1 = require("../../DB/Models/user.model");
const user_repo_1 = require("../../DB/repositries/user.repo");
const error_response_1 = require("../../Utils/response/error.response");
class AuthService {
    _userModel = new user_repo_1.UserRepository(user_model_1.UserModel);
    constructor() { }
    signup = async (req, res) => {
        const { userName, email, password } = req.body;
        const checkUser = await this._userModel.findOne({
            filter: { email },
            select: "email",
        });
        if (checkUser) {
            throw new error_response_1.ConflictError("User already exists");
        }
        const createdUser = await this._userModel.create({ data: [{ userName, email, password }], option: { validateBeforeSave: true } });
        return res.status(200).json({ message: "User created successfully", createdUser });
    };
    login = (req, res) => {
        return res.status(200).json({ message: "Hello From Login API" });
    };
}
exports.default = new AuthService();
