import mongoose, { connection } from "mongoose";
import { DB_URL } from "../Config/config.service";

const connectDB = async () => {
    try {
        const connection = await mongoose.connect(DB_URL as string)
        console.log(`Connected to MongoDB : ${connection.connection.host}`)
    } catch (error) {
        console.log(`Error in MongoDB Connection : ${(error as Error).message}`)
    }
}

export default connectDB