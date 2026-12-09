import { appendFile } from "node:fs/promises";
import { join } from "node:path";

/** Append a line to <LOG_DIR>/<filename>.txt. No-op when LOG_DIR is unset. */
export function activityLog(filename, message, variable = "") {
	const { LOG_DIR } = useRuntimeConfig();
	if (!LOG_DIR) return;
	appendFile(
		join(LOG_DIR, filename + ".txt"),
		message + " " + variable + "\n",
	).catch((err) => console.error("activityLog failed:", err.message));
}
