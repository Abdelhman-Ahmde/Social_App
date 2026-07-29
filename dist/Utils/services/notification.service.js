"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.notificationService = exports.NotificationService = void 0;
const messaging_1 = require("firebase-admin/messaging");
const notification_config_1 = __importDefault(require("./notification.config"));
class NotificationService {
    async sendNotification({ token, data }) {
        const massege = {
            token,
            data
        };
        return await (0, messaging_1.getMessaging)(notification_config_1.default).send(massege);
    }
    async sendNotifications({ tokens, data }) {
        return await Promise.allSettled(tokens.map((token) => {
            return this.sendNotification({
                token,
                data
            });
        }));
    }
}
exports.NotificationService = NotificationService;
exports.notificationService = new NotificationService();
