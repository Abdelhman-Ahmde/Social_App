import { customAlphabet } from "nanoid";
export const generateOTP = (length: number = 6): string => {
    return customAlphabet("1234567890", length)();
}