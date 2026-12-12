import twilio from "twilio";

const {
	API_URL,
	DB_PREFIX,
	TWILIO_ACCOUNT_SID,
	TWILIO_AUTH_TOKEN,
	TWILIO_NUMBER,
} = useRuntimeConfig();

let _twilioClient;
const getTwilioClient = () =>
	(_twilioClient ??= twilio(TWILIO_ACCOUNT_SID, TWILIO_AUTH_TOKEN));
export default {
	getAll,
	getAllCurrent,
	sendSMS,
	messageStatus,
	getOne,
	addOne,
	editOne,
	sendSMS,
	messageStatus,
	deleteOne,
	getMemberTypes,
	changeStatus,
};

async function getAll() {
	let sms;
	const sql = `SELECT
								sms_id,
								sms_id as id,
								sms_member_type_id,
								sms_subject,
								sms_subject as title,
								sms_body_text,
								sms_sent,
								sms_send_complete,
								sms_recp_cnt,
								sms_err_cnt,
								sms_send_status,
								status,
								deleted,
								deleted_dt,
								created_dt,
								modified_dt,
								modified_dt as dt
							FROM ${DB_PREFIX}sms
							WHERE deleted = 0
							ORDER BY modified_dt DESC`;

	sms = await doDBQuery(sql);
	return sms;
}

async function getAllCurrent() {
	let sms;
	const sql = `SELECT
								sms_id,
								sms_id as id,
								sms_member_type_id,
								sms_subject,
								sms_subject as title,
								sms_body_text,
								sms_sent,
								sms_send_complete,
								sms_recp_cnt,
								sms_err_cnt,
								sms_send_status,
								status,
								deleted,
								deleted_dt,
								created_dt,
								modified_dt,
								modified_dt as dt
							FROM ${DB_PREFIX}sms
							WHERE deleted = 0
							AND status = 1
							ORDER BY modified_dt DESC`;

	sms = await doDBQuery(sql);
	return sms;
}
async function getOne(id) {
	let sms;
	const sql = `select * from ${DB_PREFIX}sms where sms_id = ` + id;

	sms = await doDBQuery(sql);
	return sms[0];
}

async function addOne({ sms_member_type_id, sms_subject, sms_body_text }) {
	let sms;
	const sql = `INSERT INTO ${DB_PREFIX}sms
								SET
									sms_member_type_id = ?,
									sms_subject = ?,
									sms_body_text = ?,
									STATUS = 1,
									deleted = 0,
									created_dt = NOW(),
									modified_dt = NOW()`;

	let inserts = [];
	inserts.push(sms_member_type_id, sms_subject, sms_body_text);
	sms = await doDBQuery(sql, inserts);
	return sms;
}

async function editOne({ sms_member_type_id, sms_subject, sms_body_text, id }) {
	let sms;
	const sql = `UPDATE ${DB_PREFIX}sms SET
								sms_member_type_id = ?,
								sms_subject = ?,
								sms_body_text = ?,
								modified_dt= NOW()
							WHERE sms_id = ?`;

	let inserts = [];
	inserts.push(sms_member_type_id, sms_subject, sms_body_text, id);

	sms = await doDBQuery(sql, inserts);
	return sms;
}
// need sms_id in parameters list
// Twilio only accepts E.164 numbers (+17165551234). Older accounts may hold
// "716-555-1234" style numbers, so assume North America for 10/11 digits.
function toE164(phone) {
	const raw = String(phone ?? "").trim();
	const digits = raw.replace(/\D/g, "");
	if (raw.startsWith("+") && digits.length >= 8) return `+${digits}`;
	if (digits.length === 10) return `+1${digits}`;
	if (digits.length === 11 && digits.startsWith("1")) return `+${digits}`;
	return null;
}

/**
 * Text sms_body_text to each recipient and wait for Twilio to accept them.
 * Resolves with { sent, failed: [{ to, error }], skipped } for the admin popup;
 * rejects (502) with Twilio's reason only if nothing was sent.
 */
async function sendSMS({ id, sms_body_text, sms_recipients = [] }) {
	const numbers = [
		...new Set(sms_recipients.map((r) => toE164(r.account_addr_phone))),
	].filter(Boolean);
	const skipped = sms_recipients.length - numbers.length;

	if (!numbers.length) {
		throw createError({
			statusCode: 400,
			message: `No valid phone numbers among ${sms_recipients.length} recipients`,
		});
	}

	const client = getTwilioClient();
	const results = await Promise.allSettled(
		numbers.map((to) =>
			client.messages.create({
				body: sms_body_text,
				from: TWILIO_NUMBER,
				statusCallback: `${API_URL}/sms/MessageStatus`,
				to,
			}),
		),
	);

	const failures = results
		.map((r, i) =>
			r.status === "rejected" ? { to: numbers[i], reason: r.reason } : null,
		)
		.filter(Boolean);
	const sent = numbers.length - failures.length;
	for (const f of failures) {
		console.error("SMS send failed:", f.to, f.reason?.code, f.reason?.message);
	}
	activityLog(
		"sms",
		`sent sms ${id}`,
		`${sent} sent, ${failures.length} failed, ${skipped} skipped`,
	);

	if (!sent) {
		const { code, message } = failures[0].reason ?? {};
		throw createError({
			statusCode: 502,
			message: `Twilio error${code ? ` ${code}` : ""}: ${message ?? "unknown"}`,
		});
	}

	await doDBQuery(
		`UPDATE ${DB_PREFIX}sms
			SET
				sms_send_status = 3,
				sms_sent = NOW(),
				sms_send_complete = NOW(),
				sms_recp_cnt = ?
			WHERE sms_id = ?`,
		[sent, id],
	);

	return {
		sent,
		failed: failures.map((f) => ({ to: f.to, error: f.reason?.message })),
		skipped,
	};
}

async function messageStatus({ MessageSid, MessageStatus, To }) {
	// public Twilio callback: values come from the request body, so bind them
	if (MessageStatus !== "delivered") return null;
	const sql = `UPDATE ${DB_PREFIX}accounts
								SET account_textmsg_opening = NOW()
								WHERE account_addr_phone = ?`;

	await doDBQuery(sql, [To]);
	return null;
}

async function deleteOne(id) {
	let sms;
	const sql =
		`UPDATE ${DB_PREFIX}sms SET deleted=1, deleted_dt= NOW() WHERE sms_id=` +
		id;
	sms = await doDBQuery(sql);
	return sms;
}

async function changeStatus({ id, status }) {
	let account;
	const sql =
		`UPDATE ${DB_PREFIX}sms SET STATUS = "` +
		status +
		`" WHERE sms_id  = ` +
		id;
	account = await doDBQuery(sql);
	return account;
}

async function getMemberTypes() {
	let membertypes;
	const sql = `SELECT * FROM ${DB_PREFIX}member_types WHERE 1`;
	membertypes = await doDBQuery(sql);
	return membertypes;
}
