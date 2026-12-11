import moment from "moment";
// import { doDBQuery } from "../utils/db";

import { sendEmail, notifyUser, emailConstants } from "../utils/email";
import { activityLog } from "../utils/activity-log";

const { DB_PREFIX, API_URL } = useRuntimeConfig();
const {
	NEWSLETTER_BEGIN_STYLES,
	NEWSLETTER_MID_STYLES,
	NEWSLETTER_END_STYLES,
	FROM,
	FROM_NAME,
} = emailConstants;
export default {
	getAll,
	getAllCurrent,
	sendNewsletter,
	trackNewsletter,
	getOne,
	addOne,
	editOne,
	deleteOne,
	changeStatus,
	getRecipientTypes,
};

async function getAll() {
	let newsletter;
	const sql = `SELECT
										newsletter_id,
										newsletter_id as id,
										newsletter_recipient_type_id,
										admin_user_id,
										newsletter_subject,
										newsletter_subject as title,
										newsletter_sent as sent_dt,
										status,
										deleted,
										deleted_dt,
										created_dt,
										modified_dt,
										modified_dt as dt
									FROM
										${DB_PREFIX}newsletters
									WHERE
										deleted = 0
									ORDER BY dt DESC`;

	newsletter = await doDBQuery(sql);

	return newsletter;
}

async function getAllCurrent() {
	let newsletter;
	const sql = `SELECT
								newsletter_id,
								newsletter_id as id,
								newsletter_recipient_type_id,
								admin_user_id,
								newsletter_subject,
								newsletter_subject as title,
								newsletter_sent as sent_dt,
								status,
								deleted,
								deleted_dt,
								created_dt,
								modified_dt,
								modified_dt as dt
							FROM
								${DB_PREFIX}newsletters
							WHERE
								deleted = 0
								AND
								status = 1
							ORDER BY dt DESC`;

	newsletter = await doDBQuery(sql);

	return newsletter;
}

/**
 * Send a newsletter to the given accounts in one Elastic Email bulk call.
 * The body is wrapped in the newsletter template, with a tracking pixel whose
 * account_id is filled per recipient by Elastic Email's {account_id} merge field.
 */
async function sendNewsletter({
	id,
	newsletter_body_html,
	newsletter_subject,
	recipients = [],
}) {
	// One entry per valid, unique address
	const seen = new Set();
	const sendTo = [];
	for (const { account_id, account_email } of recipients) {
		const email = String(account_email ?? "").trim();
		const key = email.toLowerCase();
		if (!email.includes("@") || seen.has(key)) continue;
		seen.add(key);
		sendTo.push({ Email: email, Fields: { account_id: String(account_id) } });
	}

	if (!sendTo.length) {
		console.error(
			`sendNewsletter: no valid recipients for "${newsletter_subject}"`,
		);
		return { success: 0, sentlist: [] };
	}

	const newsletterId = encodeURIComponent(id);
	const trackingPixel = `<img src="${API_URL}/newsletters/track?account_id={account_id}&newsletter_id=${newsletterId}" height="1" width="1" alt="" />`;
	const html =
		NEWSLETTER_BEGIN_STYLES +
		trackingPixel +
		NEWSLETTER_MID_STYLES +
		newsletter_body_html +
		NEWSLETTER_END_STYLES;

	await sendEmailsBulk(sendTo, { subject: newsletter_subject, html });

	await doDBQuery(
		`UPDATE ${DB_PREFIX}newsletters
			SET
				newsletter_sent = NOW(),
				newsletter_send = NOW(),
				newsletter_send_complete = NOW(),
				newsletter_send_status = 3,
				newsletter_recp_cnt = ?
			WHERE newsletter_id = ?`,
		[sendTo.length, id],
	);

	activityLog(
		"newsletter",
		`sent newsletter ${id}`,
		`${sendTo.length} recipients`,
	);
	return { success: sendTo.length, sentlist: sendTo.map((r) => r.Email) };
}

async function getOne(id) {
	let newsletter;
	const sql =
		`select * from ${DB_PREFIX}newsletters where newsletter_id = ` + id;
	newsletter = await doDBQuery(sql);
	return newsletter[0];
}

