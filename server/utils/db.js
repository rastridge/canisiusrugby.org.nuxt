import mysql from "mysql2/promise";

let pool;

export function getPool() {
	if (!pool) {
		const { DB_HOST, DB_USER, DB_PASSWORD, DB_DATABASE } = useRuntimeConfig();
		pool = mysql.createPool({
			host: DB_HOST,
			user: DB_USER,
			password: DB_PASSWORD,
			database: DB_DATABASE,
			waitForConnections: true,
			connectionLimit: 10,
		});
	}
	return pool;
}

/**
 * Run a query. `inserts` are escaped into `?` placeholders with mysql.format,
 * matching the behaviour of the original express API's doDBQuery helper.
 */
export async function doDBQuery(sql, inserts) {
	if (inserts) {
		sql = mysql.format(sql, inserts);
	}
	const [rows] = await getPool().query(sql);
	return rows;
}

/** Get a dedicated connection (for transactions). Caller must release(). */
export function getConnection() {
	return getPool().getConnection();
}

export { mysql };
