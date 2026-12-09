import { doDBQuery, getConnection, mysql } from '../utils/db'
import { useConfig } from '../utils/config'
import { sendEmail, notifyUser, emailConstants } from '../utils/email'
import { activityLog } from '../utils/activity-log'

const { DB_PREFIX } = useConfig()

export default {
	getAll,
	getCustomMenuItems,
	getOne,
	editOne,
	addOne,
	deleteOne,
	changeStatus,
};

async function getAll() {
	let contents
	const sql = `SELECT
										content_id,
										content_id as id,
										content_name,
                    content_name as title,
                    content_body,
                    content_order,
                    content_release_dt,
                    content_expire_dt,
                    status,
                    deleted,
                    created_dt,
                    modified_dt,
                    modified_dt as dt
                FROM
                    ${DB_PREFIX}content
                WHERE
                    deleted = 0
                    AND
                    status = 1
                ORDER BY
									dt DESC`;

	contents = await doDBQuery(sql);
	return contents;
}

async function getCustomMenuItems() {
	const sql = `SELECT
										content_id,
										content_id as id,
										content_name,
                    content_name as title,
                    content_body,
                    content_order,
                    content_release_dt,
                    content_expire_dt,
                    status,
                    deleted,
                    created_dt,
                    modified_dt,
                    modified_dt as dt
                FROM
                    ${DB_PREFIX}content
                WHERE
                    deleted = 0
                    AND
                    status = 1
                    AND
                    content_order != 0
                ORDER BY
                    content_order ASC`;

	const contents = await doDBQuery(sql);
	return contents;
}

async function getOne(id) {
	let content
	const sql = `SELECT
										content_id,
										content_id as id,
										content_name,
                    content_body,
                    content_order,
                    content_release_dt,
                    content_expire_dt,
                    status,
                    deleted,
                    created_dt,
                    modified_dt
                FROM
                    ${DB_PREFIX}content
                WHERE
                    deleted = 0
                    AND
                    content_id = ${id}`;

	content = await doDBQuery(sql);

	return content[0];
}

async function editOne({
	content_name,
	content_body,
	content_order,
	content_release_dt,
	content_expire_dt,
	id,
}) {
	let content
	let sql = `UPDATE ${DB_PREFIX}content SET
								content_name = ?,
								content_body = ?,
								content_order = ?,
								content_release_dt = ?,
								content_expire_dt = ?,
								modified_dt= NOW()
							WHERE content_id = ?`;

	let inserts = [];
	inserts.push(
		content_name,
		content_body,
		content_order,
		content_release_dt,
		content_expire_dt,
		id
	);
	console.log("inserts", inserts);
	content = await doDBQuery(sql, inserts);

	return content;
}

async function addOne({
	content_name,
	content_body,
	content_order,
	content_release_dt,
	content_expire_dt,
}) {
	let content
	let sql = `INSERT INTO ${DB_PREFIX}content SET
							content_name = ?,
							content_body = ?,
							content_order = ?,
							content_release_dt = ?,
							content_expire_dt = ?,
							status = 1,
							deleted = 0,
							created_dt = NOW(),
							modified_dt = NOW()`;

	let inserts = [];
	inserts.push(
		content_name,
		content_body,
		content_order,
		content_release_dt,
		content_expire_dt
	);
	console.log("inserts", inserts);
	content = await doDBQuery(sql, inserts);

	return content;
}

async function deleteOne(id) {
	let content
	const sql =
		`UPDATE ${DB_PREFIX}content SET deleted = 1, deleted_dt= NOW() WHERE content_id = ` +
		id;
	content = await doDBQuery(sql);

	return content;
}

async function changeStatus({ id, status }) {
	let content
	const sql =
		`UPDATE ${DB_PREFIX}content SET status = "` +
		status +
		`" WHERE content_id = ` +
		id;
	content = await doDBQuery(sql);

	return content;
}
