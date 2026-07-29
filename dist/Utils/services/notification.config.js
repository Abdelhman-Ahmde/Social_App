"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const node_fs_1 = require("node:fs");
const firebase_admin_1 = require("firebase-admin");
const node_path_1 = require("node:path");
const serviceAccount = JSON.parse((0, node_fs_1.readFileSync)((0, node_path_1.resolve)("./src/Config/social-app-744c5-firebase-adminsdk-fbsvc-f5a6dc0b7c.json"), 'utf-8'));
const firebaseApp = (0, firebase_admin_1.getApps)().length > 0 ? (0, firebase_admin_1.getApp)() : (0, firebase_admin_1.initializeApp)({
    credential: (0, firebase_admin_1.cert)(serviceAccount)
});
exports.default = firebaseApp;
