import { doDBQuery, getConnection, mysql } from '../utils/db'
import { useConfig } from '../utils/config'
import { sendEmail, notifyUser, emailConstants } from '../utils/email'
import { activityLog } from '../utils/activity-log'

const { DB_PREFIX } = useConfig()

export default {
    getAll,
    getCurrent,
    getOne,
    editOne,
    addOne,
    deleteOne,
    changeStatus
}

async function getAll() {
	let payments

	const sql = `SELECT
								payment_id,
								payment_id as id,
								payment_title,
								payment_title as title,
								payment_description,
								payment_paypal_button,
								release_dt,
								expire_dt,
								status,
								deleted,
								created_dt,
								modified_dt,
								modified_dt as dt
							FROM
									${DB_PREFIX}payments
							WHERE
									deleted = 0
							ORDER BY
									id DESC`

	payments = await doDBQuery(sql)
	return  payments
}

async function getCurrent() {
	let payments

	const sql = `SELECT
								payment_id,
								payment_id as id,
								payment_title,
								payment_title as title,
								payment_description,
								payment_paypal_button,
								release_dt,
								expire_dt,
								status,
								deleted,
								created_dt,
								modified_dt,
								modified_dt as dt
							FROM
									${DB_PREFIX}payments
							WHERE
								deleted = 0
								AND
								status = 1
								AND
								DATEDIFF( CURDATE(), expire_dt)  <=  0
							ORDER BY
								id DESC`

	payments = await doDBQuery(sql)
	return  payments
}

async function getOne(id) {
	let payments

	const sql = `SELECT
								payment_id,
								payment_id as id,
								payment_title,
								payment_title as title,
								payment_description,
								payment_paypal_button,
								release_dt,
								expire_dt,
								status,
								deleted,
								created_dt,
								modified_dt
							FROM
									${DB_PREFIX}payments
							WHERE
								deleted = 0
								AND
								payment_id = ${id}`

	payments = await doDBQuery(sql)

	return payments[0]
}

async function editOne({
	payment_title,
	payment_description,
	payment_paypal_button,
	release_dt,
	expire_dt,
	id
})
{
	let payments
	const sql = `UPDATE ${DB_PREFIX}payments SET
								payment_title = ?,
								payment_description = ?,
								payment_paypal_button = ?,
								release_dt = ?,
								expire_dt = ?,
								modified_dt= NOW()
							WHERE payment_id = ?`
	const inserts = []
	inserts.push(
		payment_title,
		payment_description,
		payment_paypal_button,
		release_dt,
		expire_dt,
		id
	)
	payments = await doDBQuery(sql, inserts)

	return payments
}

async function addOne({
	payment_title,
	payment_description,
	payment_paypal_button,
	release_dt,
	expire_dt
 })
 {
	let payments
	const sql = `INSERT INTO ${DB_PREFIX}payments SET
								payment_title = ?,
								payment_description = ?,
								payment_paypal_button = ?,
								release_dt = ?,
								expire_dt = ?,
								status = 1,
								deleted = 0,
								created_dt = NOW(),
								modified_dt = NOW()`

	const inserts = []
	inserts.push(
		payment_title,
		payment_description,
		payment_paypal_button,
		release_dt,
		expire_dt
	)
	payments = await doDBQuery(sql, inserts)

	return payments
}

async function deleteOne(id) {
	let payments
	const sql = `UPDATE ${DB_PREFIX}payments SET deleted = 1, deleted_dt= NOW() WHERE payment_id = ` + id
	payments = await doDBQuery(sql)

	return payments
}

async function changeStatus({ id, status }) {
	let payments
	const sql = `UPDATE ${DB_PREFIX}payments SET status = "` + status + `" WHERE payment_id = ` + id
	payments = await doDBQuery(sql)

	return payments
}
