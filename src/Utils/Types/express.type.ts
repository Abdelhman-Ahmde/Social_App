import { HUserDocument } from "../../DB/Models/user.model";
import { CustomPayload } from "../services/token";


declare module "express-serve-static-core" {
    interface Request {
        user: HUserDocument;
        decodedToken: CustomPayload;
    }
}