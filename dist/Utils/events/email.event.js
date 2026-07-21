"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.emailEvent = void 0;
const node_events_1 = require("node:events");
const email_util_1 = require("../email/email.util");
const TemplateHTML_1 = require("./TemplateHTML");
exports.emailEvent = new node_events_1.EventEmitter();
// send email
exports.emailEvent.on("sendEmail", async (data) => {
    try {
        data.subject = "Send Email";
        data.html = (0, TemplateHTML_1.template)(data.otp, data.firstName, data.subject);
        await (0, email_util_1.sendEmail)(data);
    }
    catch (err) {
        console.log("Error while sending email:", err);
    }
});
// forgot password
exports.emailEvent.on("forgotPassword", async (data) => {
    try {
        data.subject = "Forgot Password";
        data.html = (0, TemplateHTML_1.template)(data.otp, data.firstName, data.subject);
        await (0, email_util_1.sendEmail)(data);
    }
    catch (err) {
        console.log("Error while sending forgot password:", err);
    }
});
// confirm email
exports.emailEvent.on("confirmEmail", async (data) => {
    try {
        data.subject = "Confirm Email";
        data.html = (0, TemplateHTML_1.template)(data.otp, data.firstName, data.subject);
        await (0, email_util_1.sendEmail)(data);
    }
    catch (err) {
        console.log("Error while sending confirm email:", err);
    }
});
