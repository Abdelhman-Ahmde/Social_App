import { createTransport, SendMailOptions } from "nodemailer";
import { EMAIL_ADDRESS, EMAIL_PASSWORD } from "../../Config/config.service";
import { BadRequestError } from "../response/error.response";
export async function sendEmail(data: SendMailOptions) {
    if(!data.to && !data.html && !data.subject){
        throw new BadRequestError("Please provide all the required fields");
    }
    const transporter = createTransport({
        service: "gmail",
        auth: {
            user: EMAIL_ADDRESS,
            pass: EMAIL_PASSWORD,
        },
    }); 
    try {
        const info  = await transporter.sendMail({
            ...data,
            from: `"Abdo Academy" <${EMAIL_ADDRESS}>`
        });

        console.log("Message sent: %s", info.messageId);
    } catch (err) {
        console.error("Error while sending mail:", err);
    }
}