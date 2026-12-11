import nodemailer from "nodemailer";
import emailConstants from "./email-constants.json";
import ElasticEmail from "@elasticemail/elasticemail-client";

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

/** Send one email (e.g. a ballot) through Elastic Email v4. */
export async function sendEmail(sendTo) {
	const { EE_FROM_NAME, EE_FROM_EMAIL } = useRuntimeConfig();
	console.log("sendEmail: sending to", sendTo.to, "subject:", sendTo.subject);
	const fromName = sendTo.from_name ?? sendTo.fromName ?? EE_FROM_NAME;
	const fromEmail = sendTo.from ?? EE_FROM_EMAIL;
	const Body = [];
	if (sendTo.body_html)
		Body.push({
			ContentType: "HTML",
			Charset: "utf-8",
			Content: sendTo.body_html,
		});
	if (sendTo.body_text)
		Body.push({
			ContentType: "PlainText",
			Charset: "utf-8",
			Content: sendTo.body_text,
		});
	const emailData = {
		Recipients: { To: [sendTo.to] },
		Content: {
			Body,
			From: `${fromName} <${fromEmail}>`,
			Subject: sendTo.subject ?? "",
		},
	};
	const emailsApi = elasticEmailsApi();
	return new Promise((resolve, reject) => {
		emailsApi.emailsTransactionalPost(
			emailData,
			{}, // opts: v4.5 signature is (data, opts, callback)
			elasticCallback("sendEmail", resolve, reject),
		);
	});
}

// Bulk email send
// Shared Elastic Email v4 setup and error handling for sendEmailsBulk/sendEmail.
function elasticEmailsApi() {
	const { EE_API_KEY } = useRuntimeConfig();
	const defaultClient = ElasticEmail.ApiClient.instance;
	defaultClient.authentications["apikey"].apiKey = EE_API_KEY;
	return new ElasticEmail.EmailsApi();
}

// Turns an emailsApi callback into a Promise that rejects with a 502 carrying
// Elastic Email's own reason (the superagent error only says "Bad Request").
function elasticCallback(label, resolve, reject) {
	return (error, data, response) => {
		if (error) {
			const body = response?.body ?? response?.text;
			const reason =
				(typeof body === "string"
					? body
					: body?.Error || JSON.stringify(body)) || error.message;
			console.log(`${label} failed:`, error.status, reason);
			reject(
				createError({
					statusCode: 502,
					message: `Elastic Email error (${error.status ?? "no status"}): ${reason}`,
				}),
			);
			return;
		}
		console.log(`${label}: accepted`, data?.TransactionID ?? "");
		resolve(data);
	};
}

/**
 * Send one message to many recipients in a single Elastic Email v4 call.
 * The html/text/subject are sent once; Elastic Email fills {field} merge
 * fields in them from each recipient's Fields.
 *
 * @param {{ Email: string, Fields?: Record<string,string> }[]} recipients
 * @param {{ subject: string, html: string, text?: string }} message
 * Resolves with the API response; rejects with an h3 502 error carrying
 * Elastic Email's reason, so it reaches the admin page.
 */
export async function sendEmailsBulk(recipients, { subject, html, text }) {
	const { EE_FROM_NAME, EE_FROM_EMAIL } = useRuntimeConfig();
	console.log(
		`sendEmailsBulk: "${subject}" to ${recipients.length} recipients`,
	);
	const emailsApi = elasticEmailsApi();
	const emailData = {
		Recipients: recipients,
		Content: {
			Body: [
				{ ContentType: "HTML", Charset: "utf-8", Content: html },
				{
					ContentType: "PlainText",
					Charset: "utf-8",
					Content: text ?? "HTML capable mail reader required",
				},
			],
			// v4 has no separate from-name field; it goes in From as "Name <email>"
			From: `${EE_FROM_NAME} <${EE_FROM_EMAIL}>`,
			Subject: subject,
		},
	};
	return new Promise((resolve, reject) => {
		emailsApi.emailsPost(
			emailData,
			{}, // opts: v4.5 signature is (data, opts, callback)
			elasticCallback("sendEmailsBulk", resolve, reject),
		);
	});
}
