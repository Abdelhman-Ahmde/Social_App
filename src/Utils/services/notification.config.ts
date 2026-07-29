import { readFileSync } from "node:fs";
import { cert, getApp, getApps, initializeApp } from "firebase-admin";
import { resolve } from "node:path";

const serviceAccount = JSON.parse(
    readFileSync(
        resolve(
            "./src/Config/social-app-744c5-firebase-adminsdk-fbsvc-f5a6dc0b7c.json"
        ),
        'utf-8',
    ),
);

const firebaseApp = getApps().length > 0 ? getApp() : initializeApp({
    credential: cert(serviceAccount)
})

export default firebaseApp;