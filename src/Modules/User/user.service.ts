import { Request, Response } from "express";


class UserService {
    constructor(){

    }

    getProfile = async (user: any) => {
        return { 
            message: "Profile fetched successfully",
            data:  user,
        };
    }
}

export default new UserService();