/* trackNewsletter */
async function trackNewsletter(params) {
	const date = moment().format();
	/*	*/
	activityLog(
		"trackNewsletter",
		date + " newsletter_id=" + params.newsletter_id,
		"account_id=" + params.account_id,
	);

	const conn = await getConnection();

	try {
		await conn.query("START TRANSACTION");

		// update member last email opened date
		let sql = `UPDATE ${DB_PREFIX}accounts
					SET
						account_email_opening = NOW()
					WHERE
						account_id = ?`;

		let inserts = [];
		inserts.push(params.account_id);
		sql = mysql.format(sql, inserts);
		await conn.execute(sql);

		// Check if Newsletter already logged for this account in _newsletter_openings ?
		sql = `SELECT
							count(*) as cnt
						FROM
							${DB_PREFIX}newsletter_openings
						WHERE
							newsletter_id = ? AND account_id = ?`;

		inserts = [];
		inserts.push(params.newsletter_id, params.account_id);
		sql = mysql.format(sql, inserts);
		let [rows, fields] = await conn.execute(sql);
		let cnt = rows[0].cnt;

		// IF not already counted as opened
		if (!cnt) {
			sql = `INSERT INTO ${DB_PREFIX}newsletter_openings
							SET
								newsletter_id = ?,
								account_id = ?,
								newsletter_opened_date = NOW()`;

			inserts = [];
			inserts.push(params.newsletter_id, params.account_id);
			sql = mysql.format(sql, inserts);
			await conn.execute(sql);

			sql = `UPDATE ${DB_PREFIX}newsletters
							SET
								newsletter_opened_cnt = newsletter_opened_cnt + 1
							WHERE
								newsletter_id = ?`;

			inserts = [];
			inserts.push(params.newsletter_id);
			sql = mysql.format(sql, inserts);
			await conn.execute(sql);
		}
		// console.log("COMMIT");

		await conn.commit();
		await conn.release();
	} catch (e) {
		// console.log("ROLLBACK");
		await conn.query("ROLLBACK");
		await conn.release();
		return "error in sql";
	}

	return `header('Location: trackingpixel.gif')`;
}

/* addOne */
async function addOne({
	newsletter_recipient_type_id,
	admin_user_id,
	newsletter_subject,
	newsletter_body_text,
	newsletter_body_html,
	newsletter_sent,
	newsletter_send,
	newsletter_send_complete,
	newsletter_send_status,
}) {
	let newsletter;
	var sql = `INSERT INTO ${DB_PREFIX}newsletters SET
								newsletter_recipient_type_id = ?,
                admin_user_id = ?,
                newsletter_subject = ?,
                newsletter_body_text = ?,
                newsletter_body_html = ?,
                newsletter_sent = ?,
                newsletter_send = ?,
                newsletter_send_complete = ?,
                newsletter_send_status = ?,
                created_dt = NOW(),
                modified_dt= NOW()`;

	var inserts = [];
	inserts.push(
		newsletter_recipient_type_id,
		admin_user_id,
		newsletter_subject,
		newsletter_body_text,
		newsletter_body_html,
		newsletter_sent,
		newsletter_send,
		newsletter_send_complete,
		newsletter_send_status,
	);
	newsletter = await doDBQuery(sql, inserts);
	return newsletter;
}

async function editOne({
	id,
	newsletter_recipient_type_id,
	admin_user_id,
	newsletter_subject,
	newsletter_body_text,
	newsletter_body_html,
	newsletter_sent,
	newsletter_send,
	newsletter_send_complete,
	newsletter_send_status,
}) {
	let newsletter;
	var sql = `UPDATE ${DB_PREFIX}newsletters SET
							newsletter_recipient_type_id = ?,
							admin_user_id = ?,
							newsletter_subject = ?,
							newsletter_body_text = ?,
							newsletter_body_html = ?,
							newsletter_sent = ?,
							newsletter_send = ?,
							newsletter_send_complete = ?,
							newsletter_send_status = ?,
							modified_dt= NOW()
						WHERE newsletter_id = ?`;
	var inserts = [];
	inserts.push(
		newsletter_recipient_type_id,
		admin_user_id,
		newsletter_subject,
		newsletter_body_text,
		newsletter_body_html,
		newsletter_sent,
		newsletter_send,
		newsletter_send_complete,
		newsletter_send_status,
		id,
	);
	newsletter = await doDBQuery(sql, inserts);

	return newsletter;
}

async function deleteOne(id) {
	let newsletter;
	const sql =
		`UPDATE ${DB_PREFIX}newsletters SET deleted=1, deleted_dt= NOW() WHERE newsletter_id = ` +
		id;
	newsletter = await doDBQuery(sql);

	return newsletter;
}

async function changeStatus({ id, status }) {
	let newsletter;
	const sql =
		`UPDATE ${DB_PREFIX}newsletters SET status = "` +
		status +
		`" WHERE newsletter_id = ` +
		id;
	newsletter = await doDBQuery(sql);

	return newsletter;
}

async function getRecipientTypes() {
	let recipienttypes;
	const sql =
		`SELECT * FROM ` + DB_PREFIX + `newsletter_recipient_types WHERE 1`;
	recipienttypes = await doDBQuery(sql);
	return recipienttypes;
}
