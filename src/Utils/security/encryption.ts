import crypto from "crypto";
import { ENCRYPTION_SECRET } from "../../Config/config.service";

const IV_LENGTH = 16;

const ENCRYPTION_SECRET_KEY: Buffer = Buffer.from(ENCRYPTION_SECRET, "utf-8");
if(ENCRYPTION_SECRET_KEY.length !== 32){
    throw new Error("Encryption secret key must be 32 bytes long");
}

export const encrypt = async (text: string): Promise<string> => {
    const iv = crypto.randomBytes(IV_LENGTH);
    const cipher = crypto.createCipheriv(
        "aes-256-cbc",
        ENCRYPTION_SECRET_KEY,
        iv
    );

    let encryptedData :string = cipher.update(text, "utf-8", "hex");
    encryptedData += cipher.final("hex");
    return `${iv.toString("hex")}:${encryptedData}`;
}

export const decryptData = async (encryptedData: string): Promise<string> => {
    const [ivHex, encryptedText] = encryptedData.split(":");
    if(!ivHex || !encryptedText){
        throw new Error("Invalid encrypted data");
    }
    const iv :Buffer = Buffer.from(ivHex, "hex");
    const decipher = crypto.createDecipheriv(
        "aes-256-cbc",
        ENCRYPTION_SECRET_KEY,
        iv
    );
    let decryptedData :string = decipher.update(encryptedText, "hex", "utf-8");
    decryptedData += decipher.final("utf-8");
    return decryptedData;
}