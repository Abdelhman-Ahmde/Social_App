import { CorsOptions } from "cors";
import { WHITE_LIST } from "../../Config/config.service";

const whiteList: string[] = WHITE_LIST;


export const corsOptions: CorsOptions = {
    origin: (origin, callback) => {
        if (!origin || whiteList.includes(origin)) {
            callback(null, true)
        } else {
            callback(new Error("Not allowed by CORS"))
        }
    },
    methods: ["GET", "POST", "PUT", "PATCH", "DELETE"],
    credentials: true,
}