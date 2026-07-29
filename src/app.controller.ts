import express from "express";
import { Express, Request, Response, NextFunction } from "express";
import cors from "cors";
import helmet from "helmet";
import { AuthController, CommentsController, PostController, UserController } from "./Modules";
import { globalErrorHandler, NotFoundError } from "./Utils/response/error.response";
import { corsOptions } from "./Utils/cors/cors.utils";
import { customRateLimiter } from "./Utils/rateLimiter/rateLimiter.utils";
import connectDB from "./DB/connection";
import { redisConnection } from "./DB/redis.connction";
import { notificationService } from "./Utils/services/notification.service";
import { createHandler } from "graphql-http/lib/use/express";
import { schema } from "./Modules/graphQl/index";
import { authrntication } from "./Middleware/authentication.middleware";
import { TokenTypeEnum } from "./Utils/enums/auth.enum";

export const bootstrap = async () => {
    const app: Express = express();
    const PORT: Number | string = 3000;
    app.use(express.json(), cors(corsOptions), helmet(), customRateLimiter);

    app.get("/", (req: Request, res: Response, next: NextFunction): Response => {
        return res.status(200).json({ message: "Hello World" })
    })
    
    app.use("/graphql",
        authrntication({TokenType:TokenTypeEnum.ACCESS}) 
        ,createHandler({
            schema:schema,
            context: (req) => ({
                user:req.raw.user,
                decodedToken:req.raw.decodedToken,
            })
         }));
    
    app.use("/send-notification", (req: Request, res: Response) => {
        const notification = notificationService.sendNotification({
            token: req.body.token,
            data: {
                title: "First Notification",
                body: "This is a test notification"
            }
        });
        return res.status(200).json({ message: "Notification sent" })
    })
    await connectDB();
    await redisConnection();
    app.use("/api/auth", AuthController);
    app.use("/api/post", PostController);
    app.use("/api/user", UserController);
    app.use(globalErrorHandler);
    app.use("{/*dummy}", (req: Request, res: Response, next: NextFunction): Response => {
        throw new NotFoundError("Not Found Handler");
    })
    app.listen(PORT, () => {
        console.log(`Server is running on http://localhost:${PORT}`);
    })
}