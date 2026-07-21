"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.sendEmail = sendEmail;
const nodemailer_1 = require("nodemailer");
const config_service_1 = require("../../Config/config.service");
const error_response_1 = require("../response/error.response");
async function sendEmail(data) {
    if (!data.to && !data.html && !data.subject) {
        throw new error_response_1.BadRequestError("Please provide all the required fields");
    }
    const transporter = (0, nodemailer_1.createTransport)({
        service: "gmail",
        auth: {
            user: config_service_1.EMAIL_ADDRESS,
            pass: config_service_1.EMAIL_PASSWORD,
        },
    });
    try {
        const info = await transporter.sendMail({
            ...data,
            from: `"Abdo Academy" <${config_service_1.EMAIL_ADDRESS}>`
        });
        console.log("Message sent: %s", info.messageId);
    }
    catch (err) {
        console.error("Error while sending mail:", err);
    }
}
