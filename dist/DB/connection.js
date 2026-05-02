"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const mongoose_1 = __importDefault(require("mongoose"));
const config_service_1 = require("../Config/config.service");
const connectDB = async () => {
    try {
        const connection = await mongoose_1.default.connect(config_service_1.DB_URL);
        console.log(`Connected to MongoDB : ${connection.connection.host}`);
    }
    catch (error) {
        console.log(`Error in MongoDB Connection : ${error.message}`);
    }
};
exports.default = connectDB;
