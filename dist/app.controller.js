"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.bootstrap = void 0;
const express_1 = __importDefault(require("express"));
const cors_1 = __importDefault(require("cors"));
const helmet_1 = __importDefault(require("helmet"));
const Modules_1 = require("./Modules");
const error_response_1 = require("./Utils/response/error.response");
const cors_utils_1 = require("./Utils/cors/cors.utils");
const rateLimiter_utils_1 = require("./Utils/rateLimiter/rateLimiter.utils");
const connection_1 = __importDefault(require("./DB/connection"));
const redis_connction_1 = require("./DB/redis.connction");
const notification_service_1 = require("./Utils/services/notification.service");
const express_2 = require("graphql-http/lib/use/express");
const index_1 = require("./Modules/graphQl/index");
const authentication_middleware_1 = require("./Middleware/authentication.middleware");
const auth_enum_1 = require("./Utils/enums/auth.enum");
const bootstrap = async () => {
    const app = (0, express_1.default)();
    const PORT = 3000;
    app.use(express_1.default.json(), (0, cors_1.default)(cors_utils_1.corsOptions), (0, helmet_1.default)(), rateLimiter_utils_1.customRateLimiter);
    app.get("/", (req, res, next) => {
        return res.status(200).json({ message: "Hello World" });
    });
    app.use("/graphql", (0, authentication_middleware_1.authrntication)({ TokenType: auth_enum_1.TokenTypeEnum.ACCESS }), (0, express_2.createHandler)({
        schema: index_1.schema,
        context: (req) => ({
            user: req.raw.user,
            decodedToken: req.raw.decodedToken,
        })
    }));
    app.use("/send-notification", (req, res) => {
        const notification = notification_service_1.notificationService.sendNotification({
            token: req.body.token,
            data: {
                title: "First Notification",
                body: "This is a test notification"
            }
        });
        return res.status(200).json({ message: "Notification sent" });
    });
    await (0, connection_1.default)();
    await (0, redis_connction_1.redisConnection)();
    app.use("/api/auth", Modules_1.AuthController);
    app.use("/api/post", Modules_1.PostController);
    app.use("/api/user", Modules_1.UserController);
    app.use(error_response_1.globalErrorHandler);
    app.use("{/*dummy}", (req, res, next) => {
        throw new error_response_1.NotFoundError("Not Found Handler");
    });
    app.listen(PORT, () => {
        console.log(`Server is running on http://localhost:${PORT}`);
    });
};
exports.bootstrap = bootstrap;
