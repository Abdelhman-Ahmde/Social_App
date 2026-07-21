"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
class UserService {
    constructor() {
    }
    getProfile = async (req, res) => {
        const user = req.user;
        return res.status(200).json({ message: "Profile fetched successfully", data: { user } });
    };
}
exports.default = new UserService();
