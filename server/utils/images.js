import { mkdir } from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";

const IMAGE_RE = /\.(jpe?g|png|gif)$/i;

function newFilename(fn, sz) {
	return (
		fn.substring(0, fn.lastIndexOf(".")) +
		"_" +
		sz +
		"." +
		fn.substring(fn.lastIndexOf(".") + 1)
	);
}

/** Unique, filesystem-safe name derived from the uploaded file name. */
export function uploadName(originalname) {
	const safe = path.basename(originalname).replace(/[^\w.-]+/g, "_");
	return `${Date.now()}${Math.floor(Math.random() * 1e6)}-${safe}`;
}

/**
 * Resize an uploaded image with sharp and write it to SITE_BASE_PATH + dir.
 * `transform` receives the sharp pipeline. Returns the written file name.
 */
export async function saveResizedImage(event, { dir, size, transform, ext }) {
	const file = await readUploadedFile(event);
	if (!IMAGE_RE.test(file.filename)) {
		throw createError({
			statusCode: 400,
			message: "Only image files are allowed!",
		});
	}
	const { SITE_BASE_PATH } = useRuntimeConfig();
	let name = newFilename(uploadName(file.filename), size);
	if (ext) name = name.replace(/\.[^.]+$/, "." + ext);
	const outDir = `${SITE_BASE_PATH}${dir}`;
	await mkdir(outDir, { recursive: true });
	await transform(sharp(file.data)).toFile(path.join(outDir, name));
	return name;
}
