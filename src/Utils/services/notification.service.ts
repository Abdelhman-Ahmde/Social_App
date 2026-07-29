import { getMessaging } from "firebase-admin/messaging";
import firebaseApp from "./notification.config";

export class NotificationService {
    async sendNotification({
        token,
        data
    }: {
        token: string,
        data: { title: string, body: string, }
    }) {

        const massege = {
            token,
            data
        };
        return await getMessaging(firebaseApp).send(massege);

    }
    async sendNotifications({
        tokens,
        data
    }: {
        tokens: string[],
        data: { title: string, body: string, }
    }) {

        return await Promise.allSettled(
            tokens.map((token) => {
                return this.sendNotification({
                    token,
                    data
                })
            })
        )
    }
}

export const notificationService = new NotificationService();