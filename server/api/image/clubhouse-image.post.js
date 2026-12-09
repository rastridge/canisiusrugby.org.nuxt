import path from "node:path";

export default defineApiHandler(async (event) => {
	const { SITE_URL, CLUBHOUSE } = useRuntimeConfig();
	const name = await saveResizedImage(event, {
		dir: CLUBHOUSE,
		size: "480",
		ext: "png",
		transform: (img) => img.resize(480).toFormat("png"),
	});
	// same expression as the express API (yields a root-relative path when CLUBHOUSE starts with '/')
	return { imageUrl: path.resolve(SITE_URL, CLUBHOUSE, name) };
});
