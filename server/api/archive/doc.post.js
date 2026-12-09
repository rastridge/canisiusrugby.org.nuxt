import { mkdir, writeFile } from "node:fs/promises";
import path from "node:path";

// archive document upload (stored under its original file name)
export default defineApiHandler(async (event) => {
	const file = await readUploadedFile(event);
	const { SITE_BASE_PATH, SITE_ARCHIVE_PATH } = useRuntimeConfig();
	const name = path.basename(file.filename);
	const dir = `${SITE_BASE_PATH}${SITE_ARCHIVE_PATH}`;
	await mkdir(dir, { recursive: true });
	await writeFile(path.join(dir, name), file.data);
	return {
		archive_filepath: path.resolve(SITE_BASE_PATH, SITE_ARCHIVE_PATH, name),
	};
});
