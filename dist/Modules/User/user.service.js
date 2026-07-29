"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
class UserService {
    constructor() {
    }
    getProfile = async (user) => {
        return {
            message: "Profile fetched successfully",
            data: user,
        };
    };
}
exports.default = new UserService();
