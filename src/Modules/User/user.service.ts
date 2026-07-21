import { Request, Response } from "express";


class UserService {
    constructor(){

    }

    getProfile = async (req: Request, res: Response): Promise<Response> => {
        const user = req.user;
        return res.status(200).json({ message: "Profile fetched successfully", data: { user } });
    }
}

export default new UserService();