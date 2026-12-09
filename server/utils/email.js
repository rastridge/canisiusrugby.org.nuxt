import nodemailer from "nodemailer";
import emailConstants from "./email-constants.json";

export { emailConstants };

/** Send a single message through the Dreamhost SMTP server. */
export async function sendByDreamhost(msg, from, email) {
	const {
		DH_SMTP_HOST,
		DH_SMTP_PORT,
		DH_SMTP_SECURE,
		DH_SMTP_USER,
		DH_SMTP_PASS,
	} = useRuntimeConfig();
	const transporter = nodemailer.createTransport({
		host: DH_SMTP_HOST,
		port: DH_SMTP_PORT,
		secure: DH_SMTP_SECURE,
		auth: { user: DH_SMTP_USER, pass: DH_SMTP_PASS },
	});
	return transporter.sendMail({
		from,
		to: email,
		subject: "Notification",
		text: msg,
		html: "<h4> " + msg + "</h4>",
	});
}

export function notifyUser(msg, email) {
	return sendByDreamhost(msg, emailConstants.FROM, email).catch((err) =>
		console.error("notifyUser failed:", err.message),
	);
}

/** Send a (bulk) email through the Elastic Email v2 API. */
export async function sendEmail(sendTo) {
	const { EE_USERNAME, EE_API_KEY } = useRuntimeConfig();
	const body = new URLSearchParams({
		username: EE_USERNAME,
		api_key: EE_API_KEY,
		from: sendTo.from ?? "",
		from_name: sendTo.from_name ?? sendTo.fromName ?? "",
		to: sendTo.to ?? "",
		subject: sendTo.subject ?? "",
		body_html: sendTo.body_html ?? "",
		body_text: sendTo.body_text ?? "",
		isTransactional: "false",
	});
	try {
		return await $fetch("https://api.elasticemail.com/v2/email/send", {
			method: "POST",
			headers: { "Content-Type": "application/x-www-form-urlencoded" },
			body: body.toString(),
		});
	} catch (err) {
		console.error("sendEmail failed:", err.message);
		return "Error: " + err.message;
	}
}
