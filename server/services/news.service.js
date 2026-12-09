import { doDBQuery, getConnection, mysql } from '../utils/db'
import { useConfig } from '../utils/config'
import { sendEmail, notifyUser, emailConstants } from '../utils/email'
import { activityLog } from '../utils/activity-log'

const { DB_PREFIX } = useConfig()

export default {
    getAll,
    getAllCurrent,
    getNewsLetterRecipientTypes,
    getOne,
    addOne,
    editOne,
    deleteOne,
    changeStatus
}
async function getAll() {
	let news

    const sql = `SELECT
									news_id,
									news_id as id,
									news_title,
									news_title as title,
									news_event_dt,
									news_event_dt as dt,
									news_expire_dt,
									news_synop,
									status
                FROM
									${DB_PREFIX}news
                WHERE
									deleted = 0
                ORDER BY dt DESC`

    news = await doDBQuery(sql)

    return  news
}

async function getAllCurrent() {
	let news

    const sql = `SELECT
										news_id,
										news_id as id,
										news_title,
										news_title as title,
                    news_event_dt,
                    news_event_dt as dt,
                    news_expire_dt,
                    status,
                    news_synop,
                    news_article
                FROM
                    ${DB_PREFIX}news
                WHERE
                    deleted = 0
                    AND
                    status = 1
                    AND
                    DATEDIFF( CURDATE(), news_expire_dt)  <=  0

                ORDER BY dt DESC`

    news = await doDBQuery(sql)
    return  news
}


async function getOne(id) {
	let news

    const sql = `select * from ${DB_PREFIX}news where news_id = ` + id

    news = await doDBQuery(sql)

    return news[0]
}


async function addOne({ news_title, news_synop, news_article, news_event_dt, news_release_dt, news_expire_dt }) {
	let news

    var sql = `INSERT INTO ${DB_PREFIX}news SET
								news_title = ?,
								news_synop = ?,
								news_article = ?,
								news_event_dt = ?,
								news_release_dt = ?,
								news_expire_dt = ?,
								created_dt = NOW(),
								modified_dt= NOW()`

    var inserts = []
    inserts.push(news_title, news_synop, news_article, news_event_dt, news_release_dt, news_expire_dt)
    news = await doDBQuery(sql, inserts)

    return news

}

async function deleteOne(id) {
	let news

    const sql = `UPDATE ${DB_PREFIX}news SET deleted=1, deleted_dt= NOW() WHERE news_id = ` + id
    news = await doDBQuery(sql)

    return news
}

async function changeStatus({ id, status }) {
	let news
    const sql = `UPDATE ${DB_PREFIX}news SET status = "` + status + `" WHERE news_id = ` + id
    news = await doDBQuery(sql)

    return news
}

async function editOne({ id, news_title, news_synop, news_article, news_event_dt, news_release_dt, news_expire_dt }) {
	let news
    var sql = `UPDATE ${DB_PREFIX}news SET
								news_title = ?,
								news_synop = ?,
								news_article = ?,
								news_event_dt = ?,
								news_release_dt = ?,
								news_expire_dt = ?,
								modified_dt= NOW()
							WHERE news_id = ?`
    var inserts = []
    inserts.push(news_title, news_synop, news_article, news_event_dt, news_release_dt, news_expire_dt, id )
    news = await doDBQuery(sql, inserts)

    return news
}

async function getNewsLetterRecipientTypes() {
	let recipientypes
    const sql = `SELECT * FROM ${DB_PREFIX}newsletter_recipient_types WHERE 1`
    recipientypes = await doDBQuery(sql)
    return recipientypes
}
