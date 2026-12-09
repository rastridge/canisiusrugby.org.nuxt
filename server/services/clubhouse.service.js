import { doDBQuery, getConnection, mysql } from '../utils/db'
import { useConfig } from '../utils/config'
import { sendEmail, notifyUser, emailConstants } from '../utils/email'
import { activityLog } from '../utils/activity-log'

const { DB_PREFIX } = useConfig()

export default {
    getAll,
    getOne,
    editOne,
    addOne,
    deleteOne,
    changeStatus
}

async function getAll() {
	let clubhouses

    const sql = `SELECT
                    clubhouse_id,
                    clubhouse_id as id,
                    clubhouse_title,
                    clubhouse_title as title,
                    clubhouse_description,
                    clubhouse_filepath,
                    clubhouse_category,
                    clubhouse_owner,
                    clubhouse_date,
                    status,
                    deleted,
                    created_dt,
                    modified_dt,
                    modified_dt as dt
                FROM
                    ${DB_PREFIX}clubhouse
                WHERE
                    deleted = 0
                    AND
                    status = 1
                ORDER BY
                    modified_dt DESC`

    clubhouses = await doDBQuery(sql)
    return  clubhouses
}


async function getOne(id) {
	let clubhouse

    const sql = `SELECT
										clubhouse_id,
										clubhouse_id as id,
		                clubhouse_title,
                    clubhouse_description,
                    clubhouse_filepath,
                    clubhouse_category,
                    clubhouse_owner,
                    clubhouse_date,
                    status,
                    deleted,
                    created_dt,
                    modified_dt,
                    modified_dt as dt
                FROM
                    ${DB_PREFIX}clubhouse
                WHERE
                    deleted = 0
                    AND
                    clubhouse_id = ${id}`

    clubhouse = await doDBQuery(sql)

    return clubhouse[0]
}

async function editOne({ clubhouse_title, clubhouse_description, clubhouse_filepath, clubhouse_category, clubhouse_owner, clubhouse_date, id }) {
	let contributions
    var sql = `UPDATE ${DB_PREFIX}clubhouse SET
                        clubhouse_title = ?,
                        clubhouse_description = ?,
                        clubhouse_filepath = ?,
                        clubhouse_category = ?,
                        clubhouse_owner = ?,
                        clubhouse_date = ?,
                    modified_dt= NOW()
                WHERE clubhouse_id = ?`
    var inserts = []
    inserts.push(clubhouse_title, clubhouse_description, clubhouse_filepath, clubhouse_category, clubhouse_owner, clubhouse_date,  id)
    contributions = await doDBQuery(sql, inserts)

    return contributions
}

async function addOne({ clubhouse_title, clubhouse_description, clubhouse_filepath, clubhouse_category, clubhouse_owner, clubhouse_date }) {
	let clubhouse

    var sql = `INSERT INTO ${DB_PREFIX}clubhouse SET
                    clubhouse_title = ?,
                    clubhouse_description = ?,
                    clubhouse_filepath = ?,
                    clubhouse_category = ?,
                    clubhouse_owner = ?,
                    clubhouse_date = ?,
                    status = 1,
                    deleted = 0,
                    created_dt = NOW(),
                    modified_dt = NOW()`

    var inserts = []
    inserts.push(clubhouse_title, clubhouse_description, clubhouse_filepath, clubhouse_category, clubhouse_owner, clubhouse_date)
    clubhouse = await doDBQuery(sql, inserts)

    return clubhouse
}

async function deleteOne(id) {
	let clubhouse

    const sql = `UPDATE ${DB_PREFIX}clubhouse SET deleted = 1, deleted_dt= NOW() WHERE clubhouse_id = ` + id
    clubhouse = await doDBQuery(sql)

    return clubhouse
}

async function changeStatus({ id, status }) {
	let clubhouse
    const sql = `UPDATE ${DB_PREFIX}clubhouse SET status = "` + status + `" WHERE clubhouse_id = ` + id
    clubhouse = await doDBQuery(sql)

    return clubhouse
}
