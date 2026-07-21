import { EventEmitter } from "node:events";
import { sendEmail } from "../email/email.util";
import { template } from "./TemplateHTML";
import { SendMailOptions } from "nodemailer";


export const emailEvent = new EventEmitter();

interface IEmail extends SendMailOptions {
    to: string;
    otp: string;
    firstName: string;
}
// send email
emailEvent.on("sendEmail", async (data: IEmail) => {
    try{
        data.subject = "Send Email";
        data.html = template(data.otp, data.firstName,data.subject);
        await sendEmail(data);
    }catch(err){
        console.log("Error while sending email:", err);
    }
});
// forgot password
emailEvent.on("forgotPassword", async (data: IEmail) => {
    try{
        data.subject = "Forgot Password";
        data.html = template(data.otp, data.firstName,data.subject);
        await sendEmail(data);
    }catch(err){
        console.log("Error while sending forgot password:", err);
    }
});
// confirm email
emailEvent.on("confirmEmail", async (data: IEmail) => {
    try{
        data.subject = "Confirm Email";
        data.html = template(data.otp, data.firstName,data.subject);
        await sendEmail(data);
    }catch(err){
        console.log("Error while sending confirm email:", err);
    }
});